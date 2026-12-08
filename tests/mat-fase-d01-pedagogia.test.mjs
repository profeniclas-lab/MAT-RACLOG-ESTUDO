import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D01: testes de produção pedagógica e integração, sem gravar progresso. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES} from '../js/data/modules.js';
import {QUESTIONS,baseAuthorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {LESSONS,getLesson} from '../js/data/lessons.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {createInitialState} from '../js/core/state.js';
import {CURRICULUM_READY,isPublishedModuleReady} from '../js/core/curriculum-status.js';
import {getDiagnosticSummary,saveDiagnosticAnswer,renderDiagnostic} from '../js/features/diagnostic.js';
import {renderLesson,saveLessonProgress,lessonStats} from '../js/features/lessons.js';
import {exercisePool,exerciseInventory,createExerciseSession,exerciseSummary,answerExercise,assessExercise,nextExercise,renderExercises} from '../js/features/exercises.js';
import {renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {renderSimulados,startSimulado} from '../js/features/simulados.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY} from '../js/core/app-identity.js';

const ids=['MAT-01','MAT-02','MAT-03','MAT-04'];
const count=(pool,p)=>pool.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});

test('D01: valida MAT-01 a MAT-12; mantém demais 26 planejados',()=>{
 assert.deepEqual(MODULES.map(m=>m.id),[...ids,'MAT-05','MAT-06','MAT-07','MAT-08','MAT-09','MAT-10','MAT-11','MAT-12','MAT-13','MAT-14','MAT-15','MAT-16','MAT-17','MAT-18','MAT-19','MAT-20','MAT-21','MAT-22','MAT-23','MAT-24','RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PENDING_MODULES.length,0);
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(CURRICULUM_READY,true);
 assert.ok(MODULES.every(isPublishedModuleReady));
});

test('D02: um diagnóstico e uma aula completa por subtópico',()=>{
 const fields=['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'];
 for(const m of MODULES){
  const cards=getDiagnosticCards(m);
  assert.equal(cards.length,m.subtopics.length);
  for(const t of m.subtopics){
   const card=cards.find(x=>x.subtopicId===t.id);
   assert.ok(card?.question?.length>25&&card?.answer?.length>60);
   const l=getLesson(t.id);
   for(const f of fields)assert.ok(l?.[f]?.length>25,`${t.id} campo ${f} demasiado curto`);
  }
 }
 assert.equal(Object.keys(LESSONS).length,190);
});

test('D03: quatro questões autorais por subtópico, níveis exatos e sete formatos',()=>{
 const formats=new Set();
 const questionIds=new Set();
 for(const m of MODULES){
  assert.equal(questionsForModule(m.id).length,20);
  for(const t of m.subtopics){
   const q=questionsForModule(m.id).filter(x=>x.subtopicId===t.id);
   assert.equal(q.length,4);
   assert.equal(count(q,x=>x.difficulty==='media'),2);
   assert.equal(count(q,x=>x.difficulty==='media'&&x.type==='ce'),1);
   assert.equal(count(q,x=>x.difficulty==='media'&&x.type!=='ce'),1);
   assert.equal(count(q,x=>x.difficulty==='dificil'),2);
   for(const x of q){
    formats.add(x.type);
    assert.equal(x.tipo,'AUTORAL');assert.equal(x.origem,'AUTORAL_INEDITA');
    assert.equal(questionIds.has(x.id),false,`ID repetido: ${x.id}`);questionIds.add(x.id);
    assert.ok(x.stem.length>20);
    assert.ok(Array.isArray(x.options)&&x.options.length>=2);
    assert.ok(Number.isInteger(x.answer)&&x.answer>=0&&x.answer<x.options.length);
    assert.equal(x.optionComments.length,x.options.length);
    assert.ok(x.optionComments.every(x=>x.length>=20));
    for(const field of ['explanation','concept','trap','examTip','newExample','challenge'])
      assert.ok(x[field]?.length>=8,`${x.id} sem ${field}`);
    if(x.type==='ce')assert.deepEqual(x.options,['Certo','Errado']);
   }
  }
 }
 assert.deepEqual([...formats].sort(),['afirmacoes','associacao','caso','ce','classica','lacunas','vfseq'].sort());
 assert.equal(QUESTIONS.length,760);
});

test('D04: sessões de exercícios usam duas médias por subtópico e seis difíceis sorteadas',()=>{
 for(const m of MODULES){
  const spec=exerciseInventory(m.id);
  assert.equal(spec.ready,true, spec.reasons.join('; '));
  assert.equal(spec.mediumCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='media').length);assert.equal(spec.hardCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='dificil').length);
  assert.equal(spec.totalPerAttempt,16);
  let sometimes=0;
  for(let n=0;n<75;n++){
   const state=createInitialState();
   assert.equal(createExerciseSession(state,m.id),true);
   const session=state.progress.exercises[m.id];
   assert.equal(session.ids.length,16);
   assert.equal(new Set(session.ids).size,16);
   const chosen=session.ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(chosen,q=>q.difficulty==='media'),10);
   assert.equal(count(chosen,q=>q.difficulty==='dificil'),6);
   for(const t of m.subtopics){
    const sample=chosen.filter(q=>q.subtopicId===t.id);
    assert.equal(count(sample,q=>q.difficulty==='media'),2);
    assert.equal(count(sample,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(sample,q=>q.difficulty==='dificil')>=1);
   }
   for(const q of chosen){
    const order=session.optionOrders[q.id];
    assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(order,[0,1]);
   }
   if(n>0&&session.ids[15]!==undefined)sometimes++;
  }
  assert.ok(sometimes>0);
 }
});

