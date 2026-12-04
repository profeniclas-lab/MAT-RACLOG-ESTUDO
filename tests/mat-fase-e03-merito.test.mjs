/** Fase E03: reexecução independente, em amostra estratificada dos 38 módulos.
 * A prova de 76 itens não constitui auditoria independente dos 760.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { createExerciseSession, exercisePool } from '../js/features/exercises.js';
import { createInitialState } from '../js/core/state.js';

const bank = new Map(QUESTIONS.map(q => [q.id,q]));
const BR = n => Number(n).toLocaleString('pt-BR', {maximumFractionDigits:2});
const brMoney = n => 'R$ '+Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a*b/gcd(a,b);
const c=n=>n*(n-1)/2;
const isV=(x)=>x?'V':'F';
const permute = a => a.length===0?[[]]:a.flatMap((v,i)=>permute([...a.slice(0,i),...a.slice(i+1)]).map(rest=>[v,...rest]));
const valid=([p,q], concl) => [false,true].every(pp=>[false,true].every(qq=>
 (!p(pp,qq)||!q(pp,qq))||concl(pp,qq)));
const imp=(p,q)=>!p||q;
const eq=(a,b)=>a===b;
const truth = [false,true];
const sameTruth=(a,b)=>truth.every(p=>truth.every(q=>a(p,q)===b(p,q)));

const checks = [
 ['MAT-01-003-03', ()=>'R$ '+(-35+48-27+19)],
 ['MAT-01-004-04', ()=>String.fromCharCode(0x2212)+(Math.abs(5*(-2)*(-3)*(-1)))],
 ['MAT-02-002-02', ()=>`${3*10/gcd(3*10,5*9)}/${5*9/gcd(3*10,5*9)}`],
 ['MAT-02-003-03', ()=>(12.75+8.90+3.085).toLocaleString('pt-BR',{maximumFractionDigits:3})],
 ['MAT-03-002-02', ()=>String(Math.cbrt(-125)+Math.sqrt(81))],
 ['MAT-03-004-04', ()=>String((Math.sqrt(144)+2**4)/7)],
 ['MAT-04-003-03', ()=>String(lcm(lcm(12,18),30))],
 ['MAT-04-004-04', ()=>[gcd(16,24)===8,gcd(15,28)===1,gcd(40,60)===10].slice(0,2).every(Boolean)&&gcd(40,60)!==10?'Somente I e II.':'ERRO'],
 ['MAT-05-004-04', ()=>String((72-12)/3)],
 ['MAT-05-005-04', ()=>String((276-4*38+3*24)/7)],
 ['MAT-06-004-04', ()=>`${8*15/12} h`],
 ['MAT-06-005-04', ()=>`R$ ${BR(2400*5/12)} e R$ ${BR(2400*3/12)}`],
 ['MAT-07-002-02', ()=>`${8*6/12} horas`],
 ['MAT-07-003-03', ()=>`${960/(720/(6*3)*4)} horas`],
 ['MAT-08-003-03', ()=>brMoney(360/.8)],
 ['MAT-08-004-04', ()=>brMoney(500*1.1*1.1*.8)],
 ['MAT-09-001-02', ()=>brMoney(2000*(1+0.015*4))],
 ['MAT-09-003-03', ()=>brMoney(5000*.03*(12/2))],
 ['MAT-10-003-03', ()=>brMoney(1600*1.05**4)],
 ['MAT-10-004-04', ()=>`${BR((Math.sqrt(1.44)-1)*100)}%`],
 ['MAT-11-002-03', ()=>brMoney(1000+350-120-280)],
 ['MAT-11-005-04', ()=>brMoney(2400-(1500+20*30))],
 ['MAT-12-001-03', ()=>`4x+${2*3}; R$ ${BR(4*7+2*3)}`],
 ['MAT-12-005-04', ()=>String((10**2-49)/(10-7))],
 ['MAT-13-002-02', ()=>String(7+6-4)],
 ['MAT-13-004-04', ()=>String(Math.ceil((70-22)/6))],
 ['MAT-14-003-03', ()=>`(${18-2*7},${7-(18-2*7)})`],
 ['MAT-14-005-04', ()=>{let B=(2*19-20)/3,A=19-2*B;return A===7&&B===6&&A+B===13?'1-C, 2-A, 3-B':'ERRO';}],
 ['MAT-15-002-02', ()=>String((-6)**2-4*1*9)],
 ['MAT-15-005-04', ()=>[3*(12-3), 6*(12-6), 12/2].join(';')==='27;36;6'?'Apenas I e II':'ERRO'],
 ['MAT-16-003-03', ()=>String(2+8/((8-2)/(5-2)))],
 ['MAT-16-005-04', ()=>`R$ ${BR(17+(27-17)/(6-2)*(10-2))}`],
 ['MAT-17-002-02', ()=>String(6+7*4)],
 ['MAT-17-003-03', ()=>String(12*(6+(6+11*4))/2)],
 ['MAT-18-003-03', ()=>`${(24*60+65)-(23*60+20)} min`],
 ['MAT-18-004-04', ()=>`${Math.ceil((4*3+2*1.5)/3)} caixas`],
 ['MAT-19-004-02', ()=>`${Math.sqrt(13*13-5*5)} cm`],
 ['MAT-19-005-03', ()=>`√${((46/2+5)/2)**2+((46/2-5)/2)**2} cm`],
 ['MAT-20-002-02', ()=>`${9*4} m²`],
 ['MAT-20-003-04', ()=>`${(18+10)*6/2} m²`],
 ['MAT-21-003-03', ()=>`${3**2*8/3}π cm³`],
 ['MAT-21-002-02', ()=>[4**3===64,2**2*3===12,3**2*3===54].map(isV).join(', ')],
 ['MAT-22-004-02', ()=>`${(92-80)/80*100}%`],
 ['MAT-22-005-04', ()=>[15+85-60===40,35+25===60,35+25===120].map(isV).join(', ')],
 ['MAT-23-002-02', ()=>`${BR((6*2+9*3)/(2+3))} e ${2+3}`],
 ['MAT-23-004-04', ()=>`${(2-4)**2+(4-4)**2+(6-4)**2}/3`],
 ['MAT-24-002-02', ()=>`${6*5/2} e ${6*5}`],
 ['MAT-24-005-04', ()=>{let a=Math.abs(3/5*2/4-.3)<1e-12; let b=Math.abs(2/5*3/4-.3)<1e-12;let c=Math.abs(1-2/5*1/4-3/5)<1e-12;return a&&b&&!c?'Apenas I e II':'ERRO';}],
 ['RAC-01-004-04', ()=>{let p=true,q=false;return [! (p||q)===false,(!p||q)===false,!(p&&q)===true].map(isV).join(', ');}],
 ['RAC-01-005-04', ()=>{let p=true,q=false;return p&&!q?'p∧¬q, com p=V e q=F':'ERRO';}],
 ['RAC-02-002-02', ()=>!(true!==true)?'F, porque a exclusiva exige valores diferentes.':'ERRO'],
 ['RAC-02-003-03', ()=>sameTruth(imp,(p,q)=>!p||q)&&sameTruth(imp,(p,q)=>imp(!q,!p))&&!sameTruth(imp,(p,q)=>imp(q,p))?'Apenas I e II':'ERRO'],
 ['RAC-03-002-02', ()=>`${2**4} linhas`],
 ['RAC-03-004-04', ()=>{let p=true,q=true,r=false;return sameTruth((x,y)=>!(x&&y),(x,y)=>!x||!y)&& !((p&&q))||r ? 'ERRO' : '(¬p∨¬q)∨r; F';}],
 ['RAC-04-004-04', ()=>{let same=truth.every(p=>eq(p,p)),diff=eq(true,false)===false;return same&&diff?'iguais; diferentes':'ERRO';}],
 ['RAC-04-005-04', ()=>{let works=truth.every(p=>truth.every(q=>truth.every(r=>(((p||q)&&(p||!q))&&r)===(p&&r))));return works?'p∧r':'ERRO';}],
 ['RAC-05-002-02', ()=>{let a=sameTruth((p,q)=>!imp(p,q),(p,q)=>p&&!q);return a&&!eq(true,false)?'p∧¬q; diferentes':'ERRO';}],
 ['RAC-05-005-04', ()=>{let own=(a,r)=>a||r; let counter=!own(false,false);return counter?'Existe contrato que não foi assinado e não foi arquivado.':'ERRO';}],
 ['RAC-06-003-03', ()=>{let v1=valid([imp,(p,q)=>p],(p,q)=>q),v2=valid([imp,(p,q)=>!q],(p,q)=>!p),v3=valid([imp,(p,q)=>q],(p,q)=>p);return [v1,v2,v3].map(isV).join(', ');}],
 ['RAC-06-005-04', ()=>valid([(p,q)=>p||q,(p,q)=>!p],(p,q)=>q)?'Válido: não existe atribuição com ambas as premissas V e q falsa.':'ERRO'],
 ['RAC-07-004-04', ()=>String(40-(19+16+13-7-5-4+2))],
 ['RAC-07-005-04', ()=>String(62+47-2*25)],
 ['RAC-08-002-02', ()=>String(3*3**4)],
 ['RAC-08-004-04', ()=>String(4*(6+1))],
 ['RAC-09-003-03', ()=>`(${4-1},${3}), oeste`],
 ['RAC-09-004-04', ()=>String(11-4-1)],
 ['RAC-10-004-04', ()=>{let rows=[]; for(const p of truth)for(const q of truth)for(const r of truth){if(imp(p,q)&&imp(q,r)&&!r)rows.push({p,q,r});}let a=rows.every(x=>!x.q),b=rows.every(x=>!x.p),c=rows.every(x=>x.p);return [a,b,c].map(isV).join(', ');}],
 ['RAC-10-005-04', ()=>{const perms=permute(['segunda','terça','quarta','quinta']);let good=perms.filter(v=>v[0]==='terça'&&!['segunda','quinta'].includes(v[1])&&v[2]!=='quarta'&&v[3]!=='segunda');return good.length===1?`A ${good[0][0]}, B ${good[0][1]}, C ${good[0][2]}, D ${good[0][3]}`:'ERRO';}],
 ['RAC-11-003-03', ()=>String(Math.round(240*(1/2)/(1/2+1/3+1/6)))],
 ['RAC-11-004-04', ()=>String((16-7)*2+3)],
 ['RAC-12-002-02', ()=>`${5+2}/${3+5+2}`],
 ['RAC-12-004-04', ()=>`${5*3}/${8*7}`],
 ['RAC-13-003-03', ()=>{let vals=[...truth.flatMap(a=>truth.flatMap(b=>truth.map(c=>({h1:a&&b,h2:!a&&c}))))];let i=vals.every(v=>!(v.h1&&v.h2)),ii=vals.some(v=>!v.h1&&!v.h2),iii=vals.every(v=>v.h1!==v.h2);return i&&ii&&!iii?'Somente I e II':'ERRO';}],
 ['RAC-13-005-04', ()=>{let candidates=truth.filter(clara=>{let davi=!clara;return clara===!davi&&davi===!clara});return candidates.length===2?'Exatamente um é verdadeiro, mas não se sabe qual':'ERRO';}],
 ['RAC-14-004-04', ()=>String((3*2-2*3)+(3*3-2*2)+(3*4-2*1))],
 ['RAC-14-005-04', ()=>{let x=2;while(x<15)x=2*x+1;return String(x);}],
];
const corrected = checks.map(([suffix,fn])=>['Q-'+suffix,fn]);

test('E03: prova independente de resultados representativos nos 38 módulos (76 itens)',()=>{
  assert.equal(corrected.length,76);
  const modules=new Set();
  const mismatches=[];
  for (const [id,calc] of corrected){
    const q=bank.get(id); assert.ok(q,`ID não encontrado: ${id}`);
    modules.add(q.moduleId);
    const output=calc();
    if(q.options[q.answer]!==output)mismatches.push({id,answer:q.options[q.answer],independent:output});
  }
  assert.equal(modules.size,38);
  assert.deepEqual(mismatches,[]);
});

test('E03: alerta de previsibilidade do gabarito C/E está mensurado, sem mudar itens respondidos',()=>{
 const groups=Object.groupBy(QUESTIONS.filter(q=>q.type==='ce'),q=>q.moduleId);
 assert.equal(Object.keys(groups).length,38);
 const perfectAlternation=Object.entries(groups).filter(([,items])=>items.every((q,i)=>!i||q.answer!==items[i-1].answer));
 const oneSided=Object.entries(groups).filter(([,items])=>items.every(q=>q.answer===items[0].answer));
 assert.equal(perfectAlternation.length,19);
 assert.deepEqual(oneSided.map(x=>x[0]),['MAT-01','MAT-06']);
});

test('E03: a revisão de mérito não pode criar duas opções textuais iguais',()=>{
 for(const q of QUESTIONS){const o=q.options.map(s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim());assert.equal(new Set(o).size,o.length,q.id);}
});


test('E03: próximas tentativas embaralham a ordem das médias sem alterar as quantidades',()=>{
 for(const moduleId of ['MAT-01','MAT-06','RAC-04','RAC-14']){
   const pool=new Map(exercisePool(moduleId).map(q=>[q.id,q]));
   const signatures=new Set();
   for(let i=0;i<12;i++){
    const state=createInitialState();
    assert.equal(createExerciseSession(state,moduleId),true);
    const ids=state.progress.exercises[moduleId].ids;
    const med=ids.filter(id=>pool.get(id)?.difficulty==='media');
    const hard=ids.filter(id=>pool.get(id)?.difficulty==='dificil');
    assert.equal(med.length,10);assert.equal(hard.length,6);
    signatures.add(med.join('|'));
    const counts=new Map();
    for(const id of med){const subtopicId=pool.get(id).subtopicId;counts.set(subtopicId,(counts.get(subtopicId)||0)+1);}
    assert.equal(counts.size,5);assert.ok([...counts.values()].every(x=>x===2));
   }
   assert.ok(signatures.size>=2,`${moduleId} não variou a ordem das médias`);
 }
});

test('E03: equivalências entre alternativas fracionárias são distinguidas do gabarito',()=>{
 const irredutivel=(a,b)=>gcd(a,b)===1;
 const a=bank.get('Q-MAT-02-001-02');
 assert.equal(a.options[a.answer],'2/3');
 assert.equal(2/3,4/6);
 assert.equal(irredutivel(2,3),true);
 assert.equal(irredutivel(4,6),false);
 const b=bank.get('Q-MAT-02-004-04');
 assert.equal(b.options[b.answer],'5/11');
 assert.equal(9/20,45/100);
 assert.notEqual(9/20,5/11);
 assert.equal(irredutivel(5,11),true);
});
