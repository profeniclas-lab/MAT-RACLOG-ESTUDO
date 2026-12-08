import { scheduleAdaptiveReview } from '../core/adaptive-review.js';
import { questionsForModule, allQuestionVersionsForModule } from '../data/questions.js';
import { syncExerciseReview } from '../core/review-events.js';
import { getModuleById } from '../data/modules.js';
import { renderQuestionMedia, renderTechnicalNote, renderOptionContent, renderOptionZoom, renderChallengeAnswer } from '../core/question-media.js';
import { renderQuestionContext } from '../core/question-context.js';
import {makeOptionOrder} from '../core/question-order.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const abc=['A','B','C','D','E'];
// Compatibilidade: tentativas antigas não possuem optionOrders.
const orderFor=(session,q)=>{
 const saved=session?.optionOrders?.[q.id];
 return Array.isArray(saved)&&saved.length===q.options.length&&
  new Set(saved).size===q.options.length&&saved.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length)
  ?saved:q.options.map((_,i)=>i);
};
const REVIEW = Object.freeze({seguro:{days:7,label:'Acertei com segurança'},duvida:{days:3,label:'Acertei com dúvida'},chute:{days:1,label:'Acertei chutando'},desconhecimento:{days:1,label:'Errei por desconhecimento'},pegadinha:{days:2,label:'Errei por pegadinha'},interpretacao:{days:2,label:'Errei por interpretação'},desatencao:{days:3,label:'Errei por desatenção'}});
const selfAssessOptions=(correct)=>correct?['seguro','duvida','chute']:['desconhecimento','pegadinha','interpretacao','desatencao'];
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
export function exercisePool(moduleId){return questionsForModule(moduleId).filter(q=>q?.tipo!=='REAL'&&q?.origem!=='REAL')}
/** Verifica inventário inteiro ANTES de iniciar (não apenas o total agregado). */
const historicalPool=moduleId=>allQuestionVersionsForModule(moduleId).filter(q=>q?.tipo!=='REAL'&&q?.origem!=='REAL');
export function exerciseInventory(moduleId){
 const module=getModuleById(moduleId);
 const questions=exercisePool(moduleId);
 if(!module)return {ready:false,reasons:['Módulo indisponível'],mediumCount:0,hardCount:0,totalPerAttempt:0};
 const reasons=[];
 for(const topic of module.subtopics){
  const pool=questions.filter(q=>q.subtopicId===topic.id);
  const med=pool.filter(q=>q.difficulty==='media');
  const hard=pool.filter(q=>q.difficulty==='dificil');
  if(med.filter(q=>q.type==='ce').length<1||med.filter(q=>q.type!=='ce').length<1)
    reasons.push(`${topic.id}: devem existir 1 média C/E e 1 média de outro formato`);
  if(hard.length<2)reasons.push(`${topic.id}: faltam questões difíceis (mínimo 2)`);
 }
 const mediumCount=questions.filter(q=>q.difficulty==='media').length;
 const hardCount=questions.filter(q=>q.difficulty==='dificil').length;
 if(hardCount<6)reasons.push('Módulo necessita de ao menos 6 difíceis para sorteio');
 return {ready:reasons.length===0,reasons,mediumCount,hardCount,
   totalPerAttempt:module.subtopics.length*2+6};
}
export function createExerciseSession(state,moduleId){
 const spec=exerciseInventory(moduleId);
 if(!spec.ready)return false;
 const all=exercisePool(moduleId), module=getModuleById(moduleId);
 // Duas médias de cada subtópico: sorteio de uma C/E e uma de outro formato.
 const base=shuffle(module.subtopics.flatMap(t=>{
  const med=all.filter(q=>q.subtopicId===t.id&&q.difficulty==='media');
  return [shuffle(med.filter(q=>q.type==='ce'))[0],shuffle(med.filter(q=>q.type!=='ce'))[0]];
 }));
 const hard=all.filter(q=>q.difficulty==='dificil');
 // Primeira rodada: sorteia até uma difícil por subtópico.
 // Quando há mais de 6 subtópicos, escolhe aleatoriamente seis deles.
 const grouped=new Map();
 for(const q of shuffle(hard)){
  if(!grouped.has(q.subtopicId))grouped.set(q.subtopicId,[]);
  grouped.get(q.subtopicId).push(q);
 }
 const groups=shuffle([...grouped.values()]);
 const chosen=[];
 for(const group of groups){if(chosen.length>=6)break;chosen.push(group.shift());}
 // Segunda rodada: preenche até seis, nunca repetindo questões.
 chosen.push(...shuffle(groups.flat()).slice(0,6-chosen.length));
 if(base.length!==module.subtopics.length*2||chosen.length!==6)return false;
 const ids=[...base,...chosen].map(q=>q.id);
 const optionOrders=Object.fromEntries(ids.map(id=>{
  const q=all.find(item=>item.id===id);
  return [id,makeOptionOrder(q)];
 }));
 state.progress.exercises[moduleId]={ids,optionOrders,answers:{},assessments:{},cursor:0,startedAt:new Date().toISOString(),finishedAt:null};
 return true;
}
export function exerciseSummary(state,moduleId){
 const s=state.progress?.exercises?.[moduleId];if(!s?.ids?.length)return null;
 const pool=historicalPool(moduleId),correct=s.ids.reduce((n,id)=>{const q=pool.find(q=>q.id===id);return n+(q&&s.answers?.[id]===q.answer?1:0)},0);
 const answered=s.ids.filter(id=>Number.isInteger(s.answers?.[id])).length;
 const assessed=s.ids.filter(id=>!!s.assessments?.[id]).length;
 return {total:s.ids.length,answered,assessed,correct,finished:!!s.finishedAt,score:Math.round(correct/s.ids.length*100)};
}
export function answerExercise(state,moduleId,qid,choice){
 const s=state.progress?.exercises?.[moduleId],q=historicalPool(moduleId).find(x=>x.id===qid);
 if(!s||!q||s.finishedAt||!s.ids.includes(qid)||Number.isInteger(s.answers[qid])||!Number.isInteger(choice)||choice<0||choice>=q.options.length)return false;
 s.answers[qid]=choice;
 const now=new Date().toISOString();
 state.progress.questionHistory[qid]={lastAnswer:choice,correct:choice===q.answer,updatedAt:now};
 if(choice!==q.answer){
  const errors=state.progress.errors;
  if(Array.isArray(errors)&&!errors.some(e=>e?.questionId===qid))errors.push({questionId:qid,moduleId,subtopicId:q.subtopicId,createdAt:now});
 }
 // A atividade só termina quando todas as respostas e autoavaliações forem registradas.
 return true;
}

