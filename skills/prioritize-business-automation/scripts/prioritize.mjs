export function assessTask(input) {
  const count = Number(input.count), minutes = Number(input.minutes);
  if (!Number.isFinite(count) || !Number.isFinite(minutes) || count < 0 || minutes < 0 || count > 100000 || minutes > 10080) throw new Error('Enter realistic nonnegative weekly frequency and minutes.');
  if (!['stable','changing'].includes(input.process) || !['low','high'].includes(input.impact)) throw new Error('Choose process stability and error impact.');
  const workloadHours = count * minutes / 60;
  const route = input.process === 'changing' ? 'clarify-process' : input.impact === 'high' ? 'human-reviewed' : 'bounded-trial';
  return {workloadHours, route, estimatedSavings:null, reason:route === 'clarify-process' ? 'رتّب خطوات المهمة الأول، وبعدها اختبر الأتمتة.' : route === 'human-reviewed' ? 'ابدأ بمسودة أو اقتراح يراجعه شخص قبل التنفيذ.' : 'جرّب جزءًا محدودًا وقابلًا للتراجع، وقِس النتيجة الفعلية.'};
}
