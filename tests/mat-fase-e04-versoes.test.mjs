import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ACTIVE_QUESTIONS,QUESTIONS,BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS,questionById,baseAuthorialQuestionsForModule as authorialQuestionsForModule} from '../js/data/questions.js';
import {MODULES,getModuleById} from '../js/data/modules.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession,exerciseSummary,answerExercise,assessExercise,renderExercises} from '../js/features/exercises.js';
import {startBankSession,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
import {beginReview,answerReview,assessReview} from '../js/features/review-errors.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';
import {BACKUP_FORMAT,STORAGE_KEY} from '../js/core/app-identity.js';
import {planProgressReset} from '../js/core/reset-progress.js';
import {recordQuestionAttempt} from '../js/core/question-attempts.js';
const inv=JSON.parse(readFileSync(new URL('../docs/FASE_E04_INVENTARIO_MERITO.json',import.meta.url),'utf8'));
const root=()=>({innerHTML:'',querySelector(){return null},querySelectorAll(){return []}});
const original='Q-MAT-01-001-01', revision=original+'-V2';
const fraction='Q-MAT-02-001-02', frac2=fraction+'-V2';
const backup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});
test('E04: resolução registrada de 250 itens originais, com deduplicação de E03',()=>{
 assert.equal(inv.itens.length,760);assert.equal(inv.itens.filter(q=>q.e04).length,250);
 assert.equal(inv.itens.filter(q=>q.e03).length,76);
 assert.equal(inv.itens.filter(q=>q.e04&&!q.e03).length,inv.resumo.novos_e04);
 assert.equal(inv.itens.filter(q=>q.verificacao_ativa==='pendente').length,inv.resumo.pendentes);
 for(const r of inv.itens){const q=questionById(r.id_original);assert.ok(q);
  if(r.e04){assert.equal(q.options[q.answer],r.e04.resposta_independente,q.id);assert.ok(r.e04.fundamento.length>5);}
  if(r.versao_e04){const v=questionById(r.id_ativo);assert.equal(v.options[v.answer],r.versao_e04.resposta_independente,v.id);}
 }
});
test('E04: 760 ativas, 44 precedentes arquivadas, versões únicas e inventário curricular íntegro',()=>{
 assert.equal(QUESTIONS.length,760);assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,760);
 // O checkpoint E04 continua resolvível mesmo após novas versões.
 const e04Ids=new Set(inv.itens.flatMap(r=>[r.id_original,r.id_ativo]));
 assert.equal(e04Ids.size,804);assert.ok([...e04Ids].every(id=>questionById(id)));
 assert.equal(new Set(ALL_AUTHORIAL_VERSIONS.map(q=>q.id)).size,ALL_AUTHORIAL_VERSIONS.length);
 for(const m of MODULES){const a=authorialQuestionsForModule(m.id);assert.equal(a.length,20);for(const t of m.subtopics){assert.equal(a.filter(q=>q.subtopicId===t.id).length,4);}}
 for(const v of ACTIVE_AUTHORIAL_QUESTIONS.filter(q=>q.previousId)){
  const old=questionById(v.previousId);assert.ok(old);assert.equal(v.moduleId,old.moduleId);assert.equal(v.subtopicId,old.subtopicId);assert.equal(v.type,old.type);assert.equal(v.difficulty,old.difficulty);
  assert.ok(!ACTIVE_AUTHORIAL_QUESTIONS.includes(old));assert.ok(v.explanation.length>=60);
  assert.equal(v.optionComments.length,v.options.length);
  assert.deepEqual(v.optionComments.map((c,i)=>/^Corret[oa]:/.test(c)?i:-1).filter(i=>i>=0),[v.answer]);
 }
});
test('E04: nenhum módulo com cinco C/E iguais ou alternância perfeita',()=>{
 for(const m of MODULES){const ce=authorialQuestionsForModule(m.id).filter(q=>q.type==='ce');
  assert.equal(ce.length,5);assert.ok(ce.some(q=>q.answer===0)&&ce.some(q=>q.answer===1),m.id);
  assert.ok(ce.some((q,i)=>i>0&&q.answer===ce[i-1].answer),m.id);
 }
});
test('E04: redundâncias dos distratores eliminadas sem perder a condição irredutível',()=>{
 const val=s=>{const [n,d]=s.split('/').map(Number);return n/d;};
 const a=questionById(frac2),b=questionById('Q-MAT-02-004-04-V2');
 assert.equal(a.options[a.answer],'2/3');assert.equal(b.options[b.answer],'5/11');
 assert.equal(a.options.filter(s=>val(s)===3/4).length,1);
 assert.equal(new Set(b.options.map(val)).size,4);
 assert.equal(val('4/6'),val('2/3'));assert.match(a.optionComments[2],/simplificável/);
 assert.deepEqual(questionById(fraction).options,['2/3','3/4','4/6','6/8']);
 assert.deepEqual(questionById('Q-MAT-02-004-04').options,['9/20','5/11','45/100','4/9']);
});
test('E04: novas sessões não selecionam IDs arquivados (exercícios, banco, simulado)',()=>{
 const active=new Set(ACTIVE_QUESTIONS.map(q=>q.id));const s=createInitialState();
 for(const m of MODULES){assert.equal(createExerciseSession(s,m.id),true);assert.ok(s.progress.exercises[m.id].ids.every(id=>active.has(id)));}
 assert.equal(startBankSession(s),true);assert.equal(s.progress.questionBank.session.ids.length,ACTIVE_QUESTIONS.length);assert.ok(s.progress.questionBank.session.ids.every(id=>active.has(id)));
 assert.equal(startSimulado(s,'todas',40).ok,true);assert.ok(s.progress.simulados.active.ids.every(id=>active.has(id)));
});
test('E04: tentativa antiga C/E mantém gabarito original e a nova usa gabarito próprio',()=>{
 const s=createInitialState();s.progress.exercises['MAT-01']={ids:[original],optionOrders:{[original]:[0,1]},answers:{},assessments:{},cursor:0};
 assert.equal(answerExercise(s,'MAT-01',original,0),true);assert.equal(assessExercise(s,'MAT-01',original,'seguro'),true);
 assert.equal(exerciseSummary(s,'MAT-01').score,100);const r=root();renderExercises(r,'MAT-01',s);assert.match(r.innerHTML,/Todo número inteiro/);
 // Com a expansão G03, a média C/E revisada concorre com outra média C/E do subtópico.
 for(let attempt=0;attempt<100;attempt++){
  assert.equal(createExerciseSession(s,'MAT-01'),true);
  const ids=s.progress.exercises['MAT-01'].ids;assert.ok(!ids.includes(original));
  if(ids.includes(revision))break;
 }
 assert.ok(s.progress.exercises['MAT-01'].ids.includes(revision));
 assert.equal(answerExercise(s,'MAT-01',revision,1),true);assert.equal(s.progress.questionHistory[original].correct,true);assert.equal(s.progress.questionHistory[revision].correct,true);
 assert.equal(inspectProgressIdentity(s).ok,true);assert.equal(validateProgressBackup(backup(s)).valid,true);
});
test('E04: banco e simulado antigos continuam exibindo/corrigindo opções originais',()=>{
 const s=createInitialState();s.progress.questionBank={session:{ids:[fraction],cursor:0,orders:{[fraction]:[3,2,1,0]},answers:{},assessments:{},assessmentRequired:true}};
 const r=root();renderQuestionBank(r,s);assert.match(r.innerHTML,/6\/8/);
 assert.equal(answerBankQuestion(s,fraction,3),true);assert.equal(assessBankQuestion(s,fraction,'pegadinha'),true);assert.equal(s.progress.questionHistory[fraction].correct,false);
 s.progress.simulados={history:[],active:{ids:[original],orders:{[original]:[0,1]},answers:{},cursor:0,area:'MAT'}};
 assert.equal(answerSimulado(s,original,0),true);assert.equal(finishSimulado(s),true);assert.equal(s.progress.simulados.active.correct,1);
});
test('E04: revisão, registro, backup e reinício por módulo reconhecem as duas versões',()=>{
 const s=createInitialState();for(const id of [original,revision]){
  const q=questionById(id);assert.equal(beginReview(s,id),true);assert.equal(answerReview(s,id,q.answer),true);assert.equal(assessReview(s,id,'seguro'),true);assert.equal(recordQuestionAttempt(s,id,q.answer,'revisao'),true);
 }
 assert.equal(inspectProgressIdentity(s).ok,true);assert.equal(validateProgressBackup(backup(s)).valid,true);
 const copy=JSON.parse(JSON.stringify(s));assert.deepEqual(copy.progress.questionHistory,s.progress.questionHistory);
 const reset=planProgressReset(s,'modulo','MAT-01');assert.equal(reset.ok,true);assert.ok(!reset.state.progress.questionHistory[original]);assert.ok(!reset.state.progress.questionHistory[revision]);assert.ok(s.progress.questionHistory[original]);
 const unknown=JSON.parse(JSON.stringify(s));unknown.progress.questionHistory['Q-MAT-01-001-01-V999']={};assert.equal(inspectProgressIdentity(unknown).ok,false);
});
