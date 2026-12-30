// One aggregate counter per public file, UTC hour and country. No visitor identifier.
export async function onRequestGet({ request, next, env, waitUntil }) {
  const response = await next();
  if (!env.DOWNLOAD_METRICS || request.method !== 'GET' || response.status !== 200) return response;

  const path = new URL(request.url).pathname;
  const type = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const zip = /^\/downloads\/(?:BrainDB-[\w.-]+\.zip|argus-lab\.zip)$/.test(path);
  const json = path === '/downloads/argus-lab.json';
  if (!(zip && ['application/zip','application/x-zip-compressed','application/octet-stream'].includes(type)) &&
      !(json && type === 'application/json')) return response;

  const filename = path.slice('/downloads/'.length);
  const hour = new Date().toISOString().slice(0, 13) + ':00Z';
  const country = /^[A-Z]{2}$/.test(request.cf?.country || '') ? request.cf.country : 'XX';
  waitUntil(Promise.resolve().then(() => env.DOWNLOAD_METRICS.prepare(
    'INSERT INTO downloads (hour_utc, country, filename, requests) VALUES (?, ?, ?, 1) ' +
    'ON CONFLICT (hour_utc, country, filename) DO UPDATE SET requests = requests + 1'
  ).bind(hour, country, filename).run()).catch(() => console.error('Download count update failed')));
  return response;
}
