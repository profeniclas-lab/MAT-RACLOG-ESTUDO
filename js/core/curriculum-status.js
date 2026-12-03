/** MAT-RACLOG-ESTUDO — segurança de publicação do catálogo.
 * CURRICULUM_READY significa que a estrutura é exclusivamente MAT/RAC, NÃO
 * que há módulos prontos. Nenhum módulo sem conteúdo íntegro pode ser liberado.
 */
import {ALL_PLANNED_MODULES,MODULES,validateCatalog} from '../data/modules.js';
import {getDiagnosticCards} from '../data/diagnostics.js';
import {getLesson} from '../data/lessons.js';
import {questionsForModule} from '../data/questions.js';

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
     !module.subtopics.every(t=>!!getLesson(t.id)))return false;
  const questions=questionsForModule(module.id);
  return questions.length>=8&&questions.every(q=>q?.moduleId===module.id&&
    module.subtopics.some(t=>t.id===q.subtopicId)&&
    Array.isArray(q.options)&&q.options.length>=2&&
    Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
}
export const CURRICULUM_READY=CATALOG_READY&&MODULES.every(isPublishedModuleReady);
export const PUBLISHED_MODULE_COUNT=MODULES.length;
