const API='https://api.beratech.loc.cc';
module.exports=async(req,res)=>{
 const path=String(req.query.path||'');
 if(!/^\/api\/sports(\/|\?|$)/.test(path)||path.includes('..'))return res.status(400).json({error:'Path not allowed'});
 const key=String(process.env.BERA_API_KEY||process.env.BERA_TEST_KEY||'').trim();
 if(!key)return res.status(503).json({error:'Premium key not configured on server'});
 try{
  const r=await fetch(API+path,{headers:{accept:'application/json','x-api-key':key},signal:AbortSignal.timeout(30000)});
  const text=await r.text();
  res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','private, no-store');
  ['x-ratelimit-limit','x-ratelimit-remaining','x-bera-plan'].forEach(h=>{const v=r.headers.get(h);if(v)res.setHeader(h,v)});
  return res.status(r.status).send(text);
 }catch(e){return res.status(502).json({error:'Bera Sports API unreachable',detail:e.message})}
};
