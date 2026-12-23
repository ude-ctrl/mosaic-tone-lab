// Prepara uma pasta descartável. Não altera o repositório nem inicia um servidor.
'use strict';
const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const {original,experimental}=require('./experimento.cjs');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ei-001-'));
fs.mkdirSync(path.join(dir,'upload'));
fs.writeFileSync(path.join(dir,'upload','Braco_Livre_V20.html'),original);
fs.writeFileSync(path.join(dir,'upload','Braco_Livre_experimental.html'),experimental);
fs.copyFileSync(path.join(__dirname,'..','upload','estudio-de-solos.html'),path.join(dir,'upload','estudio-de-solos.html'));
fs.copyFileSync(path.join(__dirname,'verificar.html'),path.join(dir,'verificar.html'));
console.log(dir);
