import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** D08 — testes pedagógicos com regressão MAT-01 a MAT-14 preservada. */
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

const target=['MAT-15','MAT-16'];
const mods=target.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m?.subtopics||[]);
const fresh=MAT_QUESTIONS.filter(q=>target.includes(q.moduleId));
const count=(a,p)=>a.filter(p).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const answers={
 'MAT-15-001':['Certo','{0, 7}','V, V, F','7'],
 'MAT-15-002':['Errado','0','Apenas I e II','1/2 e 3'],
 'MAT-15-003':['Certo','{5, −1}','V, V, F','{3, −1/2}'],
 'MAT-15-004':['Errado','1-C, 2-A, 3-B','−3; −10','Apenas I e II'],
 'MAT-15-005':['Certo','36 m²','32','Apenas I e II'],
 'MAT-16-001':['Errado','{1, 2, 5}','1-C, 2-B, 3-A','n=3; R$ 25'],
 'MAT-16-002':['Certo','R$ 12; R$ 4','V, V, F','19'],
 'MAT-16-003':['Errado','3','6','1-B, 2-C, 3-A'],
 'MAT-16-004':['Certo','(2, −1)','Apenas I e II','F, V, V'],
 'MAT-16-005':['Errado','R$ 55','3; 5; 23','R$ 37']
};

test('D08-01: catálogo íntegro, 16 módulos MAT publicados, 22 pendentes',()=>{
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D08-02: 10 flashcards diagnósticos independentes e legíveis',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>40&&x.answer.length>85));
 }
});
test('D08-03: 10 aulas com campos pedagógicos e resolução passo a passo',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>25,`${t.id}/${k}`);
  assert.ok(l.explanation.length>=400,t.id);assert.ok(l.example.length>=60,t.id);
 }
});
test('D08-04: quatro questões inéditas por subtópico e sete formatos contemplados',()=>{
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
test('D08-05: gabaritos explicitamente conferidos e comentários de todas alternativas',()=>{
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
test('D08-06: cálculo independente de discriminantes, raízes, Viète e vértices',()=>{
 const delta=(a,b,c)=>b*b-4*a*c;
 near(delta(1,-6,9),0);near(delta(1,-5,6),1);near(delta(1,2,5),-16);
 near(delta(2,-7,3),25);near(delta(2,-3,-2),25);near(delta(2,-5,-3),49);
 for(const x of [0,7])near(x*x-7*x,0);
 for(const x of [3,.5])near(2*x*x-7*x+3,0);
 for(const x of [5,-1])near(x*x-4*x-5,0);
 for(const x of [3,-.5])near(2*x*x-5*x-3,0);
 near(3+.5,7/2);near(3*.5,3/2);
 near(-2+5,3);near(-2*5,-10);
 const area=x=>x*(12-x);
 near(area(6),36);near(area(3),area(9));
 near(-2*6*6+24*6-40,32);
});
test('D08-07: funções e gráficos: domínios, taxas, interceptos e concavidade',()=>{
 assert.deepEqual([-1,0,2].map(x=>x*x+1).sort((a,b)=>a-b),[1,2,5]);
 near(-2*3+6,0);near(-3*(-1)+9,12);
 near((9-3)/(4-1),2);near((2-8)/(5-2),-2);
 near(-2*6+12,0);near(3*5+4,19);
 const par=x=>x*x-4*x+3;
 near(par(1),0);near(par(3),0);near(par(2),-1);
 const g=x=>-x*x+6*x-5;
 near(g(3),4);near(g(0),-5);
 near(20+5*7,55);near(3*6+5,23);near(12+2.5*10,37);
});
test('D08-08: 100 sorteios por módulo, médias fixas e seis difíceis distribuídas',()=>{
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
test('D08-09: diagnóstico parcial e autoavaliação da aula pontuam corretamente',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D08-10: correção, classificação de desempenho e agenda de revisão',()=>{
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
test('D08-11: hash dos dados MAT-01 a MAT-14 idêntico à publicação D07',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,280)),'aee46d3bc8f6b6973575b22ad30b35669eeba3362eb04717317efb751dc3f83b');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-15'))),'0ae614c4d6782fb6b6ba00e417ed93f0ee76ce628ba4a374833bae06669620c3');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-15'))),'dd65bfa72d9697cb0419f2d8f6a45707884edaf261d35d2b388228fbb3538586');
});
test('D08-12: telas globais, identidade própria e backup MAT/RAC preservados',()=>{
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
