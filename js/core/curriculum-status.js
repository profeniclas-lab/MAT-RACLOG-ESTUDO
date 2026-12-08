/** MAT-RACLOG — publicação segura: nenhum módulo entra sem as quatro questões
 * autorais de CADA subtópico, flashcards e aulas completos. Real é independente. */
import {ALL_PLANNED_MODULES,MODULES,validateCatalog} from '../data/modules.js';
import {getDiagnosticCards} from '../data/diagnostics.js';
import {getLesson} from '../data/lessons.js';
import {isRealQuestion,realQuestionErrors} from './real-question-contract.js';
import {isQuestionContextAvailable} from './question-context.js';
import {questionsForModule} from '../data/questions.js';
const lessonFields=['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'];
const ownsCurriculum=m=>/^(?:MAT|RAC)-\d+$/.test(m?.id)&&
  ['MAT','RAC'].includes(m.area)&&Array.isArray(m.subtopics)&&m.subtopics.length>0&&
  m.subtopics.every(t=>typeof t?.id==='string'&&t.id.startsWith(m.id+'-'))&&
  (m.prerequisites||[]).every(id=>/^(?:MAT|RAC)-\d+$/.test(id));
export const CATALOG_READY=ALL_PLANNED_MODULES.length>0&&
  ALL_PLANNED_MODULES.every(ownsCurriculum)&&validateCatalog().length===0;
export function isPublishedModuleReady(module){
 if(!module||module.status!=='disponivel')return false;
 const cards=getDiagnosticCards(module);
 if(!cards||cards.length!==module.subtopics.length||
    cards.some(c=>!c.question?.trim()||!c.answer?.trim()))return false;
 if(module.subtopics.some(t=>!lessonFields.every(k=>typeof getLesson(t.id)?.[k]==='string'&&getLesson(t.id)[k].trim())))return false;
 const questions=questionsForModule(module.id);
 const ids=new Set();
 for(const q of questions){
  if(isRealQuestion(q)){if(ids.has(q.id)||q.moduleId!==module.id||realQuestionErrors(q).length)return false;ids.add(q.id);continue;}
  if(typeof q?.id!=='string'||ids.has(q.id)||q.moduleId!==module.id||
     !module.subtopics.some(t=>t.id===q.subtopicId)||!Array.isArray(q.options)||
     q.options.length<2||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length||
     !Array.isArray(q.optionComments)||q.optionComments.length!==q.options.length||
     !q.optionComments.every(s=>typeof s==='string'&&s.trim())||
     !['ce','vfseq','afirmacoes','associacao','lacunas','classica','caso'].includes(q.type)||
     !['media','dificil'].includes(q.difficulty)||!q.stem?.trim()||!q.explanation?.trim()||
     !['concept','trap','examTip','newExample','challenge'].every(k=>typeof q[k]==='string'&&q[k].trim()))return false;
  if(q.type==='ce' && (q.options.length!==2||q.options[0]!=='Certo'||q.options[1]!=='Errado'))return false;
  if(q.expansionLot&&(!q.desafioResposta?.trim()||!isQuestionContextAvailable(q)))return false;
  ids.add(q.id);
 }
 const author=questions.filter(q=>q.tipo!=='REAL'&&q.origem!=='REAL');
 return module.subtopics.every(t=>{
  const q=author.filter(x=>x.subtopicId===t.id&&!x.expansionLot);
  const expanded=author.filter(x=>x.subtopicId===t.id&&x.expansionLot);
  if(expanded.length&&(expanded.length!==4||expanded.filter(x=>x.difficulty==='media'&&x.type==='ce').length!==1||expanded.filter(x=>x.difficulty==='dificil').length!==3))return false;
  return q.length===4&&q.filter(x=>x.difficulty==='media').length===2&&
    q.filter(x=>x.difficulty==='media'&&x.type==='ce').length===1&&
    q.filter(x=>x.difficulty==='media'&&x.type!=='ce').length===1&&
    q.filter(x=>x.difficulty==='dificil').length===2;
 }) && author.filter(q=>q.difficulty==='dificil').length>=6;
}
export const CURRICULUM_READY=CATALOG_READY&&MODULES.every(isPublishedModuleReady);
export const PUBLISHED_MODULE_COUNT=MODULES.length;
