'use strict';
const Tabs=(()=>{
 const tuning=[64,59,55,50,45,40], names=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
 const demo=`[Intro]
    Am                    C
e|----------------5--8--5--|
B|----------5--8-----------|
G|----5--7-----------------|
D|-7-----------------------|
A|-------------------------|
E|-------------------------|

[Solo]
e|-8--5--------------------|
B|-------8--5--------------|
G|-------------7p5---------|
D|-----------------7--5--7-|
A|-------------------------|
E|-------------------------|`;
 function parse(raw,limit=16){
   if(raw.length>100000)throw Error('Cole até 100 mil caracteres por vez.');
   if(![4,8,12,16,24,32,64].includes(limit))throw Error('Escolha um tamanho de parte.');
   let title='',rows=[],parts=[],symbols=false,total=0;
   const fail=(i,reason)=>{throw Error('Linha '+i+' · '+reason)};
   function block(){
     if(!rows.length)return;
     const line=rows[0].line;
     if(rows.length!==6||rows.map(r=>r.key).join('')!=='EBGDAE')
       fail(line,'Use seis linhas na ordem e, B, G, D, A, E, com a corda fina em cima.');
     let notes=[];
     rows.forEach(({data,line},s)=>{
       if(/[^\s0-9|\-~hHpPbBrR/\\^().:vVtTxX*<>]/.test(data))fail(line,'Há texto ou símbolos desconhecidos após a barra. Deixe somente a tablatura.');
       if(/[^0-9\s|\-]/.test(data))symbols=true;
       for(const m of data.matchAll(/\d+/g)){
         const f=Number(m[0]),midi=tuning[s]+f;
         if(f>24||m[0].length>2)fail(line,'Separe as casas por traços e use valores de 0 a 24.');
         const tech=(data.slice(m.index+m[0].length).match(/^[hpbr~^/\\]+/i)||[''])[0];
         notes.push({s,f,midi,col:m.index,end:m.index+m[0].length,tech,letter:names[midi%12],octave:Math.floor(midi/12)-1});
       }
     });
     notes.sort((a,b)=>a.col-b.col);
     for(let i=1;i<notes.length;i++)if(notes[i].col<notes[i-1].end)
       fail(line,'Há notas simultâneas ou sobrepostas na coluna '+(notes[i].col+1)+'. Separe a melodia para praticar uma nota por vez.');
     if(!notes.length)fail(line,'Trecho sem casas numeradas.');
     total+=notes.length;
     if(total>1500)fail(line,'Use no máximo 1.500 notas por estudo.');
     for(let j=0;j<notes.length;j+=limit){
       const seq=notes.slice(j,j+limit);
       parts.push({title:title||'Trecho',seq,line});
     }
     rows=[];
   }
   const lines=raw.replace(/[\u200b\ufeff]/g,'').replace(/[–—−]/g,'-').replace(/│/g,'|').split(/\r?\n/);
   lines.forEach((l,i)=>{
     const m=l.match(/^\s*([eE1-6BGDA])\s*(?:\||:)(.*)$/i);
     if(m&&/[-0-9]/.test(m[2])){
       const key='EBGDAE'[+m[1]-1]||m[1].toUpperCase();
       rows.push({key,data:m[2],line:i+1});
       if(rows.length===6)block();
     }else if(l.trim()){
       block();
       const h=l.match(/^\s*\[([^\]]+)\]/)||l.match(/^\s*((?:intro|solo|interlúdio|refrão|ponte|parte|verso)\b[^|]{0,45})/i);
       if(h)title=h[1].replace(/^tab\s*[-:]?\s*/i,'').trim().slice(0,55);
     }
   });
   block();
   if(!parts.length)throw Error('Não encontrei tablatura. Cole um bloco de seis cordas com casas numeradas. Uma cifra só com acordes não indica as notas do solo.');
   return {parts,total,symbols};
 }
 return {parse,demo};
})();
if(typeof module!=='undefined')module.exports=Tabs;
