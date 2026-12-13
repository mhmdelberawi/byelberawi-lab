import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {timingSafeEqual} from 'node:crypto';
import {createStore} from './lib/storage.mjs';
import {validateLead,whatsappUrl,leadMessage} from './skills/build-whatsapp-leadflow/scripts/leadflow.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.mp4':'video/mp4','.zip':'application/zip','.md':'text/plain; charset=utf-8'};
export function createApp({database=path.join(root,'data/leads.sqlite'),adminToken=process.env.ADMIN_TOKEN||'',number=process.env.WHATSAPP_NUMBER||'201041255110'}={}){
 const store=createStore(database),limits=new Map();
 const server=http.createServer(async(req,res)=>{
  const json=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
  const authorized=()=>{const actual=Buffer.from(req.headers.authorization||''),expected=Buffer.from(`Bearer ${adminToken}`);return Boolean(adminToken)&&actual.length===expected.length&&timingSafeEqual(actual,expected);};
  try{
   const url=new URL(req.url,'http://localhost');
   if(url.pathname==='/api/config')return json(200,{persistent:true,scope:'server',whatsapp:number});
   if(url.pathname==='/api/leads'&&req.method==='POST'){
    if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`&&req.headers.origin!==`https://${req.headers.host}`)return json(403,{error:'Origin not allowed'});
    const address=req.socket.remoteAddress||'local',now=Date.now(),record=limits.get(address);
    if(!record||record.until<now)limits.set(address,{count:1,until:now+60000});
    else if(++record.count>20)return json(429,{error:'طلبات كتير في وقت قصير. جرّب بعد دقيقة.'});
    if(limits.size>2000)for(const [k,v]of limits)if(v.until<now)limits.delete(k);
    let body='',tooLarge=false;
    for await(const part of req){body+=part;if(Buffer.byteLength(body)>8192){tooLarge=true;break;}}
    if(tooLarge)return json(413,{error:'Request too large'});
    let input;try{input=JSON.parse(body);}catch{return json(400,{error:'Invalid JSON'});}
    if(!input||typeof input!=='object'||Array.isArray(input)||input.website)return json(400,{error:'Invalid request'});
    if(!/^[a-zA-Z0-9_-]{16,80}$/.test(input.idempotencyKey||''))return json(400,{error:'Invalid request key'});
    const valid=validateLead(input);if(!valid.ok)return json(422,{errors:valid.errors});
    const saved=store.save(valid.lead,input.idempotencyKey);
    return json(201,{id:saved.id,saved:true,duplicate:saved.duplicate,whatsappUrl:whatsappUrl(number,leadMessage(saved.lead,saved.id,input.language))});
   }
   if(url.pathname==='/api/leads'&&req.method==='GET'){if(!authorized())return json(401,{error:'Unauthorized'});return json(200,{leads:store.list()});}
   if(url.pathname.startsWith('/api/leads/')&&req.method==='PATCH'){
    if(!authorized())return json(401,{error:'Unauthorized'});
    let raw='';for await(const p of req){raw+=p;if(raw.length>1000)return json(413,{error:'Too large'});}
    let value;try{value=JSON.parse(raw);}catch{return json(400,{error:'Invalid JSON'});}
    if(!['new','contacting','closed'].includes(value.status))return json(422,{error:'Invalid status'});
    const updated=store.update(url.pathname.split('/').pop(),value.status);return json(updated?200:404,{updated});
   }
   if(url.pathname.startsWith('/api/'))return json(404,{error:'Not found'});
   if(!['GET','HEAD'].includes(req.method))return json(405,{error:'Method not allowed'});
   const allowed=url.pathname.startsWith('/skills/')?root:path.join(root,'public');
   const rel=decodeURIComponent(url.pathname).replace(/^\//,'');
   let file=path.resolve(allowed,rel);
   if(file!==allowed&&!file.startsWith(allowed+path.sep))return json(403,{error:'Forbidden'});
   try{if(!(await fs.stat(file)).isFile())throw new Error();}catch{file=path.join(root,'public/index.html');}
   const bytes=await fs.readFile(file);
   res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'});
   res.end(req.method==='HEAD'?undefined:bytes);
  }catch(error){console.error('Request failed:',error.message);if(!res.headersSent)json(500,{error:'حصلت مشكلة في الحفظ. بياناتك لسه موجودة في النموذج، جرّب تاني.'});else res.end();}
 });
 server.on('close',()=>store.close());
 return server;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const server=createApp();server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log(`byelberawi lab: http://${process.env.HOST||'127.0.0.1'}:${process.env.PORT||4173}`));
}
