"""Reproduce the Foo Fighters reference calibration using an original compatible Mosaic backup.
No hardware IO; no redistribution of factory assets."""
import argparse, copy, datetime, hashlib, json, math, re, zipfile, zlib
from pathlib import Path

IDS=[7,8,1,2,5,4,3,6]
def require(ok,msg):
    if not ok: raise ValueError(msg)
def fingerprint(p):
    return hashlib.sha256(json.dumps(p,sort_keys=True,separators=(",",":")).encode()).hexdigest()
def generate(backup,recipe,out):
    config=json.loads(recipe.read_text(encoding="utf-8"))
    require(config["id"]=="foo-fighters-calibration" and config["version"]=="0.1","Unsupported recipe")
    rows=config["recipes"]
    require(len(rows)==3 and len({r["name"] for r in rows})==3,"Expected 3 distinct presets")
    require([r["slot"] for r in rows]==list(range(60,63)),"Unexpected source indices")
    out.mkdir(parents=True,exist_ok=True)
    prepared=[]
    with zipfile.ZipFile(backup) as z:
        require(z.testzip() is None,"Invalid ZIP")
        m=json.loads(z.read("manifest.json"))
        require((m["schema"],m["version"],m["deviceKind"])==("nanocore.preset.bundle",1,"mosaic"),"Unsupported backup")
        for r in rows:
            native=next(x["preset"] for x in m["presets"] if x["slot"]==r["template_slot"] and x["name"]==r["template_name"])
            require(fingerprint(native)==r["template_sha256"],"Native template differs")
            require(native["version"]==8 and [s["effectId"] for s in native["slots"]]==IDS,"Unexpected template")
            require(not native["synthMode"] and not native["expressionMappings"] and not native["runtimeEffects"],"Unexpected runtime state")
            require(r["slot"] not in {x["slot"] for x in m["presets"]},"Source index occupied; use original reference backup")
            require(re.fullmatch(r"[A-Z0-9 ]{1,12}",r["name"]),"Invalid name")
            require(type(r["volume"]) is int and 0<=r["volume"]<=100,"Invalid volume")
            require(r["volume"]==native["presetVolume"],"Volume must remain unchanged")
            p=copy.deepcopy(native);p.update(name=r["name"],presetVolume=r["volume"])
            amp=next(a for a in m["ampSlots"] if a["slot"]==p["ampSlot"] and a["name"]==r["amp"])
            cab=next(a for a in m["irSlots"] if a["slot"]==p["irSlot"] and a["name"]==r["cab"])
            require(amp["encoding"]=="ead" and cab["encoding"]=="f32le","Wrong encoding")
            for effect_id,changes in r["patch"].items():
                eid=int(effect_id);s=next(s for s in p["slots"] if s["effectId"]==eid)
                if "enabled" in changes:
                    require(type(changes["enabled"]) is bool,"Wrong switch")
                    s["enabled"]=changes["enabled"]
                if "params" in changes:
                    require(eid==2 and set(changes)=={"params"} and set(changes["params"])<= {"0","1"},"Only CAB filters may change")
                    require((eid==1 and len(s["params"])==5) or (eid==2 and len(s["params"])==3) or (eid==8 and s["variant"]==0 and p["fx2Slot"]==30 and len(s["params"])==3),"Unexpected knob layout")
                    for i,v in changes["params"].items():
                        i=int(i);require(0<=i<len(s["params"]) and isinstance(v,(int,float)) and math.isfinite(v) and 0<=v<=1,"Knob out of range")
                        s["params"][i]=v
            require(all(math.isfinite(v) and 0<=v<=1 for s in p["slots"] for v in s["params"]),"Invalid normalized parameter")
            require(p["chainOrder"]==native["chainOrder"] and p["extraTlvs"]==native["extraTlvs"],"Opaque data differs")
            require(p["slots"]==r["expected_slots"],"Output differs from reviewed recipe")
            assets={a["asset"]:z.read(a["asset"]) for a in (amp,cab)}
            ir=assets[cab["asset"]];require(len(ir)==cab["length"] and zlib.crc32(ir)==cab["crc32"],"Invalid IR")
            m_out=dict(schema=m["schema"],version=1,deviceKind="mosaic",exportedAt=datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00","Z"),scope="current",presets=[dict(slot=r["slot"],name=r["name"],preset=p)],ampSlots=[amp],irSlots=[cab])
            path=out/(r["name"].replace(" ","_")+".npreset")
            require(not path.exists(),"Refusing overwrite")
            prepared.append((path,m_out,assets))
        for path,bundle,assets in prepared:
            with zipfile.ZipFile(path,"x",zipfile.ZIP_DEFLATED) as dest:
                dest.writestr("manifest.json",json.dumps(bundle,separators=(",",":")))
                for a,bytes_ in assets.items():dest.writestr(a,bytes_)
            with zipfile.ZipFile(path) as check:
                require(check.testzip() is None and json.loads(check.read("manifest.json"))==bundle,"Invalid generated bundle")
                require(set(check.namelist())=={"manifest.json",*assets} and all(check.read(a)==b for a,b in assets.items()),"Asset mismatch")
            print(path)
if __name__=="__main__":
    a=argparse.ArgumentParser(description=__doc__);a.add_argument("backup",type=Path);a.add_argument("recipe",type=Path);a.add_argument("out",type=Path);args=a.parse_args();generate(args.backup,args.recipe,args.out)
