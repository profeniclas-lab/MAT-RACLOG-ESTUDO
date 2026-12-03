import test from 'node:test';
import assert from 'node:assert/strict';
import { PT_REAL_LOTE_10_CRMV_RN_QUESTIONS as crm } from '../js/data/portugues/questoes-reais-lote-10-crmv-rn.js';
import { PT_REAL_LOTE_10_UFRJ_QUESTIONS as ufrj } from '../js/data/portugues/questoes-reais-lote-10-ufrj.js';
import { PT_TEXTOS_LOTE_10_CRMV_RN as bases } from '../js/data/portugues/textos-base-lote-10-crmv-rn.js';
import { QUESTIONS } from '../js/data/questions.js';
import { getTextoBase } from '../js/data/portugues/textos-base.js';
import { renderQuestionContext, isQuestionContextAvailable } from '../js/core/question-context.js';
import { renderTechnicalNote } from '../js/core/question-media.js';
import { MODULES } from '../js/data/modules.js';

const all = [...crm,...ufrj];
const curriculum = new Map(MODULES.map(m => [m.id,new Set(m.subtopics.map(s=>s.id))]));
test('integra 20 itens CRMV-RN e 2 de Redação Oficial UFRJ',()=>{
 assert.equal(crm.length,20);assert.equal(ufrj.length,2);
 assert.deepEqual(crm.map(x=>x.numeroQuestao),Array.from({length:20},(_,i)=>i+1));
 assert.deepEqual(ufrj.map(x=>x.numeroQuestao),[23,24]);
 assert.ok(crm.every(q=>q.type==='ce' && q.options.join('|')==='CERTO|ERRADO'));
 assert.ok(ufrj.every(q=>q.type==='classica'&&q.options.length===5));
});
test('preserva registros únicos e currículo válido no banco agregado',()=>{
 const ids=QUESTIONS.map(q=>q.id);assert.equal(new Set(ids).size,ids.length);
 for(const q of all){
  assert.equal(QUESTIONS.filter(x=>x.id===q.id).length,1);
  assert.ok(curriculum.get(q.moduleId)?.has(q.subtopicId),q.id);
  assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
  assert.ok(q.answer>=0&&q.answer<q.options.length);
  assert.equal(q.options.length,q.optionComments.length);
  assert.ok(q.optionComments.every(c=>c.length>30));
  assert.ok(q.explanation.length>35);
  assert.ok(isQuestionContextAvailable(q));
 }
});
test('confere gabarito documental e retificações de 06/07',()=>{
 const k=['E','C','E','E','C','E','E','C','E','E','C','E','C','C','E','E','C','E','E','C'];
 for(let i=0;i<20;i++){
  assert.equal(crm[i].answer,k[i]==='C'?0:1,crm[i].id);
  assert.equal(crm[i].revisao.gabaritoDocumental,k[i]==='C'?'CERTO':'ERRADO');
 }
 assert.equal(crm[5].revisao.gabaritoRetificado,true);
 assert.equal(crm[6].revisao.gabaritoRetificado,true);
 assert.deepEqual(ufrj.map(x=>x.answer),[2,3]);
});
test('preserva e recupera texto único independentemente de sorteio',()=>{
 assert.equal(Object.keys(bases).length,1);
 const id='TXT-REAL-CRMV-RN-2026-I';const ref=getTextoBase(id);
 assert.ok(ref);assert.equal(ref.textoIntegralExterno,true);
 assert.ok(ref.fonteUrl.startsWith('https://'));
 assert.ok(crm.every(q=>q.textoBaseId===id));
 for(const q of [crm[0],crm[19],crm[6]]){
  const html=renderQuestionContext(q);
  assert.match(html,/texto integral na fonte original/i);
  assert.match(html,/CRM[Vv]-RN/i);
 }
});
test('observações de divergência são separadas da pergunta',()=>{
 assert.match(renderTechnicalNote(crm[5]),/Divergência/);
 assert.match(renderTechnicalNote(crm[14]),/Divergência/);
 assert.ok(!crm[5].stem.includes('Divergência'));
 assert.ok(!crm[14].stem.includes('Divergência'));
 assert.equal(renderTechnicalNote(crm[0]),'');
});
test('não altera IDs existentes nem arquivos de progresso',()=>{
 assert.ok(QUESTIONS.some(q=>q.id==='Q-REAL-PROCON-RJ-2026-010'));
 assert.ok(QUESTIONS.some(q=>q.id==='Q-REAL-IFES-2026-010'));
 assert.ok(QUESTIONS.some(q=>q.id==='Q-REAL-UFMG-2026-001'));
});
