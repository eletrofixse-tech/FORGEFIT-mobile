import { useEffect, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import { BleManager, Device, Subscription } from 'react-native-ble-plx';
import { decode as b64decode } from 'base-64';

const HR_SERVICE='0000180d-0000-1000-8000-00805f9b34fb';
const HR_CHAR='00002a37-0000-1000-8000-00805f9b34fb';
const BATT_SERVICE='0000180f-0000-1000-8000-00805f9b34fb';
const BATT_CHAR='00002a19-0000-1000-8000-00805f9b34fb';

export type BettdowDevice={id:string;name:string;rssi?:number|null};
export type BettdowState={scanning:boolean;connected:boolean;deviceName:string;deviceId:string;heartRate:number|null;battery:number|null;devices:BettdowDevice[];services:string[];characteristics:string[];error:string;standardHr:boolean};

async function askPermissions(){
  if(Platform.OS!=='android')return true;
  const api=Number(Platform.Version);
  if(api>=31){
    const out=await PermissionsAndroid.requestMultiple([PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION]);
    return Object.values(out as Record<string,string>).every(v=>v===PermissionsAndroid.RESULTS.GRANTED);
  }
  return (await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION))===PermissionsAndroid.RESULTS.GRANTED;
}
function parseHr(value:string){try{const raw=b64decode(value);const b=Array.from(raw).map(c=>c.charCodeAt(0));if(b.length<2)return null;return (b[0]&1)?((b[2]<<8)|b[1]):b[1]}catch{return null}}
function parseByte(value:string){try{return b64decode(value).charCodeAt(0)}catch{return null}}

export function useBettdow(){
  const manager=useRef<BleManager|null>(null);const hrSub=useRef<Subscription|null>(null);const scanTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const[state,setState]=useState<BettdowState>({scanning:false,connected:false,deviceName:'',deviceId:'',heartRate:null,battery:null,devices:[],services:[],characteristics:[],error:'',standardHr:false});
  useEffect(()=>{manager.current=new BleManager();return()=>{hrSub.current?.remove();if(scanTimer.current)clearTimeout(scanTimer.current);manager.current?.stopDeviceScan();manager.current?.destroy();manager.current=null}},[]);
  const scan=async()=>{const ok=await askPermissions();if(!ok){setState(s=>({...s,error:'Permissões de Bluetooth/localização negadas.'}));return}const m=manager.current;if(!m)return;setState(s=>({...s,scanning:true,devices:[],error:''}));const found:Record<string,BettdowDevice>={};m.startDeviceScan(null,{allowDuplicates:false},(err,d)=>{if(err){setState(s=>({...s,scanning:false,error:err.message}));return}if(!d)return;const name=(d.name||d.localName||'Dispositivo BLE').trim();if(!name)return;found[d.id]={id:d.id,name,rssi:d.rssi};const arr=Object.values(found).sort((a,b)=>{const aa=/FB051|BETTDOW|DA\s?FIT/i.test(a.name)?1:0,bb=/FB051|BETTDOW|DA\s?FIT/i.test(b.name)?1:0;return bb-aa+(Number(b.rssi||-999)-Number(a.rssi||-999))/1000}).slice(0,15);setState(s=>({...s,devices:arr}))});if(scanTimer.current)clearTimeout(scanTimer.current);scanTimer.current=setTimeout(()=>{m.stopDeviceScan();setState(s=>({...s,scanning:false}))},12000)};
  const connect=async(id:string)=>{const m=manager.current;if(!m)return;try{m.stopDeviceScan();setState(s=>({...s,scanning:false,error:'',heartRate:null,battery:null,services:[],characteristics:[],standardHr:false}));let d:Device=await m.connectToDevice(id,{timeout:12000});d=await d.discoverAllServicesAndCharacteristics();const sv=await d.services();const serviceIds=sv.map(x=>x.uuid);const chars:string[]=[];for(const service of sv){try{const cs=await d.characteristicsForService(service.uuid);cs.forEach(c=>chars.push(`${service.uuid} :: ${c.uuid} :: R${c.isReadable?1:0} W${c.isWritableWithResponse||c.isWritableWithoutResponse?1:0} N${c.isNotifiable?1:0}`))}catch{}}setState(s=>({...s,connected:true,deviceName:d.name||d.localName||'Bettdow FB051',deviceId:d.id,services:serviceIds,characteristics:chars}));const hr=sv.find(x=>x.uuid.toLowerCase()===HR_SERVICE||x.uuid.toLowerCase().includes('180d'));if(hr){const cs=await d.characteristicsForService(hr.uuid);const c=cs.find(x=>x.uuid.toLowerCase()===HR_CHAR||x.uuid.toLowerCase().includes('2a37'));if(c){hrSub.current?.remove();hrSub.current=d.monitorCharacteristicForService(hr.uuid,c.uuid,(e,ch)=>{if(!e&&ch?.value){const v=parseHr(ch.value);if(v&&v>25&&v<240)setState(s=>({...s,heartRate:v,standardHr:true}))}});setState(s=>({...s,standardHr:true}))}}const bs=sv.find(x=>x.uuid.toLowerCase()===BATT_SERVICE||x.uuid.toLowerCase().includes('180f'));if(bs){const cs=await d.characteristicsForService(bs.uuid);const c=cs.find(x=>x.uuid.toLowerCase()===BATT_CHAR||x.uuid.toLowerCase().includes('2a19'));if(c){const r=await d.readCharacteristicForService(bs.uuid,c.uuid);if(r.value){const v=parseByte(r.value);if(v!==null)setState(s=>({...s,battery:v}))}}}d.onDisconnected(()=>setState(s=>({...s,connected:false,heartRate:null,battery:null,standardHr:false})))}catch(e:any){setState(s=>({...s,connected:false,error:e?.message||'Não foi possível conectar ao relógio.'}))}};
  const disconnect=async()=>{try{hrSub.current?.remove();hrSub.current=null;const id=state.deviceId;if(id&&manager.current)await manager.current.cancelDeviceConnection(id)}catch{}setState(s=>({...s,connected:false,heartRate:null,battery:null,standardHr:false}))};
  return {state,scan,connect,disconnect};
}
