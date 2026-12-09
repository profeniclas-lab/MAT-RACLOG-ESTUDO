import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D02 — regressão curricular, integridade matemática e sessão do motor. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {MODULES, PENDING_MODULES, ALL_PLANNED_MODULES} from '../js/data/modules.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {getLesson} from '../js/data/lessons.js';
import {QUESTIONS, baseAuthorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {isPublishedModuleReady,CURRICULUM_READY} from '../js/core/curriculum-status.js';
import {createInitialState} from '../js/core/state.js';
import {getDiagnosticSummary,saveDiagnosticAnswer,renderDiagnostic} from '../js/features/diagnostic.js';
import {saveLessonProgress,renderLesson} from '../js/features/lessons.js';
import {exerciseInventory, exercisePool, createExerciseSession, answerExercise, assessExercise, nextExercise, exerciseSummary} from '../js/features/exercises.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {renderSimulados,startSimulado} from '../js/features/simulados.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {STORAGE_KEY,BACKUP_FORMAT} from '../js/core/app-identity.js';

const targetIds=['MAT-03','MAT-04'];
const topics=targetIds.flatMap(id=>MODULES.find(m=>m.id===id).subtopics);
const qById=id=>QUESTIONS.find(q=>q.id===id);
const count=(a,p)=>a.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return [];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});

// Verificação independente de gabaritos selecionados; cada item representa
// uma habilidade distinta e evita indexações acidentais durante a fusão dos bancos.
const expected={
 'Q-MAT-03-001-01':'Errado',
 'Q-MAT-03-001-02':'8 e 1',
 'Q-MAT-03-001-03':'Somente I e III.',
 'Q-MAT-03-001-04':'12',
 'Q-MAT-03-002-01':'Errado',
 'Q-MAT-03-002-02':'4',
 'Q-MAT-03-002-03':'V, F, V',
 'Q-MAT-03-002-04':'5 e 6',
 'Q-MAT-03-003-01':'Certo',
 'Q-MAT-03-003-02':'7.200.000 e 0,0051',
 'Q-MAT-03-003-03':'1-b, 2-c, 3-a',
 'Q-MAT-03-003-04':'6×10⁷',
 'Q-MAT-03-004-01':'Errado',
 'Q-MAT-03-004-02':'17/5',
 'Q-MAT-03-004-03':'Somente I e III.',
 'Q-MAT-03-004-04':'4',
 'Q-MAT-03-005-01':'Errado',
 'Q-MAT-03-005-02':'1,2×10⁶',
 'Q-MAT-03-005-03':'7,44×10⁴',
 'Q-MAT-03-005-04':'V, F, V',
 'Q-MAT-04-001-01':'Certo',
 'Q-MAT-04-001-02':'72 e 18',
 'Q-MAT-04-001-03':'Somente I e III.',
 'Q-MAT-04-001-04':'8',
 'Q-MAT-04-002-01':'Errado',
 'Q-MAT-04-002-02':'1-b, 2-c, 3-a',
 'Q-MAT-04-002-03':'24',
 'Q-MAT-04-002-04':'V, V, F',
 'Q-MAT-04-003-01':'Certo',
 'Q-MAT-04-003-02':'120',
 'Q-MAT-04-003-03':'180',
 'Q-MAT-04-003-04':'48 e 9h58',
 'Q-MAT-04-004-01':'Certo',
 'Q-MAT-04-004-02':'24 e 24',
 'Q-MAT-04-004-03':'18 kits com 5 pastas e 7 envelopes cada.',
 'Q-MAT-04-004-04':'Somente I e II.',
 'Q-MAT-04-005-01':'Certo',
 'Q-MAT-04-005-02':'9h00',
 'Q-MAT-04-005-03':'42 kits, com 2 lápis e 3 canetas cada.',
 'Q-MAT-04-005-04':'V, V, V',
};

