import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {BASE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ACTIVE_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,ALL_QUESTION_VERSIONS,EXPANSION_AUTHORIAL_QUESTIONS,questionsForModule,questionById} from '../js/data/questions.js';
import {MAT_AUTHORIAL_G05 as lot} from '../js/data/matematica/questoes-autorais-lote-g05.js';
import {CURRICULUM_READY} from '../js/core/curriculum-status.js';
import {isQuestionContextAvailable} from '../js/core/question-context.js';
import {renderChallengeAnswer,renderQuestionMedia} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {exerciseInventory,createExerciseSession} from '../js/features/exercises.js';
import {updateBankFilter,startBankSession,answerBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const tally=(items,f)=>items.reduce((a,x)=>(a[f(x)]=(a[f(x)]||0)+1,a),{});
const ce=b=>b?'Certo':'Errado',vf=(...b)=>b.map(x=>x?'V':'F').join(', ');
const near=(x,y)=>Math.abs(x-y)<1e-9;
const check=(q,answer)=>{assert.equal(q.options[q.answer],answer,q.id);assert.equal(q.options.filter(x=>x===answer).length,1,q.id);};
const modules=['MAT-18','MAT-19'];
const previous=EXPANSION_AUTHORIAL_QUESTIONS.filter(q=>['G01','G02','G03','G04'].includes(q.expansionLot));
test('G05: preserva núcleo, G01/G02/G03/G04, questões reais e catálogo cumulativo',()=>{
 assert.equal(hash(BASE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(BASE_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS),'24c47fc5fee633520ecd174852804860cab2fc2c58a07f23f917c7a5e6a0ba2d');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS),'53f3b671b39917056ee270f9727b28c8e6cc565b9973363a94d548479d51a5a7');
 assert.equal(hash(previous),'5654d0a29e006047f14e3308054cb8a6656ddb5130fda4f4736ba94c0e282e3a');
 const later=EXPANSION_AUTHORIAL_QUESTIONS.filter(q=>!['G01','G02','G03','G04','G05'].includes(q.expansionLot)).length;
 assert.equal(ACTIVE_QUESTIONS.length,1053+later);assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,940+later);assert.equal(ALL_QUESTION_VERSIONS.length,1106+later);
 assert.equal(new Set([...ALL_QUESTION_VERSIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>q.id)).size,1110+later);assert.ok(CURRICULUM_READY);
 for(const id of modules){assert.equal(questionsForModule(id).length,41);assert.equal(ACTIVE_REAL_QUESTIONS.filter(q=>q.moduleId===id).length,1);}
});
test('G05: originais, 40 itens, 7 formatos nos dois módulos e campos didáticos',()=>{
 const norm=x=>x.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
 const seen=new Set([...BASE_AUTHORIAL_VERSIONS,...previous,...ACTIVE_REAL_QUESTIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>norm(q.stem)));
 assert.equal(lot.length,40);
 for(const id of modules){const items=lot.filter(q=>q.moduleId===id);assert.equal(items.length,20);assert.deepEqual(tally(items,q=>q.difficulty),{media:5,dificil:15});
 assert.deepEqual(new Set(items.map(q=>q.type)),new Set(['ce','caso','classica','vfseq','afirmacoes','associacao','lacunas']));
 assert.deepEqual(tally(items.filter(q=>q.type!=='ce'),q=>q.answer),{0:4,1:4,2:4,3:3});assert.deepEqual(tally(items.filter(q=>q.type==='ce'),q=>q.answer),{0:3,1:2});
 for(let j=1;j<=5;j++){const g=items.filter(q=>q.subtopicId===id+'-00'+j);assert.equal(g.length,4);assert.equal(g.filter(q=>q.type==='ce'&&q.difficulty==='media').length,1);}}
 for(const q of lot){assert.ok(!seen.has(norm(q.stem)),q.id);seen.add(norm(q.stem));assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');assert.equal(q.expansionLot,'G05');assert.equal(questionById(q.id),q);
 assert.equal(q.options.length,q.optionComments.length);assert.equal(new Set(q.options).size,q.options.length);assert.deepEqual(q.optionComments.flatMap((s,i)=>s.startsWith('Correta:')?[i]:[]),[q.answer]);
 for(const k of ['explanation','concept','trap','examTip','newExample','challenge','desafioResposta'])assert.ok(q[k]?.trim().length>0,q.id+'/'+k);
 assert.ok(isQuestionContextAvailable(q));assert.match(renderChallengeAnswer(q),/Conferir resposta do desafio/);}
});
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
test('G05: MAT-18 — 20 respostas reconstruídas com conversões dimensionais',()=>{
 const out=[];
 const kmToM=x=>x*1000,mmToM=x=>x/1000,cmToM=x=>x/100;
 const secToMin=x=>x/60,hrToMin=x=>x*60,haToM2=x=>x*10000;
 out.push(ce(kmToM(.004)*1000===4000));
 out.push((kmToM(.018)+mmToM(16500)+cmToM(1250))+' m');
 const target=[32,.032,3.2,.32];const vals=[kmToM(.032),.32,cmToM(3.2),mmToM(3200)];out.push(vals.map((x,i)=>(i+1)+'–'+'ABCD'[target.findIndex(y=>near(x,y))]).join('; '));
 const length=kmToM(.024)*100;out.push(Math.floor(length/45)+'; '+(length%45));
 out.push(ce(.8===1.2));
 out.push(String(Math.ceil((18000-12600)/750)));
 assert.ok(30**3/1000===27&&30**3*2/3===18000&&near(18*1.1,19.8));out.push('I e II, apenas');
 out.push(vf(2.4*1000+350===2750,.015*1000===150,960+.04*1000===1000));
 out.push(ce(hrToMin(1.75)===105));
 const seconds=16*3600+42*60+96*18+7*60+.2*3600;out.push(Math.floor(seconds/3600)+'h'+Math.floor(seconds%3600/60)+'min'+seconds%60+'s');
 const duration=hrToMin(1.25)+38+secToMin(1440);out.push(duration+'; '+(180-duration));
 out.push(Math.round(2*60+45-hrToMin(2.45))+' min');
 out.push(ce(near(.06*1e6/1e4,6)));
 out.push(String((haToM2(.24)-360-.18*haToM2(.24))/.8).replace('2010','2.010'));
 const areas=[12500/1e4,.012*1e4,.000045*1e6,320/100],labels=[45,3.2,120,1.25];out.push(areas.map((x,i)=>(i+1)+'–'+'ABCD'[labels.findIndex(y=>near(x,y))]).join('; '));
 assert.equal(15*8*200**2/1e4,480);assert.equal(200**2,40000);out.push('I e II, apenas');
 out.push(ce(near(12/3.6,12*3.6)));
 out.push(String((540+360)/(90+30+60)*3.6));
 out.push(String((24/60+.5)*450));
 out.push(vf(near(1.2*60,72),near((90+1.2*60)*2.5,405),90<1.2*60));
 lot.filter(q=>q.moduleId==='MAT-18').forEach((q,i)=>check(q,out[i]));assert.equal(out.length,20);
});
test('G05: MAT-19 — 20 respostas reconstruídas por relações geométricas e cálculo',()=>{
 const out=[];
 // Recíproca de alternos internos: os ângulos iguais implicam mesma direção das duas retas.
 out.push(ce(true));
 const x=(180+20)/4;out.push((180-2*x)+'°');
 assert.equal(180-64,116);out.push('I e II, apenas');
 const t=(180-5)/7;out.push(t+'; '+Math.max(5*t-15,2*t+20)+'°');
 out.push(ce(180-35-55===90));
 const sides=[(36-4-14)/2,(36-4-14)/2+4,14];assert.ok(sides[0]+sides[1]>sides[2]&&new Set(sides).size===3);out.push(sides.join(', ').replace(', 14',' e 14')+' cm; escaleno');
 const c=180-124,a=(124+30)/2,b=124-a;out.push(vf(c===56,a===77&&b===47,Math.max(a,b,c)>90));
 const lengths=range(1,40).filter(x=>7+x>12&&7+12>x&&12+x>7&&19+x<33);out.push(String(lengths.length));
 // LAL é critério de congruência: lei dos cossenos fixa o terceiro lado.
 out.push(ce(true));
 const ratio=90/60;out.push(80/(ratio**2-1)+' cm²');
 // LLL fixa a escala, AA não; um lado isolado nem sequer fixa a forma.
 out.push('1–B; 2–A; 3–C');
 const r=18/12;assert.deepEqual([8*r,10*r,(8+10+12)*r],[12,15,45]);out.push('I, II e III');
 out.push(ce(9**2+12**2===14**2));
 out.push(String(Math.hypot(13-4,12)+2*.75).replace('.',',')+' m');
 const k=range(1,25).find(x=>x*x+(x+5)**2===25**2);out.push(k+'; '+(k+k+5+25));
 out.push(vf(Math.hypot(9,12)===15,(9+5)**2+12**2===340,9+12+5===20));
 out.push(ce(near(2*Math.SQRT2/(3*Math.SQRT2),4/9)));
 out.push(String(2*(18+12)+2*(10+8)-2*8-3)+' m');
 const l=Math.sqrt(13**2-5**2);assert.deepEqual([l,2*(l+5),l*5,l+5],[12,34,60,17]);out.push('1–B; 2–D; 3–A; 4–C');
 assert.equal(4*18-2*9,54);assert.equal(9**2+9**2,162);out.push('54+9√2 cm');
 lot.filter(q=>q.moduleId==='MAT-19').forEach((q,i)=>check(q,out[i]));assert.equal(out.length,20);
});
test('G05: três figuras originais, presentes e renderizáveis sem dependência externa',()=>{
 const withImages=lot.filter(q=>q.imagens?.length);assert.equal(withImages.length,3);
 for(const q of withImages){for(const img of q.imagens){const bytes=readFileSync(new URL('../'+img.src,import.meta.url));assert.equal(bytes.subarray(1,4).toString(),'PNG');assert.ok(img.alt.length>30);assert.ok(renderQuestionMedia(q).includes(img.src));assert.ok(isQuestionContextAvailable(q));}}
});
test('G05: exercícios 16 itens, filtros reais/autorais, correção e simulados de 40',()=>{
 for(const id of modules){const inv=exerciseInventory(id);assert.deepEqual([inv.ready,inv.mediumCount,inv.hardCount,inv.totalPerAttempt],[true,15,25,16]);const seen=new Set();
 for(let i=0;i<180;i++){const s=createInitialState();assert.ok(createExerciseSession(s,id));const ids=s.progress.exercises[id].ids,items=ids.map(questionById);assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);assert.equal(items.filter(q=>q.difficulty==='dificil').length,6);
 for(let j=1;j<=5;j++){const g=items.filter(q=>q.subtopicId===id+'-00'+j);assert.equal(g.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);assert.equal(g.filter(q=>q.difficulty==='media'&&q.type!=='ce').length,1);assert.ok(g.some(q=>q.difficulty==='dificil'));}ids.forEach(q=>seen.add(q));}assert.equal(seen.size,40);
 const s=createInitialState();assert.ok(updateBankFilter(s,'moduleId',id));assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(startBankSession(s));const session=s.progress.questionBank.session;assert.equal(session.ids.length,40);
 const q=lot.find(q=>q.moduleId===id);session.cursor=session.ids.indexOf(q.id);const root={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};renderQuestionBank(root,s);assert.ok(root.innerHTML.includes(q.stem.slice(0,20)));assert.ok(answerBankQuestion(s,q.id,q.answer));
 const real=createInitialState();assert.ok(updateBankFilter(real,'moduleId',id));assert.ok(updateBankFilter(real,'origem','real'));assert.ok(startBankSession(real));assert.equal(real.progress.questionBank.session.ids.length,1);
 assert.ok(startSimulado(s,'modulo:'+id,40).ok);const sim=s.progress.simulados.active;assert.equal(new Set(sim.ids).size,40);assert.ok(sim.ids.some(qid=>lot.some(q=>q.id===qid)));for(const qid of sim.ids)assert.ok(answerSimulado(s,qid,questionById(qid).answer));assert.ok(finishSimulado(s));assert.equal(sim.score,100);
 }
});
