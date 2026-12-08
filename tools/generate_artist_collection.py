"""Reproduce artist collection from compatible user-owned backup. No device writes."""
import argparse,copy,datetime,hashlib,json,math,re,zipfile,zlib
from pathlib import Path
def req(ok,msg):
    if not ok:raise ValueError(msg)
def fingerprint(p):
    return hashlib.sha256(json.dumps(p,sort_keys=True,separators=(',',':')).encode()).hexdigest()
def generate(backup,recipe,out):
    config=json.loads(recipe.read_text()); rows=config['recipes']
    req(config['id']=='artist-collection' and config['version']=='0.1','Unsupported recipe')
    req(len(rows)==23 and len({r['name'] for r in rows})==23,'Expected 23 unique candidates')
    out.mkdir(parents=True,exist_ok=True); prepared=[]
    with zipfile.ZipFile(backup) as z:
        req(z.testzip() is None,'Backup CRC error')
        m=json.loads(z.read('manifest.json'))
        req((m['schema'],m['version'],m['deviceKind'])==('nanocore.preset.bundle',1,'mosaic'),'Not a compatible Mosaic backup')
        for r in rows:
            p0=next(x['preset'] for x in m['presets'] if x['slot']==r['template_slot'] and x['name']==r['template_name'])
            req(fingerprint(p0)==r['template_sha256'],'Template changed: '+r['template_name'])
            req(p0['version']==8 and not p0['synthMode'] and not p0['expressionMappings'] and not p0['runtimeEffects'],'Unsupported preset')
            req(p0['chainOrder']==r['chain_order'],'Chain differs')
            req(re.fullmatch(r'[A-Z0-9 ]{1,8}',r['name']) and type(r['volume']) is int and 0<=r['volume']<=100,'Invalid label or volume')
            req(0<=r['slot']<75 and r['slot'] not in {x['slot'] for x in m['presets']},'Source index occupied')
            p=copy.deepcopy(p0); p.update(name=r['name'],presetVolume=r['volume'])
            amp=next(a for a in m['ampSlots'] if a['name']==r['amp']); cab=next(a for a in m['irSlots'] if a['name']==r['cab'])
            req(amp['encoding']=='ead' and cab['encoding']=='f32le','Invalid asset codec')
            p.update(ampSlot=amp['slot'],irSlot=cab['slot'],slots=copy.deepcopy(r['expected_slots']))
            req([s['effectId'] for s in p['slots']]==[7,8,1,2,5,4,3,6],'Invalid module IDs')
            for s,o in zip(p['slots'],p0['slots']):
                req(s['variant']==o['variant'] and len(s['params'])==len(o['params']) and s['tempoSync']==o['tempoSync'],'Native variant/layout changed')
                req(type(s['enabled']) is bool and all(math.isfinite(v) and 0<=v<=1 for v in s['params']),'Invalid controls')
                if s['effectId'] not in (1,2,8,5):req(s['params']==o['params'],'Unmapped parameter change')
                if s['effectId']==5 and r['name']!='GNR LD':req(s['params']==o['params'],'Unexpected delay edit')
            req(p['extraTlvs']==p0['extraTlvs'],'Opaque data changed')
            assets={a['asset']:z.read(a['asset']) for a in (amp,cab)}
            req(len(assets[cab['asset']])==cab['length'] and zlib.crc32(assets[cab['asset']])==cab['crc32'],'Invalid IR')
            bundle=dict(schema=m['schema'],version=1,deviceKind='mosaic',exportedAt=datetime.datetime.now(datetime.timezone.utc).isoformat().replace('+00:00','Z'),scope='current',presets=[dict(slot=r['slot'],name=r['name'],preset=p)],ampSlots=[amp],irSlots=[cab])
            path=out/(r['name'].replace(' ','_')+'.npreset'); req(not path.exists(),'Refusing overwrite'); prepared.append((path,bundle,assets))
        for path,bundle,assets in prepared:
            with zipfile.ZipFile(path,'x',zipfile.ZIP_DEFLATED) as f:
                f.writestr('manifest.json',json.dumps(bundle,separators=(',',':')))
                for a,v in assets.items():f.writestr(a,v)
            with zipfile.ZipFile(path) as f:
                req(f.testzip() is None and json.loads(f.read('manifest.json'))==bundle,'Bundle mismatch')
                req(set(f.namelist())=={'manifest.json',*assets} and all(f.read(a)==v for a,v in assets.items()),'Asset mismatch')
            print(path)
if __name__=='__main__':
    a=argparse.ArgumentParser(description=__doc__);a.add_argument('backup',type=Path);a.add_argument('recipe',type=Path);a.add_argument('out',type=Path);x=a.parse_args();generate(x.backup,x.recipe,x.out)
