import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const root=fileURLToPath(new URL('../dist/',import.meta.url));
const mime={'.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf'};
export function makeServer() {
  return createServer(async (req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost');
      const pathname=decodeURIComponent(url.pathname);
      const prefix='/neutral-atom-kb'; // exercise GitHub project-site relative URLs
      const rel=pathname===prefix ? '/' : pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname;
      const base=resolve(root), file=resolve(base,`.${rel.endsWith('/')?`${rel}index.html`:rel}`);
      if (!file.startsWith(base+sep)) {res.writeHead(403).end();return;}
      const body=await readFile(file);
      res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream'}).end(body);
    } catch {res.writeHead(404).end('Not found');}
  });
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const port=Number(process.env.PORT??4173);
  makeServer().listen(port,'127.0.0.1',()=>console.log(`Preview: http://127.0.0.1:${port}/neutral-atom-kb/`));
}
