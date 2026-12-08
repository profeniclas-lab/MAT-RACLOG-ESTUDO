import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {EXPANSION_AUTHORIAL_QUESTIONS,QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ACTIVE_QUESTIONS,ALL_QUESTION_VERSIONS,questionById} from '../js/data/questions.js';
import {TEXTOS_BASE} from '../js/data/textos-base.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {makeOptionOrder} from '../js/core/question-order.js';
import {renderQuestionMedia,renderOptionContent,renderOptionZoom,renderChallengeAnswer,questionImages} from '../js/core/question-media.js';
import {renderStudyOnlyQuestions} from '../js/features/banco-questoes.js';
import {renderTextoBase} from '../js/core/question-context.js';
import {CURRICULUM_READY} from '../js/core/curriculum-status.js';

const fixture={id:'Q-REAL-MAT-L99-9999',moduleId:'MAT-01',subtopicId:'MAT-01-001',tipo:'REAL',origem:'REAL',type:'classica',difficulty:'facil',topic:'Teste',stem:'Qual o resultado de 2²?',options:['4','5'],answer:0,optionComments:['2 × 2 = 4','Não é 5'],explanation:'2² = 4',concept:'Potência',trap:'Somar',examTip:'Multiplique',newExample:'3² = 9',challenge:'4²?',desafioResposta:'16',fonte:{arquivo:'fixture de teste, não é prova real'},revisao:{status:'SEM_GABARITO_DOCUMENTAL',resolucaoIndex:0,gabaritoOficial:null},observacaoTecnicaGabarito:'Apenas resolução independente'};
test('F00: preserva fotografia autoral e separa catálogo REAL e consulta',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,760);assert.equal(ALL_AUTHORIAL_VERSIONS.length,813);
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
 assert.equal(new Set([...ALL_QUESTION_VERSIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>q.id)).size,ALL_QUESTION_VERSIONS.length+STUDY_ONLY_REAL_QUESTIONS.length);
 assert.ok(CURRICULUM_READY);
 for(const q of STUDY_ONLY_REAL_QUESTIONS)assert.equal(questionById(q.id),null);
});
test('F00: contrato rejeita fonte/ID/subtópico/alternativa/nota/índice ou contexto inconsistentes',()=>{
 assert.deepEqual(realQuestionErrors(fixture),[]);
 for(const invalid of [{id:'Q-REAL-POR-L99-9999'},{subtopicId:'RAC-01-001'},{fonte:null},{options:['','5']},{answer:9},{observacaoTecnicaGabarito:''},{textoBaseId:'INEXISTENTE'},{materialPendente:true},{origem:'AUTORAL'},{imagens:[{src:'../x.png',alt:'x'}]},{imagens:[{src:'assets/questoes-reais/teste.png',alt:'x',optionIndex:9}]}]){
  assert.notEqual(realQuestionErrors({...fixture,...invalid}).length,0,JSON.stringify(invalid));
 }
});
test('F00: gabaritos documental e técnico são separados; divergência ou anulação não finge resposta',()=>{
 const officielle={...fixture,revisao:{status:'OFICIAL_DEFINITIVO',gabaritoOficial:0,resolucaoIndex:0}};
 assert.deepEqual(realQuestionErrors(officielle),[]);
 assert.ok(realQuestionErrors({...officielle,revisao:{...officielle.revisao,resolucaoIndex:1}}).length);
 assert.deepEqual(realQuestionErrors({...officielle,revisao:{status:'DIVERGENCIA_OFICIAL',gabaritoOficial:0,resolucaoIndex:1}}),[]);
 const neutral={...fixture,answer:null,revisao:{status:'ANULADA'}};
 assert.deepEqual(realQuestionErrors(neutral,{studyOnly:true}),[]);
 assert.ok(realQuestionErrors(neutral).length);
 const html=renderStudyOnlyQuestions([neutral]);
 assert.match(html,/sem pontuação/);assert.match(html,/Anulada/);assert.doesNotMatch(html,/data-bank-choice|data-review-open/);
 assert.equal(renderStudyOnlyQuestions([neutral],{origem:'autoral'}),'');
});
test('F00: ordem fixa e índice original; embaralhamento permanece para opções independentes',()=>{
 assert.deepEqual(makeOptionOrder({...fixture,embaralharAlternativas:false},()=>0),[0,1]);
 assert.deepEqual(makeOptionOrder({...fixture,type:'ce'},()=>0),[0,1]);
 assert.deepEqual(makeOptionOrder(fixture,()=>0),[1,0]);assert.equal(fixture.options[makeOptionOrder(fixture,()=>0)[1]],'4');
});
test('F00: imagem por alternativa, zoom separado, escape e desafio sob demanda',()=>{
 const image={src:'assets/questoes-reais/lote-99/teste.png',alt:'<figura>',optionIndex:1};
 const q={...fixture,imagens:[image],options:['√16','']};
 assert.deepEqual(realQuestionErrors(q),[]);assert.equal(renderQuestionMedia(q),'');
 assert.match(renderOptionContent(q,0),/√16/);assert.doesNotMatch(renderOptionContent(q,0),/img/);
 assert.match(renderOptionContent(q,1),/alt="&lt;figura&gt;"/);assert.doesNotMatch(renderOptionContent(q,1),/<a /);
 assert.match(renderOptionZoom(q,[1,0]),/Ampliar imagem A/);assert.match(renderChallengeAnswer(q),/<details/);
});
test('F00: contexto compartilhado renderiza tabela integral e símbolos sem executar HTML',()=>{
 const context={blocos:[{tipo:'paragrafo',texto:'p ∧ q\n<x>'},{tipo:'tabela',cabecalho:['p','q'],linhas:[['V','V'],['F','V']]}]};
 const html=renderTextoBase(context);assert.match(html,/p ∧ q<br>&lt;x&gt;/);assert.match(html,/<table>/);assert.equal((html.match(/<tr>/g)||[]).length,3);
});
test('F00: todos os itens REAL cadastrados e seus ativos de imagem existem, inclusive versões antigas',()=>{
 const checkImage=x=>{const path=new URL('../'+x.src,import.meta.url);assert.ok(existsSync(path),x.src);assert.ok(readFileSync(path).length>0,x.src);};
 for(const q of [...ALL_QUESTION_VERSIONS.filter(q=>q.tipo==='REAL'),...STUDY_ONLY_REAL_QUESTIONS]){
  assert.deepEqual(realQuestionErrors(q,{studyOnly:STUDY_ONLY_REAL_QUESTIONS.includes(q)}),[],q.id);
  for(const x of questionImages(q))checkImage(x);
 }
 for(const base of Object.values(TEXTOS_BASE))for(const b of base.blocos||[])if(b.tipo==='imagem')checkImage(b);
});
