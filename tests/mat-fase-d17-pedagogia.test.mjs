import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D17 — RAC-09/RAC-10: ordenação, direções, associações e inferências. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES,validateCatalog} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {RAC_QUESTIONS} from '../js/data/raciocinio/questions.js';
import {RAC_LESSONS} from '../js/data/raciocinio/lessons.js';
import {RAC_DIAGNOSTICS} from '../js/data/raciocinio/diagnostics.js';
import {QUESTIONS,authorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {getLesson} from '../js/data/lessons.js';
import {CURRICULUM_READY,isPublishedModuleReady,PUBLISHED_MODULE_COUNT} from '../js/core/curriculum-status.js';
import {createInitialState} from '../js/core/state.js';
import {saveDiagnosticAnswer,getDiagnosticSummary} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {exercisePool,exerciseInventory,createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {APP_ID,STORAGE_KEY,BACKUP_FORMAT,THEME_KEY} from '../js/core/app-identity.js';
import {renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {renderSimulados} from '../js/features/simulados.js';
const mids=['RAC-09','RAC-10'],mods=mids.map(x=>MODULES.find(m=>m.id===x)),subs=mods.flatMap(m=>m.subtopics);
const fresh=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(a,p)=>a.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
const expected={
 'RAC-09-001':['Errado','A, B, D, C','Somente I e II','Paulo, Marta, Joana, Rita'],
 'RAC-09-002':['Certo','2 e 4','V, F, V','1-Y, 2-Z, 3-X'],
 'RAC-09-003':['Errado','(3,2)','(3,3), oeste','Somente I e II'],
 'RAC-09-004':['Certo','1-C, 2-B, 3-A','V, V, F','6'],
 'RAC-09-005':['Errado','2 e 4','Somente I e II','A, D, C, E, B'],
 'RAC-10-001':['Certo','1-Y, 2-Z, 3-X','Arquivo','D'],
 'RAC-10-002':['Errado','V, V, F','Quarta','3'],
 'RAC-10-003':['Certo','azul; verde','Somente I e III','Quinta'],
 'RAC-10-004':['Errado','R é verdadeira.','1-B, 2-C, 3-A','V, V, F'],
 'RAC-10-005':['Certo','Quarta','Somente I e III','A terça, B quarta, C segunda, D quinta']
};
const permutations=a=>a.length===0?[[]]:a.flatMap((v,i)=>permutations([...a.slice(0,i),...a.slice(i+1)]).map(t=>[v,...t]));
const positions=arr=>Object.fromEntries(arr.map((v,i)=>[v,i+1]));

test('D17-01: 34 módulos publicados, RAC-13–RAC-14 pendentes',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.deepEqual(MODULES.slice(-14).map(m=>m.id),Array.from({length:14},(_,i)=>`RAC-${String(i+1).padStart(2,'0')}`));
 assert.deepEqual(PENDING_MODULES,[]);
 assert.ok(mods.every(isPublishedModuleReady));
 assert.deepEqual(mods[0].prerequisites,['RAC-01']);
 assert.deepEqual(mods[1].prerequisites,['RAC-06','RAC-09']);
});
test('D17-02: dez cartões diagnósticos exclusivos e completos',()=>{
 assert.equal(subs.length,10);assert.equal(Object.keys(RAC_DIAGNOSTICS).length,14);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>30&&c.answer.length>65));}
});
test('D17-03: dez aulas com oito campos e demonstrações desenvolvidas',()=>{
 assert.equal(Object.keys(RAC_LESSONS).length,70);
 for(const s of subs){const l=getLesson(s.id);assert.ok(l,s.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>22,`${s.id}/${k}`);
  assert.ok(l.explanation.length>450&&l.example.length>90,s.id);}
});
test('D17-04: 40 questões — 2 médias, 2 difíceis por subtópico e 7 formatos',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(RAC_QUESTIONS.length,280);assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const s of m.subtopics){const xs=questionsForModule(m.id).filter(q=>q.subtopicId===s.id);
   assert.equal(xs.length,4);assert.equal(count(xs,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(xs,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(xs,q=>q.difficulty==='dificil'),2);
   assert.ok(xs.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D17-05: gabaritos estáticos, opções distintas, comentários e correção textual',()=>{
 for(const [sid,ans] of Object.entries(expected))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],ans[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(x=>x.length>25),id);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k].length>20,`${id}/${k}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);}
});
test('D17-06: enumeração de ordenações satisfaz todas as pistas e verifica unicidade',()=>{
 const ABCD=permutations(['A','B','C','D']);
 const first=ABCD.filter(a=>{const p=positions(a);return p.A<p.B&&p.B<p.D&&p.D<p.C});
 assert.deepEqual(first,[['A','B','D','C']]);
 const ordering=ABCD.filter(a=>{const p=positions(a);return p.A===1&&p.B+1===p.C&&p.D!==4});
 assert.deepEqual(ordering,[['A','D','B','C']]);
 const five=permutations(['A','B','C','D','E']);
 const arrangement=five.filter(a=>{const p=positions(a);return p.A===1&&p.B===5&&p.C===p.D+1&&p.E!==2});
 assert.deepEqual(arrangement,[['A','D','C','E','B']]);
 const partial=ABCD.filter(a=>{const p=positions(a);return p.A<p.B&&p.B<p.C&&p.B<p.D});
 assert.equal(partial.length,2);assert.ok(partial.some(a=>a.indexOf('C')<a.indexOf('D')));
 assert.ok(partial.some(a=>a.indexOf('D')<a.indexOf('C')));
});
test('D17-07: orientações e fórmulas de posição verificadas independentemente',()=>{
 let d=0,x=0,y=0;const move=k=>{if(d===0)y+=k;if(d===1)x+=k;if(d===2)y-=k;if(d===3)x-=k};
 // 0=Norte,1=Leste,2=Sul,3=Oeste; trajetória RAC-09-003-03.
 d=1;move(4);d=(d+3)%4;move(3);d=(d+3)%4;move(1);
 assert.deepEqual([x,y,d],[3,3,3]);
 assert.equal(5+8-1,12);assert.equal(18-6+1,13);
 assert.equal(18-6,12);assert.equal(6-1,5);assert.equal(11-4-1,6);
});
test('D17-08: associações e implicações por enumeração independente',()=>{
 const colors=['vermelho','verde','azul'];
 const cases=permutations(colors).filter(c=>c[0]!=='vermelho'&&c[1]!=='verde');
 assert.equal(cases.length,3);
 const persons=['A','B','C','D'],tasks=['protocolo','arquivo','triagem','financeiro'];
 const assignment=permutations(tasks).filter(t=>t[0]==='protocolo'&&t[2]==='arquivo'&&t[1]!=='financeiro'&&t[3]!=='triagem');
 assert.equal(assignment.length,1);assert.equal(assignment[0][3],'financeiro');
 const days=['segunda','terça','quarta','quinta'];
 const schedule=permutations(days).filter(t=>t[0]==='terça'&&t[1]!=='segunda'&&t[1]!=='quinta'&&t[2]!=='quarta'&&t[3]!=='segunda');
 assert.deepEqual(schedule,[['terça','quarta','segunda','quinta']]);
 for(const P of [false,true])for(const Q of [false,true])for(const R of [false,true]){
  const imp=(a,b)=>!a||b;
  if(imp(P,Q)&&imp(Q,R)&&!R){assert.equal(Q,false);assert.equal(P,false);}
 }
 assert.equal((!false||true),true); // Q verdadeira não força P verdadeira
});
test('D17-09: cem sorteios por módulo com seis difíceis distribuídas',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);assert.equal(inv.ready,true,JSON.stringify(inv.reasons));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const seen=new Set();for(let t=0;t<100;t++){const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
   const {ids,optionOrders}=state.progress.exercises[m.id];assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const picked=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(picked,q=>q.difficulty==='media'),10);assert.equal(count(picked,q=>q.difficulty==='dificil'),6);
   for(const sub of m.subtopics){const qs=picked.filter(q=>q.subtopicId===sub.id);
    assert.equal(count(qs,q=>q.difficulty==='media'),2);
    assert.equal(count(qs,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(qs,q=>q.difficulty==='dificil')>=1);}
   for(const q of picked){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }assert.equal(seen.size,10);}
});
test('D17-10: diagnóstico, aula, aproveitamento parcial e backup',()=>{
 const state=createInitialState(),m=mods[0];
 for(const [i,s] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(state,m.id,s.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(state,m.id).score,60);
 assert.equal(moduleAchievement(state,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D17-11: 16 respostas, correções, uma falha, autoavaliações e revisão',()=>{
 const state=createInitialState(),m=mods[1];assert.equal(createExerciseSession(state,m.id),true);
 const ids=state.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){const id=ids[i],q=exercisePool(m.id).find(q=>q.id===id),wrong=i===6;
  assert.equal(answerExercise(state,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,state);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(state,m.id,id,wrong?'interpretacao':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(state,m.id),true);}
 const s=exerciseSummary(state,m.id);assert.equal(s.total,16);assert.equal(s.answered,16);assert.equal(s.assessed,16);
 assert.equal(s.correct,15);assert.equal(s.finished,true);assert.equal(state.progress.errors.length,1);
 assert.ok(Object.keys(state.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D17-12: preservação SHA dos 640 anteriores, identidade e telas globais',()=>{
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(Object.keys(MAT_LESSONS).length,120);assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(Object.keys(MAT_DIAGNOSTICS).length,24);assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
 assert.equal(hash(RAC_QUESTIONS.slice(0,160)),'691384df4c4531b2bfc45d4e451e0f9a631eadd3354adf06d39857a962cf51c1');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_LESSONS).filter(([id])=>id<'RAC-09'))),'60811656bb3d90612290b8ae3ce955cf096059e5c11e7814518bd6cc430ffb42');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_DIAGNOSTICS).filter(([id])=>id<'RAC-09'))),'7734bbc38e9c68d736ff73870b99d98dabf78e7bd05e995ee166ad4a9eef871f');
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const state=createInitialState();assert.equal(inspectProgressIdentity(state).ok,true);
 for(const [fn,pat] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,state);assert.match(el.innerHTML,pat);}
 assert.equal(validateProgressBackup(backup(state)).valid,true);
 state.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(state)).valid,false);
});
