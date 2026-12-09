
export default async function handler(req, res) {
  const id = String(req.query.id||'').replace(/[^A-Za-z0-9_-]/g,'');
  const q = req.query.q==='maxres' ? 'maxresdefault' : 'hqdefault';
  const r = await fetch('https://i.ytimg.com/vi/' + id + '/' + q + '.jpg');
  res.status(r.status);
  res.setHeader('content-type','image/jpeg');
  res.setHeader('cache-control','public, max-age=86400');
  res.send(Buffer.from(await r.arrayBuffer()));
}
