const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
const out=path.resolve(process.argv[2]||'dist');
const app=path.join(root,'braco-livre/praticlab');
for(const d of ['site','data'])fs.mkdirSync(path.join(out,d),{recursive:true});
for(const f of ['guitar.js','capture.js','diagnostics.js','devices.js','engine.js','index.html','praticlab.css','praticlab.js','tab.js']){
 const body=fs.readFileSync(path.join(app,f),'utf8').replaceAll('../../site/','./site/').replaceAll('../../data/','./data/');
 fs.writeFileSync(path.join(out,f),body);
}
fs.copyFileSync(path.join(root,'site/catalog.css'),path.join(out,'site/catalog.css'));
const presets=JSON.parse(fs.readFileSync(path.join(root,'data/site-catalog-v0.1.json'),'utf8')).presets.map(({name,role,amp})=>({name,role,amp}));
fs.writeFileSync(path.join(out,'data/site-catalog-v0.1.json'),JSON.stringify({presets}));
