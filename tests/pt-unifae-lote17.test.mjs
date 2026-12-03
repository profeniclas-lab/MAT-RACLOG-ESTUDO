/** IPEFAE/UNIFAE 2026 — lote 17, itens 01–06, 08–09. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PT_REAL_LOTE_17_UNIFAE_QUESTIONS as LOT} from '../js/data/portugues/questoes-reais-lote-17-unifae.js';
import {PT_TEXTOS_LOTE_17_UNIFAE as TXT} from '../js/data/portugues/textos-base-lote-17-unifae.js';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {getTextoBase} from '../js/data/portugues/textos-base.js';
import {renderQuestionContext,isQuestionContextAvailable} from '../js/core/question-context.js';
import {renderTechnicalNote} from '../js/core/question-media.js';
const N=[1,2,3,4,5,6,8,9],G=['D','C','B','A','B','D','A','D'];
test('8 itens válidos; excluídos os anulados 07 e 10',()=>{
 assert.equal(LOT.length,8);
 assert.deepEqual(LOT.map(q=>q.numeroQuestao),N);
 assert.ok(!LOT.some(q=>[7,10].includes(q.numeroQuestao)));
 assert.ok(LOT.every(q=>q.moduleId.startsWith('POR-')&&q.tipo==='REAL'&&q.origem==='REAL'));
});
test('Gabarito definitivo oficial, 4 alternativas, comentários individualizados',()=>{
 LOT.forEach((q,i)=>{
  assert.equal('ABCD'[q.answer],G[i]);
  assert.equal(q.revisao.gabaritoDocumental,G[i]);
  assert.equal(q.revisao.situacaoGabarito,'definitivo');
  assert.equal(q.options.length,4);
  assert.equal(q.optionComments.length,4);
  assert.ok(q.optionComments[q.answer].startsWith('Correta'));
  assert.ok(q.optionComments.every((x,j)=>j===q.answer||x.startsWith('Incorreta')));
  assert.ok(q.explanation&&q.concept&&q.trap&&q.examTip&&q.newExample&&q.challenge);
 });
});
test('Currículo, IDs únicos, coabitação dos lotes anteriores, UNIFAP ausente',()=>{
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.ok(QUESTIONS.filter(q=>q.tipo==='REAL').length>=138);
 assert.ok(!QUESTIONS.some(q=>q.id.includes('UNIFAP')));
 for(const q of LOT){
  const mod=MODULES.find(m=>m.id===q.moduleId);
  assert.ok(mod,q.id+' modulo');
  assert.ok(mod.subtopics.some(t=>t.id===q.subtopicId),q.id+' subtópico');
  assert.equal(QUESTIONS.filter(p=>p.id===q.id).length,1);
  assert.ok(isQuestionContextAvailable(q),q.id);
 }
});
test('Texto-base único compartilhado, externo, resolúvel em qualquer sorteio',()=>{
 assert.equal(Object.keys(TXT).length,1);
 const first=getTextoBase(LOT[0].textoBaseId);
 assert.equal(first,TXT[LOT[0].textoBaseId]);
 assert.ok(LOT.every(q=>getTextoBase(q.textoBaseId)===first));
 assert.equal(first.textoIntegralExterno,true);
 assert.match(renderQuestionContext(LOT[0]),/Abrir texto integral na fonte original/);
 assert.ok(!JSON.stringify(first).includes('Era uma vez uma chama muito ardente, que veio voando'));
});
test('Notas editoriais apenas na correção; formatação recuperada',()=>{
 const by=Object.fromEntries(LOT.map(q=>[q.numeroQuestao,q]));
 assert.ok(by[3].stem.includes('Era¹'));
 assert.ok(by[6].stem.includes('depois'));
 assert.ok(by[6].observacaoTecnicaGabarito.includes('destaque'));
 assert.match(renderTechnicalNote(by[6]),/destaque/);
 assert.ok(!renderQuestionContext(by[6]).includes('A transcrição do TXT perdeu'));
});
