const http = require('node:http'); const fs=require('node:fs'); const path=require('node:path');
const routes=require('./src/routes');
const PUBLIC=path.join(__dirname,'public');
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
function createServer(){return http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname.startsWith('/api/')){let raw='';req.on('data',chunk=>{raw+=chunk;if(raw.length>1e6){res.writeHead(413);res.end('Payload too large');req.destroy();}});req.on('end',()=>{let body={};try{body=raw?JSON.parse(raw):{};}catch{res.writeHead(400,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:'Request body must be valid JSON.'}));}try{const handled=routes(req,res,url,body);if(!handled&&!res.writableEnded){res.writeHead(404,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'API route not found.'}));}}catch(err){console.error(err);if(!res.writableEnded){res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Internal server error.'}));}}});return;}
  const requested=url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname);const file=path.resolve(PUBLIC,'.'+requested);if(!file.startsWith(PUBLIC+path.sep)&&file!==path.join(PUBLIC,'index.html')){res.writeHead(403);return res.end('Forbidden');}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found');}res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'});res.end(data);});
});}
if(require.main===module){const port=Number(process.env.PORT)||3003;createServer().listen(port,()=>console.log("PaySure running at http://localhost:3003"));}
module.exports={createServer};
