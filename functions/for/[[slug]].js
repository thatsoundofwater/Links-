// songw@ter gift pages: serves for.html for /for/<name> and puts the name in the link preview
// ("a song for ava") so it looks right when it's texted.
const SB = 'https://dhwhclnebodoespzzwok.supabase.co';
const KEY = 'sb_publishable_03SqQe2fqvN9Jcvp0tJI3w_JnC9uraq';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function onRequest({ request, env, params }) {
  const page = await env.ASSETS.fetch(new URL('/for', request.url));
  const parts = Array.isArray(params.slug) ? params.slug : [params.slug].filter(Boolean);
  const slug = String(parts[0] || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!slug) return page;
  let row = null;
  try {
    const r = await fetch(`${SB}/rest/v1/songwater_gifts?slug=eq.${slug}&select=for_name,from_name`, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } });
    if (r.ok) row = (await r.json())[0] || null;
  } catch (_) {}
  if (!row) return page;
  const name = String(row.for_name).toLowerCase();
  const title = `a song for ${name}`;
  const desc = row.from_name ? `from ${String(row.from_name).toLowerCase()} · tap to play` : 'someone made you a song. tap to play.';
  const url = `https://songwater.studio/for/${slug}`;
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · songw@ter`); } })
    .on('meta[property="og:title"]', { element(e) { e.setAttribute('content', title); } })
    .on('meta[property="og:description"]', { element(e) { e.setAttribute('content', desc); } })
    .on('meta[name="description"]', { element(e) { e.setAttribute('content', desc); } })
    .on('head', { element(e) { e.append(`<meta property="og:url" content="${esc(url)}">`, { html: true }); } })
    .transform(page);
  const res = new Response(out.body, out);
  res.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  return res;
}
