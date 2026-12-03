/** Lote 14 — UFAM/COMPEC 2026 (PSTEC, NM01/NM22).
 * Testes básicos executáveis com o ZIP extraído; integração completa é
 * executada automaticamente quando os demais arquivos do PT-ESTUDO existem.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PT_REAL_LOTE_14_UFAM_QUESTIONS as LOTE } from '../js/data/portugues/questoes-reais-lote-14-ufam.js';
import { PT_TEXTOS_LOTE_14_UFAM as TEXTOS } from '../js/data/portugues/textos-base-lote-14-ufam.js';

const GABARITOS = new Map([[1,'E'],[2,'C'],[3,'D'],[4,'A'],[5,'B'],[6,'E'],[7,'D'],[8,'A'],[9,'C'],[10,'B'],[42,'E']]);
const raiz = new URL('../', import.meta.url);
const index = readFileSync(new URL('../js/data/questions.js', import.meta.url),'utf8');
const indexTextos = readFileSync(new URL('../js/data/portugues/textos-base.js', import.meta.url),'utf8');

test('11 questões UFAM, preservando número original, alternativas e gabarito definitivo', () => {
 assert.equal(LOTE.length,11);
 assert.equal(new Set(LOTE.map(q=>q.id)).size,11);
 assert.deepEqual([...LOTE.map(q=>q.numeroQuestao)], [...GABARITOS.keys()]);
 for (const q of LOTE) {
  assert.equal(q.id,`Q-REAL-UFAM-2026-${String(q.numeroQuestao).padStart(3,'0')}`);
  assert.equal('ABCDE'[q.answer],GABARITOS.get(q.numeroQuestao),q.id+' gabarito');
  assert.equal(q.revisao.gabaritoDocumental,GABARITOS.get(q.numeroQuestao));
  assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
  assert.equal(q.options.length,5);assert.equal(q.optionComments.length,5);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'),q.id);
  assert.ok(q.optionComments.every((v,i)=>i===q.answer || v.startsWith('Incorreta:')),q.id);
  assert.ok(q.explanation&&q.concept&&q.trap&&q.examTip&&q.challenge&&q.newExample,q.id);
  assert.ok(q.fonte.provaUrl.includes('edoc.ufam.edu.br'));
  assert.ok(q.fonte.gabaritoUrl.includes('/11783/'));
 }
});

test('09 de Português e 02 de Redação Oficial; demais disciplinas não cadastradas',()=>{
 assert.equal(LOTE.filter(q=>q.moduleId.startsWith('POR-')).length,9);
 assert.deepEqual(LOTE.filter(q=>q.moduleId.startsWith('RED-')).map(q=>q.numeroQuestao),[9,42]);
 assert.ok(LOTE.every(q=>q.moduleId.startsWith('POR-')||q.moduleId.startsWith('RED-')));
});

test('questão 01 possui imagem real da charge, com caminho seguro e legenda',()=>{
 const q=LOTE[0];
 assert.equal(q.numeroQuestao,1);
 assert.equal(q.imagemObrigatoria,true);
 assert.equal(q.imagens?.length,1);
 const i=q.imagens[0];
 assert.match(i.src,/^assets\/questoes-reais\/lote-14\/[a-z0-9-]+\.png$/);
 assert.ok(existsSync(new URL('../'+i.src,import.meta.url)),i.src);
 assert.ok(i.alt.includes('Mafalda'));
 assert.equal(i.obrigatoria,true);
});

test('as questões 02 e 03 compartilham o mesmo registro; textos literários externos',()=>{
 assert.equal(Object.keys(TEXTOS).length,3);
 assert.equal(LOTE[1].textoBaseId,LOTE[2].textoBaseId);
 assert.equal(TEXTOS[LOTE[1].textoBaseId],TEXTOS[LOTE[2].textoBaseId]);
 for (const q of LOTE.filter(x=>x.textoBaseId)){
  const base=TEXTOS[q.textoBaseId];assert.ok(base,q.id);
  assert.equal(base.textoIntegralExterno,true);
  assert.ok(base.fonteUrl.startsWith('https://edoc.ufam.edu.br/'));
  assert.ok(base.blocos?.length>=1);
 }
});

test('índices completos preservam os lotes anteriores e acrescentam apenas UFAM',()=>{
 for(const prefix of [
  'PT_REAL_LOTE_08_QUESTIONS','PT_REAL_LOTE_08_IFES_QUESTIONS',
  'PT_REAL_LOTE_09_PROCON_QUESTIONS','PT_REAL_LOTE_10_CRMV_RN_QUESTIONS',
  'PT_REAL_LOTE_10_UFRJ_QUESTIONS','PT_REAL_LOTE_11_UFSC_QUESTIONS',
  'PT_REAL_LOTE_12_IFC_QUESTIONS','PT_REAL_LOTE_12_CRT_RS_QUESTIONS',
  'PT_REAL_LOTE_13_CEFET_MG_QUESTIONS','PT_REAL_LOTE_14_UFAM_QUESTIONS']){
    assert.match(index,new RegExp(`\\.\\.\\.${prefix}\\b`));
 }
 assert.match(indexTextos,/\.\.\.PT_TEXTOS_LOTE_14_UFAM/);
 assert.match(indexTextos,/\.\.\.PT_TEXTOS_LOTE_13_CEFET_MG/);
 assert.match(indexTextos,/\.\.\.PT_TEXTOS_LOTE_10_CRMV_RN/);
});

test('observações técnicas não estão visíveis nos enunciados nem nas alternativas',()=>{
 for(const q of LOTE.filter(x=>x.observacaoTecnicaGabarito)){
  assert.ok(!q.stem.includes(q.observacaoTecnicaGabarito));
  assert.ok(q.options.every(o=>!o.includes(q.observacaoTecnicaGabarito)));
 }
 assert.ok(LOTE.some(q=>q.numeroQuestao===6&&q.observacaoTecnicaGabarito));
});

const repoCompleto=existsSync(new URL('../js/data/portugues/por-01-questions.js',import.meta.url));
test('integração no motor completo: IDs, módulos e textos são resolvidos', {skip:!repoCompleto}, async()=>{
 const [{QUESTIONS},{MODULES},{getTextoBase},{isQuestionContextAvailable,renderQuestionContext},{renderQuestionMedia,renderTechnicalNote}]=await Promise.all([
  import('../js/data/questions.js'),import('../js/data/modules.js'),
  import('../js/data/portugues/textos-base.js'),import('../js/core/question-context.js'),
  import('../js/core/question-media.js')
 ]);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.equal(QUESTIONS.filter(q=>q.id.startsWith('Q-REAL-UFAM-2026-')).length,11);
 for(const q of LOTE){
  const m=MODULES.find(x=>x.id===q.moduleId);
  assert.ok(m,q.id+' módulo desconhecido');
  assert.ok(m.subtopics.some(t=>t.id===q.subtopicId),q.id+' subtópico desconhecido');
  assert.ok(isQuestionContextAvailable(q),q.id+' indisponível');
  if(q.textoBaseId){assert.ok(getTextoBase(q.textoBaseId));assert.match(renderQuestionContext(q),/Abrir texto integral na fonte original/);}
 }
 assert.match(renderQuestionMedia(LOTE[0]),/ufam-2026-q01-charges\.png/);
 assert.match(renderTechnicalNote(LOTE.find(q=>q.numeroQuestao===6)),/gabarito definitivo/);
});
