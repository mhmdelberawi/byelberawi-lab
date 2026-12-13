export const SERVICES = ['web', 'ads', 'automation'];
export function normalizePhone(value) {
  let s = String(value ?? '').trim().replace(/[\s()+.-]/g, '');
  if (s.startsWith('00')) s = s.slice(2);
  if (!/^[1-9]\d{7,14}$/.test(s)) throw new Error('Use an international phone number with country code.');
  return s;
}
export function validateLead(input) {
  const text = (key, max) => String(input?.[key] ?? '').trim().slice(0, max);
  const lead = {name: text('name', 100), contact: text('contact', 160), service: text('service', 30), description: text('description', 1200), consent: input?.consent === true};
  const errors = {};
  if (lead.name.length < 2) errors.name = 'اكتب اسمك، حرفين على الأقل.';
  if (!/^\+?[\d\s().-]{8,24}$/.test(lead.contact) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.contact)) errors.contact = 'اكتب رقم تواصل بكود الدولة أو بريدًا صحيحًا.';
  if (!SERVICES.includes(lead.service)) errors.service = 'اختار الخدمة المناسبة.';
  if (lead.description.length < 10) errors.description = 'احكي احتياجك في عشر حروف على الأقل.';
  if (!lead.consent) errors.consent = 'وافق على استخدام بياناتك للرد على طلبك.';
  return {ok: Object.keys(errors).length === 0, errors, lead};
}
export function whatsappUrl(number, text) { return `https://wa.me/${normalizePhone(number)}?text=${encodeURIComponent(String(text))}`; }
export function leadMessage(lead, id, language = 'ar') {
  const names = {web:'برمجة موقع', ads:'حملات إعلانية', automation:'حلول أتمتة'};
  return language === 'en' ? `Hello Mohammed, I am ${lead.name}.\nService: ${lead.service}\nRequest: ${lead.description}\nReference: ${id}` : `أهلًا يا محمد، أنا ${lead.name}.\nالخدمة: ${names[lead.service] || lead.service}\nالاحتياج: ${lead.description}\nرقم الطلب: ${id}`;
}
