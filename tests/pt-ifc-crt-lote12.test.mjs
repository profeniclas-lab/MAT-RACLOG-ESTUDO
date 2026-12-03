/** PT-ESTUDO — lote 12 IFC + CRT-RS 2026: verificações de dados e contexto. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PT_REAL_LOTE_12_IFC_QUESTIONS as IFC } from '../js/data/portugues/questoes-reais-lote-12-ifc.js';
import { PT_REAL_LOTE_12_CRT_RS_QUESTIONS as CRT } from '../js/data/portugues/questoes-reais-lote-12-crt-rs.js';
import { PT_TEXTOS_LOTE_12_IFC_CRT as TXT } from '../js/data/portugues/textos-base-lote-12-ifc-crt.js';
import { MODULES } from '../js/data/modules.js';
import { QUESTIONS } from '../js/data/questions.js';
import { getTextoBase } from '../js/data/portugues/textos-base.js';
import { renderQuestionContext, isQuestionContextAvailable } from '../js/core/question-context.js';
const all = [...IFC,...CRT];
test('quantidades, separação curricular e unicidade',()=>{
 assert.equal(IFC.length,12); assert.equal(CRT.length,15);
 assert.equal(all.filter(q=>q.moduleId.startsWith('POR-')).length,25);
 assert.equal(all.filter(q=>q.moduleId.startsWith('RED-')).length,2);
 assert.equal(new Set(all.map(q=>q.id)).size,27);
 assert.equal(QUESTIONS.filter(q=>all.some(x=>x.id===q.id)).length,27);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
});
test('módulos, subtópicos e gabaritos estão consistentes',()=>{
 for(const q of all){
  const m=MODULES.find(m=>m.id===q.moduleId);assert.ok(m,q.id+' módulo');
  assert.ok(m.subtopics.some(s=>s.id===q.subtopicId),q.id+' subtema');
  assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
  assert.equal(q.options.length,5);assert.equal(q.optionComments.length,5);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<5);
  assert.equal('ABCDE'[q.answer],q.revisao.gabaritoDocumental);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'));
  assert.ok(q.optionComments.every((s,i)=>i===q.answer||s.startsWith('Incorreta')));
  assert.ok(isQuestionContextAvailable(q),q.id+' material pendente');
 }
});
test('um texto por prova recuperado em cada questão correspondente',()=>{
 assert.equal(Object.keys(TXT).length,2);
 for(const q of all){if(!q.textoBaseId)continue;
  assert.ok(getTextoBase(q.textoBaseId));
  assert.match(renderQuestionContext(q),/texto integral externo|texto-base completo|Referências e material/i);
 }
 assert.equal(IFC[0].textoBaseId,IFC[9].textoBaseId);
 assert.equal(CRT[0].textoBaseId,CRT[14].textoBaseId);
});
test('preserva itens já integrados e arquivos externos do aplicativo',()=>{
 for(const id of ['Q-REAL-IFES-2026-001','Q-REAL-IFC-2026-001','Q-REAL-CRT-2026-015'])
  assert.ok(QUESTIONS.some(q=>q.id===id));
});
test('sublinhado do item IFC 8 está identificável no enunciado',()=>{
 const q=IFC.find(q=>q.numeroQuestao===8);
 assert.match(q.stem,/Palavras sublinhadas na prova/);
 assert.match(q.stem,/E\) pessoas/);
});
