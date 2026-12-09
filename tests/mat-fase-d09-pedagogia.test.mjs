import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D09: valida MAT-17 e MAT-18, inclusive regressão dos 16 módulos anteriores. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES, PENDING_MODULES, ALL_PLANNED_MODULES, validateCatalog} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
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
const mids=['MAT-17','MAT-18'],mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics),fresh=MAT_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const count=(arr,p)=>arr.filter(p).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const answers={
 'MAT-17-001':['Certo','V, V, V','59','I e II, somente'],
 'MAT-17-002':['Errado','34','1-B, 2-C, 3-A','57'],
 'MAT-17-003':['Certo','100','336','204'],
 'MAT-17-004':['Errado','162','V, F, V','8'],
 'MAT-17-005':['Certo','2; 45','155','1-B, 2-C, 3-A'],
 'MAT-18-001':['Errado','35 m','V, V, F','3,75 m'],
 'MAT-18-002':['Certo','1-B, 2-C, 3-A','120 L','I e II, somente'],
 'MAT-18-003':['Errado','165 min','105 min','V, V, F'],
 'MAT-18-004':['Certo','5.000; 20.000','7,5 m²','5 caixas'],
 'MAT-18-005':['Errado','48 km/h','Apenas I e II','40 km/h']
};
test('D09-01: catálogo com 18 publicados e 20 em preparação',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D09-02: 10 diagnósticos individuais com frente e verso',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>40&&x.answer.length>60));}
});
test('D09-03: 10 aulas com oito campos e exemplos desenvolvidos',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[key]==='string'&&l[key].length>25,`${t.id}/${key}`);
  assert.ok(l.explanation.length>=400&&l.example.length>=60,t.id);}
});
test('D09-04: 40 questões com 1 C/E média, 1 média variada e 2 difíceis por subtópico',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const t of m.subtopics){const arr=questionsForModule(m.id).filter(q=>q.subtopicId===t.id);
   assert.equal(arr.length,4);assert.equal(count(arr,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(arr,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(arr,q=>q.difficulty==='dificil'),2);
   assert.ok(arr.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D09-05: 40 gabaritos corretos, alternativas e comentários individualizados',()=>{
 for(const [sid,expected] of Object.entries(answers)){
  for(let i=1;i<=4;i++){
   const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(x=>x.id===id);
   assert.ok(q,id);assert.equal(q.options[q.answer],expected[i-1],id);
   assert.equal(q.options.length,q.optionComments.length,id);assert.equal(new Set(q.options).size,q.options.length,id);
   assert.ok(q.optionComments.every(c=>c.length>22),id);
   for(const key of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[key].length>15,`${id}/${key}`);
   if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
  }
 }
});
test('D09-06: cálculos independentes de PA e PG',()=>{
 const pa=(a,r,n)=>a+(n-1)*r,spa=(a,r,n)=>n*(a+pa(a,r,n))/2;
 const pg=(a,q,n)=>a*q**(n-1),spg=(a,q,n)=>q===1?n*a:a*(q**n-1)/(q-1);
 for(const [a,b] of [[pa(4,5,12),59],[pa(6,4,8),34],[pa(42,5,4),57],
  [spa(1,2,10),100],[spa(6,4,12),336],[spa(15,3,8),204],
  [pg(2,3,5),162],[pg(-2,-3,2),6],[pg(-2,-3,3),-18],[pg(-2,-3,4),54],
  [pg(64,.5,4),8],[spg(3,2,4),45],[spg(5,2,5),155],[spg(7,1,4),28],
  [spa(3,3,4),30],[pg(3,2,4),24]])near(a,b);
});
test('D09-07: cálculos independentes de conversões, área, tempo, volume e velocidade',()=>{
 for(const [a,b] of [[.035*1000,35],[.4*1000,400],[2800/1000,2.8],[2.5*100,250],
  [3*125/100,3.75],[.5*.6*.4*1000,120],[3500/1000,3.5],[2*60+45,165],
  [40+65,105],[75/60,1.25],[.5*10000,5000],[2*10000,20000],
  [3*(250/100),7.5],[(4*3+2*1.5)/3,5],[72/3.6,20],[120/2.5,48],
  [15*3.6,54],[120/(60/60+60/30),40]])near(a,b);
});
test('D09-08: 100 sorteios por módulo, 10 médias fixas e 6 difíceis equilibradas',()=>{
 for(const m of mods){const spec=exerciseInventory(m.id);
  assert.equal(spec.ready,true,JSON.stringify(spec.reasons));
  const pool=exercisePool(m.id);assert.equal(spec.mediumCount,count(pool,q=>q.difficulty==='media'));assert.equal(spec.hardCount,count(pool,q=>q.difficulty==='dificil'));assert.equal(spec.totalPerAttempt,16);
  const seen=new Set();
  for(let n=0;n<100;n++){
   const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
   const {ids,optionOrders}=state.progress.exercises[m.id];assert.equal(ids.length,16);
   assert.equal(new Set(ids).size,16);
   const chosen=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(chosen,q=>q.difficulty==='media'),10);
   assert.equal(count(chosen,q=>q.difficulty==='dificil'),6);
   for(const st of m.subtopics){const group=chosen.filter(q=>q.subtopicId===st.id);
    assert.equal(count(group,q=>q.difficulty==='media'),2);
    assert.equal(count(group,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(group,q=>q.difficulty==='dificil')>=1);}
   for(const q of chosen){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,j)=>j));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }
  assert.equal(seen.size,spec.hardCount);
 }
});
test('D09-09: diagnóstico e autoavaliação de aulas preservam pontuação e backup',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D09-10: sessão completa, correção, erro, classificação e revisão',()=>{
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
test('D09-11: hashes dos 320 itens, 80 aulas e 80 diagnósticos anteriores intactos',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,320)),'7d0db589a1eec5e21ea8c6ebf2b7becdc8fe822360531414b6a43caf72d1de36');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-17'))),'c4a4f7251492aeec017325b75155c96eab6ea7d7fea34f7dfe72a2449543fdee');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-17'))),'28a3c9ffdf0be6423ba31713efef39be66c46f2c455606c5a21326fc3649ffba');
});
test('D09-12: banco, simulados, identidade e backups MAT/RAC isolados',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const s=createInitialState();assert.equal(inspectProgressIdentity(s).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,s);assert.match(el.innerHTML,re);}
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
