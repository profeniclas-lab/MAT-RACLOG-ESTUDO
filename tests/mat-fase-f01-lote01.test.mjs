import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L01} from '../js/data/matematica/questoes-reais-lote-01.js';
import {RAC_REAL_L01,RAC_REAL_L01_STUDY_ONLY} from '../js/data/raciocinio/questoes-reais-lote-01.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,nextBankQuestion,closeBankSession,renderQuestionBank} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
import {beginReview,answerReview,assessReview} from '../js/features/review-errors.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY} from '../js/core/app-identity.js';
const lot=[...MAT_REAL_L01,...RAC_REAL_L01], neutral=RAC_REAL_L01_STUDY_ONLY[0];
const root=()=>({innerHTML:'',querySelector(){return null},querySelectorAll(){return []}});
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
test('F01: preservação E06/F00, lote 01, IDs, gabaritos e anulação',()=>{
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(MAT_REAL_L01.length,8);assert.equal(RAC_REAL_L01.length,8);assert.equal(RAC_REAL_L01_STUDY_ONLY.length,1);
 assert.equal(neutral.numeroQuestao,39);assert.equal(neutral.answer,null);assert.equal(neutral.revisao.status,'ANULADA');assert.deepEqual(neutral.revisao.resolucaoIndices,[3,4]);assert.equal(questionById(neutral.id),null);assert.ok(STUDY_ONLY_REAL_QUESTIONS.some(q=>q.id===neutral.id));
 const expected={'Fundação FAFIPA':{6:1,7:1,8:4,9:4,10:0},IPEFAE:{11:0,12:2,13:1,14:2,15:2},'DEPSEC/UNIFAP':{36:4,37:3,38:1,40:4,41:4,43:3}};
 for(const q of lot){assert.equal(q.answer,expected[q.banca][q.numeroQuestao]);assert.deepEqual(realQuestionErrors(q),[]);assert.ok(questionById(q.id));assert.ok(questionsForModule(q.moduleId).some(x=>x.id===q.id));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));}
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.ok(ALL_QUESTION_VERSIONS.length>=829);
});
test('F01: estágio documental desconhecido exige nota e concordância dos índices',()=>{
 const q=lot.find(q=>q.revisao.status==='OFICIAL_STATUS_NAO_INFORMADO');
 assert.ok(q);assert.deepEqual(realQuestionErrors(q),[]);
 assert.ok(realQuestionErrors({...q,observacaoTecnicaGabarito:''}).length);
 assert.ok(realQuestionErrors({...q,revisao:{...q.revisao,resolucaoIndex:(q.answer+1)%q.options.length}}).length);
});
test('F01: banco real, correção, comentários, desafio, histórico e exclusão da anulada',()=>{
 const s=createInitialState(), r=root();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));
 renderQuestionBank(r,s);assert.match(r.innerHTML,/sem pontuação/);assert.match(r.innerHTML,/Anulada/);
 assert.ok(startBankSession(s));const session=s.progress.questionBank.session;
 assert.ok(lot.every(q=>session.ids.includes(q.id)));assert.ok(!session.ids.includes(neutral.id));
 for(let i=0;i<session.ids.length;i++){
  const q=questionById(session.ids[i]);assert.equal(session.orders[q.id].length,q.options.length);
  renderQuestionBank(r,s);assert.match(r.innerHTML,/Questão REAL/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));assert.ok(assessBankQuestion(s,q.id,'seguro'));renderQuestionBank(r,s);assert.match(r.innerHTML,/Conferir resposta do desafio/);
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(closeBankSession(s));assert.ok(!s.progress.questionHistory[neutral.id]);
 assert.ok(!beginReview(s,neutral.id));assert.ok(beginReview(s,lot[0].id));assert.ok(answerReview(s,lot[0].id,lot[0].answer));assert.ok(assessReview(s,lot[0].id,'seguro'));
 const backup={format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state:s};assert.ok(validateProgressBackup(backup).valid);
});
test('F01: simulado de módulo inclui questões reais e exclui anulada',()=>{
 const s=createInitialState(), r=root(), pool=questionsForModule('RAC-03');
 assert.ok(startSimulado(s,'modulo:RAC-03',pool.length).ok);
 const sim=s.progress.simulados.active;assert.ok(sim.ids.includes('Q-REAL-RAC-L01-0005'));assert.ok(!sim.ids.includes(neutral.id));
 for(const id of sim.ids)assert.ok(answerSimulado(s,id,questionById(id).answer));
 assert.ok(finishSimulado(s));assert.equal(sim.score,100);renderSimulados(r,s);assert.match(r.innerHTML,/Correção comentada/);
});
