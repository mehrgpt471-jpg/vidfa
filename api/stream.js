
export default async function handler(req, res) {
  const u = req.query.u || '';
  let host; try { host = new URL(u).hostname; } catch(e) { return res.status(400).send('bad'); }
  if (!host.endsWith('.googlevideo.com')) return res.status(400).send('bad host');
  const headers = {'user-agent':'Mozilla/5.0'};
  if (req.headers.range) headers['range'] = req.headers.range;
  const r = await fetch(u, {headers});
  res.status(r.status);
  for (const k of ['content-type','content-length','content-range','accept-ranges']) {
    if (r.headers.get(k)) res.setHeader(k, r.headers.get(k));
  }
  const buf = Buffer.from(await r.arrayBuffer());
  res.send(buf);
}
