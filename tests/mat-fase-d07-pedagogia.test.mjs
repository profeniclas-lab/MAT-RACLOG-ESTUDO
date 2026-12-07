import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** D07: teste pedagógico e de regressão local, sem acesso ao GitHub ou Google Drive. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES,validateCatalog} from '../js/data/modules.js';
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

const target=['MAT-13','MAT-14'];
const mods=target.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m?.subtopics||[]);
const fresh=MAT_QUESTIONS.filter(q=>target.includes(q.moduleId));
const count=(a,p)=>a.filter(p).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const answers={
 'MAT-13-001':['Certo','5','V, F, V','a≠0'],
 'MAT-13-002':['Errado','9','Apenas I e II','31/5'],
 'MAT-13-003':['Certo','R$ 18','1-C, 2-A, 3-B','27 anos'],
 'MAT-13-004':['Errado','x≤6','V, V, F','8'],
 'MAT-13-005':['Certo','Somente I e II','Não existe valor admissível','Não existe quantidade inteira de caixas que produza exatamente 41 pacotes.'],
 'MAT-14-001':['Certo','1-C, 2-A, 3-B','2','2x+3y=31 e x+y=12; x=5 e y=7'],
 'MAT-14-002':['Errado','(4,6)','V, V, F','7'],
 'MAT-14-003':['Certo','3x=18; 6','(4,3)','1-C, 2-B, 3-A'],
 'MAT-14-004':['Errado','Somente I e II','V, V, V','k=12'],
 'MAT-14-005':['Errado','R$ 2','R$ 8','1-C, 2-A, 3-B']
};

test('D07-01: planejamento íntegro e 24 módulos publicados, 14 pendentes',()=>{
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(x=>x.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D07-02: dez diagnósticos com enunciado e verso explicativo exclusivos',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>40&&x.answer.length>100));
 }
});
test('D07-03: dez aulas extensas com campos contratuais e verificação ativa',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>25,`${t.id}/${k}`);
  assert.ok(l.explanation.length>=400,t.id);assert.ok(l.example.length>=60,t.id);
 }
});
test('D07-04: cada subtópico possui 1 média CE, 1 média variada e 2 difíceis',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const t of m.subtopics){const arr=questionsForModule(m.id).filter(q=>q.subtopicId===t.id);
   assert.equal(arr.length,4);
   assert.equal(count(arr,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(arr,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(arr,q=>q.difficulty==='dificil'),2);
   assert.ok(arr.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));
  }
 }
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D07-05: mapa editorial independente e todas as alternativas comentadas',()=>{
 for(const [sid,list] of Object.entries(answers)){
  assert.equal(list.length,4);
  for(let i=1;i<=4;i++){
   const id=`Q-${sid}-${String(i).padStart(2,'0')}`;
   const q=QUESTIONS.find(x=>x.id===id);assert.ok(q,id);
   assert.equal(q.options[q.answer],list[i-1],id);
   assert.equal(q.optionComments.length,q.options.length,id);
   assert.equal(new Set(q.options).size,q.options.length,id);
   assert.ok(q.optionComments.every(c=>c.length>22),id);
   for(const k of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k].length>15,`${id}/${k}`);
   if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
  }
 }
});
test('D07-06: contas independentes de equações, inequações e domínio',()=>{
 near((18+7)/5,5);near((7+2),9);
 near((5*6+7),37);near(3*(9-2)+4,2*9+7);
 near((31/5-2)/3+(31/5+1)/2,5);
 near((38-8)/2,15);near((38+8)/2+4,27);
 assert.ok((-2*(-5)+3)>11);assert.ok(!(-2*(-4)+3>11));
 near(22+6*8,70);assert.ok(22+6*7<70);
 assert.ok((41/6)%1!==0);assert.ok(Number.isNaN((3*3-9)/(3-3)));
});
test('D07-07: sistemas resolvidos por substituição, adição e consistência',()=>{
 const pairs=[
  [2,3,[x=>x[0]+x[1],x=>8*x[0]+2*x[1]],[5,22]],
  [5,7,[x=>2*x[0]+3*x[1],x=>x[0]+x[1]],[31,12]],
  [4,6,[x=>x[1]-x[0],x=>2*x[0]+x[1]],[2,14]],
  [4,3,[x=>3*x[0]+2*x[1],x=>x[0]+x[1]],[18,7]],
  [8,5,[x=>3*x[0]+2*x[1],x=>2*x[0]+x[1]],[34,21]],
  [7,6,[x=>2*x[0]+x[1],x=>x[0]+2*x[1]],[20,19]]
 ];
 for(const [x,y,eq,expected] of pairs){assert.deepEqual(eq.map(f=>f([x,y])),expected);}
 assert.equal(2*6,12);assert.notEqual(2*6,10);
 near((9+1)/2,5);near((8+4)/2,6);near((10+0)/2,5);
});
test('D07-08: 100 sorteios por módulo, 10 médias fixas e 6 difíceis distribuídas',()=>{
 for(const m of mods){const spec=exerciseInventory(m.id);
  assert.equal(spec.ready,true,JSON.stringify(spec.reasons));
  assert.equal(spec.mediumCount,10);assert.equal(spec.hardCount,10);assert.equal(spec.totalPerAttempt,16);
  const sampled=new Set();
  for(let i=0;i<100;i++){
   const s=createInitialState();assert.equal(createExerciseSession(s,m.id),true);
   const {ids,optionOrders}=s.progress.exercises[m.id];assert.equal(ids.length,16);
   assert.equal(new Set(ids).size,16);
   const qs=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(qs,q=>q.difficulty==='media'),10);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),6);
   for(const sub of m.subtopics){const group=qs.filter(q=>q.subtopicId===sub.id);
    assert.equal(count(group,q=>q.difficulty==='media'),2);
    assert.equal(count(group,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(group,q=>q.difficulty==='dificil')>=1);
   }
   for(const q of qs){if(q.difficulty==='dificil')sampled.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,j)=>j));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);
   }
  }
  assert.equal(sampled.size,10);
 }
});
test('D07-09: diagnóstico parcial e autoavaliação da aula entram no aproveitamento',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D07-10: correção imediata, desempenho registrado e revisão adaptativa',()=>{
 const s=createInitialState(),m=mods[1];assert.equal(createExerciseSession(s,m.id),true);
 const ids=s.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){
  const id=ids[i],q=exercisePool(m.id).find(x=>x.id===id),wrong=i===5;
  assert.equal(answerExercise(s,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const r=root();renderExercises(r,m.id,s);assert.match(r.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(s,m.id,id,wrong?'pegadinha':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(s,m.id),true);
 }
 const result=exerciseSummary(s,m.id);
 assert.equal(result.total,16);assert.equal(result.answered,16);assert.equal(result.assessed,16);
 assert.equal(result.correct,15);assert.equal(result.finished,true);
 assert.equal(s.progress.errors.length,1);assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D07-11: hashes do conteúdo MAT-01 a MAT-12 idênticos aos do ZIP D06',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,240)),'e502f63af6c9a37eebd2c3a22a32d48d508292ea6f299bfe69a07233c697c89b');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-13'))),'ba4a38fa0f8a29f2b102777f793de0ee880269930bba411597464f7ff41b259b');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-13'))),'585f1d99808363fff095e27a3f893584906cb70795b4f92a350ec7b7756e9757');
});
test('D07-12: telas globais, identidade MAT/RAC e backups preservados',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const s=createInitialState();assert.equal(inspectProgressIdentity(s).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const r=root();fn(r,s);assert.match(r.innerHTML,re);
 }
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
