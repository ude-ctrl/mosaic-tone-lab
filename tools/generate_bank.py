"""Generate candidate banks locally from a native user-owned backup.
Separate recipe data; supported templates and target slots are explicitly whitelisted.
No hardware I/O. Never redistribute factory model files.
"""
import argparse
import copy
import datetime as dt
import json
import math
import re
import zipfile
import zlib
from pathlib import Path

from generate_pilot import norm


def require(ok, message):
    if not ok:
        raise ValueError(message)


def generate(backup, bank_file, output):
    bank = json.loads(bank_file.read_text(encoding="utf-8"))
    config = bank["template"]
    recipes = bank["recipes"]
    allowed = [
        (dict(name="NEON DST", slot=30, chain_order=list(range(8)),
              fx2_slot=33, fx2_variant=3), [57,58,59]),
        (dict(name="GunsNRos", slot=16, chain_order=[0,7,1,2,3,4,5,6],
              fx2_slot=30, fx2_variant=0), [60,61,62]),
    ]
    target = next((slots for template,slots in allowed if template==config), None)
    require(target is not None, "Unsupported template")
    require(len(recipes) == 3, "Expected exactly three channels")
    require([r["slot"] for r in recipes] == target, "Unexpected target slots")
    require(len({r["name"] for r in recipes}) == 3, "Duplicate names")
    output.mkdir(parents=True, exist_ok=True)
    paths = []
    bundles = []
    with zipfile.ZipFile(backup) as source:
        require(source.testzip() is None, "Invalid backup ZIP")
        manifest = json.loads(source.read("manifest.json"))
        require((manifest.get("schema"), manifest.get("version"), manifest.get("deviceKind")) ==
                ("nanocore.preset.bundle", 1, "mosaic"), "Unsupported backup format")
        native = next(x["preset"] for x in manifest["presets"]
                      if x["slot"] == config["slot"] and x["name"] == config["name"])
        require(native["version"] == 8 and native["chainOrder"] == config["chain_order"],
                "Native layout changed")
        require(not native["synthMode"] and not native["expressionMappings"] and
                not native["runtimeEffects"], "Unexpected runtime state")
        slots = native["slots"]
        require([s["effectId"] for s in slots] == [7,8,1,2,5,4,3,6],
                "Unexpected block layout")
        require(native["fx2Slot"] == config["fx2_slot"] and [s["variant"] for s in slots[:4]] ==
                [0,config["fx2_variant"],0,0], "Unexpected variants")
        require([len(s["params"]) for s in slots[:4]] == [1,3,5,3],
                "Unexpected parameter layout")
        occupied = {x["slot"] for x in manifest["presets"]}
        room = None
        if any(r.get("room", False) for r in recipes):
            require(config["name"]=="GunsNRos", "Room not supported with this template")
            room_p = next(x["preset"] for x in manifest["presets"]
                          if x["slot"]==28 and x["name"]=="ComWarm")
            room = next(s for s in room_p["slots"] if s["effectId"]==3)
            require(room_p["version"]==8 and room["variant"]==0 and room["enabled"]
                    and len(room["params"])==6, "Unexpected native room")
        for r in recipes:
            require(r["slot"] not in occupied, "Target occupied in source backup")
            require(re.fullmatch(r"[A-Z0-9 ]{1,12}", r["name"]), "Invalid name")
            require(type(r["gate"]) is bool and type(r["drive"]) is bool, "Invalid switches")
            require(type(r["volume"]) is int and 0 <= r["volume"] <= 100, "Invalid volume")
            path = output / (r["name"].replace(" ", "_") + ".npreset")
            require(not path.exists(), f"Refusing overwrite: {path}")
            amp = next(a for a in manifest["ampSlots"] if a["name"] == r["amp"])
            cab = next(a for a in manifest["irSlots"] if a["name"] == r["cab"])
            require(amp["encoding"] == "ead" and cab["encoding"] == "f32le",
                    "Unexpected model encoding")
            p = copy.deepcopy(native)
            p.update(name=r["name"], presetVolume=r["volume"], ampSlot=amp["slot"], irSlot=cab["slot"])
            s = p["slots"]
            s[0]["enabled"] = r["gate"]
            if r["gate"]:
                s[0]["params"] = [norm(r["threshold"], -100, 0)]
            s[1]["enabled"] = r["drive"]
            if r["drive"]:
                g,t,l = r["fx2"]
                s[1]["params"] = [norm(g,0,1),norm(t,0,100),norm(l,0,100)]
            g,b,m,t,l = r["amp_knobs"]
            s[2].update(enabled=True,params=[norm(g,0,1),*[norm(v,-10,10) for v in (b,m,t)],norm(l,0,100)])
            low,high,l = r["cab_knobs"]
            s[3].update(enabled=True,params=[norm(low,20,500,True),norm(high,2000,20000,True),norm(l,0,100)])
            for block in s[4:]:
                block["enabled"] = False
            require(type(r.get("room", False)) is bool, "Invalid room flag")
            if r.get("room", False):
                s[6] = copy.deepcopy(room)
            require(all(math.isfinite(v) and 0 <= v <= 1 for block in s for v in block["params"]),
                    "Invalid normalized parameter")
            # Preserve the native TLVs and disabled block parameters, rather than constructing new ones.
            require(p["extraTlvs"] == native["extraTlvs"], "Opaque data changed")
            assets = {a["asset"]: source.read(a["asset"]) for a in (amp,cab)}
            ir = assets[cab["asset"]]
            require(len(ir) == cab["length"] and zlib.crc32(ir) == cab["crc32"], "Invalid IR")
            bundle = dict(schema=manifest["schema"], version=1, deviceKind="mosaic",
                          exportedAt=dt.datetime.now(dt.timezone.utc).isoformat().replace("+00:00","Z"),
                          scope="current",presets=[dict(slot=r["slot"], name=r["name"],preset=p)],
                          ampSlots=[amp],irSlots=[cab])
            bundles.append((path,bundle,assets))
        for path,bundle,assets in bundles:
            with zipfile.ZipFile(path,"x",zipfile.ZIP_DEFLATED) as target:
                target.writestr("manifest.json",json.dumps(bundle,separators=(",",":")))
                for asset,data in assets.items():
                    target.writestr(asset,data)
            with zipfile.ZipFile(path) as check:
                require(check.testzip() is None, "Corrupt output")
                require(set(check.namelist()) == {"manifest.json", *assets}, "Unexpected output members")
                require(json.loads(check.read("manifest.json")) == bundle, "Manifest mismatch")
                require(all(check.read(a) == b for a,b in assets.items()), "Asset mismatch")
            paths.append(path)
    return paths


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("backup", type=Path)
    parser.add_argument("bank", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    for path in generate(args.backup,args.bank,args.output):
        print(path)
