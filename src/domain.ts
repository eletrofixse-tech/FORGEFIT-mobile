export type Place='Academia'|'Casa';
export type Goal='Hipertrofia'|'Força'|'Condicionamento'|'Emagrecimento';
export type Level='Iniciante'|'Intermediário'|'Avançado';
export type Sport='Corrida'|'Caminhada'|'Ciclismo'|'Trilha'|'Tiros 400 m'|'Corrida indoor';

export type Exercise={
  id:string; name:string; group:string; places:Place[]; equipment:string[];
  defaultSets:number; defaultReps:number; restSec:number;
};
export type WorkoutExercise={exerciseId:string;sets:number;reps:number;restSec:number};
export type WorkoutPlan={id:string;name:string;place:Place;goal:Goal;level:Level;equipment:string[];exercises:WorkoutExercise[];createdAt:number};
export type SetLog={weight:number;reps:number;rir:number;done:boolean};
export type ExerciseLog={exerciseId:string;sets:SetLog[]};
export type WorkoutSession={id:string;workoutId:string;workoutName:string;startedAt:number;finishedAt:number;volume:number;logs:ExerciseLog[]};
export type RoutePoint={latitude:number;longitude:number;timestamp:number};
export type RunSession={id:string;sport:Sport;startedAt:number;finishedAt:number;distanceKm:number;durationSec:number;paceSec:number;splits:number[];route:RoutePoint[];avgHr?:number;maxHr?:number;watchName?:string};
export type Measurement={id:string;timestamp:number;weight?:number;bodyFat?:number;waist?:number;chest?:number;arm?:number;thigh?:number};
export type Goals={strengthPerWeek:number;runsPerWeek:number;kmPerWeek:number};
export type AppSettings={restAuto:boolean;telemetry:boolean;autoOta:boolean};
export type AppState={
  schemaVersion:number;
  customWorkouts:WorkoutPlan[];
  workoutSessions:WorkoutSession[];
  runs:RunSession[];
  measurements:Measurement[];
  goals:Goals;
  settings:AppSettings;
  lastSyncAt?:number;
};

export const SCHEMA_VERSION=3;
export const DEFAULT_STATE:AppState={
  schemaVersion:SCHEMA_VERSION,
  customWorkouts:[],workoutSessions:[],runs:[],measurements:[],
  goals:{strengthPerWeek:3,runsPerWeek:3,kmPerWeek:20},
  settings:{restAuto:true,telemetry:true,autoOta:true},
};

export const EXERCISES:Exercise[]=[
  {id:'squat',name:'Agachamento livre',group:'Pernas',places:['Academia'],equipment:['Barra'],defaultSets:4,defaultReps:8,restSec:120},
  {id:'goblet',name:'Agachamento Goblet',group:'Pernas',places:['Academia','Casa'],equipment:['Halteres'],defaultSets:4,defaultReps:10,restSec:90},
  {id:'body_squat',name:'Agachamento corporal',group:'Pernas',places:['Casa'],equipment:['Peso corporal'],defaultSets:4,defaultReps:15,restSec:60},
  {id:'legpress',name:'Leg press',group:'Pernas',places:['Academia'],equipment:['Máquina'],defaultSets:4,defaultReps:10,restSec:90},
  {id:'lunge',name:'Afundo',group:'Pernas',places:['Academia','Casa'],equipment:['Peso corporal','Halteres'],defaultSets:3,defaultReps:10,restSec:75},
  {id:'rdl',name:'Levantamento romeno',group:'Posteriores',places:['Academia','Casa'],equipment:['Barra','Halteres'],defaultSets:4,defaultReps:8,restSec:120},
  {id:'hipthrust',name:'Elevação pélvica',group:'Glúteos',places:['Academia','Casa'],equipment:['Barra','Peso corporal'],defaultSets:4,defaultReps:12,restSec:90},
  {id:'bench',name:'Supino reto',group:'Peito',places:['Academia'],equipment:['Barra'],defaultSets:4,defaultReps:8,restSec:120},
  {id:'dbbench',name:'Supino com halteres',group:'Peito',places:['Academia','Casa'],equipment:['Halteres'],defaultSets:4,defaultReps:10,restSec:90},
  {id:'pushup',name:'Flexão de braço',group:'Peito',places:['Casa','Academia'],equipment:['Peso corporal'],defaultSets:4,defaultReps:12,restSec:60},
  {id:'row',name:'Remada curvada',group:'Costas',places:['Academia','Casa'],equipment:['Barra','Halteres'],defaultSets:4,defaultReps:10,restSec:90},
  {id:'pulldown',name:'Puxada alta',group:'Costas',places:['Academia'],equipment:['Máquina'],defaultSets:4,defaultReps:10,restSec:90},
  {id:'pullup',name:'Barra fixa',group:'Costas',places:['Academia','Casa'],equipment:['Barra fixa'],defaultSets:4,defaultReps:8,restSec:90},
  {id:'press',name:'Desenvolvimento',group:'Ombros',places:['Academia','Casa'],equipment:['Barra','Halteres'],defaultSets:4,defaultReps:8,restSec:90},
  {id:'lateral',name:'Elevação lateral',group:'Ombros',places:['Academia','Casa'],equipment:['Halteres','Elástico'],defaultSets:3,defaultReps:15,restSec:60},
  {id:'curl',name:'Rosca bíceps',group:'Braços',places:['Academia','Casa'],equipment:['Barra','Halteres','Elástico'],defaultSets:3,defaultReps:12,restSec:60},
  {id:'triceps',name:'Tríceps',group:'Braços',places:['Academia','Casa'],equipment:['Máquina','Halteres','Elástico'],defaultSets:3,defaultReps:12,restSec:60},
  {id:'plank',name:'Prancha',group:'Core',places:['Academia','Casa'],equipment:['Peso corporal'],defaultSets:3,defaultReps:45,restSec:45},
  {id:'crunch',name:'Abdominal',group:'Core',places:['Academia','Casa'],equipment:['Peso corporal'],defaultSets:3,defaultReps:20,restSec:45},
  {id:'burpee',name:'Burpee',group:'Condicionamento',places:['Academia','Casa'],equipment:['Peso corporal'],defaultSets:4,defaultReps:10,restSec:60},
];

