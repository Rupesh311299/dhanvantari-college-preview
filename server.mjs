import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.mp4':'video/mp4','.json':'application/json'};
const server = http.createServer((req,res)=>{
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400).end('Bad request'); return; }
  if (pathname === '/') pathname = '/index.html';
  const localPath = pathname.startsWith('/assets/') || pathname === '/CNAME' ? `/public${pathname}` : pathname;
  const file = path.resolve(root, '.' + localPath);
  if (!file.startsWith(root + path.sep) && file !== path.join(root,'index.html')) { res.writeHead(403).end('Forbidden'); return; }
  fs.stat(file,(err,stat)=>{
    if(err || !stat.isFile()){res.writeHead(404).end('Not found');return;}
    const type=types[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const range=req.headers.range;
    if(range && type==='video/mp4'){
      const [startRaw,endRaw]=range.replace(/bytes=/,'').split('-');const start=Number(startRaw);const end=endRaw?Math.min(Number(endRaw),stat.size-1):stat.size-1;
      if(start>=stat.size || start>end){res.writeHead(416,{'Content-Range':`bytes */${stat.size}`}).end();return;}
      res.writeHead(206,{'Content-Type':type,'Content-Range':`bytes ${start}-${end}/${stat.size}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});fs.createReadStream(file,{start,end}).pipe(res);return;
    }
    res.writeHead(200,{'Content-Type':type,'Content-Length':stat.size,'Accept-Ranges':'bytes','Cache-Control':'no-cache'});fs.createReadStream(file).pipe(res);
  });
});
const port=Number(process.env.PORT||5173);server.listen(port,'0.0.0.0',()=>console.log(`Dhanvantari website running at http://localhost:${port}`));
