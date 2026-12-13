import fs from 'node:fs/promises';
import path from 'node:path';
import './build-content.mjs';
await fs.mkdir('public/downloads',{recursive:true});
await fs.copyFile('content/exports/36-content-pieces.ar.md','public/downloads/36-content-pieces.ar.md');
await fs.rm('dist',{recursive:true,force:true});
await fs.cp('public','dist',{recursive:true});
for(const name of ['create-question-led-content','build-whatsapp-leadflow','audit-campaign-funnel','prioritize-business-automation'])await fs.cp(path.join('skills',name),path.join('dist','skills',name),{recursive:true});
console.log('Built bilingual portfolio and three working demonstrations.');
