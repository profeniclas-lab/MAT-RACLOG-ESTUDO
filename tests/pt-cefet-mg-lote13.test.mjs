/** PT-ESTUDO — lote 13 CEFET-MG 2026. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import { PT_REAL_LOTE_13_CEFET_MG_QUESTIONS as LOT } from '../js/data/portugues/questoes-reais-lote-13-cefet-mg.js';
import { PT_TEXTOS_LOTE_13_CEFET_MG as TXT } from '../js/data/portugues/textos-base-lote-13-cefet-mg.js';
import { MODULES } from '../js/data/modules.js';
import { QUESTIONS } from '../js/data/questions.js';
import { getTextoBase } from '../js/data/portugues/textos-base.js';
import { isQuestionContextAvailable, renderQuestionContext } from '../js/core/question-context.js';
import { renderQuestionMedia,renderTechnicalNote } from '../js/core/question-media.js';
const expected = 'EBDCEADDAE';
test('10 questões CEFET-MG no catálogo, IDs únicos, somente Português',()=>{
 assert.equal(LOT.length,10);
 assert.equal(QUESTIONS.filter(q=>q.id.startsWith('Q-REAL-CEFET-MG-2026-')).length,10);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.ok(LOT.every(q=>q.moduleId.startsWith('POR-')&&q.tipo==='REAL'&&q.origem==='REAL'));
});
test('gabaritos finais, explicações individualizadas e currículo',()=>{
 for(let i=0;i<LOT.length;i++){
  const q=LOT[i]; const m=MODULES.find(m=>m.id===q.moduleId);
  assert.ok(m,q.id+' módulo');assert.ok(m.subtopics.some(t=>t.id===q.subtopicId),q.id+' subtópico');
  assert.equal(q.numeroQuestao,i+1);assert.equal(q.options.length,5);assert.equal(q.optionComments.length,5);
  assert.equal(q.revisao.gabaritoDocumental,expected[i]);assert.equal('ABCDE'[q.answer],expected[i]);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'));
  assert.ok(q.optionComments.every((c,j)=>j===q.answer||c.startsWith('Incorreta:')));
  assert.ok(q.explanation&&q.concept&&q.examTip);
  assert.equal(q.textoBaseId,'TXT-REAL-CEFET-MG-2026-ARTIGO');
  assert.ok(isQuestionContextAvailable(q),q.id);
 }
});
test('texto-base compartilhado independente da ordem; não replica texto jornalístico',()=>{
 assert.equal(Object.keys(TXT).length,1);
 assert.equal(getTextoBase(LOT[0].textoBaseId),getTextoBase(LOT[9].textoBaseId));
 const html=renderQuestionContext(LOT[6]);
 assert.match(html,/Abrir texto integral na fonte original/);
 assert.match(html,/transmissão|gerações/);
});
test('imagem correta nas questões 04, 07 e 10; 18 de lógica não incluída',()=>{
 for(const [number,regexp] of [[4,/q04-capa-livro/],[7,/q07-tirinha-suporte/],[10,/q10-verbete/]]){
  const q=LOT[number-1];assert.ok(q.imagemObrigatoria);
  assert.equal(q.imagens.length,1);assert.match(renderQuestionMedia(q),regexp);
 }
 assert.ok(LOT.every(q=>q.numeroQuestao!==18));
 assert.ok(LOT.filter(q=>q.imagens).length===3);
});
test('nota de divergência editorial somente via correção',()=>{
 assert.ok(LOT[8].observacaoTecnicaGabarito.includes('protegidos'));
 assert.match(renderTechnicalNote(LOT[8]),/protegidos/);
 assert.ok(!renderQuestionContext(LOT[8]).includes('protegidos'));
});
