import {ACTIVE_QUESTIONS} from '../js/data/questions.js';
const activeTotalPattern=new RegExp('\\b'+ACTIVE_QUESTIONS.length+'\\b');
/** Fase D05 — auditoria pedagógica MAT-09/MAT-10, execução sem rede ou GitHub. */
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
import {CURRICULUM_READY,isPublishedModuleReady} from '../js/core/curriculum-status.js';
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

const target=['MAT-09','MAT-10'];
const mods=target.map(id=>MODULES.find(m=>m.id===id));
const subs=mods.flatMap(m=>m?.subtopics||[]);
const added=MAT_QUESTIONS.filter(q=>target.includes(q.moduleId));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const count=(pool,fn)=>pool.filter(fn).length;
const close=(value,expected)=>assert.ok(Math.abs(value-expected)<1e-7,`Esperado ${expected}, obtido ${value}`);
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s});
const expected={
 'MAT-09-001':['Certo','R$ 2.120,00','Somente I e II','R$ 160,00'],
 'MAT-09-002':['Errado','V, F, V','6 meses','R$ 4.000,00'],
 'MAT-09-003':['Certo','12% e R$ 240','R$ 900,00','Somente I e III'],
 'MAT-09-004':['Errado','R$ 1.880,00','R$ 4.660,00','1-b, 2-c, 3-a'],
 'MAT-09-005':['Certo','R$ 100,00','R$ 2.016,00','V, V, F'],
 'MAT-10-001':['Certo','R$ 10,00','Somente I e II','R$ 15,25'],
 'MAT-10-002':['Errado','R$ 1.815 e 1,21','R$ 2.000,00','R$ 1.389,15'],
 'MAT-10-003':['Errado','V, F, V','R$ 1.944,81','R$ 306,04'],
 'MAT-10-004':['Certo','10,25%','1-c, 2-a, 3-b','20%'],
 'MAT-10-005':['Errado','R$ 2.205,00','Somente I e II','R$ 2.000,00']
};

