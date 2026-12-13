import {randomUUID} from 'node:crypto';
export async function saveCloudLead(lead,key,env=process.env){
  if(!env.SUPABASE_URL||!env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('PERSISTENCE_NOT_CONFIGURED');
  const base=env.SUPABASE_URL.replace(/\/$/,'');
  const headers={apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:`Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,'Content-Type':'application/json'};
  const response=await fetch(`${base}/rest/v1/portfolio_leads?on_conflict=idempotency_key`,{method:'POST',headers:{...headers,Prefer:'resolution=ignore-duplicates,return=representation'},body:JSON.stringify({id:randomUUID(),idempotency_key:key,payload:lead,status:'new'}),signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw new Error('SAVE_FAILED');
  const rows=await response.json();
  let row=rows[0];
  if(!row){
    const read=await fetch(`${base}/rest/v1/portfolio_leads?idempotency_key=eq.${encodeURIComponent(key)}&select=id,payload,status,created_at`,{headers,signal:AbortSignal.timeout(12000)});
    if(!read.ok)throw new Error('SAVE_FAILED');
    row=(await read.json())[0];
  }
  if(!row)throw new Error('SAVE_FAILED');
  return {id:row.id,lead:row.payload,status:row.status,createdAt:row.created_at};
}
