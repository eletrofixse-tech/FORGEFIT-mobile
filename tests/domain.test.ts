import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_STATE, forgeScore, generateWorkout, kmBetween, pace } from '../src/domain';

test('pace calcula segundos por km',()=>{assert.equal(pace(5,1500),300)});
test('distância haversine é positiva',()=>{const d=kmBetween({latitude:-15.793889,longitude:-47.882778,timestamp:0},{latitude:-15.794889,longitude:-47.882778,timestamp:1});assert.ok(d>0.09&&d<0.13)});
test('gerador respeita treino em casa',()=>{const p=generateWorkout({name:'Casa',place:'Casa',goal:'Condicionamento',level:'Iniciante',equipment:['Peso corporal']});assert.ok(p.exercises.length>=4);assert.equal(p.place,'Casa')});
test('forge score fica entre 0 e 1000',()=>{const s=forgeScore(DEFAULT_STATE);assert.ok(s>=0&&s<=1000)});
