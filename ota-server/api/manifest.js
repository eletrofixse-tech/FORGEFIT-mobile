const FormData=require('form-data');
const catalog=require('../update.json');

function noUpdate(res,protocol){
  if(protocol<1){res.status(204).end();return;}
  const form=new FormData();
  form.append('directive',JSON.stringify({type:'noUpdateAvailable'}),{contentType:'application/json',header:{'content-type':'application/json; charset=utf-8'}});
  res.statusCode=200;
  res.setHeader('expo-protocol-version','1');
  res.setHeader('expo-sfv-version','0');
  res.setHeader('cache-control','private, max-age=0');
  res.setHeader('content-type',`multipart/mixed; boundary=${form.getBoundary()}`);
  res.end(form.getBuffer());
}

module.exports=async function handler(req,res){
  if(req.method!=='GET'){res.status(405).json({error:'Expected GET'});return;}
  const protocol=Number(req.headers['expo-protocol-version']||1);
  const platform=String(req.headers['expo-platform']||req.query.platform||'');
  const runtimeVersion=String(req.headers['expo-runtime-version']||req.query['runtime-version']||'');
  const channel=String(req.headers['expo-channel-name']||'production');
  if(!['android','ios'].includes(platform)){res.status(400).json({error:'Unsupported platform'});return;}
  if(!runtimeVersion){res.status(400).json({error:'Missing runtimeVersion'});return;}
  const updates=Array.isArray(catalog.updates)?catalog.updates:[];
  const update=updates.find(x=>x.runtimeVersion===runtimeVersion&&x.platform===platform&&(!x.channel||x.channel===channel));
  if(!update){noUpdate(res,protocol);return;}
  if(req.headers['expo-current-update-id']===update.manifest.id){noUpdate(res,protocol);return;}
  const form=new FormData();
  form.append('manifest',JSON.stringify(update.manifest),{contentType:'application/json',header:{'content-type':'application/json; charset=utf-8'}});
  form.append('extensions',JSON.stringify({assetRequestHeaders:{}}),{contentType:'application/json'});
  res.statusCode=200;
  res.setHeader('expo-protocol-version',String(Math.max(1,protocol)));
  res.setHeader('expo-sfv-version','0');
  res.setHeader('cache-control','private, max-age=0');
  res.setHeader('content-type',`multipart/mixed; boundary=${form.getBoundary()}`);
  res.end(form.getBuffer());
};
