/** Fase E — auditoria transversal do conteúdo MAT/RAC. Não substitui revisão independente de mérito. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, ALL_PLANNED_MODULES, PENDING_MODULES, validateCatalog } from '../js/data/modules.js';
import { QUESTIONS } from '../js/data/questions.js';
import { MAT_DIAGNOSTICS } from '../js/data/matematica/diagnostics.js';
import { RAC_DIAGNOSTICS } from '../js/data/raciocinio/diagnostics.js';
import { MAT_LESSONS } from '../js/data/matematica/lessons.js';
import { RAC_LESSONS } from '../js/data/raciocinio/lessons.js';
import { exerciseInventory, exercisePool, createExerciseSession } from '../js/features/exercises.js';
import { createInitialState } from '../js/core/state.js';
import { APP_ID, STORAGE_KEY, BACKUP_FORMAT, THEME_KEY } from '../js/core/app-identity.js';

const subtopics = MODULES.flatMap(m=>m.subtopics.map(t=>({module:m,subtopic:t})));
const groups = new Map(subtopics.map(({subtopic})=>[subtopic.id,[]]));
for (const q of QUESTIONS) groups.get(q.subtopicId)?.push(q);
const lessons = {...MAT_LESSONS,...RAC_LESSONS};
const diagnostics = {...MAT_DIAGNOSTICS,...RAC_DIAGNOSTICS};
const count=(arr,p)=>arr.filter(p).length;

test('E-01: catálogo íntegro com 38 módulos, 190 subtópicos e pré-requisitos válidos',()=>{
 assert.equal(MODULES.length,38); assert.equal(ALL_PLANNED_MODULES.length,38);
 assert.equal(PENDING_MODULES.length,0);assert.deepEqual(validateCatalog(),[]);
 assert.equal(subtopics.length,190);
 assert.equal(new Set(subtopics.map(x=>x.subtopic.id)).size,190);
 const ids=new Set(MODULES.map(m=>m.id));
 for(const m of MODULES){assert.match(m.id,/^(MAT|RAC)-\d{2}$/);assert.equal(m.subtopics.length,5);
  for(const p of m.prerequisites||[])assert.ok(ids.has(p),`${m.id}: prerequisite ${p}`);}
});

test('E-02: cada subtópico possui um diagnóstico com frente e verso preenchidos',()=>{
 assert.equal(Object.keys(diagnostics).length,38);
 for(const m of MODULES){const cards=diagnostics[m.id];assert.equal(cards.length,5,m.id);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5,m.id);
  for(const c of cards){assert.ok(m.subtopics.some(t=>t.id===c.subtopicId));
   assert.ok(c.front.length>=24,c.subtopicId);assert.ok(c.back.length>=40,c.subtopicId);}}
});

test('E-03: todas as 190 aulas possuem os oito campos pedagógicos',()=>{
 assert.equal(Object.keys(lessons).length,190);
 const fields=['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'];
 for(const {subtopic:t} of subtopics){const l=lessons[t.id];assert.ok(l,t.id);
  for(const key of fields)assert.ok(typeof l[key]==='string'&&l[key].trim().length>=22,`${t.id}/${key}`);
  assert.ok(l.explanation.length>=300,t.id);}
});

test('E-04: contrato completo e referências corretas das 760 questões',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(new Set(QUESTIONS.map(x=>x.id)).size,760);
 const fields=['id','moduleId','subtopicId','topic','type','difficulty','stem','explanation','concept','trap','examTip','newExample','challenge','tipo','origem'];
 for(const q of QUESTIONS){for(const k of fields)assert.ok(q[k]&&String(q[k]).trim().length>0,`${q.id}/${k}`);
  assert.ok(groups.has(q.subtopicId),q.id);assert.ok(q.subtopicId.startsWith(q.moduleId+'-'));
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id);
  assert.equal(q.options.length,q.optionComments.length,q.id);
  assert.equal(new Set(q.options.map(s=>s.trim().toLowerCase())).size,q.options.length,q.id);
  assert.ok(q.optionComments.every(x=>typeof x==='string'&&x.trim()),q.id);
  assert.equal(q.tipo,'AUTORAL',q.id);assert.equal(q.origem,'AUTORAL_INEDITA',q.id);
  assert.ok(q.explanation.length>=40,`explicação sintética: ${q.id}`);
  if(q.type==='ce')assert.deepEqual(q.options,['Certo','Errado'],q.id);
  else assert.equal(q.options.length,4,q.id);
 }
});

test('E-05: cada questão tem um único comentário afirmativo, alinhado ao gabarito',()=>{
 for(const q of QUESTIONS){const marked=q.optionComments.map((x,i)=>/^Corret[ao]\s*[:.]/i.test(x)?i:-1).filter(i=>i>=0);
  assert.deepEqual(marked,[q.answer],q.id);
  assert.ok(q.optionComments[q.answer].length>=25,q.id);}
});

test('E-06: distribuição de 4 questões por subtópico, com os sete formatos',()=>{
 const types=new Set(['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso']);
 assert.deepEqual(new Set(QUESTIONS.map(q=>q.type)),types);
 assert.equal(count(QUESTIONS,q=>q.difficulty==='media'),380);
 assert.equal(count(QUESTIONS,q=>q.difficulty==='dificil'),380);
 for(const [id,qs] of groups){assert.equal(qs.length,4,id);
  assert.equal(count(qs,q=>q.type==='ce'&&q.difficulty==='media'),1,id);
  assert.equal(count(qs,q=>q.type!=='ce'&&q.difficulty==='media'),1,id);
  assert.equal(count(qs,q=>q.difficulty==='dificil'),2,id);}
});

test('E-07: 38 módulos oferecem 10 médias + 6 difíceis em sorteios distribuídos',()=>{
 for(const m of MODULES){const inv=exerciseInventory(m.id);assert.equal(inv.ready,true,m.id);
  assert.equal(inv.mediumCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='media').length,m.id);assert.equal(inv.hardCount,10+exercisePool(m.id).filter(q=>q.expansionLot&&q.difficulty==='dificil').length,m.id);assert.equal(inv.totalPerAttempt,16,m.id);
  const pool=new Map(exercisePool(m.id).map(q=>[q.id,q]));
  for(let j=0;j<12;j++){const state=createInitialState();assert.equal(createExerciseSession(state,m.id),true,m.id);
   const ids=state.progress.exercises[m.id].ids;
   assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const picked=ids.map(id=>pool.get(id));assert.ok(picked.every(Boolean));
   assert.equal(count(picked,q=>q.difficulty==='media'),10);
   assert.equal(count(picked,q=>q.difficulty==='dificil'),6);
   for(const t of m.subtopics){const xs=picked.filter(q=>q.subtopicId===t.id);
    assert.equal(count(xs,q=>q.difficulty==='media'),2);
    assert.ok(count(xs,q=>q.difficulty==='dificil')>=1);}
  }
 }
});

test('E-08: sem enunciados autorais idênticos, códigos de progresso exclusivos',()=>{
 const stems=QUESTIONS.map(q=>q.stem.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim());
 assert.equal(new Set(stems).size,760);
 assert.equal(APP_ID,'mat-raclog-estudo');assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');
});

test('E-09: consistência independente de operações representativas',()=>{
 const answer=id=>{const q=QUESTIONS.find(x=>x.id===id);assert.ok(q,id);return q.options[q.answer]};
 assert.equal(answer('Q-MAT-20-003-04'),'84 m²');assert.equal((18+10)*6/2,84);
 assert.equal(answer('Q-MAT-17-004-02'),'162');assert.equal(2*3**4,162);
 assert.equal(answer('Q-MAT-24-005-04'),'Apenas I e II');
 assert.ok(Math.abs(3/5*2/4-3/10)<1e-12);assert.ok(Math.abs(2/5*3/4-3/10)<1e-12);
 assert.equal(1-(2/5*1/4),0.9);
});
