/** Fase D03: MAT-05/MAT-06, conferência editorial e integração com o motor. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES} from '../js/data/modules.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {MAT_LESSONS} from '../js/data/matematica/lessons.js';
import {MAT_DIAGNOSTICS} from '../js/data/matematica/diagnostics.js';
import {QUESTIONS,authorialQuestionsForModule as questionsForModule} from '../js/data/questions.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {getLesson} from '../js/data/lessons.js';
import {CURRICULUM_READY,isPublishedModuleReady} from '../js/core/curriculum-status.js';
import {createInitialState} from '../js/core/state.js';
import {getDiagnosticSummary,saveDiagnosticAnswer} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {exercisePool,exerciseInventory,createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY} from '../js/core/app-identity.js';
const target=['MAT-05','MAT-06'];
const subs=target.flatMap(id=>MODULES.find(m=>m.id===id).subtopics);
const qById=id=>QUESTIONS.find(q=>q.id===id);
const c=(arr,fn)=>arr.filter(fn).length;
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}});
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
const expected={
 'Q-MAT-05-001-01':'Errado','Q-MAT-05-001-02':'4','Q-MAT-05-001-03':'V, V, F','Q-MAT-05-001-04':'102',
 'Q-MAT-05-002-01':'Errado','Q-MAT-05-002-02':'7 e 10','Q-MAT-05-002-03':'Somente I e III','Q-MAT-05-002-04':'−5',
 'Q-MAT-05-003-01':'Certo','Q-MAT-05-003-02':'R$ 1.000','Q-MAT-05-003-03':'V, F, V','Q-MAT-05-003-04':'O valor deveria ficar perto de 10.000 folhas.',
 'Q-MAT-05-004-01':'Errado','Q-MAT-05-004-02':'3n−5 e 16','Q-MAT-05-004-03':'Somente I e III','Q-MAT-05-004-04':'20',
 'Q-MAT-05-005-01':'Certo','Q-MAT-05-005-02':'160 pastas','Q-MAT-05-005-03':'1-c, 2-a, 3-b','Q-MAT-05-005-04':'28',
 'Q-MAT-06-001-01':'Certo','Q-MAT-06-001-02':'50 km/h','Q-MAT-06-001-03':'1-b, 2-a, 3-c','Q-MAT-06-001-04':'72',
 'Q-MAT-06-002-01':'Certo','Q-MAT-06-002-02':'15 e 15','Q-MAT-06-002-03':'V, V, F','Q-MAT-06-002-04':'60',
 'Q-MAT-06-003-01':'Certo','Q-MAT-06-003-02':'R$ 49','Q-MAT-06-003-03':'Somente I e III','Q-MAT-06-003-04':'8 h 45 min',
 'Q-MAT-06-004-01':'Certo','Q-MAT-06-004-02':'8','Q-MAT-06-004-03':'V, F, V','Q-MAT-06-004-04':'10 h',
 'Q-MAT-06-005-01':'Certo','Q-MAT-06-005-02':'R$ 450','Q-MAT-06-005-03':'I, II e III','Q-MAT-06-005-04':'R$ 1.000 e R$ 600'
};

test('D03-01: 38 módulos planejados, 12 disponíveis, 26 em preparação',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.deepEqual(MODULES.map(x=>x.id),['MAT-01','MAT-02','MAT-03','MAT-04',...target,'MAT-07','MAT-08','MAT-09','MAT-10','MAT-11','MAT-12','MAT-13','MAT-14','MAT-15','MAT-16','MAT-17','MAT-18','MAT-19','MAT-20','MAT-21','MAT-22','MAT-23','MAT-24','RAC-01','RAC-02','RAC-03','RAC-04','RAC-05','RAC-06','RAC-07','RAC-08','RAC-09','RAC-10','RAC-11','RAC-12','RAC-13','RAC-14']);
 assert.equal(PENDING_MODULES.length,0);assert.equal(CURRICULUM_READY,true);
 for(const id of target)assert.equal(isPublishedModuleReady(MODULES.find(m=>m.id===id)),true);
});
test('D03-02: um cartão diagnóstico e uma aula completa em cada novo subtópico',()=>{
 assert.equal(subs.length,10);
 for(const mid of target){const cards=getDiagnosticCards(MODULES.find(m=>m.id===mid));
  assert.equal(cards.length,5);assert.equal(new Set(cards.map(x=>x.subtopicId)).size,5);
  for(const item of cards){assert.ok(item.question.length>=45,item.id);assert.ok(item.answer.length>=100,item.id);}
 }
 for(const t of subs){const l=getLesson(t.id);assert.ok(l,t.id);
  for(const f of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(l[f]?.length>=25,`${t.id} ${f}`);
  assert.ok(l.explanation.length>=350,t.id);assert.ok(l.example.length>=55,t.id);
 }
});
test('D03-03: por subtópico: 1 média C/E, 1 média variada, 2 difíceis',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
 for(const mid of target){const pool=questionsForModule(mid);assert.equal(pool.length,20);
  for(const t of MODULES.find(m=>m.id===mid).subtopics){const q=pool.filter(x=>x.subtopicId===t.id);
   assert.equal(q.length,4,t.id);
   assert.equal(c(q,x=>x.difficulty==='media'&&x.type==='ce'),1);
   assert.equal(c(q,x=>x.difficulty==='media'&&x.type!=='ce'),1);
   assert.equal(c(q,x=>x.difficulty==='dificil'),2);
   assert.ok(q.every(x=>x.tipo==='AUTORAL'&&x.origem==='AUTORAL_INEDITA'));
  }
 }
 assert.deepEqual(new Set(QUESTIONS.filter(q=>target.includes(q.moduleId)).map(q=>q.type)),new Set(['ce','classica','vfseq','caso','lacunas','afirmacoes','associacao']));
});
test('D03-04: todos os 40 gabaritos conferidos contra mapa independente de respostas',()=>{
 assert.equal(Object.keys(expected).length,40);
 for(const [id,expectedAnswer] of Object.entries(expected)){const q=qById(id);assert.ok(q,id);
  assert.equal(q.options[q.answer],expectedAnswer,id);
  assert.equal(q.optionComments.length,q.options.length,id);
  assert.ok(q.optionComments.every(x=>x.length>=20),id);
  assert.ok(q.explanation.length>=30,id);
  assert.ok(q.trap.length>=20,id);assert.ok(q.newExample.length>=15,id);assert.ok(q.challenge.length>=16,id);
 }
});
test('D03-05: operações e proporções de casos diferentes conferidas por cálculo independente',()=>{
 assert.equal(30-3*((4+2)**2)/6,12);
 assert.equal(120-3*(8+4)+2*9,102);
 assert.equal(-Math.abs(-8+3)+2*Math.abs(-4),3);
 assert.equal(-8+Math.abs(-5)-Math.abs(3-9)+4,-5);
 assert.equal(198*51,10098);assert.equal(203*48,9744);
 assert.equal((72-12)/3,20);
 assert.equal((276-4*38+3*24)/7,28);
 assert.equal(27/45*120,72);
 assert.equal(5*24/8,15);
 assert.equal(7*12/7*5,60); // escala da razão 7:12 até 35:60
 assert.equal(210/(96/4),8.75);
 assert.equal(8*15/12,10);
 assert.equal(840*2/7,240);assert.equal(840*5/7,600);
 assert.equal(840*2/3,560);assert.equal(840/3,280);
 assert.equal(2400*5/12,1000);assert.equal(2400*3/12,600);
});
test('D03-06: amostragem de 60 sessões por módulo seleciona 10 médias e 6 difíceis equilibradas',()=>{
 for(const id of target){const inv=exerciseInventory(id);assert.equal(inv.ready,true,inv.reasons.join(';'));
  assert.equal(inv.mediumCount,10);assert.equal(inv.hardCount,10);assert.equal(inv.totalPerAttempt,16);
  const pool=exercisePool(id),hardSeen=new Set();
  for(let n=0;n<60;n++){const state=createInitialState();assert.equal(createExerciseSession(state,id),true);
   const session=state.progress.exercises[id];assert.equal(session.ids.length,16);
   assert.equal(new Set(session.ids).size,16);
   const picked=session.ids.map(qid=>pool.find(q=>q.id===qid));
   assert.equal(c(picked,q=>q.difficulty==='media'),10);
   assert.equal(c(picked,q=>q.difficulty==='dificil'),6);
   for(const t of MODULES.find(m=>m.id===id).subtopics){const ps=picked.filter(q=>q.subtopicId===t.id);
    assert.equal(c(ps,q=>q.difficulty==='media'),2);
    assert.ok(c(ps,q=>q.difficulty==='dificil')>=1);
   }
   for(const q of picked){const order=session.optionOrders[q.id];
    assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,j)=>j));
    if(q.type==='ce')assert.deepEqual(order,[0,1]);
    if(q.difficulty==='dificil')hardSeen.add(q.id);
   }
  }
  assert.equal(hardSeen.size,10,`Questões difíceis não sorteadas: ${id}`);
 }
});
test('D03-07: diagnóstico parcial, aula e progresso usam o novo conteúdo MAT-05',()=>{
 const s=createInitialState(),m=MODULES.find(x=>x.id==='MAT-05');
 for(const [i,topic] of m.subtopics.entries()) assert.equal(saveDiagnosticAnswer(s,m.id,topic.id,['sei','duvida','nao','sei','duvida'][i]),true);
 assert.equal(getDiagnosticSummary(s,m.id).score,60);
 assert.equal(moduleAchievement(s,m).components.diagnostic.points,12);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'complete'),true);
 assert.equal(saveLessonProgress(s,m.subtopics[0].id,'rating','sei'),true);
});
test('D03-08: sessão de exercícios concluída faz correção, autoavaliação e revisão MAT-06',()=>{
 const s=createInitialState(),id='MAT-06';assert.equal(createExerciseSession(s,id),true);
 const session=s.progress.exercises[id],ids=[...session.ids];
 for(let i=0;i<ids.length;i++){const q=exercisePool(id).find(item=>item.id===ids[i]);
  assert.equal(answerExercise(s,id,q.id,q.answer),true);
  const r=root();renderExercises(r,id,s);assert.match(r.innerHTML,/Fundamento/);
  assert.match(r.innerHTML,/Como foi seu desempenho/);
  assert.equal(assessExercise(s,id,q.id,'seguro'),true);
  if(i<ids.length-1)assert.equal(nextExercise(s,id),true);
 }
 const res=exerciseSummary(s,id);assert.equal(res.total,16);assert.equal(res.correct,16);
 assert.equal(res.assessed,16);assert.equal(res.score,100);assert.equal(res.finished,true);
 assert.ok(Object.keys(s.progress.reviewSchedule).length>=16);
 assert.equal(inspectProgressIdentity(s).ok,true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('D03-09: conteúdo D01+D02 permanece idêntico, sem alteração de IDs ou gabaritos',()=>{
 assert.equal(digest(MAT_QUESTIONS.slice(0,80)),'90433b85e12b18c850e9a0234f1ffc05c96f633a8307765dd63b859b9344e4ab');
 assert.equal(digest(Object.fromEntries(Object.entries(MAT_LESSONS).filter(([id])=>id<'MAT-05'))),'f729f87bb299367e72ad202fb6e5205d0b6b26193c489440aae4d3861e1c9f6a');
 assert.equal(digest(Object.fromEntries(Object.entries(MAT_DIAGNOSTICS).filter(([id])=>id<'MAT-05'))),'b628b73ced0842210aa72cc606076646d917a8f9f11371b08ebcb675259f3288');
});
test('D03-10: novo progresso não aceita IDs PT, preservando a identidade MAT/RAC',()=>{
 const s=createInitialState();s.progress.modules['MAT-05']={started:true};
 assert.equal(inspectProgressIdentity(s).ok,true);
 assert.equal(validateProgressBackup(backup(s)).valid,true);
 s.progress.modules['POR-05']={started:true};
 assert.equal(inspectProgressIdentity(s).ok,false);
 assert.equal(validateProgressBackup(backup(s)).valid,false);
});
