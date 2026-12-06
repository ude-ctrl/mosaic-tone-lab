"""Mosaic Tone Lab — pilot bank. No hardware access; user-supplied backup required."""
import argparse
import copy
import datetime as dt
import json
import math
from pathlib import Path
import zipfile
import zlib

# Values are design hypotheses, not artist settings.
RECIPES = [
    dict(name="MTL CLEAN", slot=54, amp="Fd65Dk", cab="FdTR212",
         gate=False, threshold=-80, drive=False, fx2=[0.0, 50, 80],
         amp_knobs=[0.26, -1.0, 0.5, 1.0, 72], cab_knobs=[85, 8000, 80], volume=65),
    dict(name="MTL CRUNCH", slot=55, amp="Mar8001", cab="Mar412A",
         gate=True, threshold=-80, drive=False, fx2=[0.0, 55, 80],
         amp_knobs=[0.55, -1.0, 2.0, 1.0, 58], cab_knobs=[100, 7000, 80], volume=65),
    dict(name="MTL HEAVY", slot=56, amp="MesR2", cab="Mes412A",
         gate=True, threshold=-70, drive=True, fx2=[0.04, 55, 78],
         amp_knobs=[0.66, -1.5, 1.0, 0.5, 55], cab_knobs=[115, 6500, 80], volume=65),
]
def norm(value, low, high, log=False):
    if not low <= value <= high:
        raise ValueError(f"Out of range: {value} [{low}, {high}]")
    return math.log(value/low)/math.log(high/low) if log else (value-low)/(high-low)

def create(backup, output):
    output.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(backup) as src:
        if src.testzip(): raise ValueError("Corrupt backup")
        m=json.loads(src.read("manifest.json"))
        if (m.get("schema"), m.get("version"), m.get("deviceKind")) != ("nanocore.preset.bundle",1,"mosaic"):
            raise ValueError("Unsupported format")
        # The exact native GunsNRos template previously imported in ToneCommand 1.3.6.
        template=next(p["preset"] for p in m["presets"] if p["name"]=="GunsNRos" and p["slot"]==16)
        if template["version"]!=8 or template["chainOrder"]!=[0,7,1,2,3,4,5,6]:
            raise ValueError("Unexpected template")
        if [s["effectId"] for s in template["slots"]] != [7,8,1,2,5,4,3,6]:
            raise ValueError("Unexpected block layout")
        if template["fx2Slot"]!=30 or any(template["slots"][i]["variant"]!=0 for i in (0,1,2,3)):
            raise ValueError("Unexpected gate/drive/amp/cab variants")
        if any(len(template["slots"][i]["params"])!=n for i,n in enumerate([1,3,5,3])):
            raise ValueError("Unexpected parameter layout")
        if template["synthMode"] or template["expressionMappings"] or template["runtimeEffects"]:
            raise ValueError("Unexpected runtime settings")
        for r in RECIPES:
            p=copy.deepcopy(template)
            amp=next(a for a in m["ampSlots"] if a["name"]==r["amp"])
            cab=next(a for a in m["irSlots"] if a["name"]==r["cab"])
            p.update(name=r["name"], presetVolume=r["volume"], ampSlot=amp["slot"], irSlot=cab["slot"])
            if not 0<=r["volume"]<=100: raise ValueError("Invalid preset level")
            slots=p["slots"]
            slots[0].update(enabled=r["gate"],params=[norm(r["threshold"],-100,0)])
            g,t,l=r["fx2"]
            slots[1].update(enabled=r["drive"],params=[norm(g,0,1),norm(t,0,100),norm(l,0,100)])
            g,b,middle,t,l=r["amp_knobs"]
            slots[2].update(enabled=True,params=[norm(g,0,1),*[norm(v,-10,10) for v in (b,middle,t)],norm(l,0,100)])
            low,high,l=r["cab_knobs"]
            slots[3].update(enabled=True,params=[norm(low,20,500,True),norm(high,2000,20000,True),norm(l,0,100)])
            for s in slots[4:]: s["enabled"]=False  # unchanged stored parameters
            if not all(0<=v<=1 and math.isfinite(v) for s in slots for v in s["params"]):
                raise ValueError("Invalid encoded parameter")
            manifest=dict(schema="nanocore.preset.bundle",version=1,deviceKind="mosaic",
                          exportedAt=dt.datetime.now(dt.timezone.utc).isoformat().replace("+00:00","Z"),
                          scope="current",presets=[dict(slot=r["slot"],name=r["name"],preset=p)],
                          ampSlots=[amp],irSlots=[cab])
            path=output/(r["name"].replace(" ","_")+".npreset")
            if path.exists(): raise FileExistsError(path)
            with zipfile.ZipFile(path,"x",zipfile.ZIP_DEFLATED) as dest:
                for asset in (amp,cab):
                    data=src.read(asset["asset"])
                    if asset is cab and (len(data)!=asset["length"] or zlib.crc32(data)!=asset["crc32"]):
                        raise ValueError("IR integrity check failed")
                    dest.writestr(asset["asset"],data)
                dest.writestr("manifest.json",json.dumps(manifest,separators=(",",":")))
            with zipfile.ZipFile(path) as check:
                assert not check.testzip()
                assert json.loads(check.read("manifest.json"))==manifest
                for asset in (amp,cab):
                    assert check.read(asset["asset"])==src.read(asset["asset"])
            print(path)
if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("backup",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    create(args.backup,args.output)