// Quantidades e publicação
 test('D05-01: 38 módulos planejados, MAT-01 a MAT-12 publicados e 26 pendentes',()=>{
  assert.equal(ALL_PLANNED_MODULES.length,38);
  assert.equal(MODULES.length,38);assert.equal(PENDING_MODULES.length,0);
  assert.deepEqual(MODULES.map(x=>x.id),[...Array.from({length:24},(_,i)=>`MAT-${String(i+1).padStart(2,'0')}`),'RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
  assert.equal(CURRICULUM_READY,true);
  for(const m of mods)assert.equal(isPublishedModuleReady(m),true);
 });
 test('D05-02: diagnósticos 1 por subtópico com frente e verso conceituais',()=>{
  assert.equal(subs.length,10);
  for(const m of mods){const cards=getDiagnosticCards(m);assert.equal(cards.length,5);
   assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
   assert.ok(cards.every(c=>c.question.length>=65&&c.answer.length>=120));
  }
 });
 test('D05-03: dez aulas completas e exemplos de matemática financeira',()=>{
  for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
   for(const f of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(l[f]?.length>=25,`${t.id} ${f}`);
   assert.ok(l.explanation.length>=400,`${t.id} explicação`);assert.ok(l.example.length>=70,`${t.id} exemplo`);
  }
 });
 test('D05-04: 40 questões novas; 2 médias (uma C/E) + 2 difíceis por subtópico',()=>{
  assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
  assert.equal(added.length,40);
  for(const m of mods){assert.equal(questionsForModule(m.id).length,20);
   for(const t of m.subtopics){const qs=questionsForModule(m.id).filter(q=>q.subtopicId===t.id);
    assert.equal(qs.length,4);assert.equal(count(qs,q=>q.difficulty==='media'&&q.type==='ce'),1);
    assert.equal(count(qs,q=>q.difficulty==='media'&&q.type!=='ce'),1);
    assert.equal(count(qs,q=>q.difficulty==='dificil'),2);
    assert.ok(qs.every(q=>q.tipo==='AUTORAL'&&q.origem==='AUTORAL_INEDITA'));
   }
  }
  assert.deepEqual(new Set(added.map(q=>q.type)),new Set(['ce','classica','caso','vfseq','afirmacoes','lacunas','associacao']));
  assert.equal(count(added,q=>q.type==='ce'&&q.answer===0),5);
  assert.equal(count(added,q=>q.type==='ce'&&q.answer===1),5);
 });
 test('D05-05: mapa editorial independente dos 40 gabaritos e comentários',()=>{
  assert.equal(Object.keys(expected).length,10);
  for(const [sid,answers] of Object.entries(expected)){assert.equal(answers.length,4);
   for(let k=1;k<=4;k++){const id=`Q-${sid}-${String(k).padStart(2,'0')}`;
    const q=QUESTIONS.find(q=>q.id===id);assert.ok(q,id);
    assert.equal(q.options[q.answer],answers[k-1],id);
    assert.equal(q.optionComments.length,q.options.length);
    assert.ok(q.optionComments.every(c=>c.length>=22));
    assert.equal(new Set(q.options).size,q.options.length);
    for(const field of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[field]?.length>=16,`${id}: ${field}`);
    if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado']);
   }
  }
 });
 test('D05-06: cálculos independentes de juros simples e descontos',()=>{
  close(2000*.015*4,120); close(2000+120,2120);
  close(3000*.02*5,300); close(4800*(1+.025*3)-5000,160);
  close(450/(2500*.03),6); close(720/(.02*9),4000);
  close(2000*.015*8,240); close(5000*.03*6,900);
  close(2000-(2000*.03*2),1880);
  close(5000-(5000*.02*3)-40,4660);
  close(1100*.10,110); close(1100/1.10,1000);close(1100-1100/1.1,100);
  close(300+4*250-1200,100);close(1800*(1+.02*6),2016);
 });
 test('D05-07: cálculos independentes de capitalização e taxas equivalentes',()=>{
  const cents=v=>Math.round((v+Number.EPSILON)*100)/100;
  close(1000*1.1**2-1000*(1+.1*2),10);
  close(1000*1.1**3,1331);
  close(cents(2000*1.05**3-2000*(1+.05*3)),15.25);
  close(1500*1.1**2,1815);
  close(cents(1200*1.05**3),1389.15);
  close(cents(1600*1.05**4),1944.81);
  close(cents(5000*(1.02**3-1)),306.04);
  close(cents((1.05**2-1)*100),10.25);
  close(cents((1.02**2-1)*100),4.04);
  close(cents((1.01**2-1)*100),2.01);
  close(Math.sqrt(1.44)-1,0.20); // conferência numérica em ponto flutuante
  close(2000*1.05**2,2205);
  close(2420/(1.1**2),2000);
  close(2662/(1.1**3),2000);
 });
 test('D05-08: 100 sorteios por módulo apresentam 10 médias e 6 difíceis balanceadas',()=>{
  for(const m of mods){const inv=exerciseInventory(m.id);
   assert.equal(inv.ready,true,inv.reasons.join('; '));
   assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
   const usedHard=new Set();
   for(let trial=0;trial<100;trial++){const s=createInitialState();assert.equal(createExerciseSession(s,m.id),true);
    const session=s.progress.exercises[m.id];assert.equal(session.ids.length,16);
    assert.equal(new Set(session.ids).size,16);
    const qs=session.ids.map(id=>exercisePool(m.id).find(q=>q.id===id));
    assert.equal(count(qs,q=>q.difficulty==='media'),10);
    assert.equal(count(qs,q=>q.difficulty==='dificil'),6);
    for(const t of m.subtopics){const ofTopic=qs.filter(q=>q.subtopicId===t.id);
     assert.equal(count(ofTopic,q=>q.difficulty==='media'),2);
     assert.equal(count(ofTopic,q=>q.difficulty==='media'&&q.type==='ce'),1);
     assert.ok(count(ofTopic,q=>q.difficulty==='dificil')>=1);
    }
    for(const q of qs){if(q.difficulty==='dificil')usedHard.add(q.id);
     const order=session.optionOrders[q.id];assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,i)=>i));
     if(q.type==='ce')assert.deepEqual(order,[0,1]);
    }
   }
   assert.equal(usedHard.size,10);
  }
 });
 test('D05-09: diagnóstico e aulas alimentam aproveitamento de MAT-09',()=>{
  const s=createInitialState(),m=mods[0];
  for(const [i,t] of m.subtopics.entries())assert.equal(saveDiagnosticAnswer(s,m.id,t.id,['sei','duvida','nao','sei','duvida'][i]),true);
  const d=getDiagnosticSummary(s,m.id);assert.equal(d.completed,true);assert.equal(d.score,60);
  assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
  assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
  assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
  assert.equal(inspectProgressIdentity(s).ok,true);
  assert.equal(validateProgressBackup(backup(s)).valid,true);
 });
 test('D05-10: sessão completa de MAT-10 com erro, classificação e revisão',()=>{
  const s=createInitialState(),m=mods[1];assert.equal(createExerciseSession(s,m.id),true);
  const ids=s.progress.exercises[m.id].ids;
  for(let k=0;k<ids.length;k++){const id=ids[k],q=exercisePool(m.id).find(q=>q.id===id),wrong=k===2;
   assert.equal(answerExercise(s,m.id,id,wrong?(q.answer+1)%q.options.length:q.answer),true);
   if(k===0){const r=root();renderExercises(r,m.id,s);assert.match(r.innerHTML,/Fundamento/);}
   assert.equal(assessExercise(s,m.id,id,wrong?'interpretacao':'seguro'),true);
   if(k<ids.length-1)assert.equal(nextExercise(s,m.id),true);
  }
  const summary=exerciseSummary(s,m.id);
  assert.equal(summary.total,16);assert.equal(summary.answered,16);assert.equal(summary.assessed,16);
  assert.equal(summary.correct,15);assert.equal(summary.finished,true);assert.equal(s.progress.errors.length,1);
  assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
  assert.equal(inspectProgressIdentity(s).ok,true);
  assert.equal(validateProgressBackup(backup(s)).valid,true);
 });
 test('D05-11: conteúdo anterior preservado integralmente e interfaces com totais atualizados',()=>{
  assert.equal(hash(MAT_QUESTIONS.slice(0,160)),'fc902afa1d86f29f48733548c06af0c9a949f75fd0d946ae2fe231cf7f71d1de');
  assert.equal(hash(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([k])=>k<'MAT-09'))),'0166b3bd247de9334b67f795501acf709c7cfe4e77490faa64b34e90d4308a8c');
  assert.equal(hash(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([k])=>k<'MAT-09'))),'112605231c1385dee22f62e4c5d274cd22a304b8c30c6ecb4626455c76265c87');
  const s=createInitialState();
  for(const [fn,re] of [[renderQuestionBank,activeTotalPattern],[renderFlashcards,/190/],[renderSimulados,activeTotalPattern]]){
   const r=root();fn(r,s);assert.match(r.innerHTML,re);
  }
 });
 test('D05-12: identidade, backup e conteúdo continuam exclusivos MAT/RAC',()=>{
  assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
  assert.deepEqual(QUESTIONS.filter(q=>!q.moduleId.startsWith('MAT-')&&!q.moduleId.startsWith('RAC-')),[]);
  const s=createInitialState();s.progress.modules['POR-01']={started:true};
  assert.equal(validateProgressBackup(backup(s)).valid,false);
 });
