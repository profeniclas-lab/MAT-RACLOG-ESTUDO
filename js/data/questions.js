/** Banco MAT/RAC: QUESTIONS é a fotografia original, preservada para auditorias
 * anteriores. O catálogo de prática usa exclusivamente as versões ativas.
 * Cada etapa de revisão substitui somente o ID ativo imediatamente anterior. */
import {MAT_QUESTIONS} from './matematica/questions.js';
import {RAC_QUESTIONS} from './raciocinio/questions.js';
import {QUESTION_REVISIONS} from './question-versions.js';
import {QUESTION_REVISIONS_E05} from './question-versions-e05.js';
import {QUESTION_COMMENTS_E06} from './question-editorial-e06.js';
export const QUESTIONS=Object.freeze([...MAT_QUESTIONS,...RAC_QUESTIONS]);
const archived=[];
const known=new Set(QUESTIONS.map(q=>q.id));
function applyRevisions(active,revisions){
 const activeIds=new Set(active.map(q=>q.id));
 for(const [id,r] of Object.entries(revisions)){
  if(!activeIds.has(id)||r.previousId!==id||!r.id||known.has(r.id)){
   throw new Error('Revisão de questão inválida: '+id);
  }
 }
 return active.map(q=>{
  const r=revisions[q.id];
  if(!r)return q;
  if(r.version!==(q.version??1)+1)throw new Error('Versão não sequencial: '+q.id);
  if(known.has(r.id))throw new Error('ID de revisão duplicado: '+r.id);
  known.add(r.id);archived.push(q);
  return Object.freeze({...q,...r});
 });
}
const e04=applyRevisions(QUESTIONS,QUESTION_REVISIONS);
const e05=applyRevisions(e04,QUESTION_REVISIONS_E05);
// Correções de feedback não alteram ID, enunciado, alternativas ou gabarito.
for(const [id,patch] of Object.entries(QUESTION_COMMENTS_E06)){
 const q=e05.find(x=>x.id===id);
 if(!q||Object.keys(patch).some(i=>!Number.isInteger(Number(i))||Number(i)<0||Number(i)>=q.options.length||Number(i)===q.answer))throw new Error('Correção editorial inválida: '+id);
}
export const ACTIVE_QUESTIONS=Object.freeze(e05.map(q=>{
 const patch=QUESTION_COMMENTS_E06[q.id];
 if(!patch)return q;
 return Object.freeze({...q,optionComments:Object.freeze(q.optionComments.map((c,i)=>patch[i]??c))});
}));
export const ALL_QUESTION_VERSIONS=Object.freeze([...ACTIVE_QUESTIONS,...archived]);
const byId=new Map(ALL_QUESTION_VERSIONS.map(q=>[q.id,q]));
export const questionById=id=>byId.get(id)||null;
export const questionsForModule=id=>ACTIVE_QUESTIONS.filter(q=>q.moduleId===id);
export const allQuestionVersionsForModule=id=>ALL_QUESTION_VERSIONS.filter(q=>q.moduleId===id);
