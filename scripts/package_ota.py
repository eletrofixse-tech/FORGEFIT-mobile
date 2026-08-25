from pathlib import Path
import base64, hashlib, json, mimetypes, os, uuid
from datetime import datetime, timezone

DIST=Path(os.environ.get('OTA_DIST','dist-update'))
SERVER=Path(os.environ.get('OTA_SERVER','ota-server'))
BASE=os.environ.get('OTA_BASE_URL','https://forgefit-ota-eletrofixse-3219.vercel.app')
RUNTIME=os.environ.get('FORGEFIT_RUNTIME_VERSION','forgefit-2.3-stable-1')
PLATFORM='android'

def read_json(p): return json.loads(Path(p).read_text())
def hash_info(data:bytes):
    digest=hashlib.sha256(data).digest()
    return base64.urlsafe_b64encode(digest).decode().rstrip('='),hashlib.sha256(data).hexdigest(),str(uuid.UUID(bytes=digest[:16]))
def mime(path): return mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
def add_asset(path,store,is_launch=False):
    p=DIST/path;data=p.read_bytes();h,key,_=hash_info(data);ext=p.suffix or ('.bundle' if is_launch else '')
    store[key]={'contentType':'application/javascript' if is_launch else mime(p),'data':base64.b64encode(data).decode()}
    return {'hash':h,'key':key,'contentType':store[key]['contentType'],'fileExtension':ext,'url':f'{BASE}/api/asset?key={key}'}

meta=read_json(DIST/'metadata.json')
app=read_json('app.json')['expo']
fm=meta.get('fileMetadata',{}).get(PLATFORM)
if not fm: raise SystemExit('metadata.json sem fileMetadata.android')
assets={}
launch=add_asset(Path(fm['bundle']),assets,True)
out=[]
for item in fm.get('assets',[]):
    path=Path(item['path'] if isinstance(item,dict) else item)
    out.append(add_asset(path,assets,False))
manifest_seed=(launch['hash']+'|'+RUNTIME+'|'+datetime.now(timezone.utc).isoformat()).encode()
_,_,update_id=hash_info(manifest_seed)
manifest={'id':update_id,'createdAt':datetime.now(timezone.utc).isoformat().replace('+00:00','Z'),'runtimeVersion':RUNTIME,'assets':out,'launchAsset':launch,'metadata':{},'extra':{'expoClient':app}}
SERVER.mkdir(parents=True,exist_ok=True)
(SERVER/'assets.json').write_text(json.dumps(assets,separators=(',',':')))
(SERVER/'update.json').write_text(json.dumps({'updates':[{'runtimeVersion':RUNTIME,'platform':PLATFORM,'channel':'production','manifest':manifest}]},separators=(',',':')))
print(f'OTA packaged: {update_id} | {len(out)} assets + launch bundle')
