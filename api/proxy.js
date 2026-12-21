const API='https://api.beratech.loc.cc';
module.exports=async(req,res)=>{
 let path=String(req.query.path||''); if(path==='/api/sports')path='/api/sports/';
 if(!/^\/api\/sports(\/|\?|$)/.test(path)||path.includes('..'))return res.status(400).json({error:'Path not allowed'});
 const key=String(process.env.BERA_API_KEY||'').trim();
 try{
  const url=key?API+path:'https://beratech.loc.cc/api/tryit?path='+encodeURIComponent(path);
  const r=await fetch(url,{headers:{accept:'application/json',...(key?{'x-api-key':key}:{})},signal:AbortSignal.timeout(30000)});
  const text=await r.text();
  res.setHeader('Content-Type','application/json');
  const live=/\/live|streams/.test(path);
  res.setHeader('Cache-Control',r.ok?`public, s-maxage=${live?20:120}, stale-while-revalidate=300`:'no-store');
  res.setHeader('x-bera-key-mode',key?'premium':'test-fallback');
  return res.status(r.status).send(text);
 }catch(e){return res.status(502).json({error:'Bera Sports API unreachable',detail:e.message})}
};
