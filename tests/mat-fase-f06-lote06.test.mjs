import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L06} from '../js/data/matematica/questoes-reais-lote-06.js';
import {RAC_REAL_L06} from '../js/data/raciocinio/questoes-reais-lote-06.js';
import {BASE_TEXTOS_BASE as TEXTOS_BASE} from '../js/data/textos-base.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {renderQuestionMedia,renderOptionContent} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const lot=[...MAT_REAL_L06,...RAC_REAL_L06];
const org=(name)=>lot.filter(q=>q.orgao.includes(name)).sort((a,b)=>a.numeroQuestao-b.numeroQuestao);
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
test('F06: inventário, gabaritos e contratos',()=>{
 assert.equal(MAT_REAL_L06.length,20);assert.equal(RAC_REAL_L06.length,5);
 for(const [name,nums,keys,status] of [
 ['São Paulo',[16,17,18,19,20],'CABAD','OFICIAL_DEFINITIVO'],
 ['Manaus',[11,12,13,14,15,16,17,18,19,20],'CCBDADABDC','OFICIAL_DEFINITIVO'],
 ['Mirassol',[11,12,14,15,16,17,18,19,20],'BACDBDCAD','OFICIAL_PRELIMINAR'],
 ['Paraíba',[33],'B','OFICIAL_STATUS_NAO_INFORMADO']]){
 const q=org(name);assert.deepEqual(q.map(x=>x.numeroQuestao),nums);assert.equal(q.map(x=>'ABCDE'[x.answer]).join(''),keys);assert.ok(q.every(x=>x.revisao.status===status));
 }
 for(const q of lot){assert.deepEqual(realQuestionErrors(q),[]);assert.equal(questionById(q.id),q);assert.ok(questionsForModule(q.moduleId).includes(q));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));assert.equal(q.type,'classica');}
});
test('F06: preservação de todos os bancos e contextos anteriores',()=>{
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[12345]-/.test(q.id))),'273bf39aaee79846d30d797fa7cbed87a6ca806c4016298c0669455cfc9a9514');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS.filter(q=>/-L0[12345]-/.test(q.id))),'5a47eac1d9acb0333cea4233f412da0a95edf51e91435ad0c686873a53c839f1');
 assert.equal(hash(TEXTOS_BASE),'83bc5fdb45f41c9fedba27eb133cc7580f99b953e7fbf7a6d5621d795e04ce3d');
 assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[123456]-/.test(q.id)).length,87);
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.equal(ALL_QUESTION_VERSIONS.length,813+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
});
test('F06: conferências numéricas, lógicas e matriz',()=>{
 assert.equal((5+6)/(15-5-6),11/4);assert.equal((75*1.28+25*1.12),124);
 assert.equal(570-90-90-80,310);for(const p of [false,true])for(const q of [false,true])assert.equal(!(p&&q),!p||!q);
 assert.equal((45/250*420).toFixed(2),'75.60');assert.equal(600/(3*4)*5*3,750);assert.equal(5*8+2,42);assert.equal(9*12,108);
 assert.equal(180+160-2*100,140);assert.equal(60-(40+30-12),2);
 const ints=Array.from({length:30},(_,i)=>i+1);const prime=x=>x>1&&!Array.from({length:x-2},(_,i)=>i+2).some(d=>x%d===0);
 assert.deepEqual([ints.filter(x=>x>7&&prime(x)).length,ints.filter(x=>x>18&&x%2===0).length,ints.filter(x=>x%2===1&&!prime(x)).length],[6,6,6]);
 const matrix=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>2*(i+1)+j+1));const q=org('Manaus').find(x=>x.numeroQuestao===18);assert.deepEqual(JSON.parse(q.options[q.answer]),matrix);
 assert.equal(27000+1000,28000);assert.equal(2*27000+3*1000,57000);assert.equal(5*4/2,10);
 assert.equal(12000*.8*.95,9120);assert.ok(Math.abs(8/12*7/11*6/10-14/55)<1e-10);assert.equal(2400*3/5*2/3,960);
 const profit=x=>-2*x*x+120*x-1000;assert.equal(Math.max(...Array.from({length:100},(_,x)=>profit(x))),profit(30));
 assert.equal(12*18*6*50/30/(15*8),18);assert.equal(8000*(1+.02*6)/7,1280);assert.equal((15*3120-12*3450)/3,1800);assert.equal(450/18*25,625);assert.equal(12*8.5*4*.75,306);
});
test('F06: gráfico original e fórmulas textuais',()=>{
 const q=org('Paraíba')[0];assert.ok(q.imagemObrigatoria);assert.ok(realQuestionErrors({...q,imagens:[]}).length);
 assert.equal(createHash('sha256').update(readFileSync(new URL('../'+q.imagens[0].src,import.meta.url))).digest('hex'),'f4eaff277030c57ca7f10aaa56ea6fd2f4e96e478292ce999bf8bc5ac6295643');
 assert.match(renderQuestionMedia(q),/ifpb-q33-lec.png/);assert.match(renderQuestionMedia(q),/Abrir imagem em tamanho completo/);
 const mir=org('Mirassol');assert.match(mir.find(q=>q.numeroQuestao===15).stem,/x²/);assert.match(renderOptionContent(mir.find(q=>q.numeroQuestao===20),3),/306 dm³/);
 assert.equal(org('São Paulo')[0].options[3],'11/15');
});
test('F06: banco REAL e simulados MAT/RAC com correção e gráfico',()=>{
 const s=createInitialState();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));assert.ok(startBankSession(s));assert.ok(lot.every(q=>s.progress.questionBank.session.ids.includes(q.id)));
 for(const moduleId of ['MAT-15','MAT-16','RAC-14']){
  const m=createInitialState();assert.ok(startSimulado(m,'modulo:'+moduleId,questionsForModule(moduleId).length).ok);const sim=m.progress.simulados.active;
  assert.ok(lot.filter(q=>q.moduleId===moduleId).every(q=>sim.ids.includes(q.id)));
  for(const id of sim.ids)assert.ok(answerSimulado(m,id,questionById(id).answer));assert.ok(finishSimulado(m));assert.equal(sim.score,100);
  if(moduleId==='MAT-16'){const root={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};renderSimulados(root,m);assert.match(root.innerHTML,/ifpb-q33-lec.png/);}
 }
});