export const BASE_WORKOUTS:WorkoutPlan[]=[
  {id:'base-a',name:'Full Body A',place:'Academia',goal:'Força',level:'Intermediário',equipment:['Barra','Máquina'],createdAt:0,exercises:[
    {exerciseId:'squat',sets:4,reps:6,restSec:150},{exerciseId:'bench',sets:4,reps:6,restSec:150},{exerciseId:'row',sets:4,reps:8,restSec:120},{exerciseId:'lateral',sets:3,reps:15,restSec:60},{exerciseId:'plank',sets:3,reps:45,restSec:45}]},
  {id:'base-b',name:'Full Body B',place:'Academia',goal:'Hipertrofia',level:'Intermediário',equipment:['Barra','Halteres','Máquina'],createdAt:0,exercises:[
    {exerciseId:'rdl',sets:4,reps:8,restSec:120},{exerciseId:'press',sets:4,reps:8,restSec:90},{exerciseId:'pulldown',sets:4,reps:10,restSec:90},{exerciseId:'lunge',sets:3,reps:10,restSec:75},{exerciseId:'curl',sets:3,reps:12,restSec:60}]},
  {id:'base-home',name:'Full Body Casa',place:'Casa',goal:'Condicionamento',level:'Iniciante',equipment:['Peso corporal'],createdAt:0,exercises:[
    {exerciseId:'body_squat',sets:4,reps:15,restSec:60},{exerciseId:'pushup',sets:4,reps:10,restSec:60},{exerciseId:'lunge',sets:3,reps:10,restSec:60},{exerciseId:'plank',sets:3,reps:45,restSec:45},{exerciseId:'burpee',sets:3,reps:8,restSec:60}]},
];

export function exById(id:string){return EXERCISES.find(x=>x.id===id);}
export function kmBetween(a:RoutePoint,b:RoutePoint){const R=6371;const dLat=(b.latitude-a.latitude)*Math.PI/180;const dLon=(b.longitude-a.longitude)*Math.PI/180;const la1=a.latitude*Math.PI/180;const la2=b.latitude*Math.PI/180;const h=Math.sin(dLat/2)**2+Math.cos(la1)*Math.cos(la2)*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
export function pace(distanceKm:number,durationSec:number){return distanceKm>0?durationSec/distanceKm:0;}
export function formatDuration(sec:number){const s=Math.max(0,Math.floor(sec));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
export function formatPace(sec:number){if(!sec||!isFinite(sec))return '—';return `${Math.floor(sec/60)}:${String(Math.round(sec%60)).padStart(2,'0')}/km`;}
export function sessionVolume(s:WorkoutSession){return s.logs.reduce((sum,l)=>sum+l.sets.reduce((a,x)=>a+(x.weight||0)*(x.reps||0),0),0);}
export function forgeScore(state:AppState){
  const now=Date.now(),month=30*86400000;
  const ws=state.workoutSessions.filter(x=>x.finishedAt>now-month).length;
  const rs=state.runs.filter(x=>x.finishedAt>now-month);
  const km=rs.reduce((a,x)=>a+x.distanceKm,0);
  const consistency=Math.min(350,ws*22+rs.length*18);
  const endurance=Math.min(300,Math.round(km*8));
  const strength=Math.min(250,state.workoutSessions.slice(0,12).reduce((a,x)=>a+x.volume,0)/500);
  const body=state.measurements.length>=2?100:40;
  return Math.min(1000,Math.round(consistency+endurance+strength+body));
}

export function generateWorkout(input:{name:string;place:Place;goal:Goal;level:Level;equipment:string[]}):WorkoutPlan{
  const allowed=EXERCISES.filter(e=>e.places.includes(input.place)&&e.equipment.some(eq=>input.equipment.includes(eq)||eq==='Peso corporal'));
  const groups=['Pernas','Posteriores','Peito','Costas','Ombros','Braços','Core','Condicionamento'];
  const targetCount=input.level==='Iniciante'?5:input.level==='Intermediário'?6:7;
  const selected:Exercise[]=[];
  for(const g of groups){const e=allowed.find(x=>x.group===g&&!selected.includes(x));if(e)selected.push(e);if(selected.length>=targetCount)break;}
  for(const e of allowed){if(selected.length>=targetCount)break;if(!selected.includes(e))selected.push(e);}
  return {id:`custom-${Date.now()}`,name:input.name||`${input.place} ${input.goal}`,place:input.place,goal:input.goal,level:input.level,equipment:input.equipment,createdAt:Date.now(),exercises:selected.map(e=>({exerciseId:e.id,sets:input.goal==='Força'?Math.max(3,e.defaultSets):e.defaultSets,reps:input.goal==='Força'?Math.min(6,e.defaultReps):input.goal==='Condicionamento'?Math.max(12,e.defaultReps):e.defaultReps,restSec:input.goal==='Força'?Math.max(120,e.restSec):e.restSec}))};
}
