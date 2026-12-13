import {validateLead,whatsappUrl,leadMessage} from '../skills/build-whatsapp-leadflow/scripts/leadflow.mjs';
import {saveCloudLead} from '../lib/cloud-leads.mjs';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:'Origin not allowed'});}catch{return res.status(403).json({error:'Origin not allowed'});}}
 let input=req.body; if(typeof input==='string'){try{input=JSON.parse(input);}catch{return res.status(400).json({error:'Invalid JSON'});}}
 if(!input||JSON.stringify(input).length>8192||input.website||!/^[a-zA-Z0-9_-]{16,80}$/.test(input.idempotencyKey||''))return res.status(400).json({error:'Invalid request'});
 const valid=validateLead(input);if(!valid.ok)return res.status(422).json({errors:valid.errors});
 try{const saved=await saveCloudLead(valid.lead,input.idempotencyKey);return res.status(201).json({saved:true,id:saved.id,whatsappUrl:whatsappUrl(process.env.WHATSAPP_NUMBER||'201041255110',leadMessage(saved.lead,saved.id,input.language))});}
 catch(e){return res.status(e.message==='PERSISTENCE_NOT_CONFIGURED'?503:502).json({error:'تعذر حفظ الطلب حاليًا. تقدر تتواصل مباشرة على واتساب.'});}
}
