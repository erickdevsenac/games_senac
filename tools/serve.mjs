import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const types = {html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',
  png:'image/png',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',avif:'image/avif',woff2:'font/woff2'};
createServer(async (req,res)=>{
  const path = req.url.split('?')[0].slice(1) || 'index.html';
  const mime = types[path.split('.').pop()];
  try {
    if (!mime || !/^(?:[\w-]+\.html|(?:css|js|assets)\/(?:[\w-]+\/)*[\w.-]+)$/.test(path)) throw Error();
    const body = await readFile(path);
    res.writeHead(200, {'Content-Type': mime, 'X-Content-Type-Options':'nosniff'}).end(body);
  } catch {
    res.writeHead(404).end('404');
  }
}).listen(8080,'127.0.0.1',()=>console.log('http://127.0.0.1:8080'));
