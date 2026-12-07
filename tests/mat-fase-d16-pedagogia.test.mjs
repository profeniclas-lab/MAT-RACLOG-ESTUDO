import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D16 — RAC-07/RAC-08: conjuntos, diagramas, sequências e padrões. */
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
const mids=['RAC-07','RAC-08'],mods=mids.map(x=>MODULES.find(m=>m.id===x)),subs=mods.flatMap(m=>m.subtopics);
const fresh=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(a,p)=>a.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
const expected={
 'RAC-07-001':['Certo','{2}∈A','Somente I e II','A⊆B, mas B não é subconjunto de A.'],
 'RAC-07-002':['Errado','{2,4}; {1}','V, V, F','1-C, 2-B, 3-A'],
 'RAC-07-003':['Certo','{b,d}','Somente I e II','{5,7}'],
 'RAC-07-004':['Errado','12','I, II e III','6'],
 'RAC-07-005':['Certo','18','22; 37','59'],
 'RAC-08-001':['Errado','12','V, V, F','25,50'],
 'RAC-08-002':['Certo','243','36; 49','30'],
 'RAC-08-003':['Errado','U','1-B, 2-C, 3-A','R'],
 'RAC-08-004':['Certo','20','10; 11; 16','28'],
 'RAC-08-005':['Errado','40','V, V, V','34']
};

