/** PT-ESTUDO — FAFIPA/Foz do Iguaçu 2026, lote 18. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PT_REAL_LOTE_18_FAFIPA_QUESTIONS as LOT} from '../js/data/portugues/questoes-reais-lote-18-fafipa.js';
import {PT_TEXTOS_LOTE_18_FAFIPA as TXT} from '../js/data/portugues/textos-base-lote-18-fafipa.js';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {getTextoBase} from '../js/data/portugues/textos-base.js';
import {isQuestionContextAvailable,renderQuestionContext} from '../js/core/question-context.js';
import {renderTechnicalNote} from '../js/core/question-media.js';
const expected=['C','C','E','B','A'];
test('cinco itens de Português, cinco alternativas cada, sem outras matérias',()=>{
 assert.equal(LOT.length,5);
 assert.deepEqual(LOT.map(q=>q.numeroQuestao),[1,2,3,4,5]);
 assert.ok(LOT.every(q=>q.moduleId.startsWith('POR-')&&q.tipo==='REAL'&&q.origem==='REAL'));
 assert.ok(LOT.every(q=>q.options.length===5&&q.optionComments.length===5));
});
test('gabaritos documentais definitivos preservados e comentários coerentes',()=>{
 LOT.forEach((q,i)=>{
  assert.equal(q.revisao.gabaritoDocumental,expected[i]);
  assert.equal('ABCDE'[q.answer],expected[i]);
  assert.equal(q.revisao.situacaoGabarito,'definitivo');
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'));
  assert.ok(q.optionComments.every((c,j)=>j===q.answer||c.startsWith('Incorreta:')));
  assert.ok(q.explanation&&q.concept&&q.trap&&q.examTip&&q.newExample&&q.challenge);
 });
});
test('integração, IDs únicos, currículo e 143 reais sem a UNIFAP',()=>{
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.ok(QUESTIONS.filter(q=>q.tipo==='REAL').length>=143);
 assert.ok(!QUESTIONS.some(q=>q.id.includes('UNIFAP')));
 for(const q of LOT){
  const module=MODULES.find(m=>m.id===q.moduleId);
  assert.ok(module,q.id+' módulo');
  assert.ok(module.subtopics.some(t=>t.id===q.subtopicId),q.id+' subtópico');
  assert.equal(QUESTIONS.filter(x=>x.id===q.id).length,1);
  assert.ok(isQuestionContextAvailable(q),q.id);
 }
});
test('um texto-base externo e compartilhado por todos os itens',()=>{
 assert.equal(Object.keys(TXT).length,1);
 const base=getTextoBase(LOT[0].textoBaseId);
 assert.ok(base);
 assert.equal(base.textoIntegralExterno,true);
 assert.ok(LOT.every(q=>getTextoBase(q.textoBaseId)===base));
 assert.match(renderQuestionContext(LOT[4]),/Abrir texto integral na fonte original/);
 assert.ok(!JSON.stringify(base).includes('A calça jeans surgiu como uma peça resistente'));
});
test('realces textuais dos itens 04 e 05 e nota editorial restrita à correção',()=>{
 assert.match(LOT[3].stem,/«houve»/);
 assert.match(LOT[4].stem,/Se houve muito suor, calor ou uso prolongado/);
 assert.match(renderTechnicalNote(LOT[1]),/fonologia/);
 assert.ok(!renderQuestionContext(LOT[1]).includes('módulo autônomo de fonologia'));
});