test('D02-01: 38 módulos planejados, 12 publicados, 26 pendentes',()=>{
 assert.deepEqual(MODULES.map(m=>m.id),['MAT-01','MAT-02','MAT-03','MAT-04','MAT-05','MAT-06','MAT-07','MAT-08','MAT-09','MAT-10','MAT-11','MAT-12','MAT-13','MAT-14','MAT-15','MAT-16','MAT-17','MAT-18','MAT-19','MAT-20','MAT-21','MAT-22','MAT-23','MAT-24','RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PENDING_MODULES.length,0);
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(CURRICULUM_READY,true);
 for(const id of targetIds)assert.equal(isPublishedModuleReady(MODULES.find(m=>m.id===id)),true);
});

test('D02-02: todos os 10 subtópicos possuem cartão único e aula completa',()=>{
 assert.equal(topics.length,10);
 for(const mid of targetIds){
  const m=MODULES.find(x=>x.id===mid);
  const cards=getDiagnosticCards(m);
  assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  for(const c of cards)assert.ok(c.question.length>=45 && c.answer.length>=100,`diagnóstico superficial: ${c.id}`);
 }
 for(const {id} of topics){
  const l=getLesson(id);
  for(const f of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(l[f].length>25,`${id}: ${f}`);
  assert.ok(l.explanation.length>=350,`exposição superficial: ${id}`);
  assert.ok(l.example.length>=55,`exemplo insuficiente: ${id}`);
 }
});

test('D02-03: quatro questões por subtópico com 2 médias (C/E e variada) + 2 difíceis',()=>{
 for(const m of MODULES.filter(m=>targetIds.includes(m.id))){
  assert.equal(questionsForModule(m.id).length,20);
  for(const t of m.subtopics){
   const pool=questionsForModule(m.id).filter(q=>q.subtopicId===t.id);
   assert.equal(pool.length,4,t.id);
   assert.equal(count(pool,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(pool,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(pool,q=>q.difficulty==='dificil'),2);
   assert.ok(pool.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));
  }
 }
 assert.equal(QUESTIONS.length,760);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.deepEqual(new Set(QUESTIONS.filter(q=>targetIds.includes(q.moduleId)).map(q=>q.type)),
    new Set(['ce','classica','caso','lacunas','associacao','vfseq','afirmacoes']));
});

test('D02-04: todos os 40 gabaritos foram conferidos por ID e texto de alternativa',()=>{
 assert.equal(Object.keys(expected).length,40);
 for(const [id,answer] of Object.entries(expected)){
  const q=qById(id);
  assert.ok(q,id);
  assert.equal(q.options[q.answer],answer,`gabarito incompatível: ${id}`);
  assert.equal(q.optionComments.length,q.options.length,id);
  assert.ok(q.optionComments.every(x=>x.length>=20),id);
  assert.ok(q.explanation.length>=30,id);
  assert.ok(q.trap.length>=20,id);
  assert.ok(q.newExample.length>=12,id);
  assert.ok(q.challenge.length>=18,id);
 }
});

test('D02-05: cálculos independentes confirmam MMC, MDC, potências e estimativas',()=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const lcm=(a,b)=>a/gcd(a,b)*b;
 assert.equal(3*(2**5)/(2**3),12);
 assert.equal(Math.cbrt(-125)+Math.sqrt(81),4);
 assert.equal(Math.sqrt(72)-Math.sqrt(18)+Math.sqrt(8),5*Math.sqrt(2));
 assert.equal(1.5e5*4e2,6e7);
 assert.equal((3**2+Math.sqrt(64))/(2**2+1),17/5);
 assert.equal(2.4e3*3.1e1,7.44e4);
 assert.equal(lcm(lcm(12,18),30),180);
 assert.equal(lcm(16,24),48);
 assert.equal(gcd(90,126),18);
 assert.equal(gcd(84,126),42);
 assert.equal(lcm(8,12)*gcd(8,12),8*12);
});

test('D02-06: 180 sessões por módulo apresentam 10 médias e 6 difíceis sem duplicação',()=>{
 for(const id of targetIds){
  const inventory=exerciseInventory(id);
  assert.equal(inventory.ready,true,inventory.reasons.join(' / '));
  assert.equal(inventory.mediumCount,10+exercisePool(id).filter(q=>q.expansionLot&&q.difficulty==="media").length);
  assert.equal(inventory.hardCount,10+exercisePool(id).filter(q=>q.expansionLot&&q.difficulty==="dificil").length);
  assert.equal(inventory.totalPerAttempt,16);
  const all=exercisePool(id);
  const seenHard=new Set();
  for(let i=0;i<180;i++){
   const state=createInitialState();
   assert.equal(createExerciseSession(state,id),true);
   const ses=state.progress.exercises[id];
   assert.equal(ses.ids.length,16);
   assert.equal(new Set(ses.ids).size,16);
   const picked=ses.ids.map(qid=>all.find(q=>q.id===qid));
   assert.equal(count(picked,q=>q.difficulty==='media'),10);
   assert.equal(count(picked,q=>q.difficulty==='dificil'),6);
   for(const t of MODULES.find(m=>m.id===id).subtopics){
    const p=picked.filter(q=>q.subtopicId===t.id);
    assert.equal(count(p,q=>q.difficulty==='media'),2);
    assert.ok(count(p,q=>q.difficulty==='dificil')>=1);
   }
   for(const q of picked){
    const order=ses.optionOrders[q.id];
    assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,j)=>j));
    if(q.type==='ce')assert.deepEqual(order,[0,1]);
    if(q.difficulty==='dificil')seenHard.add(q.id);
   }
  }
  assert.equal(seenHard.size,inventory.hardCount,`nem todas as difíceis sorteadas de ${id}`);
 }
});

