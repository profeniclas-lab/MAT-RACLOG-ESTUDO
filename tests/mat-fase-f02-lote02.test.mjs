import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L01} from '../js/data/matematica/questoes-reais-lote-01.js';
import {RAC_REAL_L01} from '../js/data/raciocinio/questoes-reais-lote-01.js';
import {RAC_REAL_L02,RAC_REAL_L02_STUDY_ONLY} from '../js/data/raciocinio/questoes-reais-lote-02.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {makeOptionOrder} from '../js/core/question-order.js';
import {renderQuestionMedia} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null},querySelectorAll(){return []}});
const fig=RAC_REAL_L02.find(q=>q.orgao==='CEFET-MG'&&q.numeroQuestao===19);
test('F02: nove questões homologadas, identidade, resposta, fonte, currículo e preservação',()=>{
 const expected=[['CEFET-MG',16,4],['CEFET-MG',17,3],['CEFET-MG',19,4],['CEFET-MG',20,3],['CRA-MG',11,0],['CRA-MG',12,2],['CRA-MG',13,3],['CRA-MG',14,1],['CRA-MG',15,1]];
 assert.deepEqual(RAC_REAL_L02.map(q=>[q.orgao,q.numeroQuestao,q.answer]),expected);
 for(const q of RAC_REAL_L02){assert.deepEqual(realQuestionErrors(q),[]);assert.ok(questionById(q.id));assert.ok(questionsForModule(q.moduleId).some(x=>x.id===q.id));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));assert.match(q.fonte.urlGabaritoConferido,/qconcursos/);}
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[12]-/.test(q.id)).length,25);assert.equal(STUDY_ONLY_REAL_QUESTIONS.filter(q=>/-L0[12]-/.test(q.id)).length,2);assert.equal(ALL_QUESTION_VERSIONS.length,813+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
 assert.equal(new Set(ACTIVE_QUESTIONS.map(q=>q.id)).size,ACTIVE_QUESTIONS.length);
 assert.ok([...MAT_REAL_L01,...RAC_REAL_L01].every(q=>questionById(q.id)));
 assert.ok(!ACTIVE_REAL_QUESTIONS.some(q=>q.orgao==='CEFET-MG'&&q.numeroQuestao===18));
});
test('F02: mídia original da Q19 presente, texto acessível e ordem fixa',()=>{
 const asset=fig.imagens[0];const bytes=readFileSync(new URL('../'+asset.src,import.meta.url));
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(createHash('sha256').update(bytes).digest('hex'),'3677298f5d71f1ab3c5432d39f2cc5473edd2cd0d5fc751668a5343c4ee82488');
 assert.deepEqual(makeOptionOrder(fig,()=>0),[0,1,2,3,4]);assert.equal(fig.options[fig.answer],'8105.');
 assert.ok(fig.imagemObrigatoria);assert.ok(asset.obrigatoria);assert.match(renderQuestionMedia(fig),/img src="assets\/questoes-reais\/lote-02\//);
 assert.ok(realQuestionErrors({...fig,imagens:[]}).length);
});
test('F02: banco por origem REAL, imagem, simulado e pontuação',()=>{
 const s=createInitialState(),r=root();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;assert.ok(RAC_REAL_L02.every(q=>session.ids.includes(q.id)));assert.deepEqual(session.orders[fig.id],[0,1,2,3,4]);
 const state=createInitialState();const pool=questionsForModule('RAC-14');assert.ok(startSimulado(state,'modulo:RAC-14',pool.length).ok);const sim=state.progress.simulados.active;assert.ok(sim.ids.includes(fig.id));
 for(const id of sim.ids)assert.ok(answerSimulado(state,id,questionById(id).answer));assert.ok(finishSimulado(state));assert.equal(sim.score,100);renderSimulados(r,state);assert.match(r.innerHTML,/cefet-2026-q19-sequencia.png/);
});

test('F02: Q18 recuperada, premissas completas, ambiguidade C/D e isolamento sem pontuação',()=>{
 const q=RAC_REAL_L02_STUDY_ONLY[0];
 assert.equal(q.id,'Q-REAL-RAC-L02-0010');assert.equal(q.numeroQuestao,18);
 assert.equal(q.answer,null);assert.equal(q.revisao.status,'AMBIGUA');assert.equal(q.revisao.gabaritoOficial,3);assert.deepEqual(q.revisao.resolucaoIndices,[2,3]);
 assert.deepEqual(realQuestionErrors(q,{studyOnly:true}),[]);assert.equal(questionById(q.id),null);
 assert.ok(STUDY_ONLY_REAL_QUESTIONS.includes(q));assert.ok(!questionsForModule(q.moduleId).includes(q));
 const bytes=readFileSync(new URL('../'+q.imagens[0].src,import.meta.url));
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'9e4d1e1e647a19984961259b48be4203bd16940d8e713c793963fc192fe7344d');
 assert.ok(q.imagemObrigatoria&&q.imagens[0].obrigatoria);assert.ok(realQuestionErrors({...q,imagens:[]},{studyOnly:true}).length);
 // Verificação exaustiva de V → M e V → C: ambas as conclusões são necessárias.
 for(const v of [false,true])for(const m of [false,true])for(const c of [false,true]){
   if((!v||m)&&(!v||c)){assert.ok(!v||(m&&c));assert.ok(!v||(m||c));}
 }
 const s=createInitialState(),r=root();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));
 renderQuestionBank(r,s);assert.match(r.innerHTML,/cefet-2026-q18-tirinha.png/);assert.match(r.innerHTML,/Ambígua/);assert.match(r.innerHTML,/Gabarito documental: D/);
 assert.ok(startBankSession(s));assert.ok(!s.progress.questionBank.session.ids.includes(q.id));
});
