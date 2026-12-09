
const http=require('http'),fs=require('fs'),path=require('path');
const page=fs.readFileSync(path.join(__dirname,'index.html'));
http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://x');
  try{
    if(url.pathname==='/'||url.pathname==='/index.html'){res.writeHead(200,{'content-type':'text/html; charset=utf-8'});return res.end(page);}
    if(url.pathname==='/api/thumb'){
      const id=(url.searchParams.get('id')||'').replace(/[^A-Za-z0-9_-]/g,'');
      const q=url.searchParams.get('q')==='maxres'?'maxresdefault':'hqdefault';
      const r=await fetch('https://i.ytimg.com/vi/'+id+'/'+q+'.jpg');
      res.writeHead(r.status,{'content-type':'image/jpeg','cache-control':'public, max-age=86400'});
      return res.end(Buffer.from(await r.arrayBuffer()));
    }
    if(url.pathname==='/api/stream'){
      const u=url.searchParams.get('u')||''; let host;
      try{host=new URL(u).hostname;}catch(e){res.writeHead(400);return res.end('bad');}
      if(!host.endsWith('.googlevideo.com')){res.writeHead(400);return res.end('bad host');}
      const headers={'user-agent':'Mozilla/5.0'};
      if(req.headers.range)headers['range']=req.headers.range;
      const r=await fetch(u,{headers});
      const h={};
      for(const k of ['content-type','content-length','content-range','accept-ranges']) if(r.headers.get(k)) h[k]=r.headers.get(k);
      res.writeHead(r.status,h);
      const reader=r.body.getReader();
      while(true){const {done,value}=await reader.read(); if(done)break; res.write(Buffer.from(value));}
      return res.end();
    }
    res.writeHead(404);res.end('not found');
  }catch(e){res.writeHead(502);res.end('error');}
}).listen(process.env.PORT||3000);
