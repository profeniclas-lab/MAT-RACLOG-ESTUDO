import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** D19: últimos módulos, conferência matemática independente, fluxo e regressão. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {ALL_PLANNED_MODULES,MODULES,PENDING_MODULES,validateCatalog} from '../js/data/modules.js';
import {RAC_QUESTIONS} from '../js/data/raciocinio/questions.js';
import {RAC_LESSONS} from '../js/data/raciocinio/lessons.js';
import {RAC_DIAGNOSTICS} from '../js/data/raciocinio/diagnostics.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {QUESTIONS,authorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {getLesson} from '../js/data/lessons.js';
import {CATALOG_READY,CURRICULUM_READY,PUBLISHED_MODULE_COUNT,isPublishedModuleReady} from '../js/core/curriculum-status.js';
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
import {renderModules} from '../js/features/modules.js';
const mids=['RAC-13','RAC-14'], mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics);
const fresh=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(a,p)=>a.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
// Respostas editoriais estáticas; não são reconstruídas a partir do campo answer das questões.
const expected={
 'RAC-13-001':['Errado','Não houve autorização','Apenas I e II','Capacitação não concluída e credencial concedida'],
 'RAC-13-002':['Certo','conferida','V, F, F','A=F, B=F, C=F'],
 'RAC-13-003':['Errado','1-X, 2-Y, 3-Z','Somente I e II','Não é possível determinar uma única caixa'],
 'RAC-13-004':['Certo','Nenhum técnico do setor A entrou na sala C','F, V, V','Ela produz alguém simultaneamente em B e fora de B'],
 'RAC-13-005':['Errado','Somente I e II','Ana verdadeira e Beto mentiroso','Exatamente um é verdadeiro, mas não se sabe qual'],
 'RAC-14-001':['Certo','Superior esquerdo','V, V, V','Esquerda'],
 'RAC-14-002':['Errado','(−4,−5)','1-C, 2-A, 3-B','(2,5)'],
 'RAC-14-003':['Certo','(2,4)','V, V, V','5 unidades'],
 'RAC-14-004':['Errado','7','1-B, 2-C, 3-A','15'],
 'RAC-14-005':['Certo','36','V, V, F','23']
};
test('D19-01: currículo final 38/38, sem pendentes e pré-requisitos intactos',()=>{
 assert.deepEqual(validateCatalog(),[]);assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CATALOG_READY,true);assert.equal(CURRICULUM_READY,true);
 assert.deepEqual(MODULES.slice(-14).map(m=>m.id),Array.from({length:14},(_,i)=>`RAC-${String(i+1).padStart(2,'0')}`));
 assert.deepEqual(mods[0].prerequisites,['RAC-04','RAC-06']);
 assert.deepEqual(mods[1].prerequisites,['RAC-08','RAC-09']);
 assert.ok(mods.every(isPublishedModuleReady));
});
test('D19-02: dez flashcards completos, um por subtópico',()=>{
 assert.equal(subs.length,10);assert.equal(Object.keys(RAC_DIAGNOSTICS).length,14);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>30&&c.answer.length>65));}
});
test('D19-03: dez aulas individuais com explicações desenvolvidas e oito campos',()=>{
 assert.equal(Object.keys(RAC_LESSONS).length,70);
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const field of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[field]==='string'&&l[field].length>22,`${t.id}/${field}`);
  assert.ok(l.explanation.length>450 && l.example.length>90,t.id);
 }
});
test('D19-04: quarenta questões novas e sete formatos com distribuição prescrita',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(RAC_QUESTIONS.length,280);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const t of m.subtopics){const qs=questionsForModule(m.id).filter(q=>q.subtopicId===t.id);
   assert.equal(qs.length,4);assert.equal(count(qs,q=>q.type==='ce'&&q.difficulty==='media'),1);
   assert.equal(count(qs,q=>q.type!=='ce'&&q.difficulty==='media'),1);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),2);
   assert.ok(qs.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});
