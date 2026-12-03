import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { PT_REAL_LOTE_11_UFSC_QUESTIONS as qs } from '../js/data/portugues/questoes-reais-lote-11-ufsc.js';
import { PT_TEXTOS_LOTE_11_UFSC as bases } from '../js/data/portugues/textos-base-lote-11-ufsc.js';
import { QUESTIONS } from '../js/data/questions.js';
import { getTextoBase } from '../js/data/portugues/textos-base.js';
import { renderQuestionContext, isQuestionContextAvailable } from '../js/core/question-context.js';
import { MODULES } from '../js/data/modules.js';
const expectedNumbers = [...Array.from({length:15},(_,i)=>i+1),29,30,44];
const curriculum = new Map(MODULES.map(m=>[m.id,new Set(m.subtopics.map(s=>s.id))]));
test('15 Português + 3 Redação Oficial, somente UFSC e gabarito oficial',()=>{
 assert.equal(qs.length,18);
 assert.deepEqual(qs.map(q=>q.numeroQuestao),expectedNumbers);
 assert.equal(qs.filter(q=>q.moduleId.startsWith('POR-')).length,15);
 assert.equal(qs.filter(q=>q.moduleId.startsWith('RED-')).length,3);
 assert.deepEqual(qs.map(q=>q.revisao.gabaritoDocumental),'D,A,C,E,B,A,C,E,D,B,A,C,E,B,D,B,A,A'.split(','));
 for(const q of qs){
  assert.equal(q.options.length,5);assert.equal(q.optionComments.length,5);
  assert.ok(q.optionComments.every(s=>s.length>40));
  assert.equal(q.answer,q.revisao.gabaritoDocumental.charCodeAt(0)-65);
  assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
  assert.ok(curriculum.get(q.moduleId)?.has(q.subtopicId),q.id);
  assert.equal(QUESTIONS.filter(x=>x.id===q.id).length,1);
 }
});
test('ids únicos e lotes antigos preservados',()=>{
 const ids=QUESTIONS.map(q=>q.id);
 assert.equal(new Set(ids).size,ids.length);
 for(const id of ['Q-REAL-UFMG-2026-001','Q-REAL-IFES-2026-010','Q-REAL-PROCON-RJ-2026-010','Q-REAL-UFRJ-SELECON-2026-023']){
  assert.ok(ids.includes(id),id);
 }
});
test('oito textos únicos; imagens de 5 e 6-7 e vínculo independente da ordem',()=>{
 assert.equal(Object.keys(bases).length,8);
 for(const n of [1,2,3,4,5,6,7,9,10,11,12,13,14,15]){
  const q=qs.find(x=>x.numeroQuestao===n);
  assert.ok(getTextoBase(q.textoBaseId));
  assert.ok(isQuestionContextAvailable(q));
  assert.match(renderQuestionContext(q),/section/);
 }
 assert.equal(qs.find(q=>q.numeroQuestao===8).textoBaseId,undefined);
 assert.equal(qs.find(q=>q.numeroQuestao===6).textoBaseId,qs.find(q=>q.numeroQuestao===7).textoBaseId);
 const q5=qs.find(q=>q.numeroQuestao===5),q6=qs.find(q=>q.numeroQuestao===6);
 for(const q of [q5,q6]){
  const html=renderQuestionContext(q);
  assert.match(html,/<img /); assert.match(html,/assets\/questoes-reais\/lote-11/);
  const ref=bases[q.textoBaseId];
  const img=ref.blocos.find(b=>b.tipo==='imagem');
  assert.ok(existsSync(img.src));
  assert.ok(readFileSync(img.src).byteLength>10000);
 }
});
test('questões originais sem conteúdo de outras disciplinas',()=>{
 assert.ok(qs.every(q=>q.banca==='COPERVE/UFSC'));
 assert.deepEqual(qs.filter(q=>q.moduleId.startsWith('RED-')).map(q=>q.numeroQuestao),[29,30,44]);
});
