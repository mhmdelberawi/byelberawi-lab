import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
export function createStore(filename) {
  if(filename!==':memory:') fs.mkdirSync(path.dirname(filename),{recursive:true});
  const db=new DatabaseSync(filename);
  db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, idempotency_key TEXT UNIQUE NOT NULL, created_at TEXT NOT NULL, status TEXT NOT NULL, payload TEXT NOT NULL)');
  return {
    save(lead,key){
      const old=db.prepare('SELECT id,created_at,status,payload FROM leads WHERE idempotency_key=?').get(key);
      if(old) return {id:old.id,createdAt:old.created_at,status:old.status,lead:JSON.parse(old.payload),duplicate:true};
      const result={id:randomUUID(),createdAt:new Date().toISOString(),status:'new',lead,duplicate:false};
      db.prepare('INSERT INTO leads VALUES (?,?,?,?,?)').run(result.id,key,result.createdAt,result.status,JSON.stringify(lead));
      return result;
    },
    list(){return db.prepare('SELECT id,created_at,status,payload FROM leads ORDER BY created_at DESC').all().map(r=>({id:r.id,createdAt:r.created_at,status:r.status,...JSON.parse(r.payload)}));},
    update(id,status){if(!['new','contacting','closed'].includes(status)) throw new Error('Invalid status');return db.prepare('UPDATE leads SET status=? WHERE id=?').run(status,id).changes>0;},
    close(){db.close();}
  };
}
