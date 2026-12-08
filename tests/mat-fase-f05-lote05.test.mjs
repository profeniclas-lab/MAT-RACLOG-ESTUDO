import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L05} from '../js/data/matematica/questoes-reais-lote-05.js';
import {RAC_REAL_L05} from '../js/data/raciocinio/questoes-reais-lote-05.js';
import {BASE_TEXTOS_BASE as TEXTOS_BASE} from '../js/data/textos-base.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
const lot=[...MAT_REAL_L05,...RAC_REAL_L05];
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
test('F05: inventário IFES, gabaritos preliminares oficiais e contratos',()=>{
 assert.equal(MAT_REAL_L05.length,7);assert.equal(RAC_REAL_L05.length,2);
 const sorted=[...lot].sort((a,b)=>a.numeroQuestao-b.numeroQuestao);
 assert.deepEqual(sorted.map(q=>q.numeroQuestao),[11,12,13,14,15,31,32,33,37]);
 assert.deepEqual(sorted.map(q=>q.answer),[3,2,2,0,3,1,0,2,4]);
 for(const q of lot){
  assert.deepEqual(realQuestionErrors(q),[]);assert.equal(q.orgao,'IFES');assert.equal(q.type,'classica');
  assert.equal(q.options.length,5);assert.equal(q.revisao.status,'OFICIAL_PRELIMINAR');assert.match(q.fonte.situacaoTXT,/FINAL/);
  assert.equal('ABCDE'[q.answer],q.fonte.gabaritoTXT);assert.ok(q.observacaoTecnicaGabarito);
  assert.equal(questionById(q.id),q);assert.ok(questionsForModule(q.moduleId).includes(q));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));
  assert.equal(q.textoBaseId,undefined);assert.equal(q.imagens,undefined);
 }
});
test('F05: preservação de autorais, reais, versões, contextos e itens neutros',()=>{
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[1234]-/.test(q.id))),'4826eab277cc76fe93fe6f1c47c0a9350b56b6f2eb37341c6356d317926ed55e');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS.filter(q=>/-L0[1234]-/.test(q.id))),'5a47eac1d9acb0333cea4233f412da0a95edf51e91435ad0c686873a53c839f1');
 assert.equal(hash(TEXTOS_BASE),'83bc5fdb45f41c9fedba27eb133cc7580f99b953e7fbf7a6d5621d795e04ce3d');
 assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[12345]-/.test(q.id)).length,62);
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.equal(ALL_QUESTION_VERSIONS.length,813+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
});
test('F05: verificações matemáticas independentes',()=>{
 assert.equal(50+50*0.25,62.5);
 for(const p of [false,true])for(const q of [false,true])assert.equal(!p||q,q||!p);
 assert.equal(1440-(480+480+120+180+144),36);
 const feasible=[];for(let l=0;l<1000;l++){const c=6*l,d=c/10;if(Number.isInteger(d)&&l+c+d<1000)feasible.push(l+c+d);}assert.equal(Math.max(...feasible),988);
 assert.deepEqual([13-5,5,7-5,12],[8,5,2,12]);assert.equal(13+7-(27-12),5);
 assert.ok(Math.abs((1.10/1.05-1)*100-4.76190476)<1e-6);
 const a=[10,12,12,15,21];assert.equal(a.reduce((s,x)=>s+x,0)/a.length,14);assert.equal(a[2],12);assert.equal(a.filter(x=>x===12).length,2);
 const std=a=>Math.sqrt(a.reduce((s,x)=>s+(x-a.reduce((t,y)=>t+y,0)/a.length)**2,0)/a.length);assert.equal(std([10,10,10]),0);assert.ok(std([5,10,15])>0);
 for(let n=2;n<=10;n++)assert.ok(100*1.1**n>100*(1+0.1*n));
});
test('F05: banco REAL, simulado e correção',()=>{
 const s=createInitialState();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));assert.ok(startBankSession(s));assert.ok(lot.every(q=>s.progress.questionBank.session.ids.includes(q.id)));
 for(const moduleId of ['MAT-02','MAT-10','MAT-23','RAC-07']){
  const m=createInitialState();assert.ok(startSimulado(m,'modulo:'+moduleId,questionsForModule(moduleId).length).ok);const sim=m.progress.simulados.active;
  assert.ok(lot.filter(q=>q.moduleId===moduleId).every(q=>sim.ids.includes(q.id)));
  for(const id of sim.ids)assert.ok(answerSimulado(m,id,questionById(id).answer));assert.ok(finishSimulado(m));assert.equal(sim.score,100);
 }
});
