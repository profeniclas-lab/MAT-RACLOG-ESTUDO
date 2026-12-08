import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,questionById,baseAuthorialQuestionsForModule as authorialQuestionsForModule} from '../js/data/questions.js';
import {QUESTION_REVISIONS_E05} from '../js/data/question-versions-e05.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession,answerExercise,assessExercise} from '../js/features/exercises.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY} from '../js/core/app-identity.js';
import {planProgressReset} from '../js/core/reset-progress.js';
const read=n=>JSON.parse(readFileSync(new URL('../docs/'+n,import.meta.url),'utf8'));
const e04=read('FASE_E04_INVENTARIO_MERITO.json'),e05=read('FASE_E05_INVENTARIO_MERITO.json');
const revised=e05.itens.filter(x=>x.versao_e05);
const activeIDs=new Set(ACTIVE_AUTHORIAL_QUESTIONS.map(x=>x.id));
test('E05: resolve exatamente os 442 pendentes e reconfere as 44 versões E04',()=>{
 const target=e04.itens.filter(x=>x.verificacao_ativa==='pendente'||x.versao_e04).map(x=>x.id_ativo).sort();
 assert.equal(target.length,486);
 assert.deepEqual(e05.itens.filter(x=>x.e05).map(x=>x.id_base_e04).sort(),target);
 assert.equal(e05.itens.filter(x=>!x.e05).length,274);
});
test('E05: inventário cobre cada posição ativa sem duplicação e preserva a evidência',()=>{
 assert.equal(e05.itens.length,760);
 assert.deepEqual(new Set(e05.itens.map(x=>x.id_ativo)),activeIDs);
 for(const r of e05.itens){
  const q=questionById(r.id_ativo);
  assert.equal(q.answer,r.gabarito_ativo.indice); assert.equal(q.options[q.answer],r.gabarito_ativo.resposta);
  if(r.e05){
   const p=questionById(r.id_base_e04);
   assert.equal(p.answer,r.e05.indice_resolvido,p.id);
   assert.equal(p.options[p.answer],r.e05.resposta_resolvida,p.id);
   assert.ok(r.e05.fundamento.length>3,p.id);
  }else assert.ok(r.resolucao_anterior&&r.referencia);
  if(r.versao_e05){assert.equal(q.answer,r.versao_e05.indice_resolvido);assert.equal(q.options[q.answer],r.versao_e05.resposta_resolvida);}
 }
});
test('E05: nove novas versões, 813 IDs únicos, originais e E04 intactos',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(ALL_AUTHORIAL_VERSIONS.length,813);
 assert.equal(new Set(ALL_AUTHORIAL_VERSIONS.map(q=>q.id)).size,813);
 assert.equal(revised.length,9);
 assert.deepEqual(new Set(revised.map(r=>r.id_base_e04)),new Set(Object.keys(QUESTION_REVISIONS_E05)));
 for(const r of revised){
  const original=QUESTIONS.find(x=>x.id===r.id_original);
  const p=questionById(r.id_base_e04),v=questionById(r.id_ativo);
  assert.equal(p,original);assert.equal(v.previousId,p.id);assert.equal(v.version,2);assert.equal(v.answer,p.answer);
  assert.ok(!activeIDs.has(p.id));assert.ok(activeIDs.has(v.id));
  for(const field of ['moduleId','subtopicId','type','difficulty'])assert.equal(v[field],p[field]);
  assert.equal(new Set(v.options).size,4);assert.equal(v.optionComments.length,4);
 }
 for(const r of e04.itens.filter(x=>x.versao_e04)){assert.ok(activeIDs.has(r.id_ativo));}
});
test('E05: alternativas simbólicas têm quatro tabelas verdade diferentes',()=>{
 const valuations=[[false,false],[false,true],[true,false],[true,true]];
 const cases={
  'Q-RAC-01-004-02-V2':[(p,q)=>!(p&&q),(p,q)=>!p&&q,(p,q)=>p&&!q,(p,q)=>!p||q],
  'Q-RAC-01-005-02-V2':[(p,q)=>!p||!q,(p,q)=>!p&&!q,(p,q)=>!p&&q,(p,q)=>p||q],
  'Q-RAC-04-004-03-V2':[(p,q)=>p===q,(p,q)=>p!==q,(p,q)=>p||q,(p,q)=>p&&q],
 };
 for(const [id,fn] of Object.entries(cases)){
  const q=questionById(id),m=fn.map(f=>valuations.map(pair=>+f(...pair)).join(''));
  assert.equal(new Set(m).size,4);assert.equal(m[q.answer],id.includes('004-02')?'0100':id.includes('005-02')?'1000':'0110');
 }
 assert.deepEqual(questionById('Q-RAC-01-004-02-V2').options,['¬(p∧q)','¬p∧q','p∧¬q','¬p∨q']);
 assert.deepEqual(questionById('Q-RAC-01-005-02-V2').options,['¬p∨¬q','¬p∧¬q','¬p∧q','p∨q']);
 assert.deepEqual(questionById('Q-RAC-04-004-03-V2').options,['(p∧q)∨(¬p∧¬q)','(p∧¬q)∨(¬p∧q)','p∨q','p∧q']);
});
test('E05: cadeia de implicações resolve ambiguidade e exclui tautologia do distrator',()=>{
 const models=[];
 for(const c of [false,true])for(const e of [false,true])for(const p of [false,true])for(const pending of [false,true])
  if((!c||e)&&(!e||p))models.push({c,e,p,pending});
 const guaranteed=pred=>models.every(x=>!pred(x)||x.p);
 assert.deepEqual([x=>x.c,x=>!x.e,x=>!x.c,x=>x.pending].map(guaranteed),[true,false,false,false]);
 assert.ok(guaranteed(x=>x.p));
 assert.deepEqual(questionById('Q-RAC-13-002-02-V2').options,['conferida','não encaminhada','não conferida','pendente']);
});
test('E05: novos enunciados de geometria, contagem e deslocamento mantêm resultados',()=>{
 const letters=['A','B','C'];let count=0;
 for(const a of letters)for(const b of letters)if(a!==b)for(let i=0;i<=4;i++)count++;
 const checks=[['Q-MAT-19-001-04-V2',2],['Q-MAT-24-001-03-V2',2],['Q-RAC-09-003-04-V2',3],['Q-RAC-14-003-03-V2',0]];
 assert.equal(180-58,122);assert.equal(90-58,32);assert.equal(count,30);
 assert.deepEqual([2,0-1],[2,-1]);assert.equal(2+1,3);
 assert.deepEqual([2,3-1],[2,2]);assert.equal(2+3+1,6);
 for(const [id,index] of checks)assert.equal(questionById(id).answer,index);
});
test('E05: retomada de questões antigas e novas preserva históricos separados e backup',()=>{
 const old='Q-RAC-13-002-02',next=old+'-V2',s=createInitialState(),m='RAC-13';
 s.progress.exercises[m]={ids:[old],optionOrders:{[old]:[0,1,2,3]},answers:{},assessments:{},cursor:0};
 assert.ok(answerExercise(s,m,old,0));assert.ok(assessExercise(s,m,old,'seguro'));
 assert.ok(createExerciseSession(s,m));assert.ok(!s.progress.exercises[m].ids.includes(old));
 assert.ok(authorialQuestionsForModule(m).some(q=>q.id===next));
 s.progress.exercises[m]={ids:[next],optionOrders:{[next]:[0,1,2,3]},answers:{},assessments:{},cursor:0};
 assert.ok(answerExercise(s,m,next,0));assert.ok(assessExercise(s,m,next,'seguro'));
 assert.equal(s.progress.questionHistory[old].correct,true);assert.equal(s.progress.questionHistory[next].correct,true);
 assert.ok(inspectProgressIdentity(s).ok);
 assert.ok(validateProgressBackup({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s}).valid);
 const reset=planProgressReset(s,'modulo',m);assert.ok(reset.ok);assert.ok(!reset.state.progress.questionHistory[old]);assert.ok(!reset.state.progress.questionHistory[next]);
});
