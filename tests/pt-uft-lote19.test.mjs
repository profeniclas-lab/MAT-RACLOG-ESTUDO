/** UFT/COPESE 2026 — Lote 19 do PT-ESTUDO. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PT_REAL_LOTE_19_UFT_QUESTIONS as LOT} from '../js/data/portugues/questoes-reais-lote-19-uft.js';
import {PT_TEXTOS_LOTE_19_UFT as TXT} from '../js/data/portugues/textos-base-lote-19-uft.js';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {getTextoBase} from '../js/data/portugues/textos-base.js';
import {renderQuestionContext,isQuestionContextAvailable} from '../js/core/question-context.js';
const N=[1,2,3,4,5,6,7,8,9,10,35],G=['C','D','A','E','E','D','C','E','B','A','A'];
test('11 itens do escopo, 10 Português e 1 Redação Oficial',()=>{
 assert.equal(LOT.length,11);
 assert.deepEqual(LOT.map(q=>q.numeroQuestao),N);
 assert.equal(LOT.filter(q=>q.moduleId.startsWith('POR-')).length,10);
 assert.equal(LOT.filter(q=>q.moduleId.startsWith('RED-')).length,1);
 assert.ok(!LOT.some(q=>q.numeroQuestao===12));
});
test('gabarito definitivo da UFT e comentários individuais',()=>{
 LOT.forEach((q,i)=>{
  assert.equal('ABCDE'[q.answer],G[i]);
  assert.equal(q.revisao.gabaritoDocumental,G[i]);
  assert.equal(q.revisao.situacaoGabarito,'definitivo');
  assert.equal(q.options.length,5);assert.equal(q.optionComments.length,5);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'));
  assert.ok(q.optionComments.every((c,j)=>j===q.answer||c.startsWith('Incorreta:')));
  assert.ok(q.explanation&&q.concept&&q.trap&&q.examTip&&q.newExample&&q.challenge);
 });
});
test('índices preservados, IDs exclusivos, currículo e 154 questões reais',()=>{
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.equal(QUESTIONS.filter(q=>q.tipo==='REAL').length,154);
 assert.ok(!QUESTIONS.some(q=>q.id.includes('UNIFAP')));
 LOT.forEach(q=>{
  const m=MODULES.find(m=>m.id===q.moduleId);
  assert.ok(m,q.id+' módulo');
  assert.ok(m.subtopics.some(t=>t.id===q.subtopicId),q.id+' subtópico');
  assert.equal(QUESTIONS.filter(v=>v.id===q.id).length,1);
  assert.ok(isQuestionContextAvailable(q),q.id);
 });
});
test('três textos-base compartilhados e únicos',()=>{
 assert.equal(Object.keys(TXT).length,3);
 for (const q of LOT.filter(q=>q.textoBaseId)) assert.equal(getTextoBase(q.textoBaseId),TXT[q.textoBaseId]);
 const imgContext=getTextoBase(LOT[3].textoBaseId);
 assert.equal(imgContext,getTextoBase(LOT[4].textoBaseId));
 assert.equal(imgContext,getTextoBase(LOT[5].textoBaseId));
 assert.match(renderQuestionContext(LOT[5]),/uft-questoes-04-a-06-tirinha.png/);
 assert.match(renderQuestionContext(LOT[7]),/Abrir texto integral na fonte original/);
 assert.ok(!JSON.stringify(TXT).includes('A inteligência artificial (IA), com sua natureza disruptiva'));
});
test('sem imagem de Atualidades ou alterações no progresso',()=>{
 assert.ok(!JSON.stringify(TXT).includes('UFT-questao-12-charge.png'));
 assert.equal(LOT.find(q=>q.numeroQuestao===35).moduleId,'RED-02');
 assert.equal(LOT.find(q=>q.numeroQuestao===35).textoBaseId,undefined);
});
