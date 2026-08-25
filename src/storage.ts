import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, DEFAULT_STATE, SCHEMA_VERSION } from './domain';

const STATE_KEY='forgefit:stable:state';
const LEGACY={sessions:'forgefit:v20:sessions',runs:'forgefit:v20:runs',profile:'forgefit:v20:profile',goals:'forgefit:v20:goals',body:'forgefit:v20:body'};

function safe<T>(raw:string|null,fallback:T):T{try{return raw?JSON.parse(raw):fallback}catch{return fallback}}

export async function loadState():Promise<AppState>{
  const current=safe<any>(await AsyncStorage.getItem(STATE_KEY),null);
  if(current)return migrate(current);
  const [sessionsRaw,runsRaw,profileRaw,goalsRaw,bodyRaw]=await Promise.all([
    AsyncStorage.getItem(LEGACY.sessions),AsyncStorage.getItem(LEGACY.runs),AsyncStorage.getItem(LEGACY.profile),AsyncStorage.getItem(LEGACY.goals),AsyncStorage.getItem(LEGACY.body)
  ]);
  const legacySessions=safe<any[]>(sessionsRaw,[]);
  const legacyRuns=safe<any[]>(runsRaw,[]);
  const legacyBody=safe<any[]>(bodyRaw,[]);
  const legacyGoals=safe<any>(goalsRaw,{});
  const legacyProfile=safe<any>(profileRaw,{});
  const imported:AppState={
    ...DEFAULT_STATE,
    workoutSessions:legacySessions.map((s:any)=>({
      id:String(s.id||`legacy-w-${s.timestamp||Date.now()}`),workoutId:String(s.day||'legacy'),workoutName:String(s.name||'Treino importado'),
      startedAt:Number(s.timestamp||Date.now())-Number(s.durationSec||0)*1000,finishedAt:Number(s.timestamp||Date.now()),volume:Number(s.volume||0),
      logs:(s.exercises||[]).map((e:any)=>({exerciseId:String(e.id||'legacy'),sets:(e.sets||[]).map((x:any)=>({weight:Number(String(x.weight||0).replace(',','.'))||0,reps:Number(x.reps||0),rir:Number(x.rir||0),done:Boolean(x.done)}))}))
    })),
    runs:legacyRuns.map((r:any)=>({id:String(r.id||`legacy-r-${r.timestamp||Date.now()}`),sport:r.sport||'Corrida',startedAt:Number(r.timestamp||Date.now())-Number(r.durationSec||0)*1000,finishedAt:Number(r.timestamp||Date.now()),distanceKm:Number(r.distanceKm||0),durationSec:Number(r.durationSec||0),paceSec:Number(r.paceSec||0),splits:r.splits||[],route:(r.route||[]).map((p:any)=>({...p,timestamp:Number(p.timestamp||r.timestamp||Date.now())})),avgHr:r.avgHr,maxHr:r.maxHr,watchName:r.watchName})),
    measurements:legacyBody.map((b:any)=>({id:`legacy-m-${b.timestamp||Date.now()}`,timestamp:Number(b.timestamp||Date.now()),weight:Number(b.profile?.weight||0)||undefined,bodyFat:Number(b.profile?.bodyFat||0)||undefined,waist:Number(b.profile?.waist||0)||undefined,chest:Number(b.profile?.chest||0)||undefined,arm:Number(b.profile?.arm||0)||undefined,thigh:Number(b.profile?.thigh||0)||undefined})),
    goals:{strengthPerWeek:Number(legacyGoals.strength||3),runsPerWeek:Number(legacyGoals.runs||3),kmPerWeek:Number(legacyGoals.km||20)},
  };
  if(!imported.measurements.length&&legacyProfile.weight){imported.measurements=[{id:`legacy-m-${Date.now()}`,timestamp:Date.now(),weight:Number(legacyProfile.weight)||undefined,bodyFat:Number(legacyProfile.bodyFat)||undefined,waist:Number(legacyProfile.waist)||undefined,chest:Number(legacyProfile.chest)||undefined,arm:Number(legacyProfile.arm)||undefined,thigh:Number(legacyProfile.thigh)||undefined}]}
  await saveState(imported);
  return imported;
}

function migrate(raw:any):AppState{
  const next:AppState={...DEFAULT_STATE,...raw,schemaVersion:SCHEMA_VERSION};
  next.customWorkouts=Array.isArray(raw.customWorkouts)?raw.customWorkouts:[];
  next.workoutSessions=Array.isArray(raw.workoutSessions)?raw.workoutSessions:[];
  next.runs=Array.isArray(raw.runs)?raw.runs:[];
  next.measurements=Array.isArray(raw.measurements)?raw.measurements:[];
  next.goals={...DEFAULT_STATE.goals,...(raw.goals||{})};
  next.settings={...DEFAULT_STATE.settings,...(raw.settings||{})};
  return next;
}

export async function saveState(state:AppState){await AsyncStorage.setItem(STATE_KEY,JSON.stringify({...state,schemaVersion:SCHEMA_VERSION}));}
export async function clearLocalState(){await AsyncStorage.removeItem(STATE_KEY);}
export function stateKey(){return STATE_KEY;}