export function assessExercise(state,moduleId,qid,reason){
 const s=state.progress?.exercises?.[moduleId],q=historicalPool(moduleId).find(x=>x.id===qid);
 if(!s||!q||s.finishedAt||s.ids[s.cursor]!==qid||!Number.isInteger(s.answers?.[qid])||s.assessments?.[qid]||!REVIEW[reason])return false;
 const correct=s.answers[qid]===q.answer;
 if(!selfAssessOptions(correct).includes(reason))return false;
 const adaptive=scheduleAdaptiveReview(state,'question',qid,reason);
 const now=new Date(),due=new Date(adaptive.dueAt);
 s.assessments??={};s.assessments[qid]={reason,correct,assessedAt:now.toISOString(),reviewAt:due.toISOString(),intervalDays:adaptive.intervalDays};
 state.progress.questionHistory??={};state.progress.questionHistory[qid]={...(state.progress.questionHistory[qid]||{}),assessment:reason,reviewAt:due.toISOString(),intervalDays:adaptive.intervalDays,updatedAt:now.toISOString()};
 // A fila usa o mesmo identificador da questão e é atualizada a cada nova tentativa.
 state.progress.reviewSchedule??={};state.progress.reviewSchedule[qid]={questionId:qid,moduleId,subtopicId:q.subtopicId,reason,correct,intervalDays:adaptive.intervalDays,dueAt:due.toISOString(),updatedAt:now.toISOString()};
 syncExerciseReview(state);
 if(s.ids.every(id=>Number.isInteger(s.answers[id])&&!!s.assessments[id]))s.finishedAt=now.toISOString();
 return true;
}

