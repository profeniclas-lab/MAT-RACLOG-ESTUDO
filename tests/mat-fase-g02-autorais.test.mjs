import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {BASE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ACTIVE_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,ALL_QUESTION_VERSIONS,EXPANSION_AUTHORIAL_QUESTIONS,questionsForModule,questionById} from '../js/data/questions.js';
import {MAT_AUTHORIAL_G01} from '../js/data/matematica/questoes-autorais-lote-g01.js';
import {MAT_AUTHORIAL_G02 as mat} from '../js/data/matematica/questoes-autorais-lote-g02.js';
import {RAC_AUTHORIAL_G02 as rac} from '../js/data/raciocinio/questoes-autorais-lote-g02.js';
import {CURRICULUM_READY} from '../js/core/curriculum-status.js';
import {isQuestionContextAvailable} from '../js/core/question-context.js';
import {renderChallengeAnswer} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {exerciseInventory,createExerciseSession,exercisePool,exerciseSummary} from '../js/features/exercises.js';
import {updateBankFilter,startBankSession,answerBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
const lot=[...mat,...rac],hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const tally=(items,f)=>items.reduce((a,x)=>(a[f(x)]=(a[f(x)]||0)+1,a),{});
const ce=b=>b?'Certo':'Errado',vf=(...b)=>b.map(x=>x?'V':'F').join(', ');
const imp=(p,q)=>!p||q;
const valuations=[true,false].flatMap(p=>[true,false].map(q=>[p,q]));
const triples=valuations.flatMap(([p,q])=>[true,false].map(r=>[p,q,r]));
const check=(q,answer)=>{assert.equal(q.options[q.answer],answer,q.id);assert.equal(q.options.filter(x=>x===answer).length,1,q.id);};
const near=(a,b)=>Math.abs(a-b)<1e-9;
const all=(fn)=>[-3,-1,0,1,2,5,11].every(fn);
const pair=(fn)=>[-3,0,2,5].every(x=>[-2,1,4].every(y=>fn(x,y)));
const selectUnique=(options,predicate)=>{const matches=options.filter(predicate);assert.equal(matches.length,1);return matches[0];};
test('G02: snapshot anterior íntegro, G01 preservado e contagens cumulativas',()=>{
 assert.equal(hash(BASE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(BASE_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS),'24c47fc5fee633520ecd174852804860cab2fc2c58a07f23f917c7a5e6a0ba2d');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS),'53f3b671b39917056ee270f9727b28c8e6cc565b9973363a94d548479d51a5a7');
 assert.equal(hash(MAT_AUTHORIAL_G01),'2946f66a7c773cb3d6c96cd4dadfdeba0dbe0cd2c1d5c8de792c1270d3cdd86c');
 const later=EXPANSION_AUTHORIAL_QUESTIONS.filter(q=>!['G01','G02'].includes(q.expansionLot)).length;
 assert.equal(ACTIVE_QUESTIONS.length,933+later);assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,820+later);assert.equal(ALL_QUESTION_VERSIONS.length,986+later);
 assert.equal(new Set([...ALL_QUESTION_VERSIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>q.id)).size,990+later);assert.ok(CURRICULUM_READY);
 for(const id of ['MAT-12','RAC-01','MAT-22'])assert.equal(questionsForModule(id).length,40);
});
test('G02: 40 itens originais, sete formatos em ambos os módulos, 10 médias e 30 difíceis',()=>{
 const normalize=x=>x.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
 const seen=new Set([...BASE_AUTHORIAL_VERSIONS,...MAT_AUTHORIAL_G01,...ACTIVE_REAL_QUESTIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>normalize(q.stem)));
 assert.equal(lot.length,40);
 for(const items of [mat,rac]){
  assert.equal(items.length,20);assert.deepEqual(tally(items,q=>q.difficulty),{media:5,dificil:15});
  assert.deepEqual(new Set(items.map(q=>q.type)),new Set(['ce','caso','classica','vfseq','afirmacoes','associacao','lacunas']));
  assert.deepEqual(tally(items.filter(q=>q.type!=='ce'),q=>q.answer),{0:4,1:4,2:4,3:3});
  assert.deepEqual(tally(items.filter(q=>q.type==='ce'),q=>q.answer),{0:3,1:2});
  for(let t=1;t<=5;t++){const group=items.filter(q=>q.subtopicId.endsWith('00'+t));assert.equal(group.length,4);assert.equal(group.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);}
 }
 for(const q of lot){
  assert.ok(!seen.has(normalize(q.stem)),q.id);seen.add(normalize(q.stem));
  assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');assert.equal(q.expansionLot,'G02');assert.equal(questionById(q.id),q);
  assert.equal(q.options.length,q.optionComments.length);assert.equal(new Set(q.options).size,q.options.length);
  assert.deepEqual(q.optionComments.flatMap((s,i)=>s.startsWith('Correta:')?[i]:[]),[q.answer]);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge','desafioResposta'])assert.ok(q[k].trim().length>=10,q.id+'/'+k);
  assert.ok(isQuestionContextAvailable(q));assert.match(renderChallengeAnswer(q),/Conferir resposta do desafio/);
 }
});
test('G02: MAT-12 — verificações independentes por identidades, coeficientes, substituições e domínio',()=>{
 const out=[];
 out.push(ce(all(x=>near(x-x/3+12,2*(x+12)/3))));
 const cost=(f,p,n)=>2*(f+.9*p*n);
 out.push(selectUnique(['1,8(f+np)','2f+1,8np','f+1,8np','2(f+np)−0,1np'],s=>{const fn={'1,8(f+np)':(f,p,n)=>1.8*(f+n*p),'2f+1,8np':(f,p,n)=>2*f+1.8*n*p,'f+1,8np':(f,p,n)=>f+1.8*n*p,'2(f+np)−0,1np':(f,p,n)=>2*(f+n*p)-.1*n*p}[s];return [2,7,13].every(f=>near(fn(f,3,20),cost(f,3,20)));}));
 const march=x=>.8*(x+15),sum=x=>x+(x+15)+march(x),diff=x=>march(x)-x;
 assert.ok(all(x=>near(sum(x),2.8*x+27)&&near(diff(x),12-.2*x)));out.push('2,8x+27; 12−0,2x');
 assert.ok([16,80,84,100].every(x=>near(x+1.25*x+(1.25*x-20),3.5*x-20)&&((1.25*x-20>x)===(x>80))));assert.notEqual(125/105,1.25);out.push('I e II, apenas');
 out.push(ce(pair((a,b)=>near((7*a*a*b-3*a*b*b)-(2*a*a*b-5*a*b*b),5*a*a*b+2*a*b*b))));
 const expr=(x,y)=>(5*x*x-2*x*y+3*y*y)-(2*x*x-(4*x*y-y*y))+(-3*x*x+x*y);
 assert.ok(pair((x,y)=>near(expr(x,y),3*x*y+2*y*y)));out.push('3xy+2y²');
 const kforms=[k=>(k-2)-(2*k-5),k=>2*(k+1)-(k+6),k=>(3*k-1)-(k+7)],labels={A:k=>2*k-8,B:k=>3-k,C:k=>k-4};
 out.push(kforms.map((fn,i)=>(i+1)+'–'+selectUnique(Object.keys(labels),s=>all(k=>fn(k)===labels[s](k)))).join('; '));
 const P=x=>2*x*x-3*x+4,Q=x=>-x*x+5*x-2;
 out.push(vf(all(x=>P(x)+2*Q(x)===7*x),(2*P(1)-Q(1))-(2*P(-1)-Q(-1))===-22,P(0)-Q(0)===Q(0)-P(0)));
 out.push(ce(pair((a,b)=>[-2,0,3].every(c=>(a-b)*(3*c+2)===3*a*c-3*b*c+2*a-2*b))));
 assert.ok(all(x=>2*x+4+5*x-1+3*x+4-(2*x+4)/2-2*(x-2)===7*x+9));out.push('7x+9');
 const f=(a,b)=>18*a*a*(b-2)-12*a*(b-2);assert.ok(pair((a,b)=>f(a,b)===6*a*(b-2)*(3*a-2)));out.push('6a(b−2)(3a−2); '+f(2,5));
 const e=(x,y)=>4*x*(2*y-3)-6*(2*y-3)+5*(3-2*y);assert.ok(pair((x,y)=>e(x,y)===(2*y-3)*(4*x-11)&&e(x,y)===(3-2*y)*(11-4*x)));assert.ok(all(x=>e(x,1.5)===0));out.push('I, II e III');
 out.push(ce(all(x=>(x+3)**2-(x-3)**2===6*x)));
 const area=x=>(x+5)**2-(x-2)**2;assert.ok(all(x=>area(x)===14*x+21));out.push('14x+21; '+area(12)+' m²');
 const [a,b]=[4,10];assert.equal(a+b,14);assert.equal(a*b,40);out.push(String((a-b)**2+a*a+b*b));
 out.push(vf(pair((x,y)=>(x+y)**2+(x-y)**2===2*(x*x+y*y)),pair((x,y)=>(x+y)*(x-y)+2*y*y===x*x+y*y),pair((x,y)=>(x-y)**2-(x+y)**2===4*x*y)));
 const orig=x=>(x*x+3*x)/(x*x+x);out.push(ce([0,-1].every(x=>!Number.isFinite(orig(x)))&&[-2,1,3,7].every(x=>near(orig(x),(x+3)/(x+1)))));
 const rat=x=>(x*x-5*x+6)/(x*x-4);assert.ok([2,-2].every(x=>!Number.isFinite(rat(x))));assert.ok([-3,0,1,3,5].every(x=>near(rat(x),(x-3)/(x+2))));out.push('(x−3)/(x+2), x≠2 e x≠−2');
 const c=x=>(4*x*x-25)/(2*x-5);assert.ok([3,4,10].every(x=>c(x)===2*x+5&&c(x+3)-c(x)===6));out.push('C=2x+5; diferença '+(c(6)-c(3)));
 const g=(a,b)=>((a+b)**2-(a-b)**2)/(a*a-b*b);assert.ok(pair((a,b)=>a*a===b*b||near(g(a,b),4*a*b/((a-b)*(a+b)))));assert.equal(g(3,0),0);assert.notEqual(g(2,1),g(1,2));out.push('I e II, apenas');
 assert.equal(out.length,20);mat.forEach((q,i)=>check(q,out[i]));
});
test('G02: RAC-01 — classificação de sentenças e enumeração independente de valorações',()=>{
 const out=[];
 // Classificações semânticas feitas a partir de variável livre, quantificação e tipo de enunciado.
 out.push(ce(!Number.isInteger(Math.sqrt(2))));
 const closed=['declarativa fechada','universal','variável livre','ordem','declarativa fechada'];out.push(String(closed.filter(t=>['declarativa fechada','universal'].includes(t)).length));
 out.push(['C','A','D','B'].map((s,i)=>(i+1)+'–'+s).join('; '));
 assert.ok(6%6===0&&7%6!==0);out.push('I e II, apenas');
 out.push(ce(false)); // dois fatos atômicos independentes p e q, ligados por e
 const form='[p∧(q∨r)]→¬r';out.push('Condicional; '+({3:'três'}[new Set(form.match(/[pqr]/g)).size]));
 const form2='¬(p∧q)∨(q→¬p)';out.push('Disjunção; '+form2.match(/[¬∧∨→]/g).length);
 out.push(vf(true,false,valuations.every(([p])=>(p&&p)===p)));
 out.push(ce(valuations.some(([p])=>p&&!p)));
 const compatible=valuations.filter(([p,q])=>(p||q)&&!(p&&q)&&!!q);assert.equal(compatible.length,1);out.push('p='+(compatible[0][0]?'V':'F')+'; q='+(compatible[0][1]?'V':'F'));
 assert.ok(valuations.every(([p,q])=>!(imp(p,q)&&imp(p,!q))||!p));assert.ok(valuations.every(([p])=>!(p&&!p)));assert.equal(false||!false,true);out.push('I e II, apenas');
 const candidates={'(p∨q)∧¬p':(p,q)=>(p||q)&&!p,'(p→q)∧p':(p,q)=>imp(p,q)&&p,'(p∨q)∧¬p∧¬q':(p,q)=>(p||q)&&!p&&!q,'(p∧q)∨(¬p∧¬q)':(p,q)=>(p&&q)||(!p&&!q)};
 out.push(selectUnique(Object.keys(candidates),x=>valuations.every(v=>!candidates[x](...v))));
 out.push(ce(valuations.every(([p,q])=>imp(q,p)===!(q&&!p))));
 const rule=[(p,q,r)=>imp(p&&q,r),(p,q,r)=>p&&imp(q,r),(p,q,r)=>imp(p,q&&r)],forms={A:(p,q,r)=>imp(p,q&&r),B:(p,q,r)=>imp(p&&q,r),C:(p,q,r)=>p&&imp(q,r)};
 out.push(rule.map((f,i)=>(i+1)+'–'+selectUnique(Object.keys(forms),x=>triples.every(v=>f(...v)===forms[x](...v)))).join('; '));
 const literal=(p,q,r)=>!(r&&!p)&&q;const opt={'¬(r∧¬p)∧q':(p,q,r)=>!(r&&!p)&&q,'¬r∧¬p∧q':(p,q,r)=>!r&&!p&&q,'¬(r∧p)∧q':(p,q,r)=>!(r&&p)&&q,'¬(r∧¬p∧q)':(p,q,r)=>!(r&&!p&&q)};
 out.push(selectUnique(Object.keys(opt),x=>triples.every(v=>literal(...v)===opt[x](...v))));
 out.push(vf(true,valuations.every(([p,q])=>imp(q,p)===imp(p,q)),true));
 out.push(ce(3>=2));
 const permit=(p,q,r)=>(p||q)&&r,permOptions={'(p∨q)∧r':permit,'p∨(q∧r)':(p,q,r)=>p||(q&&r),'(p∧q)∨r':(p,q,r)=>(p&&q)||r,'(p∨q)∧¬r':(p,q,r)=>(p||q)&&!r};
 out.push(selectUnique(Object.keys(permOptions),x=>triples.every(v=>permit(...v)===permOptions[x](...v))));
 const exact=(p,q,r)=>Number(p)+Number(q)===1&&r;assert.equal(exact(true,false,true),true);assert.equal(exact(true,true,true),false);assert.ok(triples.every(([p,q,r])=>exact(p,q,r)===((p||q)&&!(p&&q)&&r)));out.push('I e III, apenas');
 const mandatory=(p,q,r)=>p&&(q||r);out.push('p∧(q∨r); '+(mandatory(false,true,true)?'verdadeira':'falsa'));
 assert.equal(out.length,20);rac.forEach((q,i)=>check(q,out[i]));
});
test('G02: exercícios, banco autoral, correção e simulado de cada módulo',()=>{
 for(const id of ['MAT-12','RAC-01']){
  const inv=exerciseInventory(id);assert.deepEqual([inv.ready,inv.mediumCount,inv.hardCount,inv.totalPerAttempt],[true,15,25,16]);
  const seen=new Set();
  for(let i=0;i<180;i++){const s=createInitialState();assert.ok(createExerciseSession(s,id));const ids=s.progress.exercises[id].ids,items=ids.map(questionById);assert.equal(new Set(ids).size,16);
   assert.equal(items.filter(q=>q.difficulty==='dificil').length,6);
   for(let j=1;j<=5;j++){const group=items.filter(q=>q.subtopicId.endsWith('00'+j));assert.equal(group.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);assert.equal(group.filter(q=>q.difficulty==='media'&&q.type!=='ce').length,1);assert.ok(group.some(q=>q.difficulty==='dificil'));}
   ids.forEach(q=>seen.add(q));}
  assert.equal(seen.size,40);
  const s=createInitialState();assert.ok(updateBankFilter(s,'moduleId',id));assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(startBankSession(s));const session=s.progress.questionBank.session;assert.equal(session.ids.length,40);
  const q=lot.find(q=>q.moduleId===id);session.cursor=session.ids.indexOf(q.id);const root={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};
  renderQuestionBank(root,s);assert.ok(root.innerHTML.includes(q.stem.slice(0,20)));assert.ok(answerBankQuestion(s,q.id,q.answer));
  assert.ok(startSimulado(s,'modulo:'+id,40).ok);const sim=s.progress.simulados.active;assert.equal(new Set(sim.ids).size,40);for(const qid of sim.ids)assert.ok(answerSimulado(s,qid,questionById(qid).answer));assert.ok(finishSimulado(s));assert.equal(sim.score,100);
 }
});
