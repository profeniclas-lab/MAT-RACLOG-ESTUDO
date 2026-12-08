import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {BASE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ACTIVE_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,ALL_QUESTION_VERSIONS,EXPANSION_AUTHORIAL_QUESTIONS,questionsForModule,questionById} from '../js/data/questions.js';
import {MAT_AUTHORIAL_G03 as lot} from '../js/data/matematica/questoes-autorais-lote-g03.js';
import {CURRICULUM_READY} from '../js/core/curriculum-status.js';
import {isQuestionContextAvailable} from '../js/core/question-context.js';
import {renderChallengeAnswer} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {exerciseInventory,createExerciseSession} from '../js/features/exercises.js';
import {updateBankFilter,startBankSession,answerBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const tally=(items,f)=>items.reduce((a,x)=>(a[f(x)]=(a[f(x)]||0)+1,a),{});
const ce=b=>b?'Certo':'Errado',vf=(...b)=>b.map(x=>x?'V':'F').join(', ');
const near=(x,y)=>Math.abs(x-y)<1e-9;
const check=(q,answer)=>{assert.equal(q.options[q.answer],answer,q.id);assert.equal(q.options.filter(x=>x===answer).length,1,q.id);};
const modules=['MAT-01','MAT-03'];
const previous=EXPANSION_AUTHORIAL_QUESTIONS.filter(q=>['G01','G02'].includes(q.expansionLot));
test('G03: preserva núcleo, G01/G02, questões reais e catálogo cumulativo',()=>{
 assert.equal(hash(BASE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(BASE_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS),'24c47fc5fee633520ecd174852804860cab2fc2c58a07f23f917c7a5e6a0ba2d');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS),'53f3b671b39917056ee270f9727b28c8e6cc565b9973363a94d548479d51a5a7');
 assert.equal(hash(previous),'920eb24c0d9d0d54c6ddf26fadf5cc34a22cf98200571b3c944653047e762556');
 const later=EXPANSION_AUTHORIAL_QUESTIONS.filter(q=>!['G01','G02','G03'].includes(q.expansionLot)).length;
 assert.equal(ACTIVE_QUESTIONS.length,973+later);assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,860+later);assert.equal(ALL_QUESTION_VERSIONS.length,1026+later);
 assert.equal(new Set([...ALL_QUESTION_VERSIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>q.id)).size,1030+later);assert.ok(CURRICULUM_READY);
 for(const id of modules){assert.equal(questionsForModule(id).length,41);assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>q.moduleId===id).length,1);}
});
test('G03: originais, 40 itens, 7 formatos nos dois módulos e campos didáticos',()=>{
 const norm=x=>x.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
 const seen=new Set([...BASE_AUTHORIAL_VERSIONS,...previous,...ACTIVE_REAL_QUESTIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>norm(q.stem)));
 assert.equal(lot.length,40);
 for(const id of modules){const items=lot.filter(q=>q.moduleId===id);assert.equal(items.length,20);assert.deepEqual(tally(items,q=>q.difficulty),{media:5,dificil:15});
 assert.deepEqual(new Set(items.map(q=>q.type)),new Set(['ce','caso','classica','vfseq','afirmacoes','associacao','lacunas']));
 assert.deepEqual(tally(items.filter(q=>q.type!=='ce'),q=>q.answer),{0:4,1:4,2:4,3:3});assert.deepEqual(tally(items.filter(q=>q.type==='ce'),q=>q.answer),{0:3,1:2});
 for(let j=1;j<=5;j++){const g=items.filter(q=>q.subtopicId===id+'-00'+j);assert.equal(g.length,4);assert.equal(g.filter(q=>q.type==='ce'&&q.difficulty==='media').length,1);}}
 for(const q of lot){assert.ok(!seen.has(norm(q.stem)),q.id);seen.add(norm(q.stem));assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');assert.equal(q.expansionLot,'G03');assert.equal(questionById(q.id),q);
 assert.equal(q.options.length,q.optionComments.length);assert.equal(new Set(q.options).size,q.options.length);assert.deepEqual(q.optionComments.flatMap((s,i)=>s.startsWith('Correta:')?[i]:[]),[q.answer]);
 for(const k of ['explanation','concept','trap','examTip','newExample','challenge','desafioResposta'])assert.ok(q[k]?.trim().length>0,q.id+'/'+k);
 assert.ok(isQuestionContextAvailable(q));assert.match(renderChallengeAnswer(q),/Conferir resposta do desafio/);}
});
test('G03: MAT-01 — 20 respostas reconstruídas por cálculos e classificação',()=>{
 const out=[];
 out.push(ce(Number.isInteger(-15/5)&&-15/5<0));
 const sum=-6+13/99;assert.ok(!Number.isInteger(sum));assert.equal(Math.sqrt(11)-Math.sqrt(11),0);assert.ok(!Number.isInteger(Math.sqrt(11)));out.push('I e III, apenas');
 // Irracionalidade demonstrada na revisão: 2 e 11 não são quadrados perfeitos; raiz racional de inteiro implica inteiro.
 const values=[Math.sqrt(49/4)-1/2,-Math.sqrt(81)/3,2+1/3,Math.sqrt(18)/3];assert.equal(values[0],3);assert.equal(values[1],-3);assert.ok(near(values[2],7/3)&&near(values[3],Math.sqrt(2)));out.push('1–C; 2–D; 3–A; 4–B');
 assert.equal(3/2,1.5);assert.ok(near(Math.sqrt(12)/Math.sqrt(3),2)&&near((Math.sqrt(5)-2)*(Math.sqrt(5)+2),1));out.push('(√3)²/2');
 out.push(ce([-9,-2,-.5].every(a=>[.1,1,4].every(b=>Math.abs(a)<=b||a+b<0))));
 out.push(Object.entries({A:7/12,B:.59,C:3/5}).sort((a,b)=>a[1]-b[1]).map(([k])=>k).join(', '));
 assert.ok(near((-11/6-5/4)/2,-37/24)&&near(Math.abs(-11/6+5/4),7/12));out.push('−37/24; 7/12');
 const p=-2/3,q=-.7;out.push(vf(p>q,Math.abs(p)>Math.abs(q),near(p-q,1/30)));
 out.push(ce([-20,0,13].every(s=>s-18+18===s)));
 const minutes=-3*60-20+60+45-50+50;out.push('−'+Math.floor(-minutes/60)+'h'+(-minutes%60)+'min');
 out.push('R$ '+(-145+240-23-35));
 const x=-12,y=9,z=-4;assert.ok(x-(y+z)===-17&&x-y+z===-25&&x-(y-z)!==-17);out.push('I e II, apenas');
 out.push(ce(!([-1,-2,-3,4].reduce((a,b)=>a*b,1)<0)));
 out.push(String((-2/3)*(-3)-(-3)**2).replace('-', '−'));
 const vals=[-24/(-2*-3),(-24/-2)*-3,-24/-2/3];const labels={'-36':'A','-4':'B','4':'C'};out.push(vals.map((n,i)=>(i+1)+'–'+labels[n]).join('; '));
 out.push(String((-18*-4/3)/-6).replace('-','−'));
 out.push(ce(18-(7-2)*3===18-7-2*3));
 out.push(String(4*((6*24-8)/4-12)/2));
 out.push((4*6+3)*5+'; '+(32-(4*6+3))*5);
 out.push(vf(2*(15-8)===14,18/3*2===3,2*(15-8)+3*-4+18/3*2===14));
 lot.filter(q=>q.moduleId==='MAT-01').forEach((q,i)=>check(q,out[i]));assert.equal(out.length,20);
});
test('G03: MAT-03 — 20 respostas reconstruídas por potências, radicais e limites',()=>{
 const out=[];
 out.push(ce([-3,-1,.5,2,4].every(a=>near(a**-3*a**2,1/a))));
 out.push(String(((-2)**5*(-2)**-2)/(-(2**2))));
 assert.ok(near((2/3)**-2,9/4)&&2**3*3**3===(2*3)**3&&1**-2+1**-2!==(1+1)**-2);out.push('I e II, apenas');
 out.push(String(8*2**5*4/2**4));
 out.push(ce(Math.cbrt(-216)===-6&&Number.isNaN(Math.sqrt(-216))));
 out.push(String(12**3/(8*18)));assert.ok(near(Math.cbrt(8*18*12),12));
 assert.ok(near(2*Math.sqrt(48)-Math.sqrt(75)+Math.sqrt(27),6*Math.sqrt(3))&&near(Math.cbrt(54)-Math.cbrt(2),2*Math.cbrt(2)));out.push('6√3; 2∛2');
 const xs=[-5,-1,0,2,7];out.push(vf(xs.every(x=>Math.sqrt(x*x)===Math.abs(x)),xs.every(x=>near(Math.cbrt(x**3),x)),xs.every(x=>Math.sqrt((x-2)**2)===x-2)));
 out.push(ce(72>=1&&72<10&&near(72*10**-5,.00072)));
 assert.equal(3.6e7/4+8.5e6,1.75e7);out.push('1,75×10⁷ bytes');
 const vals=[6e4*3e-6,8e-2/2e5,9e6+4e5],labels={A:9.4e6,B:1.8e-1,C:4e-7};out.push(vals.map((x,i)=>(i+1)+'–'+Object.keys(labels).find(y=>near(x,labels[y]))).join('; '));
 assert.equal(2.4e9/80*250,7.5e9);out.push('7,5×10⁹ bytes');
 out.push(ce(Math.sqrt(64-28)+2**-1===13/2));
 const e=(Math.sqrt(9)+2**-1)**2,f=Math.cbrt(64)+3**2;assert.ok(e===49/4&&f===13&&e-f!==3/4);out.push('I e II, apenas');
 assert.ok(near((Math.sqrt(50)+Math.sqrt(8))/Math.sqrt(2)-3**-2,62/9));out.push('62/9');
 const i=((2**3-Math.sqrt(16))**2+Math.cbrt(-64))/2,x=((2**3-Math.sqrt(16))**2-Math.cbrt(64))/2,y=(2**6-16-Math.cbrt(64))/2;assert.equal(i,x);assert.notEqual(i,y);out.push(i+'; apenas X');
 out.push(ce([37,40,45,48].every(n=>Math.sqrt(n)<6.5)));
 const lo=1900*48*40000,hi=2100*52*40000;const ranges=[['3,6×10⁹ a 4,4×10⁹ bytes',3.6e9,4.4e9],['3,8×10⁹ a 4,2×10⁹ bytes',3.8e9,4.2e9],['3,84×10⁹ a 4,16×10⁹ bytes',3.84e9,4.16e9],['3,6×10⁸ a 4,4×10⁸ bytes',3.6e8,4.4e8]];const matches=ranges.filter(([_,a,b])=>a<=lo&&b>=hi);assert.equal(matches.length,1);out.push(matches[0][0]);
 out.push(Math.round(Math.sqrt(210.4))+'; '+Math.round(Math.sqrt(240.4)));
 const order=n=>10**Math.round(Math.log10(n));out.push(vf(near(order(3.1e6),1e6),near(order(3.3e6),1e6),near(order(9e-4),1e-3)));
 lot.filter(q=>q.moduleId==='MAT-03').forEach((q,i)=>check(q,out[i]));assert.equal(out.length,20);
});
test('G03: exercícios 16 itens, filtros reais/autorais, correção e simulados de 40',()=>{
 for(const id of modules){const inv=exerciseInventory(id);assert.deepEqual([inv.ready,inv.mediumCount,inv.hardCount,inv.totalPerAttempt],[true,15,25,16]);const seen=new Set();
 for(let i=0;i<180;i++){const s=createInitialState();assert.ok(createExerciseSession(s,id));const ids=s.progress.exercises[id].ids,items=ids.map(questionById);assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);assert.equal(items.filter(q=>q.difficulty==='dificil').length,6);
 for(let j=1;j<=5;j++){const g=items.filter(q=>q.subtopicId===id+'-00'+j);assert.equal(g.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);assert.equal(g.filter(q=>q.difficulty==='media'&&q.type!=='ce').length,1);assert.ok(g.some(q=>q.difficulty==='dificil'));}ids.forEach(q=>seen.add(q));}assert.equal(seen.size,40);
 const s=createInitialState();assert.ok(updateBankFilter(s,'moduleId',id));assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(startBankSession(s));const session=s.progress.questionBank.session;assert.equal(session.ids.length,40);
 const q=lot.find(q=>q.moduleId===id);session.cursor=session.ids.indexOf(q.id);const root={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};renderQuestionBank(root,s);assert.ok(root.innerHTML.includes(q.stem.slice(0,20)));assert.ok(answerBankQuestion(s,q.id,q.answer));
 const real=createInitialState();assert.ok(updateBankFilter(real,'moduleId',id));assert.ok(updateBankFilter(real,'origem','real'));assert.ok(startBankSession(real));assert.equal(real.progress.questionBank.session.ids.length,1);
 assert.ok(startSimulado(s,'modulo:'+id,40).ok);const sim=s.progress.simulados.active;assert.equal(new Set(sim.ids).size,40);assert.ok(sim.ids.some(qid=>lot.some(q=>q.id===qid)));for(const qid of sim.ids)assert.ok(answerSimulado(s,qid,questionById(qid).answer));assert.ok(finishSimulado(s));assert.equal(sim.score,100);
 }
});
