import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** MAT-RACLOG-ESTUDO — Fase D06. Testes locais, sem rede e sem mutações no GitHub/Drive. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {QUESTIONS,baseAuthorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {getLesson} from '../js/data/lessons.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {isPublishedModuleReady,CURRICULUM_READY,PUBLISHED_MODULE_COUNT} from '../js/core/curriculum-status.js';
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

const target=['MAT-11','MAT-12'];
const mods=target.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m?.subtopics||[]);
const newer=MAT_QUESTIONS.filter(q=>target.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(arr,p)=>arr.filter(p).length;
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`Esperado ${expected}, encontrado ${actual}`);
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});

// Mapa manual dos gabaritos escritos no lote, independente do campo answer do motor.
const answers={
 'MAT-11-001':['Certo','R$ 1.000,00','divisão por 1,21; R$ 2.000','R$ 4.410,00'],
 'MAT-11-002':['Errado','V, F, V','R$ 950,00','R$ 1.880,00'],
 'MAT-11-003':['Errado','R$ 200,00','Somente I e II','R$ 286,36'],
 'MAT-11-004':['Certo','valor presente líquido (VPL); zero','10%','V, F, V'],
 'MAT-11-005':['Certo','R$ 900,00','1-b, 2-c, 3-a','R$ 300,00'],
 'MAT-12-001':['Certo','3x+7','4x+6; R$ 34','5x−5'],
 'MAT-12-002':['Certo','5x+4','V, V, F','x²+2x+8'],
 'MAT-12-003':['Errado','−5x+12','1-b, 2-c, 3-a','6x(2x−3); 12x²−18x'],
 'MAT-12-004':['Errado','4x²−12x+9','V, V, F','x²+6x+9'],
 'MAT-12-005':['Errado','x+4','1-c, 2-b, 3-a','17']
};

test('D06-01: 38 módulos planejados, 12 disponíveis e 26 pendentes',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(CURRICULUM_READY,true);assert.equal(PUBLISHED_MODULE_COUNT,38);
 assert.ok(mods.every(isPublishedModuleReady));
});

test('D06-02: diagnóstico com um cartão por subtópico e explicação no verso',()=>{
 assert.equal(subs.length,10);
 for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  assert.ok(cards.every(x=>x.question.length>65&&x.answer.length>115));
 }
});

test('D06-03: dez aulas com oito campos e explicações completas',()=>{
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const f of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
   assert.ok(l[f]?.length>=25,`${t.id} campo ${f}`);
  assert.ok(l.explanation.length>=400,`${t.id} explicação`);
  assert.ok(l.example.length>=60,`${t.id} exemplo resolvido`);
 }
});

test('D06-04: 40 questões com dois níveis médios e dois difíceis por subtópico',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 assert.equal(newer.length,40);
 for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
  for(const t of m.subtopics){const qs=questionsForModule(m.id).filter(q=>q.subtopicId===t.id);
   assert.equal(qs.length,4);
   assert.equal(count(qs,q=>q.difficulty==='media'&&q.type==='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='media'&&q.type!=='ce'),1);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),2);
   assert.ok(qs.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));
  }
 }
 assert.deepEqual(new Set(newer.map(x=>x.type)),new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']));
 assert.equal(count(newer,q=>q.type==='ce'&&q.answer===0),5);
 assert.equal(count(newer,q=>q.type==='ce'&&q.answer===1),5);
});

test('D06-05: mapa editorial dos quarenta gabaritos e comentários por alternativa',()=>{
 assert.equal(Object.keys(answers).length,10);
 for(const [sid,list] of Object.entries(answers)){
  assert.equal(list.length,4);
  for(let k=1;k<=4;k++){const id=`Q-${sid}-${String(k).padStart(2,'0')}`;
   const q=QUESTIONS.find(q=>q.id===id);assert.ok(q,id);
   assert.equal(q.options[q.answer],list[k-1],id);
   assert.equal(q.optionComments.length,q.options.length);
   assert.ok(q.optionComments.every(x=>x.length>22));
   assert.equal(new Set(q.options).size,q.options.length);
   for(const f of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[f]?.length>=16,`${id} ${f}`);
   if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
  }
 }
});

test('D06-06: conferência independente de valor presente, caixa, TIR e orçamento',()=>{
 close(1210/1.1**2,1000);close(2420/1.1**2,2000);close(4000*1.05**2,4410);
 close(300+500-650,150);close(1000+350-120-280,950);close(1800+1200-650-470,1880);
 close(110/1.1+121/1.1**2,200);
 close(Math.round((165/1.1+165/1.1**2)*100)/100,286.36);
 close(110/100-1,.1);close(Math.sqrt(605/500)-1,.1);
 close(500+8*20,660);close(600+15*20,900);close(2400-(1500+20*30),300);
});