test('D05: diagnóstico registra, corrige autoavaliação e contribui 20 pontos',()=>{
 const state=createInitialState(),m=MODULES[0];
 for(const [i,t] of m.subtopics.entries()){
  assert.equal(saveDiagnosticAnswer(state,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 }
 const result=getDiagnosticSummary(state,m.id);
 assert.equal(result.completed,true);assert.equal(result.score,60);
 assert.equal(moduleAchievement(state,m).components.diagnostic.points,12);
 const rendered=root();renderDiagnostic(rendered,m.id,state);
 assert.match(rendered.innerHTML,/Diagnóstico concluído/);
 assert.equal(saveDiagnosticAnswer(state,m.id,m.subtopics[0].id,'nao'),true);
 assert.equal(getDiagnosticSummary(state,m.id).score,40);
});

test('D06: aulas permitem marcação, autoavaliação e navegação',()=>{
 const state=createInitialState(),m=MODULES[0],first=m.subtopics[0].id;
 const r=root();renderLesson(r,m.id,first,state);
 assert.match(r.innerHTML,/Recuperação ativa/);
 assert.match(r.innerHTML,/Próxima aula/);
 assert.equal(saveLessonProgress(state,first,'complete'),true);
 assert.equal(saveLessonProgress(state,first,'rating','sei'),true);
 assert.equal(lessonStats(state,m).completed,1);
 assert.equal(lessonStats(state,m).rated,1);
});

test('D07: correção, autoavaliação e revisão completam uma tentativa',()=>{
 const state=createInitialState(),m=MODULES[0];
 assert.equal(createExerciseSession(state,m.id),true);
 const ids=state.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){
  const q=exercisePool(m.id).find(q=>q.id===ids[i]);
  assert.equal(answerExercise(state,m.id,q.id,q.answer),true);
  assert.equal(answerExercise(state,m.id,q.id,q.answer),false);
  const r=root();renderExercises(r,m.id,state);
  assert.match(r.innerHTML,/Fundamento/);
  assert.match(r.innerHTML,/Como foi seu desempenho/);
  assert.equal(assessExercise(state,m.id,q.id,'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(state,m.id),true);
 }
 const sum=exerciseSummary(state,m.id);
 assert.equal(sum.total,16);assert.equal(sum.correct,16);assert.equal(sum.assessed,16);
 assert.equal(sum.score,100);assert.equal(sum.finished,true);
 assert.ok(Object.keys(state.progress.reviewSchedule).length>=16);
 assert.equal(inspectProgressIdentity(state).ok,true);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});

test('D08: Banco, Flashcards e Simulados exibem a nova disciplina',()=>{
 const state=createInitialState();
 for(const [render,label] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const target=root();render(target,state);
  assert.match(target.innerHTML,label);
  assert.doesNotMatch(target.innerHTML,/Q-POR|Q-RED/);
 }
 const sim=startSimulado(state,'MAT',20);
 assert.equal(sim.ok,true,sim.message);
 assert.equal(state.progress.simulados.active.ids.length,20);
});

test('D09: módulo com conteúdo incompleto é rejeitado pelo contrato de publicação',()=>{
 const incomplete={...MODULES[0],subtopics:[...MODULES[0].subtopics,{id:'MAT-01-999',title:'Fictício',priority:'alta'}]};
 assert.equal(isPublishedModuleReady(incomplete),false);
});
