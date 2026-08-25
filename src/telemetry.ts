import { Platform } from 'react-native';

const endpoint='https://forgefit-ota-eletrofixse-3219.vercel.app/api/telemetry';

export type TelemetryEvent={type:'crash'|'error'|'diagnostic';message:string;stack?:string;context?:Record<string,string|number|boolean|null>};

export async function sendTelemetry(event:TelemetryEvent,enabled=true){
  if(!enabled)return;
  try{
    await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
      app:'FORGEFIT',version:'2.3.0',platform:Platform.OS,platformVersion:String(Platform.Version),timestamp:new Date().toISOString(),...event
    })});
  }catch{}
}

export function installGlobalErrorHandler(enabled:()=>boolean){
  const g:any=globalThis as any;
  const errorUtils=g.ErrorUtils;
  if(!errorUtils?.getGlobalHandler||!errorUtils?.setGlobalHandler)return;
  const previous=errorUtils.getGlobalHandler();
  errorUtils.setGlobalHandler((error:Error,isFatal:boolean)=>{
    sendTelemetry({type:isFatal?'crash':'error',message:error?.message||'Erro desconhecido',stack:error?.stack},enabled());
    if(previous)previous(error,isFatal);
  });
}
