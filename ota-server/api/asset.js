const assets=require('../assets.json');

module.exports=async function handler(req,res){
  if(req.method!=='GET'){res.status(405).json({error:'Expected GET'});return;}
  const key=String(req.query.key||'');
  const asset=assets[key];
  if(!asset){res.status(404).json({error:'Asset not found'});return;}
  res.setHeader('content-type',asset.contentType||'application/octet-stream');
  res.setHeader('cache-control','public, max-age=31536000, immutable');
  res.status(200).end(Buffer.from(asset.data,'base64'));
};
