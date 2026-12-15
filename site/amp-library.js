// Original, deliberately stylized amplifier illustrations. No photos, traced logos,
// external assets or proprietary captures. Palette and geometry are illustrative.
const designs = {
  bogner: {body:"#252223", panel:"#e9d2a0", grille:"#473d35", ink:"#f9e5c5", brand:"BOGNER", model:"ECSTASY", stripe:"#b2a07b", knobs:8, type:"head"},
  engl: {body:"#202124",panel:"#17181b",grille:"#45474a",ink:"#e3e8ed",brand:"ENGL",model:"POWERBALL",stripe:"#b7bdc6",knobs:10,type:"head",bars:true},
  bassman: {body:"#b89257",panel:"#b18545",grille:"#9b8258",ink:"#fff1d3",brand:"FENDER",model:"BASSMAN",stripe:"#e8cd97",knobs:6,type:"combo",speakers:4},
  blackface: {body:"#202124",panel:"#16171a",grille:"#81858a",ink:"#f3f4f6",brand:"FENDER",model:"BLACKFACE",stripe:"#dedfe0",knobs:8,type:"combo",speakers:2},
  hiwatt: {body:"#202222",panel:"#282b2b",grille:"#343838",ink:"#f4f1e8",brand:"HIWATT",model:"CUSTOM 100",stripe:"#e8e0cc",knobs:6,type:"head"},
  dsl: {body:"#242323",panel:"#c6a365",grille:"#292828",ink:"#f4e8d0",brand:"MARSHALL",model:"DSL50",stripe:"#d9bc83",knobs:10,type:"head"},
  jcm: {body:"#242323",panel:"#ceb176",grille:"#252525",ink:"#fff2db",brand:"MARSHALL",model:"JCM800",stripe:"#ead3a4",knobs:6,type:"head"},
  mesa: {body:"#23262a",panel:"#1c2024",grille:"#777a80",ink:"#f2f4f7",brand:"MESA/BOOGIE",model:"RECTIFIER",stripe:"#c7ccd2",knobs:9,type:"head",diamond:true},
  orange: {body:"#b54d17",panel:"#e8d9b7",grille:"#ba511d",ink:"#fff5de",brand:"ORANGE",model:"GRAPHIC 120",stripe:"#f4cda3",knobs:6,type:"head"},
  "5150": {body:"#28292b",panel:"#1b1d20",grille:"#3a3c3e",ink:"#f0f1ed",brand:"PEAVEY",model:"5150",stripe:"#afa9a1",knobs:9,type:"head",bars:true},
  "6505": {body:"#202125",panel:"#17191b",grille:"#3c3d3e",ink:"#f1f1ef",brand:"PEAVEY",model:"6505",stripe:"#d9d9d2",knobs:10,type:"head",bars:true},
  randall: {body:"#26272b",panel:"#1d1e20",grille:"#44474b",ink:"#e6e8ed",brand:"RANDALL",model:"T2",stripe:"#8c949e",knobs:7,type:"head",bars:true},
  roland: {body:"#282b2d",panel:"#16191b",grille:"#9a9da0",ink:"#f1f1f0",brand:"ROLAND",model:"JC-120",stripe:"#d0d3d4",knobs:9,type:"combo",speakers:2, silver:true},
  soldano: {body:"#ded8c7",panel:"#222120",grille:"#383738",ink:"#fcf2df",brand:"SOLDANO",model:"SLO-100",stripe:"#f0e4cb",knobs:9,type:"head",bars:true},
  vox: {body:"#292522",panel:"#c19b50",grille:"#5a3836",ink:"#f2ddb0",brand:"VOX",model:"AC30",stripe:"#cda95f",knobs:7,type:"combo",speakers:2,diamond:true},
  svtvr: {body:"#25272a",panel:"#b5bbc0",grille:"#33383d",ink:"#eef4f6",brand:"AMPEG",model:"SVT-VR",stripe:"#a7bfcc",knobs:9,type:"head"},
  svtcl: {body:"#202223",panel:"#23262a",grille:"#353839",ink:"#eeeeeb",brand:"AMPEG",model:"SVT CLASSIC",stripe:"#c2c7cb",knobs:8,type:"head"},
  ashdown: {body:"#23272b",panel:"#6b8396",grille:"#292d30",ink:"#eaf1f8",brand:"ASHDOWN",model:"ABM 900 EVO II",stripe:"#b9ccda",knobs:8,type:"head",meter:true},
  unknown: {body:"#292d31",panel:"#353a3e",grille:"#31363a",ink:"#d5d9dd",brand:"HIWATT",model:"REFERÊNCIA A CONFERIR",stripe:"#969fa7",knobs:0,type:"head",unknown:true},
  superbass: {body:"#202020",panel:"#bfa471",grille:"#292929",ink:"#fff1d1",brand:"MARSHALL",model:"SUPER BASS",stripe:"#d8c08e",knobs:6,type:"head"},
};
const NS = "http://www.w3.org/2000/svg";
function svgNode(tag, attrs={}, text) {
  const n=document.createElementNS(NS,tag);
  for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,String(v));
  if(text) n.textContent=text;
  return n;
}
export function ampDrawing(f) {
  const d=designs[f.art];
  const svg=svgNode("svg",{viewBox:"0 0 320 170","aria-hidden":"true",focusable:"false",class:"amp-drawing"});
  const add=(tag,attrs,text)=>{const n=svgNode(tag,attrs,text);svg.append(n);return n;};
  const rect=(x,y,width,height,fill,rx=0,stroke="none",sw=1)=>add("rect",{x,y,width,height,rx,fill,stroke,"stroke-width":sw});
  const line=(x1,y1,x2,y2,stroke,sw=1,opacity=1)=>add("line",{x1,y1,x2,y2,stroke,"stroke-width":sw,opacity});
  const circle=(cx,cy,r,fill,stroke="none",sw=1)=>add("circle",{cx,cy,r,fill,stroke,"stroke-width":sw});
  const label=(x,y,value,fill,size,weight=700,spacing=1.2)=>add("text",{x,y,fill,"font-family":"system-ui, sans-serif","font-size":size,"font-weight":weight,"letter-spacing":spacing,"text-anchor":"middle"},value);
  const combo=d.type==="combo", x=combo?65:20, y=combo?15:48, w=combo?190:280, h=combo?139:91;
  add("ellipse",{cx:160,cy:151,rx:combo?112:149,ry:7,fill:"#000",opacity:.24});
  rect(132,y-8,56,13,"#0c0e10",5,d.stripe,1);
  rect(x+12,y+h-1,24,6,"#0b0d0f",2);rect(x+w-36,y+h-1,24,6,"#0b0d0f",2);
  rect(x,y,w,h,d.body,8,d.stripe,1.4);
  rect(x+6,y+6,w-12,h-12,"#151719",5);
  const gx=x+10, gy=y+10, gw=w-20, gh=combo?h-43:50;
  rect(gx,gy,gw,gh,d.grille,2,d.stripe,.7);
  if(d.unknown){
    label(160,gy+19,d.brand,d.ink,13,700,2);
    label(160,gy+35,d.model,d.ink,7,500,.5);
  }else{
    // Distinct texture styles are geometric, rather than photographic.
    for(let i=0;i<Math.floor(gw/7);i++){
      const xx=gx+4+i*7;
      if(d.bars) line(xx,gy+3,xx,gy+gh-3,"#a6a8a9",1,.22);
      else line(xx,gy+2,xx,gy+gh-2,"#0b0c0e",.55,.19);
    }
    for(let j=0;j<Math.floor(gh/6);j++) line(gx+2,gy+3+j*6,gx+gw-2,gy+3+j*6,"#0a0b0b",.6,.22);
    if(d.diamond) for(let yy=gy+7; yy<gy+gh-2; yy+=12) for(let xx=gx+7;xx<gx+gw-3;xx+=14)
      add("path",{d:"M "+xx+" "+(yy-4)+" l 5 4 -5 4 -5 -4 z",fill:"none",stroke:d.stripe,"stroke-width":.6,opacity:.38});
    if(combo){
      const centers=d.speakers===4?[[118,gy+27],[202,gy+27],[118,gy+69],[202,gy+69]]:[[118,gy+49],[202,gy+49]];
      for(const [cx,cy] of centers){
        const rr=d.speakers===4?18:31;
        circle(cx,cy,rr,"#121517","#c2bcae",.65);
        circle(cx,cy,rr-4,"#292b2b","#0d1012",1);
        circle(cx,cy,rr*.32,d.silver?"#c2c5c8":"#151819","#62696c",.7);
      }
      rect(116,gy+4,88,15,"#151719",3);
      label(160,gy+15,d.brand,d.ink,10.5,800,1.4);
    }else{
      rect(95,gy+10,130,32,"#101214",3,d.stripe,.5);
      label(160,gy+25,d.brand,d.ink,13,800,1.5);
      label(160,gy+36,d.model,d.ink,8,600,1.15);
    }
  }
  const py=combo?y+h-31:y+h-29;
  rect(x+10,py,w-20,21,d.panel,2,d.stripe,.7);
  const light=d.panel==="#c6a365"||d.panel==="#ceb176"||d.panel==="#bfa471"||d.panel==="#e8d9b7"||d.panel==="#e9d2a0"||d.panel==="#b5bbc0"||d.panel==="#c19b50"||d.panel==="#b18545"||d.panel==="#6b8396";
  if(d.unknown){label(160,py+14,"MODELO NÃO CONFIRMADO",d.ink,8,600,.75);}
  else{
    const start=x+23+(d.meter?35:0), available=w-48-(d.meter?35:0);
    if(d.meter){rect(x+17,py+3,28,15,"#eecc81",2,"#141414");line(x+22,py+13,x+39,py+7,"#37251b",1);}
    for(let i=0;i<d.knobs;i++){
      const cx=start+available*(i+.5)/d.knobs;
      circle(cx,py+9,4.6,light?"#25282a":"#c3c8cb","#111314",.65);
      line(cx,py+6,cx,py+9,light?"#f6e9d0":"#363b42",1.2);
      line(cx-2,py+17,cx+2,py+17,light?"#443728":"#aeafb0",.8);
    }
    circle(x+w-20,py+9,2.5,"#de7147","#121416",.7);
  }
  return svg;
}

