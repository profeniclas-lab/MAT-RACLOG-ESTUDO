import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D18 — RAC-11/RAC-12: revisão de problemas, contagens, sorteios e isolamento. */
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
import {CURRICULUM_READY,PUBLISHED_MODULE_COUNT,isPublishedModuleReady} from '../js/core/curriculum-status.js';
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
const mids=['RAC-11','RAC-12'];
const mods=mids.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m.subtopics);
const fresh=RAC_QUESTIONS.filter(q=>mids.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(xs,p)=>xs.filter(p).length;
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
// Gabaritos fixados independentemente do arquivo de questões; não são gerados com base em q.answer.
const expected={
 'RAC-11-001':['Errado','19 anos','I, II e III','31 anos'],
 'RAC-11-002':['Errado','V, V, F','1-A, 2-B, 3-C','A=18, B=12, C=14'],
 'RAC-11-003':['Certo','60','120','32 unidades'],
 'RAC-11-004':['Certo','9','V, V, F','21'],
 'RAC-11-005':['Certo','Somente I e II','1-B, 2-C, 3-A','x=12, y=8'],
 'RAC-12-001':['Errado','12','36','24'],
 'RAC-12-002':['Errado','7/10','I, II e III','1/3'],
 'RAC-12-003':['Errado','1-B, 2-C, 3-A','16','48'],
 'RAC-12-004':['Certo','V, V, F','4/7','15/56'],
 'RAC-12-005':['Certo','8','1-B, 2-C, 3-A','30']
};

test('D18-01: catálogo íntegro, RAC-11/12 disponíveis e RAC-13/14 pendentes',()=>{
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(ALL_PLANNED_MODULES.length,38);assert.equal(MODULES.length,38);
 assert.equal(PENDING_MODULES.length,0);assert.deepEqual(PENDING_MODULES.map(m=>m.id),[]);
 assert.equal(PUBLISHED_MODULE_COUNT,38);assert.equal(CURRICULUM_READY,true);
 assert.deepEqual(MODULES.slice(-14).map(m=>m.id),Array.from({length:14},(_,i)=>`RAC-${String(i+1).padStart(2,'0')}`));
 assert.ok(mods.every(isPublishedModuleReady));
 assert.deepEqual(mods[0].prerequisites,['RAC-07','RAC-08','MAT-06']);
 assert.deepEqual(mods[1].prerequisites,['RAC-07','MAT-24']);
});

test('D18-02: exatamente um cartão diagnóstico por subtópico, pergunta e verso completos',()=>{
 assert.equal(subs.length,10);assert.equal(Object.keys(RAC_DIAGNOSTICS).length,14);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  assert.ok(cards.every(c=>c.question.length>30&&c.answer.length>65));}
});

test('D18-03: dez aulas, oito campos, explicações e exemplos resolvidos',()=>{
 assert.equal(Object.keys(RAC_LESSONS).length,70);
 for(const s of subs){const l=getLesson(s.id);assert.ok(l,s.id);
  for(const k of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(typeof l[k]==='string'&&l[k].length>22,`${s.id}/${k}`);
  assert.ok(l.explanation.length>450&&l.example.length>90,s.id);}
});

test('D18-04: 40 questões inéditas, quatro por subtópico, dificuldade e sete formatos',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(RAC_QUESTIONS.length,280);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);assert.equal(fresh.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const s of m.subtopics){const qs=questionsForModule(m.id).filter(q=>q.subtopicId===s.id);
   assert.equal(qs.length,4);assert.equal(count(qs,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),2);
   assert.ok(qs.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));}}
 assert.deepEqual(new Set(fresh.map(q=>q.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(fresh,q=>q.type==='ce'&&q.answer===1),5);
});

