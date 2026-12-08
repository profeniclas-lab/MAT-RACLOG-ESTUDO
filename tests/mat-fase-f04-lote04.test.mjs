import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L04} from '../js/data/matematica/questoes-reais-lote-04.js';
import {RAC_REAL_L04} from '../js/data/raciocinio/questoes-reais-lote-04.js';
import {TEXTOS_BASE} from '../js/data/textos-base.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {renderQuestionContext} from '../js/core/question-context.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession,answerBankQuestion} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const lot=[...MAT_REAL_L04,...RAC_REAL_L04];
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null},querySelectorAll(){return []}});
test('F04: inventário e isolamento das questões e versões anteriores',()=>{
 assert.equal(MAT_REAL_L04.length,11);assert.equal(RAC_REAL_L04.length,8);
 const c=lot.filter(q=>q.orgao==='CRMV-RN').sort((a,b)=>a.numeroQuestao-b.numeroQuestao);
 const p=lot.filter(q=>q.orgao==='PROCON-RJ').sort((a,b)=>a.numeroQuestao-b.numeroQuestao);
 assert.deepEqual(c.map(q=>q.numeroQuestao),[21,22,23,24,25,26,27,28,29,30]);assert.deepEqual(c.map(q=>q.answer),[0,0,0,1,0,1,1,0,0,1]);
 assert.deepEqual(p.map(q=>q.numeroQuestao),[11,12,13,14,15,49,50,51,52]);assert.deepEqual(p.map(q=>q.answer),[3,0,2,4,1,2,3,0,2]);
 for(const q of lot){assert.deepEqual(realQuestionErrors(q),[]);assert.equal(questionById(q.id),q);assert.ok(questionsForModule(q.moduleId).includes(q));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));}
 for(const q of c){assert.equal(q.type,'ce');assert.deepEqual(q.options,['Certo','Errado']);assert.equal(q.embaralharAlternativas,false);assert.equal(q.revisao.status,'OFICIAL_DEFINITIVO');}
 for(const q of p){assert.equal(q.revisao.status,'OFICIAL_STATUS_NAO_INFORMADO');assert.ok(q.observacaoTecnicaGabarito);assert.equal(q.embaralharAlternativas,true);}
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[123]-/.test(q.id))),'bf2da0e11e5dadd69dcd897c33bc9f5a06b056bbffcfc144d884021961de9eea');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS.filter(q=>/-L0[123]-/.test(q.id))),'5a47eac1d9acb0333cea4233f412da0a95edf51e91435ad0c686873a53c839f1');
 assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[1234]-/.test(q.id)).length,53);
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.equal(ALL_QUESTION_VERSIONS.length,813+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
});
test('F04: três contextos compartilhados para dez itens e conteúdo completo',()=>{
 const c=lot.filter(q=>q.orgao==='CRMV-RN');const ids=[...new Set(c.map(q=>q.textoBaseId))];assert.equal(ids.length,3);
 assert.deepEqual(ids.map(id=>c.filter(q=>q.textoBaseId===id).length).sort(),[3,3,4]);
 for(const q of c){assert.ok(TEXTOS_BASE[q.textoBaseId]);assert.match(renderQuestionContext(q),/Consultar texto-base completo/);assert.ok(realQuestionErrors({...q,textoBaseId:'AUSENTE'}).length);}
 const q=n=>c.find(q=>q.numeroQuestao===n);
 assert.equal(q(21).textoBaseId,q(23).textoBaseId);assert.match(renderQuestionContext(q(24)),/100 alunos/);
 assert.match(renderQuestionContext(q(25)),/Marisa/);assert.match(renderQuestionContext(q(29)),/45; 52; 60/);
 assert.doesNotMatch(q(24).stem,/Sabendo/);assert.doesNotMatch(q(27).stem,/pescaria/);assert.doesNotMatch(q(30).stem,/RASCUNHO|aplicada/);
});
test('F04: verificação independente de resultados numéricos',()=>{
 const x=(100-2*36)/2,y=36-x;assert.equal(x,14);assert.equal(y,22);assert.equal(2*y,44);assert.equal(4*x/2-x,14);assert.equal(12*4+1-3*x,7);assert.equal(x*y,308);
 const a=[45,52,60,45,58,60,47,45,70,58].sort((a,b)=>a-b);assert.equal((a[4]+a[5])/2,55);assert.equal(a.reduce((s,x)=>s+x,0)/a.length,54);assert.equal(a.filter(x=>x===45).length,3);
 assert.equal((50*1.08*1.05).toFixed(2),'56.70');assert.equal(1920*120/80*18/24,2160);assert.equal([...String(5**3)].reduce((a,b)=>a+Number(b),0),8);assert.equal(Math.cbrt(3*8*9),6);
 for(const p of [false,true])for(const q of [false,true])assert.equal(!(p&&!q),!p||q);
});
test('F04: banco REAL e simulado com textos compartilhados',()=>{
 const s=createInitialState(),r=root();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));assert.ok(startBankSession(s));assert.ok(lot.every(q=>s.progress.questionBank.session.ids.includes(q.id)));
 const m=createInitialState();assert.ok(startSimulado(m,'modulo:MAT-23',questionsForModule('MAT-23').length).ok);const sim=m.progress.simulados.active;
 assert.ok(MAT_REAL_L04.filter(q=>q.moduleId==='MAT-23').every(q=>sim.ids.includes(q.id)));
 for(const id of sim.ids)assert.ok(answerSimulado(m,id,questionById(id).answer));assert.ok(finishSimulado(m));assert.equal(sim.score,100);renderSimulados(r,m);assert.match(r.innerHTML,/10 amigos/);
});
