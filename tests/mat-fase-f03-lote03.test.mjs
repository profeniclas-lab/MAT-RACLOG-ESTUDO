import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L03} from '../js/data/matematica/questoes-reais-lote-03.js';
import {RAC_REAL_L03} from '../js/data/raciocinio/questoes-reais-lote-03.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {renderQuestionMedia} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const lot=[...MAT_REAL_L03,...RAC_REAL_L03], fig=lot.find(q=>q.orgao==='CRT-RS'&&q.numeroQuestao===20);
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
const root=()=>({innerHTML:'',querySelector(){return null},querySelectorAll(){return []}});
test('F03: catálogo, gabaritos, identidade e integridade dos lotes',()=>{
 assert.equal(MAT_REAL_L03.length,7);assert.equal(RAC_REAL_L03.length,1);
 assert.deepEqual(lot.map(q=>[q.orgao,q.numeroQuestao,q.answer]),[['CRT-RS',16,1],['CRT-RS',17,1],['CRT-RS',18,2],['CRT-RS',20,0],['UFSC',23,2],['UFSC',24,0],['UFSC',25,1],['CRT-RS',19,3]]);
 for(const q of lot){assert.deepEqual(realQuestionErrors(q),[]);assert.equal(questionById(q.id),q);assert.ok(questionsForModule(q.moduleId).includes(q));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));assert.ok(q.fonte.urlGabaritoConferido);}
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[123]-/.test(q.id)).length,33);assert.equal(STUDY_ONLY_REAL_QUESTIONS.filter(q=>/-L0[123]-/.test(q.id)).length,2);
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.equal(ALL_QUESTION_VERSIONS.length,813+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
 assert.equal(new Set(ACTIVE_QUESTIONS.map(q=>q.id)).size,ACTIVE_QUESTIONS.length);
 assert.ok(!ACTIVE_REAL_QUESTIONS.some(q=>q.orgao==='UFSC'&&q.numeroQuestao===19));
});
test('F03: gráfico original e alternativas da questão CRT 20',()=>{
 const a=fig.imagens[0], bytes=readFileSync(new URL('../'+a.src,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'c8a75434c1aed3f40ccde856dd2e49fe921611aad3a17381108ebaa5bdbf527e');
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.ok(fig.imagemObrigatoria);assert.ok(realQuestionErrors({...fig,imagens:[]}).length);
 assert.equal(fig.type,'vfseq');assert.equal(fig.options[fig.answer],'F – V – F – V.');assert.match(renderQuestionMedia(fig),/crt-2026-q20-parabola.png/);
});
test('F03: verificação matemática independente e integração com banco e simulado',()=>{
 assert.equal(3*3,9);assert.equal(2700/(15000*.02),9);assert.equal(Array.from({length:50},(_,i)=>9+4*i).reduce((a,b)=>a+b),5350);
 let total=0,fav=0;const d=[1,2,3,5,7,9];for(const a of d)for(const b of d)for(const c of d)for(const e of d){if(new Set([a,b,c,e]).size===4){total++;if(a%2===1&&e===3)fav++;}}
 assert.equal(total,360);assert.equal(fav,48);assert.equal((fav/total).toFixed(2),'0.13');assert.equal(800/((800/500*60-21)/60),640);
 assert.equal((1600-1240)*2000/1600,450);assert.equal(372*12/(1800*8),.31);assert.equal((300-8)/8*100,3650);
 const s=createInitialState(),r=root();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));assert.ok(startBankSession(s));assert.ok(lot.every(q=>s.progress.questionBank.session.ids.includes(q.id)));
 const m=createInitialState();assert.ok(startSimulado(m,'modulo:MAT-16',questionsForModule('MAT-16').length).ok);const sim=m.progress.simulados.active;assert.ok(sim.ids.includes(fig.id));
 for(const id of sim.ids)assert.ok(answerSimulado(m,id,questionById(id).answer));assert.ok(finishSimulado(m));assert.equal(sim.score,100);renderSimulados(r,m);assert.match(r.innerHTML,/crt-2026-q20-parabola.png/);
});