test('D18-05: 40 gabaritos estáticos, distratores únicos e comentários por opção',()=>{
 for(const [sid,answers] of Object.entries(expected))for(let i=1;i<=4;i++){
  const id=`Q-${sid}-${String(i).padStart(2,'0')}`,q=QUESTIONS.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.options[q.answer],answers[i-1],id);
  assert.equal(q.options.length,q.optionComments.length,id);
  assert.equal(new Set(q.options).size,q.options.length,id);
  assert.ok(q.optionComments.every(x=>x.length>25),id);
  for(const f of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[f].length>20,`${id}/${f}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);}
});

test('D18-06: verificação matemática independente de idades e raciocínio reverso',()=>{
 const ages=[];
 for(let n=0;n<=44;n++){const m=44-n;if(m-4===3*(n-4)&&n>=4)ages.push([m,n]);}
 assert.deepEqual(ages,[[31,13]]);
 assert.equal((46-8)/2,19);assert.equal((57-12)/3,15);
 assert.equal(4*(12+5)-8,60);
 assert.equal((21-3)/2+7,16);
 assert.equal((34-7)/3,9);
});

test('D18-07: restrições e proporcionalidade conferidas por enumeração e pesos',()=>{
 const solutions=[];for(let x=1;x<21;x++){const y=20-x;if(x>y&&x%3===0&&x>4&&x<15&&y%2===0)solutions.push([x,y]);}
 assert.deepEqual(solutions,[[12,8]]);
 const shares=[2,5].map(w=>84*w/7);assert.deepEqual(shares,[24,60]);
 assert.deepEqual([3,2,1].map(w=>240*w/6),[120,80,40]);
 let k=(12-4)/(5-3);assert.equal((3+5)*k,32);
 const box=[];for(let A=0;A<=32;A++)for(let B=0;B<=30;B++){const C=30-A-B+14;
  if(A+B===30&&B+C===26&&A+C===32)box.push([A,B,C]);}
 assert.deepEqual(box,[[18,12,14]]);
});

test('D18-08: enumeração independente de senhas, comissões e blocos',()=>{
 const digits=[1,2,3,4,5];
 const passwords=[];for(const a of digits.filter(x=>x%2===0))for(const b of digits)for(const c of digits)
  if(new Set([a,b,c]).size===3)passwords.push(`${a}${b}${c}`);
 assert.equal(passwords.length,24);
 const labels=['A','B','C','D'];let codes=0;for(const a of labels)for(const b of labels)for(const d of [0,2,4])if(a!==b)codes++;
 assert.equal(codes,36);
 let teams=0,teamsWithMath=0;for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++){
  teams++;if([a,b,c].some(x=>x<2))teamsWithMath++;}
 assert.equal(teams,20);assert.equal(teamsWithMath,16);
 const permute=a=>a.length===0?[[]]:a.flatMap((v,i)=>permute([...a.slice(0,i),...a.slice(i+1)]).map(t=>[v,...t]));
 assert.equal(permute([0,1,2,3,4]).filter(p=>Math.abs(p.indexOf(0)-p.indexOf(1))===1).length,48);
});

test('D18-09: probabilidades conferidas por contagem exaustiva dos resultados',()=>{
 const divisible=Array.from({length:30},(_,i)=>i+1).filter(x=>x%4===0||x%6===0);
 assert.equal(divisible.length,10);assert.equal(divisible.length/30,1/3);
 const from20=Array.from({length:20},(_,i)=>i+1).filter(x=>x%3===0||x%5===0);
 assert.equal(from20.length,9);
 let oneGreen=0;for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b&&Number(a<3)+Number(b<3)===1)oneGreen++;
 assert.equal(oneGreen,24);assert.equal(oneGreen/(7*6),4/7);
 let blueThenRed=0;for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b&&a<5&&b>=5)blueThenRed++;
 assert.equal(blueThenRed,15);assert.equal(blueThenRed/(8*7),15/56);
 assert.equal(47+38-(80-12),17);assert.equal(47-17,30);
});

test('D18-10: 100 sorteios em cada módulo, 10 médias + 6 difíceis distribuídas',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);assert.equal(inv.ready,true,JSON.stringify(inv.reasons));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const seen=new Set();for(let i=0;i<100;i++){const st=createInitialState();assert.equal(createExerciseSession(st,m.id),true);
   const {ids,optionOrders}=st.progress.exercises[m.id];assert.equal(ids.length,16);
   assert.equal(new Set(ids).size,16);
   const chosen=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(chosen,q=>q.difficulty==='media'),10);assert.equal(count(chosen,q=>q.difficulty==='dificil'),6);
   for(const t of m.subtopics){const xs=chosen.filter(q=>q.subtopicId===t.id);
    assert.equal(count(xs,q=>q.difficulty==='media'),2);assert.ok(count(xs,q=>q.difficulty==='dificil')>=1);}
   for(const q of chosen){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);}
  }assert.equal(seen.size,10);}
});

test('D18-11: diagnóstico, aula, sessão completa, erro, autoavaliação, backup',()=>{
 const st=createInitialState(),m=mods[0];
 for(const [i,s] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(st,m.id,s.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(st,m.id).score,60);
 assert.equal(moduleAchievement(st,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(st,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(st,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(createExerciseSession(st,m.id),true);
 const ids=st.progress.exercises[m.id].ids;
 for(let i=0;i<ids.length;i++){const id=ids[i],q=exercisePool(m.id).find(q=>q.id===id),wrong=i===6;
  assert.equal(answerExercise(st,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(i===0){const el=root();renderExercises(el,m.id,st);assert.match(el.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(st,m.id,id,wrong?'interpretacao':'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(st,m.id),true);}
 const x=exerciseSummary(st,m.id);assert.equal(x.total,16);assert.equal(x.answered,16);assert.equal(x.assessed,16);
 assert.equal(x.correct,15);assert.equal(x.finished,true);assert.equal(st.progress.errors.length,1);
 assert.ok(Object.keys(st.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(st)).valid,true);
});

test('D18-12: preservar 680 anteriores, MAT integral, identidades e UI global',()=>{
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(hash(MAT_QUESTIONS),'120e4f7be618b5287922944081b253a7f4371f1ccd81287ba108db0d9dc66829');
 assert.equal(Object.keys(MAT_LESSONS).length,120);assert.equal(hash(MAT_LESSONS),'5e378a7b379b378ebcb035515694230baeadb2c9f103a235b1ad6c9d2bb71771');
 assert.equal(Object.keys(MAT_DIAGNOSTICS).length,24);assert.equal(hash(MAT_DIAGNOSTICS),'e9724048c28a3010ace58e275e011292dd46eecc7d6db5db7162e1fcf0048db2');
 assert.equal(hash(RAC_QUESTIONS.slice(0,200)),'2b9671a9ebc17e712b6a8a2597fc4c831967330404fc2666ed515b0eb06757c3');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_LESSONS).filter(([id])=>id<'RAC-11'))),'1d5c0c322513a135079e3f956923fd28bb9d053be88ea407d2749f0a010ed5e8');
 assert.equal(hash(Object.fromEntries(Object.entries(RAC_DIAGNOSTICS).filter(([id])=>id<'RAC-11'))),'03208b47d67a995309a4bc34dc2a23caba4498ad1dee4e978f15760890cea119');
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.ok(QUESTIONS.every(q=>/^(?:MAT|RAC)-/.test(q.moduleId)));
 const st=createInitialState();assert.equal(inspectProgressIdentity(st).ok,true);
 for(const [fn,pat] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const el=root();fn(el,st);assert.match(el.innerHTML,pat);}
 assert.equal(validateProgressBackup(backup(st)).valid,true);
 st.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(st)).valid,false);
});
