export function analyzeFunnel(input) {
  const keys = ['spend','impressions','clicks','leads','qualified','customers','revenue'];
  const data = Object.fromEntries(keys.map(k => [k, Number(input[k] ?? 0)]));
  for (const [key,value] of Object.entries(data)) {
    if (!Number.isFinite(value) || value < 0) throw new Error(`${key} must be a nonnegative finite number`);
    if (!['spend','revenue'].includes(key) && !Number.isInteger(value)) throw new Error(`${key} must be a whole count`);
  }
  if (data.clicks > data.impressions || data.leads > data.clicks || data.qualified > data.leads || data.customers > data.qualified) throw new Error('This simplified funnel requires nested counts for the same window and cohort.');
  const ratio = (a,b) => b === 0 ? null : a/b;
  return {...data, ctr:ratio(data.clicks,data.impressions), landingRate:ratio(data.leads,data.clicks), qualificationRate:ratio(data.qualified,data.leads), closeRate:ratio(data.customers,data.qualified), costPerLead:ratio(data.spend,data.leads), acquisitionCost:ratio(data.spend,data.customers), attributedRoas:ratio(data.revenue,data.spend)};
}
