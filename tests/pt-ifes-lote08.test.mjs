/** PT-ESTUDO — IFES 2026, Lote 8; não altera estado nem índices antigos. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PT_REAL_LOTE_08_IFES_QUESTIONS as qs} from '../js/data/portugues/questoes-reais-lote-08-ifes.js';
import {PT_TEXTOS_LOTE_08_IFES as textos} from '../js/data/portugues/textos-base-lote-08-ifes.js';
import {PT_TEXTOS_BASE} from '../js/data/portugues/textos-base.js';
import {QUESTIONS} from '../js/data/questions.js';
import {renderQuestionContext,isQuestionContextAvailable} from '../js/core/question-context.js';
const answerKeys='EBA DCEB BDA'.replace(/ /g,'');
test('10 questões somente de Português, com origem real e gabarito documental preservado',()=>{
 assert.equal(qs.length,10);
 assert.equal(new Set(qs.map(q=>q.id)).size,10);
 assert.deepEqual(qs.map(q=>q.numeroQuestao),[1,2,3,4,5,6,7,8,9,10]);
 for(const q of qs){
  assert.equal(q.answer,'ABCDE'.indexOf(answerKeys[q.numeroQuestao-1]));
  assert.equal(q.revisao.gabaritoDocumental,answerKeys[q.numeroQuestao-1]);
  assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
  assert.equal(q.banca,'IFES');assert.equal(q.moduleId,q.subtopicId.slice(0,6));
  assert.ok(q.id.startsWith('Q-REAL-IFES-2026-'));
  assert.equal(q.options.length,5);
  assert.equal(q.optionComments.length,5);
  assert.ok(q.options.every(s=>s.length>5));
  assert.ok(q.optionComments.every(s=>s.length>30));
  assert.ok(q.explanation.length>50);
  assert.ok(isQuestionContextAvailable(q));
 }
});
test('mesmo texto-base para 01–07; sem texto-base em 08–10',()=>{
 assert.ok(qs.slice(0,7).every(q=>q.textoBaseId==='TXT-REAL-IFES-2026-I'));
 assert.ok(qs.slice(7).every(q=>!q.textoBaseId));
 assert.equal(PT_TEXTOS_BASE['TXT-REAL-IFES-2026-I'],textos['TXT-REAL-IFES-2026-I']);
 assert.ok(PT_TEXTOS_BASE['TXT-REAL-UFMG-2026-I']);
 const rendered=renderQuestionContext(qs[4]);
 assert.match(rendered,/jornal\.usp\.br/);
 assert.match(rendered,/§ 7/);
 assert.doesNotMatch(rendered,/<script>/);
});
test('grifos visualmente restaurados na prova original',()=>{
 assert.match(qs[5].options[4],/⟦ou⟧/);
 assert.match(qs[6].options[1],/⟦a falta de tempo⟧/);
 assert.match(qs[8].stem,/⟦sem⟧/);
 assert.match(qs[9].options[0],/⟦ao fígado⟧/);
 assert.match(qs[9].stem,/⟦da casa⟧/);
});
test('preservado conjunto anterior de questões reais UFMG e autorais',()=>{
 for(const q of qs)assert.ok(QUESTIONS.some(x=>x.id===q.id));
 assert.equal(QUESTIONS.filter(q=>q.id.startsWith('Q-REAL-UFMG-2026-')).length,9);
 const ids=QUESTIONS.map(q=>q.id);assert.equal(new Set(ids).size,ids.length);
});
