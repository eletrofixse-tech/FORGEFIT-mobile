module.exports=async function handler(req,res){
  if(req.method!=='POST'){res.status(405).json({error:'Expected POST'});return;}
  const b=req.body||{};
  const safe={
    app:String(b.app||'FORGEFIT').slice(0,32),
    version:String(b.version||'').slice(0,32),
    platform:String(b.platform||'').slice(0,24),
    platformVersion:String(b.platformVersion||'').slice(0,32),
    timestamp:String(b.timestamp||new Date().toISOString()).slice(0,40),
    type:['crash','error','diagnostic'].includes(b.type)?b.type:'error',
    message:String(b.message||'').slice(0,1200),
    stack:String(b.stack||'').slice(0,8000),
    context:b.context&&typeof b.context==='object'?Object.fromEntries(Object.entries(b.context).slice(0,20).map(([k,v])=>[String(k).slice(0,50),String(v).slice(0,300)])):{}
  };
  console.error('FORGEFIT_TELEMETRY',JSON.stringify(safe));
  res.status(202).json({accepted:true});
};
