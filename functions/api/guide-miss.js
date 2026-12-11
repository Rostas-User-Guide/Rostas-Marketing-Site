// 11 Dec 2026: records one Coordinator Guide search that found nothing,
// the query text only, so the guide can be improved. The guide
// (rostas-user-guide.github.io) sends it with navigator.sendBeacon as
// text/plain, 2 s after typing stops, and only when a search finds nothing.
// No IP, country, user agent, referrer or cookie is read or stored.
// Stored in Workers Analytics Engine (binding GUIDE_MISSES, dataset
// guide_search_misses, set in the Cloudflare dashboard), which keeps data
// for three months. Without the binding this still answers 204 and stores
// nothing. privacy.html section 4 describes this.
const ALLOWED = 'https://rostas-user-guide.github.io';

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== ALLOWED) return new Response(null, { status: 403 });
  let q = (await request.text()).slice(0, 100).replace(/\s+/g, ' ').trim().toLowerCase();
  // Drop anything that looks like an email address or phone number.
  if (!q || /@|\d{6,}/.test(q.replace(/\s/g, ''))) return new Response(null, { status: 204 });
  try {
    if (env.GUIDE_MISSES) env.GUIDE_MISSES.writeDataPoint({ blobs: [q], doubles: [1] });
  } catch (e) { /* never fail the beacon */ }
  return new Response(null, { status: 204 });
}
