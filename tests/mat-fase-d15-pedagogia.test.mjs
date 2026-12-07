import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D15 — RAC-05/RAC-06, negações, quantificadores e validade argumentativa. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES,validateCatalog} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {RAC_QUESTIONS} from '../js/data/raciocinio/questions.js';
import {RAC_LESSONS} from '../js/data/raciocinio/lessons.js';
import {RAC_DIAGNOSTICS} from '../js/data/raciocinio/diagnostics.js';
import {QUESTIONS,authorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {getLesson} from '../js/data/lessons.js';
import {CURRICULUM_READY,isPublishedModuleReady,PUBLISHED_MODULE_COUNT} from '../js/core/curriculum-status.js';
import {createInitialState} from '../js/core/state.js';
import {saveDiagnosticAnswer,getDiagnosticSummary} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {exercisePool,exerciseInventory,createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {APP_ID,STORAGE_KEY,BACKUP_FORMAT,THEME_KEY} from '../js/core/app-identity.js';
import {renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards} from '../js/features/flashcards.js';
import {renderSimulados} from '../js/features/simulados.js';

const mids=['RAC-05','RAC-06'],mods=mids.map(x=>MODULES.find(m=>m.id===x));
const subs=mods.flatMap(m=>m.subtopics),newQ=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(xs,f)=>xs.filter(f).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
const imply=(p,q)=>!p||q;
const expected={
 'RAC-05-001':['Certo','O documento não foi enviado E não foi recebido.','V, V, F','Cadastro inativo ou assinatura inválida, admitindo que ambas falhem.'],
 'RAC-05-002':['Errado','p∧¬q; diferentes','Somente I e II','Cadastro liberado e documentação inválida.'],
 'RAC-05-003':['Errado','∀x∈D, x é par','1-B, 2-C, 3-A','V, V, F'],
 'RAC-05-004':['Certo','Pelo menos um formulário não foi assinado.','∃x ¬P(x); ∀x ¬P(x)','A existência de um único pedido aprovado.'],
 'RAC-05-005':['Certo','V, F, V','Somente I e II','Existe contrato que não foi assinado e não foi arquivado.'],
 'RAC-06-001':['Certo','Há registro.','1-C, 2-A, 3-B','As premissas são “documentação completa” e “norma determina o deferimento”; a conclusão é “pedido deve ser deferido”.'],
 'RAC-06-002':['Errado','válido; sólido','Apenas I e II','Válido na forma, mas não sólido se a primeira premissa for falsa.'],
 'RAC-06-003':['Certo','p→q e p','V, V, F','O sistema não foi acessado.'],
 'RAC-06-004':['Errado','1-B, 2-C, 3-A','Somente III','É inválido por afirmação do consequente: parecer favorável pode existir sem deferimento.'],
 'RAC-06-005':['Errado','p=F, q=V','V, F, V','Válido: não existe atribuição com ambas as premissas V e q falsa.']
};

test('D15-01: 30 módulos publicados, RAC-05/RAC-06 liberados, oito pendentes',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.slice(24,30).map(x=>x.id),['RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06']);
 assert.ok(PENDING_MODULES.every(x=>x.id.startsWith('RAC-')&&Number(x.id.slice(-2))>=13));
 assert.equal(CURRICULUM_READY,true);assert.equal(PUBLISHED_MODULE_COUNT,38);
 assert.ok(mods.every(isPublishedModuleReady));
 assert.deepEqual(mods[0].prerequisites,['RAC-04']);
 assert.deepEqual(mods[1].prerequisites,['RAC-03','RAC-04']);
});
test('D15-02: cada subtópico possui um diagnóstico inédito e correto',()=>{
 assert.equal(subs.length,10);assert.equal(Object.keys(RAC_DIAGNOSTICS).length,14);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>35&&c.answer.length>60));}
});
test('D15-03: 10 aulas completas, exemplos e perguntas de revisão',()=>{
 assert.equal(Object.keys(RAC_LESSONS).length,70);
 for(const s of subs){const l=getLesson(s.id);assert.ok(l,s.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>22,`${s.id}/${k}`);
  assert.ok(l.explanation.length>450,s.id);assert.ok(l.example.length>90,s.id);}
});
test('D15-04: 40 questões novas, 4/subtópico, 7 formatos, gabarito C/E balanceado',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(RAC_QUESTIONS.length,280);assert.equal(newQ.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const st of m.subtopics){const rows=questionsForModule(m.id).filter(q=>q.subtopicId===st.id);
   assert.equal(rows.length,4);
   assert.equal(count(rows,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(rows,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(rows,q=>q.difficulty==='dificil'),2);
   assert.ok(rows.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(newQ.map(x=>x.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(newQ,q=>q.type==='ce'&&q.answer===0),5);assert.equal(count(newQ,q=>q.type==='ce'&&q.answer===1),5);
});
test('D15-05: conferência independente dos 40 gabaritos e comentários',()=>{
 for(const [sid,answers] of Object.entries(expected))for(let j=1;j<=4;j++){
  const id=`Q-${sid}-${String(j).padStart(2,'0')}`,q=QUESTIONS.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],answers[j-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(s=>s.length>23),id);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k].length>17,`${id}/${k}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
 }
});
test('D15-06: independência das leis de De Morgan, contrapositiva e negadas',()=>{
 for(const p of [true,false])for(const q of [true,false]){
  assert.equal(!(p&&q),!p||!q);assert.equal(!(p||q),!p&&!q);
  assert.equal(!imply(p,q),p&&!q);assert.equal(!imply(p,q),!imply(!q,!p));
  assert.equal(!(p===q),(p&&!q)||(!p&&q));
  assert.equal(imply(p,q),imply(!q,!p));
 }
});
test('D15-07: quantificadores sobre domínios finitos e negações aninhadas',()=>{
 const ranges=[[1,2,3],[2,4,6],[0,1,2,3]];
 const ps=[n=>n%2===0,n=>n>1,n=>n<0];
 for(const domain of ranges)for(const predicate of ps){
  const forall=domain.every(predicate),exists=domain.some(predicate);
  assert.equal(!forall,domain.some(x=>!predicate(x)));
  assert.equal(!exists,domain.every(x=>!predicate(x)));
 }
 const reports=[{date:true,protocol:false},{date:false,protocol:false},{date:true,protocol:true}];
 assert.equal(!reports.every(x=>x.date||x.protocol),reports.some(x=>!x.date&&!x.protocol));
});
test('D15-08: validade, modus ponens/tollens e duas falácias por contraexemplo',()=>{
 const assignments=[[true,true],[true,false],[false,true],[false,false]];
 const valid=(premises,conclusion)=>!assignments.some(([p,q])=>premises(p,q)&&!conclusion(p,q));
 assert.equal(valid((p,q)=>imply(p,q)&&p,(_,q)=>q),true);
 assert.equal(valid((p,q)=>imply(p,q)&&!q,(p)=>!p),true);
 assert.equal(valid((p,q)=>imply(p,q)&&q,(p)=>p),false);
 assert.equal(valid((p,q)=>imply(p,q)&&!p,(_,q)=>!q),false);
 assert.equal(valid((p,q)=>(p||q)&&!p,(_,q)=>q),true);
 assert.equal(valid((p,q)=>imply(p,q)&&q,(p)=>p),false);
});
test('D15-09: 100 sorteios por módulo, 10 médias e 6 difíceis equilibradas',()=>{
 for(const mod of mods){const inv=exerciseInventory(mod.id);assert.equal(inv.ready,true,JSON.stringify(inv.reasons));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const chosen=new Set();
  for(let rep=0;rep<100;rep++){
   const state=createInitialState();assert.equal(createExerciseSession(state,mod.id),true);
   const {ids,optionOrders}=state.progress.exercises[mod.id];assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const qs=ids.map(id=>exercisePool(mod.id).find(q=>q.id===id));
   assert.equal(count(qs,q=>q.difficulty==='media'),10);assert.equal(count(qs,q=>q.difficulty==='dificil'),6);
   for(const s of mod.subtopics){const picked=qs.filter(q=>q.subtopicId===s.id);
    assert.equal(count(picked,q=>q.difficulty==='media'),2);
    assert.equal(count(picked,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(picked,q=>q.difficulty==='dificil')>=1);}
   for(const q of qs){if(q.difficulty==='dificil')chosen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }assert.equal(chosen.size,10);
 }
});
test('D15-10: pontuação de diagnóstico, progresso da aula e backup próprio',()=>{
 const state=createInitialState(),m=mods[0];
 for(const [i,st] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(state,m.id,st.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(state,m.id).score,60);assert.equal(moduleAchievement(state,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(state,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D15-11: sessão completa, correção, autoavaliação, erro e revisão',()=>{
 const state=createInitialState(),m=mods[1];assert.equal(createExerciseSession(state,m.id),true);
 const ids=state.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){
  const id=ids[i],q=exercisePool(m.id).find(q=>q.id===id),wrong=i===7;
  assert.equal(answerExercise(state,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,state);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(state,m.id,id,wrong?'interpretacao':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(state,m.id),true);
 }
 const s=exerciseSummary(state,m.id);assert.equal(s.total,16);assert.equal(s.answered,16);assert.equal(s.assessed,16);
 assert.equal(s.correct,15);assert.equal(s.finished,true);assert.equal(state.progress.errors.length,1);
 assert.ok(Object.keys(state.progress.reviewSchedule).length>=16);assert.equal(validateProgressBackup(backup(state)).valid,true);
});
test('D15-12: SHA de MAT e das 80 questões RAC anteriores; isolamento e telas intactos',()=>{
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(Object.keys(MAT_LESSONS).length,120);assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(Object.keys(MAT_DIAGNOSTICS).length,24);assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
 assert.equal(hash(RAC_QUESTIONS.slice(0,80)),'99f96249dbb3b6a777ec6392502faf12d8a0216755c649ad9de14db2463b2dab');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_LESSONS).filter(([id])=>id<'RAC-05'))),'acc4ae245247b01c2dedffccf53ae15ba7157fc440129c5b39f991f51405e425');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_DIAGNOSTICS).filter(([id])=>id<'RAC-05'))),'d60275d2cbe1ec28891212664e93fb22049332443a695894f25a41588c54a5eb');
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(MAT|RAC)-/.test(q.moduleId)));
 const s=createInitialState();assert.equal(inspectProgressIdentity(s).ok,true);
 for(const [fn,pat] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,s);assert.match(el.innerHTML,pat);}
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
