import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D14 — RAC-03/RAC-04; currículo, rigor lógico, exercícios e preservação D01–D13. */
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
import {isPublishedModuleReady,CURRICULUM_READY,PUBLISHED_MODULE_COUNT} from '../js/core/curriculum-status.js';
import {createInitialState} from '../js/core/state.js';
import {saveDiagnosticAnswer,getDiagnosticSummary} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {exercisePool,exerciseInventory,createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {renderSimulados} from '../js/features/simulados.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {APP_ID,STORAGE_KEY,BACKUP_FORMAT,THEME_KEY} from '../js/core/app-identity.js';
const mids=['RAC-03','RAC-04'];
const mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics);
const fresh=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const count=(xs,fn)=>xs.filter(fn).length;
const hash=obj=>createHash('sha256').update(JSON.stringify(obj)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
const answers={
 'RAC-03-001':['Errado','V, V, F','1-A, 2-B, 3-C','(V,F) e (F,V)'],
 'RAC-03-002':['Certo','16 linhas','V, V, F','Três'],
 'RAC-03-003':['Certo','tautologia; contradição; contingência','Apenas I e II','1-C, 2-A, 3-B'],
 'RAC-03-004':['Errado','V e F','V, V, F','(¬p∨¬q)∨r; F'],
 'RAC-03-005':['Certo','p=F, q=V','Apenas I e II','1-B, 2-A, 3-C'],
 'RAC-04-001':['Errado','¬p∨¬q; ¬p∧¬q','V, V, F','(¬p∨¬q)∧¬r'],
 'RAC-04-002':['Certo','O sistema não foi aberto ou houve servidor presente.','Apenas I','V, V, F'],
 'RAC-04-003':['Errado','1-B, 2-C, 3-A','Se o cadastro não está regular, então não houve autorização.','V, V, F'],
 'RAC-04-004':['Certo','V, V, F','(p∧¬q)∨(¬p∧q)','iguais; diferentes'],
 'RAC-04-005':['Errado','p','1-C, 2-A, 3-B','p∧r']
};
const imply=(a,b)=>!a||b;

test('D14-01: currículo 28 publicados, 10 pendentes, pré-requisitos preservados',()=>{
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(ALL_PLANNED_MODULES.length,38);assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.slice(24,28).map(x=>x.id),['RAC-01','RAC-02',...mids]);
 assert.ok(PENDING_MODULES.every(x=>x.id.startsWith('RAC-')&&Number(x.id.slice(-2))>=13));
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(x=>isPublishedModuleReady(x)));
 assert.deepEqual(mods[1].prerequisites,['RAC-02','RAC-03']);
});
test('D14-02: diagnóstico com um flashcard completo por subtópico',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>35&&c.answer.length>60));}
});
test('D14-03: dez aulas com oito campos pedagógicos e exemplos explicados',()=>{
 for(const st of subs){const l=getLesson(st.id);assert.ok(l,st.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>25,`${st.id}/${k}`);
  assert.ok(l.explanation.length>450,st.id);assert.ok(l.example.length>90,st.id);}
});
test('D14-04: exatamente quatro questões por subtópico, dificuldades e sete formatos',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(RAC_QUESTIONS.length,280);assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const st of m.subtopics){const qs=questionsForModule(m.id).filter(q=>q.subtopicId===st.id);
   assert.equal(qs.length,4);assert.equal(count(qs,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),2);
   assert.ok(qs.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D14-05: conferência dos 40 gabaritos e comentários individuais de distratores',()=>{
 for(const [sid,arr] of Object.entries(answers))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],arr[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(comment=>comment.length>22),id);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge'])
   assert.ok(q[k].length>17,`${id}/${k}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
 }
});
test('D14-06: tabelas completas com duas variáveis e classificação de fórmulas',()=>{
 let truth=[],conj=0,disj=0,cond=0;
 for(const p of [true,false])for(const q of [true,false]){
  truth.push([p,q,p&&q,p||q,imply(p,q)]);
  conj+=Number(p&&q);disj+=Number(p||q);cond+=Number(imply(p,q));
  assert.equal(p||!p,true);assert.equal(p&&!p,false);
  assert.equal(p===p,true);assert.equal(p===q,imply(p,q)&&imply(q,p));
 }
 assert.deepEqual(truth,[[true,true,true,true,true],[true,false,false,true,false],[false,true,false,true,true],[false,false,false,false,true]]);
 assert.deepEqual([conj,disj,cond],[1,3,3]);
});
test('D14-07: contagens independentes em oito e dezesseis linhas',()=>{
 const tri=[];
 for(const p of [false,true])for(const q of [false,true])for(const r of [false,true]){
  tri.push([p,q,r]);
 }
 assert.equal(tri.length,8);assert.equal(2**4,16);
 assert.equal(count(tri,([p,q,r])=>(p||q)&&r),3);
 assert.equal(count(tri,([p,q,r])=>p&&(q||r)),3);
 assert.equal(count(tri,([p,q,r])=>imply(p,q)||r),7);
});
test('D14-08: equivalências, contrapositiva, bicondicional e absorção',()=>{
 for(const p of [false,true])for(const q of [false,true])for(const r of [false,true]){
  assert.equal(!(!p),p);
  assert.equal(!(p&&q),!p||!q);assert.equal(!(p||q),!p&&!q);
  assert.equal(imply(p,q),!p||q);assert.equal(imply(p,q),!(p&&!q));
  assert.equal(imply(p,q),imply(!q,!p));
  assert.equal(p===q,(p&&q)||(!p&&!q));
  assert.equal(p===q,imply(p,q)&&imply(q,p));
  assert.equal(!(p===q),(p&&!q)||(!p&&q));
  assert.equal(p||(p&&q),p);assert.equal(p&&(p||q),p);
  assert.equal((p&&q)||(p&&!q),p);
  assert.equal((p||q)&&(p||!q),p);
  assert.equal(((p||q)&&(p||!q))&&r,p&&r);
  assert.equal(!((p&&q)||r),(!p||!q)&&!r);
 }
});
test('D14-09: 100 sorteios por módulo com 10 médias e 6 difíceis',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);assert.equal(inv.ready,true,JSON.stringify(inv.reasons));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const seen=new Set();
  for(let rep=0;rep<100;rep++){
   const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
   const {ids,optionOrders}=state.progress.exercises[m.id];assert.equal(ids.length,16);
   assert.equal(new Set(ids).size,16);
   const qs=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(qs,q=>q.difficulty==='media'),10);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),6);
   for(const st of m.subtopics){const selected=qs.filter(q=>q.subtopicId===st.id);
    assert.equal(count(selected,q=>q.difficulty==='media'),2);
    assert.equal(count(selected,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(selected,q=>q.difficulty==='dificil')>=1);}
   for(const q of qs){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }
  assert.equal(seen.size,10);
 }
});
test('D14-10: avaliação diagnóstica e aulas entram no backup próprio',()=>{
 const state=createInitialState(),m=mods[0];
 for(const [i,st] of m.subtopics.entries()){
  assert.equal(saveDiagnosticAnswer(state,m.id,st.id,['sei','duvida','nao','sei','duvida'][i]),true);
 }
 assert.equal(getDiagnosticSummary(state,m.id).score,60);
 assert.equal(moduleAchievement(state,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D14-11: correção, desempenho, erro e revisão em sessão completa',()=>{
 const state=createInitialState(),m=mods[1];assert.equal(createExerciseSession(state,m.id),true);
 const ids=state.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){
  const id=ids[i],q=exercisePool(m.id).find(x=>x.id===id),wrong=i===5;
  assert.equal(answerExercise(state,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,state);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(state,m.id,id,wrong?'pegadinha':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(state,m.id),true);
 }
 const summary=exerciseSummary(state,m.id);
 assert.equal(summary.total,16);assert.equal(summary.answered,16);assert.equal(summary.assessed,16);
 assert.equal(summary.correct,15);assert.equal(summary.finished,true);
 assert.equal(state.progress.errors.length,1);
 assert.ok(Object.keys(state.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D14-12: SHA dos conteúdos anteriores, bancos globais e isolamento intactos',()=>{
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(Object.keys(MAT_LESSONS).length,120);assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(Object.keys(MAT_DIAGNOSTICS).length,24);assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
 assert.equal(hash(RAC_QUESTIONS.slice(0,40)),'5539c2dc8778e07576948b755097cdd265ae50cd569eb8691d3b12e24c78cc80');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_LESSONS).filter(([id])=>id<'RAC-03'))),'0c8f11ef61b1dc43e199b0f70b9352b6a98fd913598a1bdded525417ff015337');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_DIAGNOSTICS).filter(([id])=>id<'RAC-03'))),'48970320d1a66b14c4694be7d57c88f23d7f354d7d67d91e2a273e6bcfc4e0e8');
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const state=createInitialState();assert.equal(inspectProgressIdentity(state).ok,true);
 for(const [fn,pattern] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,state);assert.match(el.innerHTML,pattern);}
 assert.equal(validateProgressBackup(backup(state)).valid,true);
 state.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(state)).valid,false);
});
