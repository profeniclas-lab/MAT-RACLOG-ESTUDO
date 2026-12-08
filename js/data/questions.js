/** Banco MAT/RAC: QUESTIONS é a fotografia original, preservada para auditorias
 * anteriores. O catálogo de prática usa exclusivamente as versões ativas.
 * Cada etapa de revisão substitui somente o ID ativo imediatamente anterior. */
import {MAT_AUTHORIAL_EXPANSION} from './matematica/questoes-autorais.js';
import {RAC_AUTHORIAL_EXPANSION} from './raciocinio/questoes-autorais.js';
import {isQuestionContextAvailable} from '../core/question-context.js';
import {MAT_QUESTIONS} from './matematica/questions.js';
import {RAC_QUESTIONS} from './raciocinio/questions.js';
import {QUESTION_REVISIONS} from './question-versions.js';
import {QUESTION_REVISIONS_E05} from './question-versions-e05.js';
import {QUESTION_COMMENTS_E06} from './question-editorial-e06.js';
import {MAT_REAL_QUESTIONS,MAT_REAL_STUDY_ONLY} from './matematica/questoes-reais.js';
import {RAC_REAL_QUESTIONS,RAC_REAL_STUDY_ONLY} from './raciocinio/questoes-reais.js';
import {REAL_REVISION_LAYERS} from './question-versions-real.js';
import {assertRealQuestion} from '../core/real-question-contract.js';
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
export const BASE_AUTHORIAL_QUESTIONS=Object.freeze(e05.map(q=>{
 const patch=QUESTION_COMMENTS_E06[q.id];
 if(!patch)return q;
 return Object.freeze({...q,optionComments:Object.freeze(q.optionComments.map((c,i)=>patch[i]??c))});
}));
export const BASE_AUTHORIAL_VERSIONS=Object.freeze([...BASE_AUTHORIAL_QUESTIONS,...archived]);
export const EXPANSION_AUTHORIAL_QUESTIONS=Object.freeze([...MAT_AUTHORIAL_EXPANSION,...RAC_AUTHORIAL_EXPANSION]);
for(const q of EXPANSION_AUTHORIAL_QUESTIONS){
 if(known.has(q.id)||q.tipo!=='AUTORAL'||q.origem!=='AUTORAL_INEDITA'||!/^G\d+$/.test(q.expansionLot)||!q.id.startsWith('Q-'+q.subtopicId+'-')||!q.desafioResposta?.trim()||!isQuestionContextAvailable(q))throw new Error('Expansão autoral inválida: '+q.id);
 known.add(q.id);
}
export const ACTIVE_AUTHORIAL_QUESTIONS=Object.freeze([...BASE_AUTHORIAL_QUESTIONS,...EXPANSION_AUTHORIAL_QUESTIONS]);
export const ALL_AUTHORIAL_VERSIONS=Object.freeze([...ACTIVE_AUTHORIAL_QUESTIONS,...archived]);
export const baseAuthorialQuestionsForModule=id=>BASE_AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);
for(const [area,items] of [['MAT',[...MAT_REAL_QUESTIONS,...MAT_REAL_STUDY_ONLY]],['RAC',[...RAC_REAL_QUESTIONS,...RAC_REAL_STUDY_ONLY]]]){
 for(const q of items)if(!q?.moduleId?.startsWith(area+'-')||q.previousId||q.version&&q.version!==1||/-V\d+$/.test(q.id||''))throw new Error('Registro REAL original inválido: '+q?.id);
}
const realOriginal=[...MAT_REAL_QUESTIONS,...RAC_REAL_QUESTIONS];
const neutral=[...MAT_REAL_STUDY_ONLY,...RAC_REAL_STUDY_ONLY];
for(const q of [...realOriginal,...neutral]){
 assertRealQuestion(q,{studyOnly:neutral.includes(q)});
 if(known.has(q.id))throw new Error('ID REAL duplicado: '+q.id);
 known.add(q.id);
}
let realActive=realOriginal;
for(const layer of REAL_REVISION_LAYERS){
 for(const [id,r] of Object.entries(layer)){
  const prior=realActive.find(q=>q.id===id);
  const root=id.replace(/-V\d+$/,'');
  if(!prior||r.id!==root+'-V'+r.version)throw new Error('ID de revisão REAL inválido: '+id);
 }
 realActive=applyRevisions(realActive,layer);
 for(const q of realActive)assertRealQuestion(q);
}
export const ACTIVE_REAL_QUESTIONS=Object.freeze(realActive);
export const STUDY_ONLY_REAL_QUESTIONS=Object.freeze(neutral);
export const ACTIVE_QUESTIONS=Object.freeze([...ACTIVE_AUTHORIAL_QUESTIONS,...ACTIVE_REAL_QUESTIONS]);
export const ALL_QUESTION_VERSIONS=Object.freeze([...ACTIVE_QUESTIONS,...archived]);
export const authorialQuestionsForModule=id=>ACTIVE_AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);
const byId=new Map(ALL_QUESTION_VERSIONS.map(q=>[q.id,q]));
export const questionById=id=>byId.get(id)||null;
export const questionsForModule=id=>ACTIVE_QUESTIONS.filter(q=>q.moduleId===id);
export const allQuestionVersionsForModule=id=>ALL_QUESTION_VERSIONS.filter(q=>q.moduleId===id);
