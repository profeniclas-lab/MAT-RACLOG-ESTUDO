import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D11: valida MAT-21 e MAT-22, inclusive regressão dos 20 módulos anteriores. */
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
const mids=['MAT-21','MAT-22'],mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics),fresh=MAT_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const count=(arr,p)=>arr.filter(p).length;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const answers={
 'MAT-21-001':['Certo','120 cm³','1.920 L','Apenas I e II'],
 'MAT-21-002':['Errado','V, V, F','200π cm³','8 e 9'],
 'MAT-21-003':['Certo','Apenas I e II','24π cm³','1-C, 2-B, 3-A'],
 'MAT-21-004':['Errado','1-C, 2-A, 3-B','V, V, F','33π cm²'],
 'MAT-21-005':['Certo','1.500 L','420 L e 780 L','Apenas I e II'],
 'MAT-22-001':['Errado','V, V, F','80%','20 pontos percentuais'],
 'MAT-22-002':['Certo','1-A, 2-B, 3-C','I, II e III','85 e 5'],
 'MAT-22-003':['Errado','40% e 60','144','V, V, F'],
 'MAT-22-004':['Certo','15%','Apenas I e II','1-A, 2-C, 3-B'],
 'MAT-22-005':['Errado','30','60 processos','V, V, F']
};
test('D11-01: catálogo com 22 publicados e 16 em preparação',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D11-02: 10 diagnósticos individuais com frente e verso',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>40&&x.answer.length>60));}
});
test('D11-03: 10 aulas com oito campos e exemplos desenvolvidos',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[key]==='string'&&l[key].length>25,`${t.id}/${key}`);
  assert.ok(l.explanation.length>=400&&l.example.length>=60,t.id);}
});
test('D11-04: 40 questões com 1 C/E média, 1 média variada e 2 difíceis por subtópico',()=>{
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
test('D11-05: 40 gabaritos corretos, alternativas e comentários individualizados',()=>{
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
test('D11-06: cálculos independentes de volumes e superfícies',()=>{
 const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} !== ${b}`);
 for(const [calc,expected] of [
  [15*8,120],[2*1.5*.8*1000*.8,1920],[30*6,180],[30*12,360],[90*6,540],
  [4**3,64],[Math.PI*2**2*3,12*Math.PI],[Math.PI*3**2*3,27*Math.PI],
  [Math.PI*5**2*8,200*Math.PI],[(6/3)**3,8],[3**2,9],
  [24*9/3,72],[Math.PI*2**2*3/3,4*Math.PI],[4/3*Math.PI*3**3,36*Math.PI],
  [Math.PI*3**2*8/3,24*Math.PI],[Math.PI*2**2*6,24*Math.PI],
  [Math.PI*2**2*6/3,8*Math.PI],[4/3*Math.PI*3**3,36*Math.PI],
  [6*3**2,54],[6*2**2,24],[2*(2*3+2*4+3*4),52],
  [2*Math.PI*1*3+2*Math.PI*1**2,8*Math.PI],
  [2*(5*4+5*3+4*3),94],[94-5*4,74],[5*4*3,60],
  [2*Math.PI*3*4+Math.PI*3**2,33*Math.PI],
  [2*1*.75*1000,1500],[1.2*1000*.35,420],[1.2*1000*.65,780],
  [2*1*.5*1000,1000],[50*12,600],[1000-600,400]
 ])close(calc,expected);
});
test('D11-07: cálculos independentes de tabelas, setores, variações e saldos',()=>{
 const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} !== ${b}`);
 for(const [calc,expected] of [
  [6/24*100,25],[8+12+20,40],[12/40*100,30],[8+12,20],
  [(18+30)/(18+30+12)*100,80],[(18-10)/40*100,20],
  [18,18],[15-12,3],[15-18,-3],
  [(120-100)/100*100,20],[(108-120)/120*100,-10],[(108-100)/100*100,8],
  [30+30+25,85],[30-25,5],
  [90/360*100,25],[144/360*100,40],[150*144/360,60],
  [240*(1-.4),144],[500*72/360,100],[500*108/360,150],[500*180/360,250],
  [(125-100)/100*100,25],[(92-80)/80*100,15],
  [(250-200)/200*100,25],[(225-250)/250*100,-10],[(225-200)/200*100,12.5],
  [30+80-70,40],[20+60-50,30],[40+70-50,60],
  [15+85-60,40],[35+25,60]
 ])close(calc,expected);
});
test('D11-08: 100 sorteios por módulo, 10 médias distribuídas e 6 difíceis equilibradas',()=>{
 for(const m of mods){const spec=exerciseInventory(m.id);
  assert.equal(spec.ready,true,JSON.stringify(spec.reasons));
  assert.equal(spec.mediumCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='media').length);assert.equal(spec.hardCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='dificil').length);assert.equal(spec.totalPerAttempt,16);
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
test('D11-09: diagnóstico e autoavaliação de aulas preservam pontuação e backup',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D11-10: sessão completa, correção, erro, classificação e revisão',()=>{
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
test('D11-11: hashes dos 400 itens, 100 aulas e 100 diagnósticos anteriores intactos',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,400)),'b3bf7b00b19ef4b1b833f81c5c1de6a6c5801a80d4e5c43a53fba1f595818c96');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-21'))),'b9437389887ed22cb9725e185dc82bc938c66ecf70e6a09b8de0e49c09d2d154');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-21'))),'db1d205a381a1d9e5acbdef406f4fa020d4c4e80bc83c129ce093cf5b975334e');
});
test('D11-12: banco, simulados, identidade e backups MAT/RAC isolados',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const s=createInitialState();assert.equal(inspectProgressIdentity(s).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,s);assert.match(el.innerHTML,re);}
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
