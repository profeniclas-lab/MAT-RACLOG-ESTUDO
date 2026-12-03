import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {PT_REAL_LOTE_09_PROCON_QUESTIONS as ITEMS} from '../js/data/portugues/questoes-reais-lote-09-procon.js';
import {PT_TEXTOS_LOTE_09_PROCON as TEXTS} from '../js/data/portugues/textos-base-lote-09-procon.js';
const allowed=new Map([['POR-04','POR-04-003'],['POR-11','POR-11-002'],['POR-09','POR-09-002'],['POR-15','POR-15-005'],['POR-19','POR-19-004'],['POR-08','POR-08-005'],['POR-17','POR-17-001'],['POR-03','POR-03-002'],['RED-02','RED-02-004']]);
test('Seleção inclui só Português e Redação Oficial',()=>{
 assert.equal(ITEMS.length,13);
 assert.equal(ITEMS.filter(q=>q.moduleId.startsWith('POR-')).length,10);
 assert.equal(ITEMS.filter(q=>q.moduleId.startsWith('RED-')).length,3);
 assert.deepEqual(ITEMS.map(q=>q.numeroQuestao),[1,2,3,4,5,6,7,8,9,10,42,43,44]);
});
test('Sem IDs repetidos, alternativas e explicações individualizadas',()=>{
 const ids=ITEMS.map(q=>q.id); assert.equal(new Set(ids).size,13);
 for(const q of ITEMS){
   assert.match(q.id,/^Q-REAL-PROCON-RJ-2026-\d{3}$/);
   assert.equal(q.options.length,5);
   assert.equal(q.optionComments.length,5);
   assert(q.optionComments.every(Boolean)); assert(q.answer>=0 && q.answer<5);
   assert.equal(q.tipo,'REAL');assert.equal(q.origem,'REAL');
   assert(q.explanation.length>30);
   assert(q.subtopicId.startsWith(q.moduleId+'-'));
 }
});
test('Gabarito definitivo do Tipo A, preservado',()=>{
 const keys={1:'D',2:'B',3:'E',4:'A',5:'A',6:'E',7:'C',8:'C',9:'D',10:'B',42:'E',43:'D',44:'E'};
 for(const q of ITEMS){assert.equal('ABCDE'[q.answer],keys[q.numeroQuestao]); assert.equal(q.revisao.gabaritoDocumental,keys[q.numeroQuestao]);}
});
test('Textos-base compartilhados são resolúveis sem duplicar artigo',()=>{
 assert.equal(Object.keys(TEXTS).length,2);
 for(const q of ITEMS){if(q.textoBaseId){assert(TEXTS[q.textoBaseId]);assert.equal(TEXTS[q.textoBaseId].textoIntegralExterno,true);}}
 assert.equal(ITEMS.filter(q=>q.textoBaseId==='TXT-REAL-PROCON-RJ-2026-ESCUTA').length,7);
 assert.equal(ITEMS.filter(q=>q.textoBaseId==='TXT-REAL-PROCON-RJ-2026-METROFOR').length,2);
});
test('Imagem da questão 10 existe, grifos foram identificados',()=>{
 const q10=ITEMS.find(q=>q.numeroQuestao===10);
 assert.equal(q10.imagens.length,1);assert.equal(q10.imagemObrigatoria,true);
 assert(existsSync(new URL('../'+q10.imagens[0].src,import.meta.url)));
 for(const n of [3,4,5,6,7,9]) assert.match(ITEMS.find(q=>q.numeroQuestao===n).stem,/grifad|grifado/i);
});
test('Arranjo anterior de UFMG e IFES continua na agregação',()=>{
 const code=readFileSync(new URL('../js/data/questions.js',import.meta.url),'utf8');
 for(const token of ['PT_REAL_LOTE_08_QUESTIONS','PT_REAL_LOTE_08_IFES_QUESTIONS','PT_REAL_LOTE_09_PROCON_QUESTIONS']) assert(code.includes('...'+token));
 const base=readFileSync(new URL('../js/data/portugues/textos-base.js',import.meta.url),'utf8');
 for(const token of ['PT_TEXTOS_LOTE_01','PT_TEXTOS_LOTE_08','PT_TEXTOS_LOTE_08_IFES','PT_TEXTOS_LOTE_09_PROCON'])assert(base.includes('...'+token));
});