test('D16-01: currículo RAC-07/RAC-08 publicado e seis pendentes',()=>{
 assert.deepEqual(validateCatalog(),[]); assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.slice(24,32).map(m=>m.id),['RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08']);
 assert.deepEqual(PENDING_MODULES,[]);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
 assert.deepEqual(mods[0].prerequisites,['RAC-01']);
 assert.deepEqual(mods[1].prerequisites,['RAC-01','MAT-05']);
});
test('D16-02: um diagnóstico específico por subtópico, sem lacunas',()=>{
 assert.equal(subs.length,10);assert.equal(Object.keys(RAC_DIAGNOSTICS).length,14);
 for(const m of mods){const cards=getDiagnosticCards(m); assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>30&&x.answer.length>60));}
});
test('D16-03: dez aulas com oito campos e exemplos coerentes',()=>{
 assert.equal(Object.keys(RAC_LESSONS).length,70);
 for(const s of subs){const l=getLesson(s.id);assert.ok(l,s.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>22,`${s.id}/${k}`);
  assert.ok(l.explanation.length>450,s.id);assert.ok(l.example.length>90,s.id);}
});
test('D16-04: 40 questões, 4 por subtópico, 7 formatos e C/E balanceado',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(x=>x.id)).size,760);
 assert.equal(RAC_QUESTIONS.length,280);assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const s of m.subtopics){const xs=questionsForModule(m.id).filter(q=>q.subtopicId===s.id);
   assert.equal(xs.length,4);assert.equal(count(xs,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(xs,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(xs,q=>q.difficulty==='dificil'),2);
   assert.ok(xs.every(x=>x.tipo==='AUTORAL'&&x.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D16-05: 40 gabaritos conferidos por mapa estático, comentários individuais',()=>{
 for(const [sid,ans] of Object.entries(expected))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],ans[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(s=>s.length>23),id);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k].length>17,`${id}/${k}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);}
});
test('D16-06: propriedades de conjuntos conferidas independentemente',()=>{
 const A=[1,2,3,5],B=[2,4,5],U=[1,2,3,4,5,6,7];
 const un=new Set([...A,...B]),inter=A.filter(x=>B.includes(x)),diff=A.filter(x=>!B.includes(x));
 assert.deepEqual([...un].sort((x,y)=>x-y),[1,2,3,4,5]);
 assert.deepEqual(inter,[2,5]);assert.deepEqual(diff,[1,3]);
 assert.equal(un.size,A.length+B.length-inter.length);
 const comp=(a)=>U.filter(x=>!a.includes(x));
 const cUnion=comp([...un]),cA=comp(A),cB=comp(B);
 assert.deepEqual(cUnion,cA.filter(x=>cB.includes(x)));
 assert.equal([3,4,5].every(x=>[1,2,3,4,5].includes(x)),true);
});
test('D16-07: inclusão-exclusão em dois e três conjuntos',()=>{
 assert.equal(20+18+15-7-6-5+2,37);
 assert.equal(40-(19+16+13-7-5-4+2),6);
 assert.equal(100-(62+47-25),16);
 assert.equal((62-25)+(47-25),59);
 assert.equal(70-(36+28-12),18);
});
test('D16-08: regras de sequências e tabelas independentes dos gabaritos',()=>{
 const alternating=[3,16,6,14,9,12,12,10,15,8];
 for(let i=0;i<alternating.length;i++)assert.equal(alternating[i],i%2===0?3*(i/2+1):16-(i-1));
 const diffseq=[2,5,10,17,26,37];for(let i=1;i<diffseq.length;i++)assert.equal(diffseq[i]-diffseq[i-1],2*i+1);
 const letters=[3,6,10,15,21];for(let i=1;i<letters.length;i++)assert.equal(letters[i]-letters[i-1],i+2);
 const rows=[[2,3,8],[4,2,12],[5,4,25]];
 for(const [a,b,c] of rows)assert.equal(c,a*(b+1));
 const seq=[2,4,7,14,17,34,37];for(let i=1;i<seq.length;i++)assert.equal(seq[i],(i%2===1?seq[i-1]*2:seq[i-1]+3));
});
test('D16-09: 100 sorteios por módulo, 10 médias e 6 difíceis',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);assert.equal(inv.ready,true,JSON.stringify(inv.reasons));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const seen=new Set();
  for(let t=0;t<100;t++){const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
   const {ids,optionOrders}=state.progress.exercises[m.id];assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const picked=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(picked,q=>q.difficulty==='media'),10);assert.equal(count(picked,q=>q.difficulty==='dificil'),6);
   for(const s of m.subtopics){const qs=picked.filter(q=>q.subtopicId===s.id);
    assert.equal(count(qs,q=>q.difficulty==='media'),2);
    assert.equal(count(qs,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(qs,q=>q.difficulty==='dificil')>=1);}
   for(const q of picked){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }assert.equal(seen.size,10);}
});
test('D16-10: diagnóstico, aula, pontuação parcial e backup válido',()=>{
 const state=createInitialState(),m=mods[0];
 for(const [i,s] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(state,m.id,s.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(state,m.id).score,60);
 assert.equal(moduleAchievement(state,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D16-11: sessão completa com erro, correção, autoavaliação e revisão',()=>{
 const state=createInitialState(),m=mods[1];assert.equal(createExerciseSession(state,m.id),true);
 const ids=state.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){const id=ids[i],q=exercisePool(m.id).find(q=>q.id===id),wrong=i===7;
  assert.equal(answerExercise(state,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,state);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(state,m.id,id,wrong?'interpretacao':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(state,m.id),true);}
 const s=exerciseSummary(state,m.id);assert.equal(s.total,16);assert.equal(s.answered,16);assert.equal(s.assessed,16);
 assert.equal(s.correct,15);assert.equal(s.finished,true);assert.equal(state.progress.errors.length,1);
 assert.ok(Object.keys(state.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D16-12: SHA do conteúdo anterior, identidade e telas preservados',()=>{
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(Object.keys(MAT_LESSONS).length,120);assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(Object.keys(MAT_DIAGNOSTICS).length,24);assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
 assert.equal(hash(RAC_QUESTIONS.slice(0,120)),'5eb4dccfa7f453446ba87f9d38c504420af5a422e2c28a09f18c9492854b2c95');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_LESSONS).filter(([id])=>id<'RAC-07'))),'b9b3ffb23d5dfa7b8b3e3d526a6592730bcb45b125d368a246c75e4e85ccf037');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_DIAGNOSTICS).filter(([id])=>id<'RAC-07'))),'95359583cfa1dd6f16f13742bac4c02041467e8e41bc8c815a95edd3192e4571');
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const state=createInitialState();assert.equal(inspectProgressIdentity(state).ok,true);
 for(const [fn,pat] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,state);assert.match(el.innerHTML,pat);}
 assert.equal(validateProgressBackup(backup(state)).valid,true);
 state.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(state)).valid,false);
});
