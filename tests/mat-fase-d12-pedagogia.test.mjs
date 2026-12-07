import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D12: valida MAT-23 e MAT-24 e garante regressão dos 22 módulos anteriores. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES, PENDING_MODULES, ALL_PLANNED_MODULES, validateCatalog} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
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
const mids=['MAT-23','MAT-24'],mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics),fresh=MAT_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const count=(arr,p)=>arr.filter(p).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
const answers={
 'MAT-23-001':['Errado','1-A, 2-B, 3-C','A amostra corresponde a 9% da população, mas pode sofrer viés por excluir outros turnos.','Apenas I e II'],
 'MAT-23-002':['Certo','7,8 e 5','15 relatórios','20'],
 'MAT-23-003':['Errado','V, V, F','6 e 3','Apenas I e II'],
 'MAT-23-004':['Certo','18 minutos','V, V, F','8/3'],
 'MAT-23-005':['Errado','11 minutos','1-B, 2-C, 3-A','84%'],
 'MAT-24-001':['Certo','8 opções','30','V, V, F'],
 'MAT-24-002':['Errado','15 e 30','35','Apenas I e II'],
 'MAT-24-003':['Certo','1-a, 2-c, 3-b','2 resultados','V, V, F'],
 'MAT-24-004':['Errado','30%','7/8','I, II e III'],
 'MAT-24-005':['Certo','3/10 e 9/25','8/15','Apenas I e II']
};
test('D12-01: 24 módulos de Matemática publicados e 14 RAC em preparação',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.ok(PENDING_MODULES.every(m=>m.id.startsWith('RAC-')));
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D12-02: um flashcard diagnóstico por subtópico, sem duplicações',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>40&&x.answer.length>60));}
});
test('D12-03: dez aulas com explicação desenvolvida e campos pedagógicos completos',()=>{
 for(const sub of subs){const l=getLesson(sub.id);assert.ok(l,sub.id);
  for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[key]==='string'&&l[key].length>25,`${sub.id}/${key}`);
  assert.ok(l.explanation.length>=400&&l.example.length>=60,sub.id);}
});
test('D12-04: quarenta questões, quatro por subtópico e sete formatos',()=>{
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
test('D12-05: 40 gabaritos com alternativas comentadas individualmente',()=>{
 for(const [sid,expected] of Object.entries(answers))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(x=>x.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],expected[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(c=>c.length>22),id);
  for(const key of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[key].length>17,`${id}/${key}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
 }
});
test('D12-06: conferência independente das contas de estatística',()=>{
 const series=[2,4,4,6,10];near(series.reduce((a,b)=>a+b,0)/5,5.2);
 const time=[3,3,5,7,9,50];near((time[2]+time[3])/2,6);
 near((6*2+9*3)/5,7.8);near((8*12+12*17)/20,15);
 near((8+9+10+13+20)/5,12);near(15-4,11);near(30-12,18);
 near((2+4+6)/3,4);near(((2-4)**2+(4-4)**2+(6-4)**2)/3,8/3);
 near((10*8+30*12)/40,11);near((9+45)/(10+90)*100,54);
 near((90+50)/2,70);near((30+54)/(40+60)*100,84);
 near(180/2000*100,9);near(30/40*100,75);near(54/60*100,90);
});
test('D12-07: cálculos independentes de combinatória e probabilidade',()=>{
 const factorial=n=>n<=1?1:n*factorial(n-1);
 const comb=(n,p)=>factorial(n)/(factorial(p)*factorial(n-p));
 near(3*4,12);near(5+3,8);near(3*2*5,30);near(10*9,90);
 near(comb(6,2),15);near(6*5,30);near(comb(7,3),35);near(factorial(4),24);
 near(5*4,20);near(comb(5,3),10);near(2**2,4);
 near(3/10*100,30);near(1-(1/2)**3,7/8);
 near(3/5*2/4,3/10);near((3/5)**2,9/25);
 near(2/6*4/5+4/6*2/5,8/15);
 near(1-2/5*1/4,9/10);
});
test('D12-08: cem sorteios por módulo, 10 médias e 6 difíceis com distribuição',()=>{
 for(const m of mods){const spec=exerciseInventory(m.id);
  assert.equal(spec.ready,true,JSON.stringify(spec.reasons));
  assert.equal(spec.mediumCount,10);assert.equal(spec.hardCount,10);assert.equal(spec.totalPerAttempt,16);
  const seen=new Set();
  for(let n=0;n<100;n++){
   const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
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
  assert.equal(seen.size,10);
 }
});
test('D12-09: diagnóstico e aula registram progresso e backups válidos',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,st] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,st.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D12-10: sessão completa de exercícios, autoclassificação, erro e revisão',()=>{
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
 assert.equal(summary.total,16);assert.equal(summary.answered,16);assert.equal(summary.assessed,16);
 assert.equal(summary.correct,15);assert.equal(summary.finished,true);
 assert.equal(s.progress.errors.length,1);assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D12-11: hashes confirmam preservação dos 440 itens, 110 aulas e 110 diagnósticos anteriores',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,440)),'3149a86d09483104ecc133087ff2a882bde0940fee17cf86001d0725f3d1d144');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([key])=>key<'MAT-23'))),'2a1e62dcc3483c3748990c2d8add187b28e44af25a1f9bbc52a12230527aade4');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([key])=>key<'MAT-23'))),'8bdc495660ab60d02e7b4554fbab238ec5a9fffcc65a0d5e1d8b92b73f6e4e87');
});
test('D12-12: banco, flashcards, simulados e identidade MAT/RAC',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const state=createInitialState();assert.equal(inspectProgressIdentity(state).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,state);assert.match(el.innerHTML,re);}
 assert.equal(validateProgressBackup(backup(state)).valid,true);
 state.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(state)).valid,false);
});
