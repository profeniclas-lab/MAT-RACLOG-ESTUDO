/** PT-ESTUDO / Lote 08 — Teste do material realmente integrado. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { PT_REAL_LOTE_08_QUESTIONS } from '../js/data/portugues/questoes-reais-lote-08.js';
import { PT_TEXTOS_LOTE_08 } from '../js/data/portugues/textos-base-lote-08.js';
import { getTextoBase } from '../js/data/portugues/textos-base.js';
import { renderQuestionContext, isQuestionContextAvailable } from '../js/core/question-context.js';
import { renderQuestionMedia, renderTechnicalNote } from '../js/core/question-media.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const questions = PT_REAL_LOTE_08_QUESTIONS;
const originals = [1,2,3,4,5,6,7,10,11];
const expectedAnswers = new Map([[1,3],[2,2],[3,1],[4,3],[5,0],[6,2],[7,0],[10,1],[11,0]]);

test('só Português, sem a questão 08 incompleta nem a anulada 09', () => {
 assert.deepEqual(questions.map(q=>q.numeroQuestao), originals);
 assert.equal(new Set(questions.map(q=>q.id)).size, questions.length);
 for(const q of questions){
  assert.equal(q.moduleId,q.subtopicId.slice(0,6));
  assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
  assert.equal(q.banca,'COPEVE/UFMG');assert.equal(q.ano,2026);
  assert.equal(q.answer,expectedAnswers.get(q.numeroQuestao));
  assert.equal(q.revisao.gabaritoDocumental,'ABCD'[q.answer]);
  assert.ok(['classica','vfseq'].includes(q.type));
  assert.ok(['media','dificil'].includes(q.difficulty));
  assert.ok(q.stem.length > 20);
  assert.equal(q.options.length,4);
  assert.ok(q.options.every(o=>o.length>1));
  assert.equal(q.optionComments.length,4);
  assert.ok(q.optionComments.every(c=>c.length>40));
  assert.ok(q.explanation.length>45);
  assert.ok(isQuestionContextAvailable(q));
 }
});

test('Texto I é compartilhado por sete questões e aponta para fonte externa', () => {
 const first=questions.filter(q=>q.numeroQuestao<=7);
 assert.equal(first.length,7);
 assert.ok(first.every(q=>q.textoBaseId==='TXT-REAL-UFMG-2026-I'));
 assert.equal(getTextoBase('TXT-REAL-UFMG-2026-I'),PT_TEXTOS_LOTE_08['TXT-REAL-UFMG-2026-I']);
 const rendered=renderQuestionContext(first[2]);
 assert.match(rendered,/Abrir texto integral na fonte original/);
 assert.match(rendered,/folha\.uol\.com\.br/);
 assert.doesNotMatch(rendered,/<script>/);
});

test('Tirinha apresentada independentemente do sorteio e arquivo físico incluído',()=>{
 const strip=questions.find(q=>q.numeroQuestao===11);
 const html=renderQuestionContext(strip);
 const src='assets/questoes-reais/lote-08/ufmg-2026-tirinha-laerte.png';
 assert.match(html,/tirinha-laerte\.png/);
 assert.ok(existsSync(resolve(root,src)));
 assert.equal(questions.find(q=>q.numeroQuestao===10).textoBaseId,strip.textoBaseId);
 assert.equal(renderQuestionMedia({imagens:[{src:'https://exemplo.test/a.png'}]}),'');
});

test('Observações técnicas só são geradas por componente de correção',()=>{
 const q=questions.find(q=>q.numeroQuestao===11);
 assert.doesNotMatch(renderQuestionContext(q),/observação técnica sobre o gabarito/i);
 assert.match(renderTechnicalNote(q),/Observação técnica sobre o gabarito/);
});

test('Formato de enunciados de sequência V/F conserva quebras',()=>{
 assert.equal((questions.find(q=>q.numeroQuestao===7).stem.match(/\n\n\(    \)/g)||[]).length,4);
 assert.equal((questions.find(q=>q.numeroQuestao===11).stem.match(/\n\n\(    \)/g)||[]).length,4);
});