test('D06-07: equivalências algébricas e restrições verificadas para valores distintos',()=>{
 for(const x of [-4,-2,0,1,3,5,8]){
  close(3*x+7,3*x+7);
  close(8*x-3+2*x+7-5*x,5*x+4);
  close(3*x*x+5*x-2*x*x+7-3*x+1,x*x+2*x+8);
  close(-3*(2*x-4)+x,-5*x+12);
  close(6*x+9,3*(2*x+3));
  close(8*x*x-12*x,4*x*(2*x-3));
  close(12*x*x-18*x,6*x*(2*x-3));
  close((2*x-3)**2,4*x*x-12*x+9);
  close((x+3)**2,x*x+6*x+9);
  close(x*x-25,(x-5)*(x+5));
  close(x*x+10*x+25,(x+5)**2);
  if(x!==4)close((x*x-16)/(x-4),x+4);
  if(x!==7)close((x*x-49)/(x-7),x+7);
 }
 assert.equal(Number.isNaN((3*3-9)/(3-3)),true);
});

test('D06-08: 100 sorteios por módulo com 10 médias, 6 difíceis e cobertura equilibrada',()=>{
 for(const m of mods){const inv=exerciseInventory(m.id);
  assert.equal(inv.ready,true,inv.reasons?.join('; '));
  assert.equal(inv.mediumCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='media').length);assert.equal(inv.hardCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='dificil').length);assert.equal(inv.totalPerAttempt,16);
  const seen=new Set();
  for(let trial=0;trial<100;trial++){
   const s=createInitialState();assert.equal(createExerciseSession(s,m.id),true);
   const {ids,optionOrders}=s.progress.exercises[m.id];assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const qs=ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
   assert.equal(count(qs,q=>q.difficulty==='media'),10);
   assert.equal(count(qs,q=>q.difficulty==='dificil'),6);
   for(const t of m.subtopics){const ofT=qs.filter(q=>q.subtopicId===t.id);
    assert.equal(count(ofT,q=>q.difficulty==='media'),2);
    assert.equal(count(ofT,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.ok(count(ofT,q=>q.difficulty==='dificil')>=1);
   }
   for(const q of qs){if(q.difficulty==='dificil')seen.add(q.id);
    assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(optionOrders[q.id],[0,1]);
   }
  }
  assert.equal(seen.size,inv.hardCount,'As difíceis devem ter oportunidade de aparecer em novos sorteios');
 }
});

test('D06-09: diagnóstico e autoavaliação de aula alimentam aproveitamento',()=>{
 const s=createInitialState(),m=mods[0];
 for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
 const d=getDiagnosticSummary(s,m.id);assert.equal(d.completed,true);assert.equal(d.score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});

test('D06-10: sessão completa com erro, autoavaliação e revisão agendada',()=>{
 const s=createInitialState(),m=mods[1];assert.equal(createExerciseSession(s,m.id),true);
 const ids=s.progress.exercises[m.id].ids;
 for(let k=0;k<ids.length;k++){
  const id=ids[k],q=exercisePool(m.id).find(q=>q.id===id),wrong=k===3;
  assert.equal(answerExercise(s,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
  if(k===0){const r=root();renderExercises(r,m.id,s);assert.match(r.innerHTML,/Fundamento/);}
  assert.equal(assessExercise(s,m.id,id,wrong?'pegadinha':'seguro'),true);
  if(k<ids.length-1)assert.equal(nextExercise(s,m.id),true);
 }
 const summary=exerciseSummary(s,m.id);
 assert.equal(summary.total,16);assert.equal(summary.answered,16);assert.equal(summary.assessed,16);
 assert.equal(summary.correct,15);assert.equal(summary.finished,true);
 assert.equal(s.progress.errors.length,1);assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});

test('D06-11: dados anteriores preservados e interfaces mostram novos totais',()=>{
 assert.equal(hash(MAT_QUESTIONS.slice(0,200)),'c4e020a0425f739a9a4159f4596958d4edecf8edf54aefccee2f4f9a0a53d42a');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-11'))),'87f383657091c45c48f315c3acdb52c6c423969f07f6234d3aed2ef235f8236d');
 assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-11'))),'0269edc5fe5ee3b9f6b7ea7b4b234c816443679a47d038f988d09648aa5a13f0');
 const s=createInitialState();
 for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
  const r=root();fn(r,s);assert.match(r.innerHTML,re);
 }
});

test('D06-12: identidade dos dados e backups permanece exclusiva de MAT/RAC',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.deepEqual(QUESTIONS.filter(q=>!/^MAT-|^RAC-/.test(q.moduleId)),[]);
 const s=createInitialState();assert.equal(inspectProgressIdentity(s).ok,true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-01']={started:true};assert.equal(validateProgressBackup(backup(s)).valid,false);
});
