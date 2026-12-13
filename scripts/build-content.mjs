import fs from 'node:fs/promises';
import items from '../content/questions.mjs';
await fs.mkdir('public/content',{recursive:true});
await fs.mkdir('content/exports',{recursive:true});
await fs.writeFile('public/content/questions.json',JSON.stringify(items,null,2));
const formatNames={reel:'ريل',carousel:'كاروسيل',post:'بوست'};
let out='# بنك المحتوى الأصلي — byelberawi\n\nنبرة: واثقة، دافية وقريبة. مسودات أصلية؛ وصف السؤال بالشائع أو المستودع بالـviral يحتاج دليلًا. لا تُنشر بيانات أو نتائج عميل غير حقيقية.\n\n';
for(const v of items){
 out+=`## ${v.id} — ${v.question}\n\n**الصيغة:** ${formatNames[v.format]} — ${v.reason}\n\n**الافتراض الذي نراجعه:** ${v.assumption}\n\n**الإجابة بالمصري:** ${v.answer}\n\n**المثال:** ${v.example}\n\n**الخطوة التالية:** ${v.action}\n\n`;
 if(v.format==='reel') out+=`**سكريبت جاهز للتسجيل:**\n\n${v.question}\n\n${v.answer}\n\nخلّينا نوضّحها بالمثال ده: ${v.example}\n\n${v.action}\n\n**الصورة:** سؤال واضح، ثم تجربة المثال، ثم خلاصة. لا وجه للمالك في الإعلان.\n\n`;
 else if(v.format==='carousel'){
  const sentences=v.answer.match(/[^.!؟]+[.!؟]?/g)||[v.answer];
  const first=sentences.slice(0,2).join('').trim(),second=sentences.slice(2).join('').trim();
  out+=`**شرائح جاهزة للمراجعة:**\n\n1. الغلاف: ${v.question}\n2. نفهم الفكرة: ${first}\n3. نقرر حسب الحالة: ${second||v.answer}\n4. مثال توضيحي: ${v.example}\n5. جرّب بنفسك: ${v.action}\n\n`;
 }else out+=`**نص البوست:**\n\n${v.question}\n\n${v.answer}\n\nمثال بسيط: ${v.example}\n\n${v.action}\n\n`;
}
await fs.writeFile('content/exports/36-content-pieces.ar.md',out.trimEnd()+'\n');
console.log(`Built ${items.length} original Q&A pieces; ${items.filter(v=>v.format==='reel').length} reels, ${items.filter(v=>v.format==='carousel').length} carousels, ${items.filter(v=>v.format==='post').length} posts.`);
