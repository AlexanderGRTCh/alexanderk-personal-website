export async function onRequestGet({ request, next, env, waitUntil }) {
  const response = await next();
  const filename = new URL(request.url).pathname.split('/').pop();
  if (!env.DOWNLOAD_METRICS || response.status !== 200 ||
      !/^BrainDB-[\w.-]+\.zip$/.test(filename) ||
      !/zip|octet-stream/i.test(response.headers.get('content-type') || '')) return response;

  const hour = new Date().toISOString().slice(0, 13) + ':00Z';
  const country = request.cf?.country || 'XX';
  waitUntil(env.DOWNLOAD_METRICS.prepare(
    'INSERT INTO downloads (hour_utc, country, filename, requests) VALUES (?, ?, ?, 1) ' +
    'ON CONFLICT (hour_utc, country, filename) DO UPDATE SET requests = requests + 1'
  ).bind(hour, country, filename).run().catch(() => console.error('Download count update failed')));
  return response;
}
