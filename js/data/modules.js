/** MAT-RACLOG-ESTUDO — catálogo curricular central (Fase C).
 * Somente status "disponivel" entra no motor pedagógico. Módulos ainda
 * sem aula/diagnóstico/questões são apenas planejamento e não rendem progresso.
 */
import { MAT_MODULES } from './matematica/modules.js';
import { RAC_MODULES } from './raciocinio/modules.js';

export const AREAS = Object.freeze({MAT:'Matemática', RAC:'Raciocínio Lógico'});
export const ALL_PLANNED_MODULES = Object.freeze([...MAT_MODULES,...RAC_MODULES]);
export const MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status==='disponivel'));
export const PENDING_MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status!=='disponivel'));
export const getModuleById = id => MODULES.find(m=>m.id===id) || null;
export const getPlannedModuleById = id => ALL_PLANNED_MODULES.find(m=>m.id===id) || null;
export function getSubtopicById(id) {
  for(const module of MODULES){const subtopic=module.subtopics.find(t=>t.id===id);
    if(subtopic)return {module,subtopic};}
  return null;
}
export function validateCatalog(){
  const errors=[], moduleIds=new Set(),topicIds=new Set();
  const idPattern=/^(MAT|RAC)-\d{2}$/;
  for(const m of ALL_PLANNED_MODULES){
    if(!idPattern.test(m?.id||'')) errors.push(`ID inválido: ${m?.id}`);
    if(moduleIds.has(m.id)) errors.push(`ID duplicado: ${m.id}`);
    moduleIds.add(m.id);
    if(!Object.hasOwn(AREAS,m.area)||!m.id.startsWith(m.area+'-'))errors.push(`Área inválida: ${m.id}`);
    if(!['alta','media','baixa'].includes(m.priority)) errors.push(`Prioridade inválida: ${m.id}`);
    if(!['em_preparacao','disponivel'].includes(m.status)) errors.push(`Status inválido: ${m.id}`);
    if(!m.title?.trim()||!m.objective?.trim())errors.push(`Título ou objetivo ausente: ${m.id}`);
    if(!Array.isArray(m.subtopics)||m.subtopics.length<1)errors.push(`Sem subtópicos: ${m.id}`);
    for(const sub of (m.subtopics||[])){
      if(!new RegExp('^'+m.id+'-\\d{3}$').test(sub.id))errors.push(`ID de subtópico inválido: ${sub.id}`);
      if(topicIds.has(sub.id))errors.push(`ID de subtópico duplicado: ${sub.id}`);
      topicIds.add(sub.id);
      if(!sub.title?.trim()||!['alta','media','baixa'].includes(sub.priority))errors.push(`Subtópico incompleto: ${sub.id}`);
    }
  }
  for(const m of ALL_PLANNED_MODULES){
    if(!Array.isArray(m.prerequisites))errors.push(`Pré-requisitos inválidos: ${m.id}`);
    for(const dep of (m.prerequisites||[])){
      if(!moduleIds.has(dep))errors.push(`Pré-requisito inexistente: ${m.id} → ${dep}`);
      if(dep===m.id)errors.push(`Autodependência: ${m.id}`);
    }
  }
  const color=new Map();
  const visit=(id)=>{
    if(color.get(id)===1){errors.push(`Ciclo em pré-requisitos: ${id}`);return;}
    if(color.get(id)===2)return;
    color.set(id,1);
    const m=ALL_PLANNED_MODULES.find(x=>x.id===id);
    for(const p of (m?.prerequisites||[]))if(moduleIds.has(p))visit(p);
    color.set(id,2);
  };
  for(const id of moduleIds)visit(id);
  return errors;
}
