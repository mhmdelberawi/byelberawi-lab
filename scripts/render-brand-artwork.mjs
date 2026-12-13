// Render original brand graphics with browser Arabic shaping (Najwa has GSUB,
// not legacy presentation-form glyphs). Uses the installed motion rendering helper.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const brand=JSON.parse(await fs.readFile(path.join(root,'content/brand-tokens.json'),'utf8'));
const series=JSON.parse(await fs.readFile(path.join(root,'content/videos/series.json'),'utf8'));
const layouts=JSON.parse(await fs.readFile(path.join(root,'content/templates.json'),'utf8'));
const frames=[];
for(const item of series)for(let i=0;i<item.scenes.length;i++)frames.push({kind:'video',height:1920,item,scene:item.scenes[i],index:i,target:`artifacts/videos/${item.slug}/scene-${i}.png`});
frames.push({kind:'layout',height:1350,scene:layouts.post,index:0,total:1,target:'public/layouts/post-question.png'});
layouts.carousel.forEach((scene,index)=>frames.push({kind:'layout',height:1350,scene,index,total:5,target:`public/layouts/carousel-${String(index+1).padStart(2,'0')}.png`}));
const artifact=path.join(root,'artifacts');await fs.mkdir(artifact,{recursive:true});
const payload={brand,frames};
const page='<!doctype html><meta charset="utf-8"><canvas id="c" width="1080" height="1920"></canvas><script>const DATA='+JSON.stringify(payload)+';</script><script src="/scripts/brand-artwork-canvas.js"></script>';
await fs.writeFile(path.join(artifact,'brand-render.html'),page);
const helper=path.join(os.homedir(),'.codex/skills/motion-design-video/scripts/render.mjs');
execFileSync(process.execPath,[helper,'stills',path.join(artifact,'brand-render.html'),path.join(artifact,'brand-stills'),...frames.map((_,i)=>String(i)),'--root',root],{stdio:'inherit'});
const mapping=frames.map((v,i)=>({source:path.join(artifact,'brand-stills',i.toFixed(2)+'.jpg'),target:path.join(root,v.target)}));
await fs.writeFile(path.join(artifact,'brand-frames.json'),JSON.stringify(mapping));
execFileSync('py',['-c','import json,pathlib; from PIL import Image; rows=json.loads(pathlib.Path("artifacts/brand-frames.json").read_text()); [(pathlib.Path(r["target"]).parent.mkdir(parents=True,exist_ok=True), Image.open(r["source"]).save(r["target"])) for r in rows]'],{cwd:root,stdio:'inherit'});
console.log(`Rendered ${frames.length} Najwa brand graphics with connected Arabic shaping.`);
