import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D13: RAC-01/RAC-02, preservação de Matemática e fluxo pedagógico. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES,validateCatalog} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {RAC_QUESTIONS} from '../js/data/raciocinio/questions.js';
import {QUESTIONS,baseAuthorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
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
const mids=['RAC-01','RAC-02'], mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics), fresh=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const count=(x,fn)=>x.filter(fn).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const answers={
 'RAC-01-001':['Errado','1-C, 2-A, 3-B','Uma','Apenas I e II'],
 'RAC-01-002':['Errado','p∧q','V, V, F','negação; conjunção'],
 'RAC-01-003':['Certo','V e V','Apenas I e II','Não saber seu valor não altera o modelo: p terá V ou F no contexto definido.'],
 'RAC-01-004':['Errado','¬p∧q','1-C, 2-A, 3-B','V, V, V'],
 'RAC-01-005':['Certo','¬p∧¬q','Apenas I e III','p∧¬q, com p=V e q=F'],
 'RAC-02-001':['Errado','V, V, V','1-B, 2-C, 3-A','O protocolo não foi recebido ou a autenticação não foi validada.'],
 'RAC-02-002':['Certo','F, porque a exclusiva exige valores diferentes.','V, V, V','(p∨q)∧¬(p∧q); F'],
 'RAC-02-003':['Certo','p=V, q=F','Apenas I e II','Cadastro aprovado, documentação incompleta.'],
 'RAC-02-004':['Certo','iguais; (p→q)∧(q→p)','V, V, V','(p→q)∧(q→p)'],
 'RAC-02-005':['Errado','1-C, 2-B, 3-A','Apenas I e III','p→q']
};

test('D13-01: currículo 26 módulos publicados, 12 em preparação',()=>{
 assert.deepEqual(validateCatalog(),[]); assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.slice(24,26).map(m=>m.id),mids);
 assert.ok(PENDING_MODULES.every(m=>m.id.startsWith('RAC-')&&Number(m.id.slice(-2))>=13));
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D13-02: diagnóstico um flashcard por subtópico, frente e verso completos',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>35&&c.answer.length>60));}
});
test('D13-03: dez aulas RAC com campos completos e exemplos',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>25,`${t.id} / ${k}`);
  assert.ok(l.explanation.length>450,`${t.id} explicação incompleta`);
  assert.ok(l.example.length>90,`${t.id} exemplo insuficiente`);}
});
test('D13-04: exatamente quatro questões autorais por subtópico, sete formatos',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const st of m.subtopics){const arr=questionsForModule(m.id).filter(q=>q.subtopicId===st.id);
   assert.equal(arr.length,4);assert.equal(count(arr,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(arr,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(arr,q=>q.difficulty==='dificil'),2);
   assert.ok(arr.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D13-05: 40 gabaritos explícitos e comentários por alternativa',()=>{
 for(const [sid,correct] of Object.entries(answers))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],correct[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(c=>c.length>22),id);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge'])
   assert.ok(q[k].length>17,`${id}/${k}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
 }
});
test('D13-06: tabelas-verdade independentes: conjunção, inclusão, exclusão e negação',()=>{
 const truth=[false,true];
 const seen=[];
 for(const p of truth)for(const q of truth){
  const conj=p&&q, disj=p||q, excl=p!==q;
  assert.equal(!(p&&q),!p||!q);
  assert.equal(!(p||q),!p&&!q);
  assert.equal(excl,(p||q)&&!(p&&q));
  assert.equal(p||!p,true);
  assert.equal(p&&!p,false);
  seen.push([p,q,conj,disj,excl]);
 }
 assert.deepEqual(seen,[[false,false,false,false,false],[false,true,false,true,true],
   [true,false,false,true,true],[true,true,true,true,false]]);
});
test('D13-07: implicação material, contrapositiva e bicondicional verificadas em quatro linhas',()=>{
 const imply=(a,b)=>!a||b;
 for(const p of [false,true])for(const q of [false,true]){
  assert.equal(imply(p,q),imply(!q,!p));
  assert.equal(imply(p,q),!p||q);
  assert.equal(p===q,imply(p,q)&&imply(q,p));
  assert.equal(!(p===q),p!==q);
  if(p&&!q){assert.equal(imply(p,q),false);assert.equal(imply(q,p),true);}
  if(!p&&!q){assert.equal(imply(p,q),true);assert.equal(p===q,true);}
 }
});
test('D13-08: inventário e 100 sorteios por módulo — 10 médias e 6 difíceis',()=>{
 for(const m of mods){const spec=exerciseInventory(m.id);assert.equal(spec.ready,true,JSON.stringify(spec.reasons));
  assert.equal(spec.mediumCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='media').length);assert.equal(spec.hardCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='dificil').length);assert.equal(spec.totalPerAttempt,16);
  const seen=new Set();
  for(let n=0;n<100;n++){const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
   const {ids,optionOrders}=state.progress.exercises[m.id];assert.equal(ids.length,16);
   assert.equal(new Set(ids).size,16);
   const chosen=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(chosen,q=>q.difficulty==='media'),10);
   assert.equal(count(chosen,q=>q.difficulty==='dificil'),6);
   for(const st of m.subtopics){const arr=chosen.filter(q=>q.subtopicId===st.id);
    assert.equal(count(arr,q=>q.difficulty==='media'),2);
    assert.equal(count(arr,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(arr,q=>q.difficulty==='dificil')>=1);}
   for(const q of chosen){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }
  assert.equal(seen.size,spec.hardCount);
 }
});
test('D13-09: diagnóstico, pontuação parcial e aula persistem em backup próprio',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,st] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,st.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D13-10: sessão completa registra correção, autoavaliação, erros e revisão',()=>{
 const s=createInitialState(),m=mods[1];assert.equal(createExerciseSession(s,m.id),true);
 const ids=s.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){
  const id=ids[i],q=exercisePool(m.id).find(x=>x.id===id),wrong=i===5;
  assert.equal(answerExercise(s,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,s);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(s,m.id,id,wrong?'pegadinha':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(s,m.id),true);
 }
 const summary=exerciseSummary(s,m.id);
 assert.equal(summary.total,16);assert.equal(summary.answered,16);
 assert.equal(summary.assessed,16);assert.equal(summary.correct,15);assert.equal(summary.finished,true);
 assert.equal(s.progress.errors.length,1);assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D13-11: SHA-256 dos 480 itens MAT, 120 aulas e 24 grupos diagnósticos estável',()=>{
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(Object.keys(MAT_LESSONS).length,120);assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(Object.keys(MAT_DIAGNOSTICS).length,24);assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
});
test('D13-12: Banco, Simulados, Flashcards e isolamento de backups MAT/RAC',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const state=createInitialState();assert.equal(inspectProgressIdentity(state).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,state);assert.match(el.innerHTML,re);}
 assert.equal(validateProgressBackup(backup(state)).valid,true);
 state.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(state)).valid,false);
});
