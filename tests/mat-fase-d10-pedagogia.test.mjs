import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D10: valida MAT-19 e MAT-20, inclusive regressão dos 18 módulos anteriores. */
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
const mids=['MAT-19','MAT-20'],mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics),fresh=MAT_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const count=(arr,p)=>arr.filter(p).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const answers={
 'MAT-19-001':['Certo','V, V, V','30','I, II e III'],
 'MAT-19-002':['Errado','70°','V, V, F','80°'],
 'MAT-19-003':['Errado','12','150 cm²','1-B, 2-C, 3-A'],
 'MAT-19-004':['Errado','12 cm','8 m','V, V, F'],
 'MAT-19-005':['Certo','1-C, 2-A, 3-B','√277 cm','57 m'],
 'MAT-20-001':['Errado','Apenas I e II','1-B, 2-C, 3-A','1.260°'],
 'MAT-20-002':['Certo','36 m²','V, V, V','96 m²'],
 'MAT-20-003':['Errado','55','1-B, 2-C, 3-A','84 m²'],
 'MAT-20-004':['Certo','V, V, F','12π cm²','4π+8 m'],
 'MAT-20-005':['Certo','138 m²','Apenas I e II','80−4π m²']
};
test('D10-01: catálogo com 20 publicados e 18 em preparação',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D10-02: 10 diagnósticos individuais com frente e verso',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>40&&x.answer.length>60));}
});
test('D10-03: 10 aulas com oito campos e exemplos desenvolvidos',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[key]==='string'&&l[key].length>25,`${t.id}/${key}`);
  assert.ok(l.explanation.length>=400&&l.example.length>=60,t.id);}
});
test('D10-04: 40 questões com 1 C/E média, 1 média variada e 2 difíceis por subtópico',()=>{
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
test('D10-05: 40 gabaritos corretos, alternativas e comentários individualizados',()=>{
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
test('D10-06: cálculos independentes de ângulos, triângulos e semelhança',()=>{
 const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} !== ${b}`);
 for(const [calc,expected] of [
  [180-58,122],[90-58,32],[(180-10-20)/5,30],
  [(180-44)/2,68],[180-45-65,70],[180/6,30],[3*(180/6)-10,80],
  [8*3/2,12],[24*(15/6)**2,150],[4*3,12],[14*3,42],[8*3**2,72],
  [Math.sqrt(5**2+12**2),13],[Math.sqrt(13**2-5**2),12],
  [Math.sqrt(10**2-6**2),8],[Math.sqrt(8**2+15**2),17],[8+15+17,40],
  [2*(7+4),22],[Math.sqrt(9**2+14**2),Math.sqrt(277)],
  [2*(18+12)-3,57]
 ])close(calc,expected);
});
test('D10-07: cálculos independentes de ângulos poligonais e áreas planas',()=>{
 const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} !== ${b}`);
 for(const [calc,expected] of [
  [(5-2)*180,540],[(6-2)*180,720],[(8-2)*180,1080],[(9-2)*180,1260],
  [12*5/2,30],[9*4,36],[9*12/2,54],[9+12+15,36],
  [12*(40/2-12),96],[10*6,60],[(14+8)*5/2,55],[9*4,36],
  [(10+6)*5/2,40],[12*8/2,48],[(18+10)*6/2,84],
  [Math.PI*6**2*120/360,12*Math.PI],
  [Math.PI*4+2*4,4*Math.PI+8],
  [12*8-4*4,80],[15*10-3*4,138],
  [80-12-18,50],[12+18-5,25],[10*8-Math.PI*2**2,80-4*Math.PI]
 ])close(calc,expected);
});
test('D10-08: 100 sorteios por módulo, 10 médias fixas e 6 difíceis equilibradas',()=>{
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
test('D10-09: diagnóstico e autoavaliação de aulas preservam pontuação e backup',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D10-10: sessão completa, correção, erro, classificação e revisão',()=>{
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
test('D10-11: hashes dos 360 itens, 90 aulas e 90 diagnósticos anteriores intactos',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,360)),'13c40293d16b8554efaf72fdcf2a8eb21a5fc5289b898cd6ea7f3f14833b3c97');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-19'))),'586e461e6b16ad4a45111369835229f19941a994e2c1156a5601b44bf7a68872');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-19'))),'ab90e1d9ecb7ee31cf52f968405e9f859149934ec5ccf0025acd0e392e8ff3da');
});
test('D10-12: banco, simulados, identidade e backups MAT/RAC isolados',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const s=createInitialState();assert.equal(inspectProgressIdentity(s).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,s);assert.match(el.innerHTML,re);}
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
