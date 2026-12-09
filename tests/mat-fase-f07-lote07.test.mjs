import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ALL_QUESTION_VERSIONS,questionById,questionsForModule} from '../js/data/questions.js';
import {MAT_REAL_L07,MAT_REAL_L07_STUDY_ONLY} from '../js/data/matematica/questoes-reais-lote-07.js';
import {RAC_REAL_L07,RAC_REAL_L07_STUDY_ONLY} from '../js/data/raciocinio/questoes-reais-lote-07.js';
import {BASE_TEXTOS_BASE as TEXTOS_BASE} from '../js/data/textos-base.js';
import {realQuestionErrors} from '../js/core/real-question-contract.js';
import {renderQuestionMedia} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {updateBankFilter,startBankSession} from '../js/features/banco-questoes.js';
import {exercisePool} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
const lot=[...MAT_REAL_L07,...RAC_REAL_L07],neutral=[...MAT_REAL_L07_STUDY_ONLY,...RAC_REAL_L07_STUDY_ONLY];
const org=name=>lot.filter(q=>q.orgao.includes(name)).sort((a,b)=>a.numeroQuestao-b.numeroQuestao);
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
test('F07: inventário, gabaritos, contratos',()=>{
 assert.equal(MAT_REAL_L07.length,20);assert.equal(RAC_REAL_L07.length,7);
 for(const [name,nums,keys,status] of [
 ['UNIFESP',[11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],'ACEEBDCDABECDDB','OFICIAL_STATUS_NAO_INFORMADO'],
 ['UNIRIO',[21,23,24,26,27,28,29,30],'CBAB DCAE'.replaceAll(' ',''),'OFICIAL_DEFINITIVO'],
 ['Bombinhas',[11,12,13,14],'CAAC','OFICIAL_DEFINITIVO']]){
 const q=org(name);assert.deepEqual(q.map(x=>x.numeroQuestao),nums);assert.equal(q.map(x=>'ABCDE'[x.answer]).join(''),keys);assert.ok(q.every(x=>x.revisao.status===status));
 }
 for(const q of lot){assert.deepEqual(realQuestionErrors(q),[]);assert.equal(questionById(q.id),q);assert.ok(questionsForModule(q.moduleId).includes(q));assert.ok(!exercisePool(q.moduleId).some(x=>x.id===q.id));}
});
test('F07: preservação integral e contagens acumuladas',()=>{
 assert.equal(hash(ACTIVE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(ALL_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS.filter(q=>!q.id.includes('-L07-'))),'fe4f586de8624b73519206cceff018abf739f6d330b75dc535e1537307846307');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS.filter(q=>!q.id.includes('-L07-'))),'5a47eac1d9acb0333cea4233f412da0a95edf51e91435ad0c686873a53c839f1');
 assert.equal(hash(TEXTOS_BASE),'83bc5fdb45f41c9fedba27eb133cc7580f99b953e7fbf7a6d5621d795e04ce3d');
 assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>/-L0[1-7]-/.test(q.id)).length,114);assert.equal(STUDY_ONLY_REAL_QUESTIONS.filter(q=>/-L0[1-7]-/.test(q.id)).length,4);
 assert.equal(ACTIVE_QUESTIONS.length,760+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);assert.equal(ALL_QUESTION_VERSIONS.length,813+EXPANSION_AUTHORIAL_QUESTIONS.length+ACTIVE_REAL_QUESTIONS.length);
});
test('F07: conferência independente numérica e lógica',()=>{
 assert.equal(30-30*3/5,12);const gcd=(a,b)=>b?gcd(b,a%b):a;assert.equal((840+520)/gcd(840,520),34);
 assert.ok(Math.abs(1320-1320/1.1*.95-180)<1e-9);assert.equal(45*2/3-27,3);assert.equal(27*20000/6000*5/3,150);
 assert.equal(34*7+2,30*8);assert.equal(330/15,22);assert.equal((42+6)/4,12);assert.equal(Math.sqrt(6750/30)*2+20,50);
 for(const p of [false,true])for(const q of [false,true]){assert.equal(!(!p||q),p&&!q);assert.equal(!p||q,q||!p);assert.equal(!p||q,q||!p);}
 const seq=Array.from({length:24},(_,i)=>[3*(i+7),i+7,2*(i+7)]).flat();assert.deepEqual(seq.flatMap((x,i)=>x===30?[i+1]:[]),[10,27,71]);
 assert.equal(120-(65+45-20),30);assert.ok(Math.abs(12000/(.6*2/3)-30000)<1e-9);assert.ok(17/33>.5&&17/33<.6);assert.equal(5*5*4/2,50);assert.equal((110-70)/2-5,15);assert.ok(Math.abs(1.1**2*1.1-1-.331)<1e-10);
 assert.equal(7*8,56);assert.equal(0.08*2500,200);assert.equal(6*9,54);assert.equal(160*1.25*.8,160);assert.equal(480*(1-3/8-1/4),180);assert.equal(7*12-4*7-3*3+10,57);
});
test('F07: anulação e ambiguidade em consulta neutra sem pontuação',()=>{
 assert.equal(neutral.length,2);assert.equal(RAC_REAL_L07_STUDY_ONLY[0].revisao.status,'ANULADA');assert.deepEqual(RAC_REAL_L07_STUDY_ONLY[0].revisao.resolucaoIndices,[2,4]);
 assert.equal(MAT_REAL_L07_STUDY_ONLY[0].revisao.status,'AMBIGUA');assert.equal(MAT_REAL_L07_STUDY_ONLY[0].revisao.gabaritoOficial,3);
 for(const q of neutral){assert.deepEqual(realQuestionErrors(q,{studyOnly:true}),[]);assert.equal(q.answer,null);assert.equal(questionById(q.id),null);assert.ok(STUDY_ONLY_REAL_QUESTIONS.includes(q));assert.ok(!questionsForModule(q.moduleId).includes(q));}
 assert.equal(2800+2200+1200,6200);assert.equal(3000+2000+1200,6200);assert.equal(3000-2000,1000);
});
test('F07: tabela original, banco REAL e simulados',()=>{
 const q=org('UNIFESP').find(q=>q.numeroQuestao===18);assert.ok(q.imagemObrigatoria);assert.ok(realQuestionErrors({...q,imagens:[]}).length);
 assert.equal(createHash('sha256').update(readFileSync(new URL('../'+q.imagens[0].src,import.meta.url))).digest('hex'),'6840ac4eeeed0161b68f80198713029717cc66c1553c7eb7e2985f94e450e2d2');
 assert.match(renderQuestionMedia(q),/unifesp-q18-tabela.png/);
 const s=createInitialState();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(updateBankFilter(s,'limit','todas'));assert.ok(startBankSession(s));assert.ok(lot.every(q=>s.progress.questionBank.session.ids.includes(q.id)));assert.ok(neutral.every(q=>!s.progress.questionBank.session.ids.includes(q.id)));
 for(const moduleId of ['MAT-04','MAT-11','MAT-19','MAT-21','MAT-23','RAC-05']){
 const pool=questionsForModule(moduleId),size=Math.min(40,pool.length);
 const m=createInitialState();assert.ok(startSimulado(m,'modulo:'+moduleId,size).ok);const sim=m.progress.simulados.active;
 assert.equal(new Set(sim.ids).size,size);assert.ok(sim.ids.every(id=>pool.some(q=>q.id===id)));
 if(pool.length<=40)assert.ok(lot.filter(q=>q.moduleId===moduleId).every(q=>sim.ids.includes(q.id)));
 for(const id of sim.ids)assert.ok(answerSimulado(m,id,questionById(id).answer));assert.ok(finishSimulado(m));assert.equal(sim.score,100);}
});

test('F07 consolidada: figuras originais de geometria e resolução',()=>{
 const x=600/40;assert.equal(x,15);assert.equal(x+x+(x-8)+(x-5)+8+5,60);
 assert.equal(10*15*45,6750);assert.equal(2*(10+15),50);
 for(const [n,key,moduleId,sha] of [[19,0,'MAT-19','1ab5e0968b5cb9d8842396efe5fc2541d9c3d5d7503051e765c8d7473aa029ba'],[20,1,'MAT-21','76fe6851e123d2dfb0ed86a3dd6acad5cea264affd5c44073861ebd5bdcbfb91']]){
 const q=org('UNIFESP').find(q=>q.numeroQuestao===n);
 assert.equal(q.answer,key);assert.equal(q.moduleId,moduleId);assert.ok(q.imagemObrigatoria);assert.ok(realQuestionErrors({...q,imagens:[]}).length);
 assert.equal(createHash('sha256').update(readFileSync(new URL('../'+q.imagens[0].src,import.meta.url))).digest('hex'),sha);
 assert.match(renderQuestionMedia(q),new RegExp('unifesp-q'+n+'-figura.png'));assert.match(renderQuestionMedia(q),/Abrir imagem em tamanho completo/);
 }
});
