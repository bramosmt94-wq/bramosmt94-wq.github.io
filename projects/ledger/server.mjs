import http from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createLedger, LedgerError } from './ledger.mjs';
const page=readFileSync(new URL('./index.html',import.meta.url));
export function createServer(ledger) {
  const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
  return http.createServer(async(req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost'), route=req.method+' '+url.pathname;
      if(route==='GET /'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'});return res.end(page);}
      if(route==='GET /api/accounts')return json(res,200,ledger.accounts());
      if(route==='GET /api/transfers')return json(res,200,ledger.history());
      if(route==='POST /api/transfers'){
        if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return json(res,415,{error:'Use application/json'});
        let parts=[],size=0;
        for await(const part of req){size+=part.length;if(size>8192){json(res,413,{error:'Request too large'});return;}parts.push(part);}
        let input;try{input=JSON.parse(Buffer.concat(parts).toString('utf8'));}catch{return json(res,400,{error:'Invalid JSON'});}
        const result=ledger.transfer(input);return json(res,result.replayed?200:201,result);
      }
      return json(res,404,{error:'Route not found'});
    }catch(err){if(!res.headersSent)json(res,err instanceof LedgerError?err.status:500,{error:err instanceof LedgerError?err.message:'Internal server error'});else res.end();}
  });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const ledger=createLedger(process.env.LEDGER_DB||'ledger.sqlite');
  const server=createServer(ledger);
  server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>console.log('LedgerLab listening at '+JSON.stringify(server.address())));
  process.on('SIGTERM',()=>server.close(()=>ledger.close()));
}