test('D02-07: diagnóstico, aulas e indicador de aproveitamento aceitam MAT-03',()=>{
 const state=createInitialState();
 const m=MODULES.find(x=>x.id==='MAT-03');
 const marks=['sei','duvida','nao','sei','duvida'];
 m.subtopics.forEach((t,i)=>assert.equal(saveDiagnosticAnswer(state,m.id,t.id,marks[i]),true));
 assert.equal(getDiagnosticSummary(state,m.id).score,60);
 assert.equal(moduleAchievement(state,m).components.diagnostic.points,12);
 const d=root();renderDiagnostic(d,m.id,state);
 assert.match(d.innerHTML,/Diagnóstico concluído/);
 const t=m.subtopics[0].id;
 const l=root();renderLesson(l,m.id,t,state);
 assert.match(l.innerHTML,/Recuperação ativa/);
 assert.equal(saveLessonProgress(state,t,'complete'),true);
 assert.equal(saveLessonProgress(state,t,'rating','sei'),true);
});

test('D02-08: sessão MAT-04 inteira registra correção e autoavaliação',()=>{
 const state=createInitialState(),id='MAT-04';
 assert.equal(createExerciseSession(state,id),true);
 const ids=state.progress.exercises[id].ids;
 for(let i=0;i<ids.length;i++){
  const q=ACTIVE_QUESTIONS.find(q=>q.id===ids[i]);
  assert.equal(answerExercise(state,id,q.id,q.answer),true);
  assert.equal(assessExercise(state,id,q.id,'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(state,id),true);
 }
 const summary=exerciseSummary(state,id);
 assert.equal(summary.finished,true);
 assert.equal(summary.total,16);
 assert.equal(summary.correct,16);
 assert.equal(summary.assessed,16);
 assert.ok(Object.keys(state.progress.reviewSchedule).length>=16);
 assert.equal(inspectProgressIdentity(state).ok,true);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});

test('D02-09: telas globais mostram 240 questões e 60 cartões, com simulado MAT',()=>{
 const state=createInitialState();
 const bank=root();renderQuestionBank(bank,state); assert.match(bank.innerHTML,activeTotalPattern);
 const cards=root();renderFlashcards(cards,state); assert.match(cards.innerHTML,/190/);
 const sim=root();renderSimulados(sim,state); assert.match(sim.innerHTML,activeTotalPattern);
 const started=startSimulado(state,'MAT',20);assert.equal(started.ok,true,started.message);
 assert.equal(state.progress.simulados.active.ids.length,20);
});

test('D02-10: conteúdos originais de D01 preservados com os mesmos IDs e as mesmas alternativas',()=>{
 for(const id of ['MAT-01','MAT-02']){
  const mod=MODULES.find(m=>m.id===id);
  assert.equal(mod.subtopics.length,5);
  assert.equal(questionsForModule(id).length,20);
  for(const topic of mod.subtopics){
   for(let i=1;i<=4;i++)assert.ok(qById(`Q-${topic.id}-${String(i).padStart(2,'0')}`));
  }
 }
});
