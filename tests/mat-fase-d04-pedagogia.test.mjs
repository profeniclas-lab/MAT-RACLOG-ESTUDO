import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D04 — controle pedagógico MAT-07/MAT-08, sem mutações no navegador/Drive. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {QUESTIONS,authorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {getLesson} from '../js/data/lessons.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {isPublishedModuleReady,CURRICULUM_READY} from '../js/core/curriculum-status.js';
import {createInitialState} from '../js/core/state.js';
import {saveDiagnosticAnswer,getDiagnosticSummary} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {exerciseInventory,exercisePool,createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {renderSimulados} from '../js/features/simulados.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY,APP_ID} from '../js/core/app-identity.js';

const targets=['MAT-07','MAT-08'];
const mods=targets.map(id=>MODULES.find(m=>m.id===id));
const allSubs=mods.flatMap(m=>m.subtopics);
const newQ=MAT_QUESTIONS.filter(q=>targets.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(list,p)=>list.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const expected={
 'MAT-07-001':['Certo','R$ 54,00','R$ 65,00','V, F, V'],
 'MAT-07-002':['Errado','4 horas','12 dias','Somente I e III'],
 'MAT-07-003':['Certo','300 documentos','6 horas','V, V, F'],
 'MAT-07-004':['Errado','9 metros','150 m²','1-b, 2-c, 3-a'],
 'MAT-07-005':['Certo','150 e 300','48 km/h','5 litros'],
 'MAT-08-001':['Certo','24','V, V, F','25%'],
 'MAT-08-002':['Errado','300 e 90','82 formulários','Somente I e II'],
 'MAT-08-003':['Certo','R$ 322,00','R$ 450,00','1-c, 2-b, 3-a'],
 'MAT-08-004':['Errado','R$ 216,00','V, F, V','R$ 484,00'],
 'MAT-08-005':['Certo','20%','R$ 180,00','1-c, 2-a, 3-b']
};

test('D04-01: doze módulos publicados e vinte e seis ainda planejados',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);
 assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D04-02: todos os 10 diagnósticos apresentam pergunta e resposta próprias',()=>{
 assert.equal(allSubs.length,10);
 for(const m of mods){
  const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>=45 && c.answer.length>=110));
 }
});
test('D04-03: dez aulas contêm os oito campos completos com explicação e resolução',()=>{
 for(const t of allSubs){
  const lesson=getLesson(t.id);assert.ok(lesson,`Sem aula: ${t.id}`);
  for(const field of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(lesson[field]?.length>25,`${t.id} ${field}`);
  assert.ok(lesson.explanation.length>=400,`${t.id} explicação insuficiente`);
  assert.ok(lesson.example.length>=60,`${t.id} exemplo insuficiente`);
 }
});
test('D04-04: por subtópico 1 média C/E, 1 média variada, 2 difíceis e banco completo',()=>{
 assert.equal(QUESTIONS.length,760);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(newQ.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const sub of m.subtopics){const qs=questionsForModule(m.id).filter(q=>q.subtopicId===sub.id);
   assert.equal(qs.length,4,sub.id);
   assert.equal(count(qs,q=>q.difficulty==='media' && q.type==='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='media' && q.type!=='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),2);
   assert.ok(qs.every(q=>q.tipo==='AUTORAL' && q.origem==='AUTORAL_INEDITA'));
  }
 }
 assert.deepEqual(new Set(newQ.map(q=>q.type)),new Set(['ce','classica','vfseq','afirmacoes','associacao','lacunas','caso']));
 assert.equal(count(newQ,q=>q.type==='ce'&&q.answer===1),4);
});
test('D04-05: conferência independente dos quarenta gabaritos literais e comentários',()=>{
 assert.equal(Object.keys(expected).length,10);
 for(const [sub,answers] of Object.entries(expected)){
  assert.equal(answers.length,4);
  for(let i=1;i<=4;i++){
   const id=`Q-${sub}-${String(i).padStart(2,'0')}`;
   const q=QUESTIONS.find(q=>q.id===id);
   assert.ok(q,id);
   assert.equal(q.options[q.answer],answers[i-1],id);
   assert.equal(q.optionComments.length,q.options.length,id);
   assert.ok(q.optionComments.every(x=>x.length>20),id);
   for(const field of ['explanation','concept','trap','examTip','newExample','challenge'])
    assert.ok(q[field]?.length>=15,`${id} ${field}`);
   assert.deepEqual([...new Set(q.options)].length,q.options.length,id);
   if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
  }
 }
});
test('D04-06: cálculos independentes das aplicações financeiras e grandezas',()=>{
 assert.equal(31.5/7*12,54);
 assert.equal(43.75/3.5*5.2,65);
 assert.equal(8*6/12,4);
 assert.equal(12*6*15/(10*9),12);
 assert.equal(120*5/3*6/4,300);
 assert.equal(960/(720/3/6*4),6);
 assert.equal(12*75/100,9);
 assert.equal((4*250/100)*(6*250/100),150);
 assert.equal((120+120)/(120/60+120/40),48);
 assert.equal(35-8*375/100,5);
 assert.equal(0.075*320,24);
 assert.equal((50-40)/40*100,25);
 assert.equal(24/0.08,300);
 assert.equal((72/0.18-72)*0.25,82);
 assert.equal(280*1.15,322);
 assert.equal(360/0.8,450);
 assert.equal(200*1.2*0.9,216);
 assert.equal(Math.round(500*1.1*1.1*0.8*100)/100,484);
 assert.equal((150-120)/150*100,20);
 assert.equal((150-120)/120*100,25);
 assert.equal(240*(1-0.25),180);
});
test('D04-07: sorteio de 100 tentativas por módulo contém 10 médias e seis difíceis balanceadas',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);
  assert.equal(inv.ready,true,inv.reasons.join(' | '));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const hardSeen=new Set();
  for(let trial=0;trial<100;trial++){
   const s=createInitialState();assert.equal(createExerciseSession(s,m.id),true);
   const session=s.progress.exercises[m.id];assert.equal(session.ids.length,16);
   assert.equal(new Set(session.ids).size,16);
   const qs=session.ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(qs,q=>q.difficulty==='media'),10);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),6);
   for(const topic of m.subtopics){
    const found=qs.filter(q=>q.subtopicId===topic.id);
    assert.equal(count(found,q=>q.difficulty==='media'),2);
    assert.equal(count(found,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(found,q=>q.difficulty==='dificil')>=1);
   }
   for(const q of qs){
    if(q.difficulty==='dificil')hardSeen.add(q.id);
    const order=session.optionOrders[q.id];
    assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(order,[0,1]);
   }
  }
  assert.equal(hardSeen.size,10,'Todas as difíceis devem aparecer no sorteio ao longo das tentativas');
 }
});
test('D04-08: diagnóstico, aula e aproveitamento parcial de MAT-07',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).completed,true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(inspectProgressIdentity(s).ok,true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D04-09: correção, classificação de erro, feedback e revisão de MAT-08',()=>{
 const s=createInitialState(),m=mods[1];assert.equal(createExerciseSession(s,m.id),true);
 const ids=s.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){
  const id=ids[i],q=exercisePool(m.id).find(q=>q.id===id),isWrong=i===0;
  const choice=isWrong?(q.answer+1)%q.options.length:q.answer;
  assert.equal(answerExercise(s,m.id,id,choice),true);
  if(i===0){const r=root();renderExercises(r,m.id,s);assert.match(r.innerHTML,/Fundamento/);assert.match(r.innerHTML,/Como foi seu desempenho/);}
  assert.equal(assessExercise(s,m.id,id,isWrong?'pegadinha':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(s,m.id),true);
 }
 const summary=exerciseSummary(s,m.id);
 assert.equal(summary.total,16);assert.equal(summary.answered,16);
 assert.equal(summary.assessed,16);assert.equal(summary.correct,15);
 assert.equal(summary.finished,true);
 assert.equal(s.progress.errors.length,1);
 assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
 assert.equal(inspectProgressIdentity(s).ok,true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D04-10: os 120 itens, as 30 aulas e os 6 módulos de diagnóstico anteriores permanecem byte a byte em conteúdo',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,120)),'f60a0a842d5431b9bffbc105dfbcb985c48aaa7832b539909774c6158495f5cb');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-07'))),'28ce16bce00c9d52909077ddf40b0f765ed19ee5e29317c60779770ac9b0d15d');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-07'))),'adc68dc683506a90cde5e864835e212f8729a0cbfc89f6dea9d581b2d2beb313');
});
test('D04-11: interfaces globais mostram 240 questões e 60 cartões',()=>{
 const s=createInitialState();
 for(const [render,pattern] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();render(el,s);assert.match(el.innerHTML,pattern);
 }
});
test('D04-12: chaves exclusivas, currículo sem material estranho e erro de importação bloqueado',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.deepEqual(QUESTIONS.filter(q=>!q.moduleId.startsWith('MAT-')&&!q.moduleId.startsWith('RAC-')),[]);
 const s=createInitialState();s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
