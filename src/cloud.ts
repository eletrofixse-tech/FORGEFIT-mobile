import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, Session, SupabaseClient } from '@supabase/supabase-js';
import { AppState } from './domain';

const url=process.env.EXPO_PUBLIC_SUPABASE_URL||'';
const anon=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||'';
export const cloudReady=Boolean(url&&anon);

export const supabase:SupabaseClient|null=cloudReady?createClient(url,anon,{
  auth:{storage:AsyncStorage,autoRefreshToken:true,persistSession:true,detectSessionInUrl:false}
}):null;

export async function currentSession():Promise<Session|null>{if(!supabase)return null;const {data}=await supabase.auth.getSession();return data.session}
export async function signUp(email:string,password:string){if(!supabase)throw new Error('Supabase ainda não configurado.');const {data,error}=await supabase.auth.signUp({email,password});if(error)throw error;return data.session}
export async function signIn(email:string,password:string){if(!supabase)throw new Error('Supabase ainda não configurado.');const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;return data.session}
export async function signOut(){if(!supabase)return;const {error}=await supabase.auth.signOut();if(error)throw error}

export async function pushState(state:AppState){
  if(!supabase)throw new Error('Supabase não configurado.');
  const session=await currentSession();if(!session)throw new Error('Faça login para sincronizar.');
  const {error}=await supabase.from('forgefit_state').upsert({user_id:session.user.id,payload:state,updated_at:new Date().toISOString()},{onConflict:'user_id'});
  if(error)throw error;
}

export async function pullState():Promise<AppState|null>{
  if(!supabase)throw new Error('Supabase não configurado.');
  const session=await currentSession();if(!session)throw new Error('Faça login para sincronizar.');
  const {data,error}=await supabase.from('forgefit_state').select('payload').eq('user_id',session.user.id).maybeSingle();
  if(error)throw error;return (data?.payload as AppState)||null;
}

export async function syncState(local:AppState):Promise<{state:AppState;direction:'push'|'pull'}>{
  const remote=await pullState();
  if(!remote){await pushState(local);return {state:{...local,lastSyncAt:Date.now()},direction:'push'}}
  const localTs=local.lastSyncAt||0;
  const remoteTs=remote.lastSyncAt||0;
  if(remoteTs>localTs)return {state:{...remote,lastSyncAt:Date.now()},direction:'pull'};
  const next={...local,lastSyncAt:Date.now()};await pushState(next);return {state:next,direction:'push'};
}