function el(tag, attrs={}, ...children){
  const node=document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
  node.append(...children.flat(Infinity).filter(x=>x!=null));
  return node;
}
const link=(label,href,attrs={})=>el("a",{href,...attrs},label);
const p=(text,attrs={})=>el("p",attrs,text);
const norm=(v)=>v.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const title=(f)=>f.brand+" "+f.reference;
const confidence=(f)=>f.certainty==="documentado"?"Referência no manual":f.certainty==="provável"?"Equivalência provável":"Identidade a confirmar";
const slots=(f)=>el("div",{class:"amp-slots"},f.slots.map(s=>el("code",{},s)));
function ampCard(f) {
  return el("article",{class:"amp-card"},
    link(ampDrawing(f),"#/amplificadores/"+f.id,{class:"amp-portrait","aria-label":"Abrir ficha de "+title(f)}),
    el("div",{class:"amp-card-body"},
      p(f.instrument,{class:"amp-type"}),
      el("h2",{},link(title(f),"#/amplificadores/"+f.id)),
      slots(f),
      p(f.character,{class:"amp-character"}),
      f.artists.length ? p(f.artists[0].names+(f.artists.length>1?" · + referências":""),{class:"amp-artist"}) : p("Sem artistas confirmados",{class:"amp-artist"}),
      f.certainty!=="documentado"?p(confidence(f),{class:"amp-caution"}):null,
      link("Ver ficha e fontes", "#/amplificadores/"+f.id,{class:"amp-open"})
    ));
}
const guides=[
  ["Clean quente",["fender-bassman","fender-blackface"]],
  ["Clean cristalino",["roland-jc120","hiwatt-dr103"]],
  ["Clean Ambient",["roland-jc120","vox-ac30"]],
  ["Edge of Breakup",["fender-bassman","vox-ac30"]],
  ["Creamy Overdrive",["soldano-slo100","bogner-ecstasy"]],
  ["Classic Crunch",["marshall-jcm800","orange-or120"]],
  ["Hard Rock",["marshall-jcm800","bogner-ecstasy"]],
  ["Rock alternativo",["mesa-rectifier","marshall-dsl50"]],
  ["High Gain",["peavey-6505","engl-powerball"]],
  ["Lead",["soldano-slo100","bogner-ecstasy","marshall-jcm800"]],
];
export function ampLibraryPage(library,params) {
  const families=library.families;
  const input=el("input",{type:"search",id:"amp-search",placeholder:"Marca, código, artista ou timbre",value:params.get("q")||""});
  const types=["Todos","Guitarra","Contrabaixo"];
  const instrument=el("select",{id:"amp-instrument"},types.map(v=>el("option",{value:v},v)));
  const brands=el("select",{id:"amp-brand"},["Todas",...new Set(families.map(f=>f.brand))].sort((a,b)=>a==="Todas"?-1:b==="Todas"?1:a.localeCompare(b,"pt")).map(v=>el("option",{value:v},v)));
  const results=el("div",{class:"amp-grid"});
  const counter=p("",{class:"amp-count",role:"status"});
  const clear=el("button",{type:"button",class:"amp-clear"},"Limpar");
  function update(){
    const terms=norm(input.value).split(" ").filter(Boolean);
    const found=families.filter(f=>(instrument.value==="Todos"||f.instrument===instrument.value)&&(brands.value==="Todas"||f.brand===brands.value)&&terms.every(t=>norm([title(f),...f.slots,f.character,...f.uses,...f.artists.map(a=>a.names),f.notes].join(" ")).includes(t)));
    counter.textContent=found.length+" de "+families.length+" referências · "+found.reduce((n,f)=>n+f.slots.length,0)+" modelos MOSAIC";
    results.replaceChildren(...(found.length?found.map(ampCard):[p("Nenhuma referência encontrada. Tente outro artista, código ou marca.",{class:"amp-empty"})]));
  }
  const filters=el("div",{class:"amp-filters"},
    el("label",{for:"amp-search"},"Buscar",input),
    el("label",{for:"amp-instrument"},"Instrumento",instrument),
    el("label",{for:"amp-brand"},"Marca",brands),clear);
  filters.addEventListener("input",update);
  clear.onclick=()=>{input.value="";instrument.value="Todos";brands.value="Todas";update();input.focus();};
  update();
  const byId=new Map(families.map(f=>[f.id,f]));
  return [
    el("div",{class:"amp-library-header"},
      el("div",{},p("BIBLIOTECA DE REFERÊNCIA",{class:"eyebrow"}),el("h1",{},"Amplificadores"),
        p("Equipamentos que inspiram a MOSAIC, identidade sonora e artistas documentados.")),
      el("div",{class:"amp-library-counter"},el("strong",{},"30"),el("span",{},"modelos de fábrica"),el("small",{},"25 guitarra · 5 contrabaixo"))),
    filters,counter,results,
    el("details",{class:"amp-guide"},
      el("summary",{},"Guia de escolha para timbres de guitarra"),
      p("Pontos de partida para testar na MOSAIC; ainda não são timbres aprovados."),
      el("dl",{},guides.map(([name,ids])=>[el("dt",{},name),el("dd",{},ids.flatMap((id,i)=>[i?" · ":null,link(title(byId.get(id)),"#/amplificadores/"+id)]))]))),
    el("aside",{class:"amp-library-note"},el("h2",{},"Critérios e limites"),p(library.caveat),p("Desenhos originais e estilizados, sem fotografias ou reproduções de painéis. Não representam as posições dos controles da MOSAIC."),
      link("Manual e downloads oficiais LIVTRA",library.source_url))
  ];
}
export function ampDetailPage(library,f,presets){
  const matched=presets.filter(p=>f.slots.includes(p.amp));
  return [
    link("← Amplificadores","#/amplificadores",{class:"back"}),
    el("div",{class:"amp-detail-hero"},
      el("div",{class:"amp-detail-art"},ampDrawing(f)),
      el("div",{},p(f.instrument+" · "+confidence(f),{class:"eyebrow"}),
        el("h1",{},title(f)),slots(f),p(f.character),
        f.notes?p(f.notes,{class:"amp-caution"}):null,
        f.notes_source?link("Fonte da ressalva",f.notes_source):null)),
    el("section",{class:"amp-detail-section"},el("h2",{},"Modelos no ToneCommand"),
      el("div",{class:"amp-mosaics"},f.slots.map(s=>el("div",{class:"amp-mosaic-slot"},
        el("strong",{},s),
        p("Posição "+(library.families.flatMap(i=>i.slots).indexOf(s)+1)),
        link("Ver presets com "+s,"#/timbres?"+new URLSearchParams({q:s}))))),
      f.slots.length>1?p("Canal e regulagem das variantes não especificados pelo manual.",{class:"amp-caution"}):null),
    el("section",{class:"amp-detail-section"},el("h2",{},"Artistas e evidências"),
      f.artists.length?el("div",{class:"amp-evidence"},f.artists.map(a=>el("article",{},
        p(a.relation,{class:"amp-evidence-type"}),el("h3",{},a.names),p(a.note),
        link("Fonte: "+new URL(a.source).hostname,a.source)))):p("Nenhuma associação comprovada. Não atribuímos este modelo a artistas.")),
    f.uses.length?el("section",{class:"amp-detail-section"},el("h2",{},"Aplicações para testar"),el("div",{class:"amp-use-tags"},f.uses.map(u=>el("span",{},u))),p("Sugestões a partir do equipamento real. Dependem de calibração e teste auditivo na MOSAIC.")):null,
    el("section",{class:"amp-detail-section"},el("h2",{},"Presets do catálogo"),
      matched.length?el("div",{class:"amp-preset-grid"},matched.map(p=>link(p.name+" · "+p.tone_category,"#/timbre/"+p.id,{class:"amp-preset-link"}))):p("Nenhum preset associado neste catálogo.")),
    el("aside",{class:"amp-library-note"},el("h2",{},"Referência técnica"),p(library.manual),p(library.caveat),link("Downloads oficiais LIVTRA",library.source_url))
  ];
}
