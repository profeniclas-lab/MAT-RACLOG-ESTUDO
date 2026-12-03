/** Diagnóstico MAT/RAC: um cartão completo por subtópico de módulo liberado. */
import {MAT_DIAGNOSTICS} from './matematica/diagnostics.js';
import {RAC_DIAGNOSTICS} from './raciocinio/diagnostics.js';
export const DIAGNOSTICS=Object.freeze({...MAT_DIAGNOSTICS,...RAC_DIAGNOSTICS});
export function getDiagnosticCards(module){
  const entries=DIAGNOSTICS[module?.id];
  if(!Array.isArray(entries)||entries.length!==module.subtopics.length)return null;
  const byId=new Map(entries.map(item=>[item.subtopicId,item]));
  if(byId.size!==module.subtopics.length||!module.subtopics.every(t=>byId.has(t.id)))return null;
  return module.subtopics.map(t=>({id:`${t.id}-DIAG`,subtopicId:t.id,subtopicTitle:t.title,question:byId.get(t.id).front,answer:byId.get(t.id).back}));
}
