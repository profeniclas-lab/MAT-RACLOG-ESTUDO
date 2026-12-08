import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {BASE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS,EXPANSION_AUTHORIAL_QUESTIONS,ACTIVE_REAL_QUESTIONS,STUDY_ONLY_REAL_QUESTIONS,ACTIVE_AUTHORIAL_QUESTIONS,ACTIVE_QUESTIONS,ALL_QUESTION_VERSIONS,questionsForModule,questionById} from '../js/data/questions.js';
import {MAT_AUTHORIAL_G01 as lot} from '../js/data/matematica/questoes-autorais-lote-g01.js';
import {MAT_AUTHORIAL_CONTEXTS_G01 as contexts} from '../js/data/matematica/textos-base-autorais-g01.js';
import {BASE_TEXTOS_BASE} from '../js/data/textos-base.js';
import {CURRICULUM_READY} from '../js/core/curriculum-status.js';
import {isQuestionContextAvailable,renderQuestionContext,validContextImage} from '../js/core/question-context.js';
import {validImagePath,renderChallengeAnswer} from '../js/core/question-media.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession,exerciseInventory,exercisePool} from '../js/features/exercises.js';
import {updateBankFilter,startBankSession,renderQuestionBank,answerBankQuestion,assessBankQuestion} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const G=id=>lot.find(q=>q.id==='Q-MAT-22-'+id);
const tally=(a,f)=>a.reduce((m,q)=>(m[f(q)]=(m[f(q)]||0)+1,m),{});
test('G01: preservação do snapshot efetivamente ativo em 08/12/2026',()=>{
 assert.equal(hash(BASE_AUTHORIAL_QUESTIONS),'d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd');
 assert.equal(hash(BASE_AUTHORIAL_VERSIONS),'7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa');
 assert.equal(hash(ACTIVE_REAL_QUESTIONS),'24c47fc5fee633520ecd174852804860cab2fc2c58a07f23f917c7a5e6a0ba2d');
 assert.equal(hash(STUDY_ONLY_REAL_QUESTIONS),'53f3b671b39917056ee270f9727b28c8e6cc565b9973363a94d548479d51a5a7');
 assert.equal(hash(BASE_TEXTOS_BASE),'83bc5fdb45f41c9fedba27eb133cc7580f99b953e7fbf7a6d5621d795e04ce3d');
 const later=EXPANSION_AUTHORIAL_QUESTIONS.filter(q=>q.expansionLot!=='G01').length;
 assert.equal(hash(lot),'2946f66a7c773cb3d6c96cd4dadfdeba0dbe0cd2c1d5c8de792c1270d3cdd86c');
 assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,780+later);assert.equal(ACTIVE_QUESTIONS.length,893+later);assert.equal(ALL_QUESTION_VERSIONS.length,946+later);
 assert.equal(new Set([...ALL_QUESTION_VERSIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>q.id)).size,950+later);
 assert.equal(questionsForModule('MAT-22').length,40);assert.ok(CURRICULUM_READY);
});
test('G01: contrato, inéditos, distribuição, comentários, desafios e gabaritos equilibrados',()=>{
 assert.equal(lot.length,20);assert.ok(lot.every(q=>EXPANSION_AUTHORIAL_QUESTIONS.includes(q)&&questionById(q.id)===q));
 assert.deepEqual(tally(lot,q=>q.type),{ce:5,caso:4,lacunas:2,classica:3,afirmacoes:3,associacao:1,vfseq:2});
 assert.deepEqual(tally(lot,q=>q.difficulty),{media:5,dificil:15});
 for(let i=1;i<=5;i++){const group=lot.filter(q=>q.subtopicId==='MAT-22-00'+i);assert.equal(group.length,4);assert.equal(group.filter(q=>q.type==='ce'&&q.difficulty==='media').length,1);}
 assert.deepEqual(tally(lot.filter(q=>q.type!=='ce'),q=>q.answer),{0:4,1:4,2:4,3:3});
 const canonical=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
 const prior=new Set([...BASE_AUTHORIAL_VERSIONS,...ACTIVE_REAL_QUESTIONS,...STUDY_ONLY_REAL_QUESTIONS].map(q=>canonical(q.stem)));
 for(const q of lot){
  assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');assert.equal(q.expansionLot,'G01');
  assert.ok(!prior.has(canonical(q.stem)),q.id);prior.add(canonical(q.stem));
  assert.equal(new Set(q.options).size,q.options.length);assert.equal(q.optionComments.length,q.options.length);
  assert.deepEqual(q.optionComments.flatMap((s,i)=>s.startsWith('Correta:')?[i]:[]),[q.answer]);
  for(const k of ['explanation','concept','trap','examTip','newExample','challenge','desafioResposta'])assert.ok(q[k].trim().length>=10,q.id+'/'+k);
  assert.match(renderChallengeAnswer(q),/Conferir resposta do desafio/);
 }
});
test('G01: solução independente de cada questão (cálculos e tradução para alternativa)',()=>{
 const [a,b,c]=[[24,16],[30,20],[12,18]], digital=a[0]+b[0]+c[0], presencial=a[1]+b[1]+c[1], total=digital+presencial;
 const norte=[70,90,80],sul=[60,75,100],estoque=[100,140,120,160];
 const approx=(n,places)=>n.toFixed(places).replace('.',',');
 const verified=[
 ['001-05',c[1]/presencial===1/3?'Certo':'Errado'],
 ['001-06',100*((digital+6)/total-digital/total).toFixed(4)+' pontos percentuais'],
 ['001-07',(144-40)+'; '+100*(144-40)/160+'%'],
 ['001-08',String((36-6)/.4+10)],
 ['002-05',norte[2]+sul[2]>norte[1]+sul[1]&&norte[2]<norte[1]?'Certo':'Errado'],
 ['002-06',Math.abs(norte[2]-sul[2])>Math.max(...[0,1].map(i=>Math.abs(norte[i]-sul[i])))&&norte[0]/(norte[0]+sul[0])>norte[2]/(norte[2]+sul[2])&&sul[1]/(norte[1]+sul[1])===5/11?'I e III, apenas':'ERRO'],
 ['002-07',String(estoque[3]+50-estoque[3]*.75)],
 ['002-08',(estoque[1]-estoque[0])/estoque[0]===2/5&&(estoque[1]-estoque[2])/estoque[1]===1/7&&(estoque[3]-estoque[2])/estoque[2]===1/3?'1–C; 2–A; 3–B':'ERRO'],
 ['003-05',Math.abs(360*.3-360*.2)===36?'Certo':'Errado'],
 ['003-06',approx((400*.2+40)/440*100,2)+'% (aproximadamente)'],
 ['003-07',[600*.2===120,600*(.30-.25)>29.999&&600*(.30-.25)<30.001,360*.25===360*.25*1.5].map(v=>v?'V':'F').join(', ')],
 ['003-08',(126-36/720*360)+'° e '+(90+36/720*360)+'°'],
 ['004-05',20*1.2===25?'Certo':'Errado'],
 ['004-06','Caiu '+Math.round((1-1250*1.2*.06/(1250*.08))*100)+'%'],
 ['004-07',100/125*100===80&&90/125*100!==65&&(125-90)/125===.28&&(100-72)/100===.28?'I e III, apenas':'ERRO'],
 ['004-08',Math.round(((1800*1.1-1620)/300-1)*100)+'%'],
 ['005-05',180/240>112/140?'Certo':'Errado'],
 ['005-06',approx((180+112)/(240+140)*100,1)+'%'],
 ['005-07',[64+52-96===20,116===96,96-(64+52-96)===76].map(v=>v?'V':'F').join(', ')],
 ['005-08',240-200===40&&200-30===170&&(240-(200-30))/240!==1/6?'I e II, apenas':'ERRO']
 ];
 assert.equal(verified.length,20);for(const [id,expected] of verified){const q=G(id);assert.equal(q.options[q.answer],expected,q.id);assert.equal(q.options.filter(x=>x===expected).length,1,q.id);}
});
test('G01: contextos completos, cinco compartilhados e três PNGs acessíveis',()=>{
 assert.equal(Object.keys(contexts).length,5);let count=0;
 for(const [id,base] of Object.entries(contexts)){assert.ok(lot.filter(q=>q.textoBaseId===id).length>=2);
  for(const b of base.blocos)if(b.tipo==='imagem'){
   count++;assert.ok(validContextImage(b.src)&&validImagePath(b.src));assert.ok(b.alt);
   const image=readFileSync(new URL('../'+b.src,import.meta.url));assert.equal(image.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  }
 }
 assert.equal(count,3);assert.ok(!validImagePath('assets/questoes-autorais/../x.png'));assert.ok(!validContextImage('https://example.org/x.png'));
 for(const q of lot){assert.ok(isQuestionContextAvailable(q),q.id);if(q.textoBaseId){assert.match(renderQuestionContext(q),/Consultar texto-base completo/);assert.ok(!isQuestionContextAvailable({...q,textoBaseId:'missing'}));}}
});
test('G01: exercício sorteia médias e difíceis inéditas, preservando as 16 por tentativa',()=>{
 const spec=exerciseInventory('MAT-22');assert.deepEqual([spec.ready,spec.mediumCount,spec.hardCount,spec.totalPerAttempt],[true,15,25,16]);
 const seen=new Set();
 for(let i=0;i<180;i++){const s=createInitialState();assert.ok(createExerciseSession(s,'MAT-22'));const {ids,optionOrders}=s.progress.exercises['MAT-22'];assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
  const selected=ids.map(questionById);assert.equal(selected.filter(q=>q.difficulty==='dificil').length,6);
  for(let j=1;j<=5;j++){const g=selected.filter(q=>q.subtopicId==='MAT-22-00'+j);assert.equal(g.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);assert.equal(g.filter(q=>q.difficulty==='media'&&q.type!=='ce').length,1);assert.ok(g.some(q=>q.difficulty==='dificil'));}
  for(const q of selected){seen.add(q.id);assert.deepEqual([...optionOrders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));}
 }
 assert.equal(seen.size,40);
});
test('G01: filtro autoral e simulado de módulo, contexto e correção de 40 itens',()=>{
 const s=createInitialState();assert.ok(updateBankFilter(s,'moduleId','MAT-22'));assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(startBankSession(s));const ids=s.progress.questionBank.session.ids;assert.equal(ids.length,40);assert.ok(lot.every(q=>ids.includes(q.id)));
 const root={innerHTML:'',querySelector(){return null},querySelectorAll(){return []}};s.progress.questionBank.session.cursor=ids.indexOf(G('002-05').id);renderQuestionBank(root,s);assert.match(root.innerHTML,/colunas\.png/);assert.ok(answerBankQuestion(s,G('002-05').id,0));
 assert.ok(startSimulado(s,'modulo:MAT-22',40).ok);const sim=s.progress.simulados.active;assert.equal(new Set(sim.ids).size,40);sim.cursor=sim.ids.indexOf(G('003-06').id);renderSimulados(root,s);assert.match(root.innerHTML,/setores\.png/);
 for(const id of sim.ids)assert.ok(answerSimulado(s,id,questionById(id).answer));assert.ok(finishSimulado(s));assert.equal(sim.score,100);
});