export function renderExercises(main,moduleId,state){
 const all=historicalPool(moduleId),s=state.progress?.exercises?.[moduleId],spec=exerciseInventory(moduleId);
 if(!spec.ready){main.innerHTML='<section class="exercise-panel"><button class="btn" data-action="exercise-back">← Voltar ao módulo</button><h1>Exercícios em preparação</h1><p>É necessário ter duas questões médias (uma C/E) e duas difíceis por subtópico, com ao menos seis difíceis no módulo.</p></section>';return;}
 const summary=exerciseSummary(state,moduleId);
 if(!s?.ids?.length){main.innerHTML=`<section class="exercise-panel"><button class="btn" data-action="exercise-back">← Voltar ao módulo</button><h1>Praticar o que aprendi</h1><p>${spec.totalPerAttempt-6} questões médias (2 por subtópico) e 6 difíceis sorteadas entre ${spec.hardCount} disponíveis; total de ${spec.totalPerAttempt} por tentativa.</p><p>Você receberá a correção após responder a cada questão. As respostas são salvas no navegador.</p><button class="btn btn-primary" data-action="exercise-start">Iniciar atividade</button></section>`;return;}
 const cursor=Math.min(Math.max(Number(s.cursor)||0,0),s.ids.length-1);
 const current=all.find(x=>x.id===s.ids[cursor]);
 const selected=s.answers[current.id],answered=Number.isInteger(selected),assessed=!!s.assessments?.[current.id],idx=s.ids.indexOf(current.id);
 const order=orderFor(s,current);
 const displayedCorrect=order.indexOf(current.answer);
 const comments=answered?`<section class="exercise-feedback" aria-live="polite"><h3>${selected===current.answer?'Resposta correta':'Resposta incorreta'} — gabarito ${current.type==='ce'?current.options[current.answer]:abc[displayedCorrect]}</h3>${renderTechnicalNote(current,esc)}<p><strong>Fundamento:</strong> ${esc(current.explanation)}</p><h4>Comentários das alternativas</h4><ol type="A">${order.map((originalIndex,displayIndex)=>`<li><strong>${renderOptionContent(current,originalIndex,esc)}:</strong> ${esc(current.optionComments?.[originalIndex]||'Consulte o fundamento acima.')}</li>`).join('')}</ol><p><strong>Conceito:</strong> ${esc(current.concept)}</p><p><strong>Pegadinha:</strong> ${esc(current.trap)}</p><p><strong>Como aparece em concursos:</strong> ${esc(current.examTip)}</p><p><strong>Exemplo inédito:</strong> ${esc(current.newExample)}</p><p><strong>Desafio:</strong> ${esc(current.challenge)}</p>${renderChallengeAnswer(current,esc)}</section>`:'';
 const assessment=answered?`<section class="exercise-assessment"><h3>Como foi seu desempenho nesta questão?</h3><p>${selected===current.answer?'Você acertou.':'Você errou.'} Selecione o motivo para programar a revisão.</p>${assessed?`<p><strong>Registrado:</strong> ${esc(REVIEW[s.assessments[current.id].reason].label)} · revisão em ${s.assessments[current.id].intervalDays} dia(s).</p>`:`<div class="exercise-assessment-options">${selfAssessOptions(selected===current.answer).map(reason=>`<button type="button" class="btn" data-exercise-assess="${reason}">${esc(REVIEW[reason].label)}</button>`).join('')}</div>`}</section>`:'';
 const next=assessed&&!summary.finished?`<button class="btn btn-primary" data-action="exercise-next">Próxima questão</button>`:'';
 main.innerHTML=`<section class="exercise-panel"><button class="btn" data-action="exercise-back">← Voltar ao módulo</button><h1>Exercícios de aprendizagem — ${esc(getModuleById(moduleId)?.title||moduleId)}</h1><p>${summary.answered}/${summary.total} respondidas · ${summary.correct} acertos ${summary.finished?'· Concluído':''}</p>${summary.finished?`<div class="notice"><strong>Resultado: ${summary.score}%</strong> (${summary.correct}/${summary.total}). Para nova seleção de questões difíceis, inicie outra tentativa.</div><button class="btn" data-action="exercise-restart">Nova tentativa</button>`:''}<article class="exercise-question"><p class="exercise-meta">${esc(current.subtopicId)} · ${current.difficulty==='media'?'Média':'Difícil'} · ${esc(current.type)} · questão ${idx+1} de ${s.ids.length}</p>${renderQuestionContext(current,esc)}<h2>${esc(current.stem).replace(/\n/g,'<br>')}</h2>${renderQuestionMedia(current,esc)}<div class="exercise-options">${order.map((originalIndex,displayIndex)=>`<button type="button" class="exercise-option ${answered&&originalIndex===current.answer?'is-correct':''} ${answered&&originalIndex===selected&&selected!==current.answer?'is-wrong':''}" data-exercise-choice="${originalIndex}" ${answered||summary.finished?'disabled':''}><strong>${current.type==='ce'?'':abc[displayIndex]+') '}</strong>${renderOptionContent(current,originalIndex,esc)}</button>`).join('')}</div>${renderOptionZoom(current,order,esc)}${comments}${assessment}${next}</article></section>`;
}

export function nextExercise(state,moduleId){const s=state.progress?.exercises?.[moduleId];if(!s||!s.assessments?.[s.ids[s.cursor]])return false;if(s.cursor<s.ids.length-1){s.cursor++;return true;}return false;}
