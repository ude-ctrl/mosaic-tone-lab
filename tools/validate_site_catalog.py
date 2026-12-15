"""Validate public catalogue contract without private assets."""
from pathlib import Path
import json, math
root=Path(__file__).resolve().parents[1]
d=json.loads((root/'data/site-catalog-v0.1.json').read_text())
manual=json.loads((root/'data/manual-reference-v0.1.json').read_text())
assert len(d['presets'])==40 and len(d['artists'])==19
ids={p['id'] for p in d['presets']}; assert len(ids)==40
assert sum(len(a['reference_tracks']) for a in d['artists'])==57
assert sum(p['bank']=='multiuse-foundation' for p in d['presets'])==8
assert all(len(a['reference_tracks'])==3 and all(t['preset_id'] in ids for t in a['reference_tracks']) and a['research']['sources'] for a in d['artists'])
assert len(manual['amps'])==len(manual['cabs'])==30
for p in d['presets']:
 assert p['status']=='candidate' and p['audio_status']==p['import_status']=='pending'
 assert {b['module'] for b in p['modules']}=={'FX1','FX2','AMP','CAB','DEL','MOD','REV','EQ'} and len(p['modules'])==8
 assert p['amp'] in {a['name'] for a in manual['amps']} and p['cab'] in {a['name'] for a in manual['cabs']}
 assert p['delivery']=='private-package' and p['file_name'].endswith('.npreset')
 for b in p['modules']:
  assert all(math.isfinite(v) and 0<=v<=1 for v in b['raw_normalized'])
  assert b['unmapped_count']==len(b['raw_normalized'])-len(b['knobs'])
  assert all(k['min']<=k['value']<=k['max'] for k in b['knobs'])
  assert all(k['name'] not in ('Presence','Master') for k in b['knobs'])
 assert set(p['artists'])=={a['id'] for a in d['artists'] if any(t['preset_id']==p['id'] for t in a['reference_tracks'])}
print('PASS 40 unique presets, 19 artists, 57 links, 8 multiuse, known ranges, 30 amps/30 cabs')

library=json.loads((root/'data/amp-library-v0.1.json').read_text())
families=library['families']
assert len(families)==20 and len({f['id'] for f in families})==20
assert [s for f in families for s in f['slots']]==[a['name'] for a in manual['amps']]
assert sum(len(f['slots']) for f in families if f['instrument']=='Guitarra')==25
assert sum(len(f['slots']) for f in families if f['instrument']=='Contrabaixo')==5
assert all(a['source'].startswith('https://') and a['relation'] in ('Modelo','Família','Variante relacionada') for f in families for a in f['artists'])
assert all(f['artists'] or f['certainty']=='só manual' for f in families)
assert next(f for f in families if f['id']=='hiwatt-jupiter')['artists']==[]
print('PASS 20 referências, 30 códigos na ordem do manual, 25 guitarra / 5 contrabaixo, fontes e incertezas')