test('D19-05: gabaritos estáticos para as 40 questões e comentários específicos',()=>{
 for(const [sid,answers] of Object.entries(expected))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`;
  const q=QUESTIONS.find(q=>q.id===id);assert.ok(q,id);
  assert.equal(q.options[q.answer],answers[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(x=>x.length>25),id);
  for(const field of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[field].length>20,`${id}/${field}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
 }
});
test('D19-06: condicionais, contrapositivas e encadeamentos verificados por tabela de verdade',()=>{
 const vals=[false,true],imp=(a,b)=>!a||b;
 for(const p of vals)for(const q of vals){assert.equal(imp(p,q),imp(!q,!p));}
 for(const a of vals)for(const b of vals)for(const c of vals)for(const d of vals){
  if(imp(a,b)&&imp(b,c)&&imp(c,d)&&!d){assert.equal(a,false);assert.equal(b,false);assert.equal(c,false);}
  if(imp(a,b)&&imp(b,c)&&a)assert.equal(c,true);
 }
 assert.equal(vals.flatMap(p=>vals.map(q=>imp(p,q))).filter(Boolean).length,3);
});
test('D19-07: exclusões, etiquetas e depoimentos enumerados independentemente',()=>{
 const labelCases=['A','B','C'].map(prize=>({prize,truths:[prize==='A',prize!=='A',prize==='C']}));
 assert.deepEqual(labelCases.filter(x=>x.truths.filter(Boolean).length===1).map(x=>x.prize),['A','B']);
 const statements=[];for(const a of [false,true])for(const b of [false,true]){
  if(a===!b && b===(a&&b))statements.push([a,b]);}
 assert.deepEqual(statements,[[true,false]]);
 const symmetric=[];for(const c of [false,true])for(const d of [false,true]){
  if(c===!d && d===!c)symmetric.push([c,d]);}
 assert.deepEqual(symmetric,[[false,true],[true,false]]);
});
test('D19-08: rotações e espelhamentos conferidos por transformações explícitas',()=>{
 const directions=['↑','→','↓','←'];const turn=(v,n)=>directions[(directions.indexOf(v)+n+16)%4];
 assert.deepEqual(directions.map(v=>turn(v,1)),['→','↓','←','↑']);
 assert.equal(turn(turn(turn('↑',1),2),-1),'↓');
 assert.equal(turn(turn('→',3),3),'←');
 const vertical=([x,y])=>[-x,y],horizontal=([x,y])=>[x,-y],half=([x,y])=>[-x,-y];
 assert.deepEqual(vertical([3,2]),[-3,2]);assert.deepEqual(horizontal([-4,5]),[-4,-5]);
 assert.deepEqual(half(vertical([2,-5])),[2,5]);
});
test('D19-09: trajetórias, coordenadas e grades verificadas por aritmética direta',()=>{
 const step=[[5,0],[0,-2],[-3,0],[0,6]].reduce(([x,y],[a,b])=>[x+a,y+b],[0,0]);
 assert.deepEqual(step,[2,4]);
 const [x,y]=[[6,0],[0,4],[-2,0],[0,-1]].reduce(([x,y],[a,b])=>[x+a,y+b],[0,0]);
 assert.deepEqual([x,y],[4,3]);assert.equal(Math.hypot(x,y),5);
 assert.equal(2*2+3,7);
 assert.equal((3*2-2*3)+(3*3-2*2)+(3*4-2*1),15);
 assert.deepEqual([[1,2],[3,3],[2,1]].map(([i,j],n)=>n===0?[i+1,j]:n===1?[i,j-1]:[i-1,j]),[[2,2],[3,2],[1,1]]);
});
test('D19-10: fluxogramas e decisões validados por execução independente',()=>{
 const process=x=>((x%2===0?x/2:x+5)*3);
 assert.equal(process(7),36);
 let x=8;x=x>=8?x-3:2*x;x=x%2!==0?x+4:x/2;assert.equal(x,9);
 let y=2,steps=0;while(y<15){y=2*y+1;steps++;if(steps>10)throw Error('laço infinito');}
 assert.deepEqual([y,steps],[23,3]);
 assert.equal(10>10,false);
});
test('D19-11: 100 sessões, 10 médias + 6 difíceis; fluxo completo, erro e revisão',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);assert.equal(inv.ready,true,JSON.stringify(inv.reasons));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const seen=new Set();for(let i=0;i<100;i++){const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true);
   const {ids,optionOrders}=state.progress.exercises[m.id];assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const chosen=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(chosen,q=>q.difficulty==='media'),10);assert.equal(count(chosen,q=>q.difficulty==='dificil'),6);
   for(const t of m.subtopics){const inTopic=chosen.filter(q=>q.subtopicId===t.id);
    assert.equal(count(inTopic,q=>q.difficulty==='media'),2);
    assert.ok(count(inTopic,q=>q.difficulty==='dificil')>=1);}
   for(const q of chosen){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}}
  assert.equal(seen.size,10);
 }
 const st=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(st,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(st,m.id).score,60);
 assert.equal(moduleAchievement(st,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(st,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(st,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(createExerciseSession(st,m.id),true);
 const ids=st.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){const q=exercisePool(m.id).find(q=>q.id===ids[i]),wrong=i===5;
  assert.equal(answerExercise(st,m.id,q.id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,st);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(st,m.id,q.id,wrong?'interpretacao':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(st,m.id),true);}
 const outcome=exerciseSummary(st,m.id);
 assert.equal(outcome.total,16);assert.equal(outcome.answered,16);assert.equal(outcome.assessed,16);
 assert.equal(outcome.correct,15);assert.equal(outcome.finished,true);
 assert.equal(st.progress.errors.length,1);assert.ok(Object.keys(st.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(st)).valid,true);
});
test('D19-12: integridade dos 720 itens anteriores, isolamento, telas e backup',()=>{
 assert.equal(MAT_QUESTIONS.length,480);
 assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
 assert.equal(hash(RAC_QUESTIONS.slice(0,240)),'e28d9b6d5041e781b3969d72ac9b3689fb5c65d56fee0d7fe2cb558c05d2b492');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_LESSONS).filter(([id])=>id<'RAC-13'))),'a7e87c1db0bcd061cb1bfddcc865dd601e217a8db824a2f94bcb8f8355ee9427');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_DIAGNOSTICS).filter(([id])=>id<'RAC-13'))),'f8c609d068f8287a5f83a4edc9332e5b360d27f79961825e777e668e5d9f99b8');
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(?:MAT|RAC)-/.test(q.moduleId)));
 const st=createInitialState();assert.equal(inspectProgressIdentity(st).ok,true);
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const r=root();fn(r,st);assert.match(r.innerHTML,re);}
 const el=root();renderModules(el,st);assert.match(el.innerHTML,/38 disponíveis · 0 em preparação/);
 assert.match(el.innerHTML,/Todos os módulos estão disponíveis para estudo/);
 assert.equal(validateProgressBackup(backup(st)).valid,true);
 st.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(st)).valid,false);
});
