/**
 * MAT-RACLOG-ESTUDO — barreira de identidade, somente leitura.
 * Inspeciona apenas referências estruturadas. Texto explicativo livre não é proibido.
 * A cópia de Português permanece no repositório, mas NUNCA é um catálogo válido
 * para o progresso do novo aplicativo.
 */
import { MODULES } from '../data/modules.js';
import { allQuestionVersionsForModule } from '../data/questions.js';
import { APP_ID } from './app-identity.js';

const MAX_NODES = 250000;
const MAX_DEPTH = 64;
const MAX_ISSUES = 12;
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const object = v => v !== null && typeof v === 'object';
const MODULE_ID = /^(?:MAT|RAC)-\d+$/i;
const SUBTOPIC_ID = /^(?:MAT|RAC)-\d+-\d+$/i;
const FOREIGN = /(?:^|[^a-z0-9])(?:Q-)?(?:POR|RED|INF|ADM|AP|DA)-\d+(?=$|[-:/|\s])/i;
const ID_FIELD = /(?:^id$|^ids$|^qid$|^key$|^item$|^module$|^scope$|Id$|Ids$)/i;
const ID_ARRAY = /(?:^ids$|Ids$|^questions$|^reviewQueue$)/i;
const PATH_PART = s => /^[a-z_$][\w$]*$/i.test(s) ? '.' + s : '[' + JSON.stringify(s.slice(0, 70)) + ']';
const validArea = a => ['MAT', 'RAC', 'todos', 'todas', 'all'].includes(a) ||
  (typeof a === 'string' && /^modulo:(?:MAT|RAC)-\d+$/i.test(a));

// Nenhuma questão real de Português pode ser validada apenas pelo prefixo Q-REAL.
// Questões sem módulo identificado no catálogo MAT/RAC não entram no progresso.
const knownQuestionIds = new Set();
for (const module of MODULES) {
  if (!MODULE_ID.test(module.id) || !['MAT', 'RAC'].includes(module.area)) continue;
  for (const q of allQuestionVersionsForModule(module.id)) if (typeof q?.id === 'string') knownQuestionIds.add(q.id);
}

const progressMapRules = Object.freeze({
  modules: 'module', diagnostics: 'module', exercises: 'module',
  lessons: 'subtopic', flashcards: 'subtopic',
  questionHistory: 'question', reviewSchedule: 'question', reviewAttempts: 'question'
});

function typedValid(type, v) {
  if (typeof v !== 'string') return false;
  if (type === 'module') return MODULE_ID.test(v);
  if (type === 'subtopic') return SUBTOPIC_ID.test(v);
  if (type === 'question') return knownQuestionIds.has(v);
  return true;
}

/** @returns {{ok:boolean,issues:string[],inspected:number,truncated:boolean}} */
export function inspectProgressIdentity(state) {
  const issues = [];
  const push = path => { if (issues.length < MAX_ISSUES) issues.push(path.slice(0, 220)); };
  if (state?.appId !== APP_ID) push('state.appId');
  const stack = [];
  if (object(state?.progress)) stack.push({value:state.progress,path:'state.progress',depth:0,idArray:false,atProgressRoot:true});
  if (object(state?.navigation)) stack.push({value:state.navigation,path:'state.navigation',depth:0,idArray:false,atProgressRoot:false});
  const seen = new WeakSet();
  let inspected = 0, truncated = false;

  while (stack.length && issues.length < MAX_ISSUES) {
    const node = stack.pop();
    if (++inspected > MAX_NODES || node.depth > MAX_DEPTH) { truncated = true; break; }
    const value = node.value;
    if (typeof value === 'string') {
      if (node.idArray && (FOREIGN.test(value) || (value.startsWith('Q-') && !knownQuestionIds.has(value)))) push(node.path);
      continue;
    }
    if (!object(value) || seen.has(value)) continue;
    seen.add(value);
    if (Array.isArray(value)) {
      for (let i=value.length-1; i>=0; i--) stack.push({value:value[i],path:`${node.path}[${i}]`,depth:node.depth+1,idArray:node.idArray,atProgressRoot:false});
      continue;
    }
    for (const [key, child] of Object.entries(value)) {
      const path = node.path + PATH_PART(key);
      const typed = node.atProgressRoot && own(progressMapRules,key) ? progressMapRules[key] : null;
      if (typed && object(child) && !Array.isArray(child)) {
        for (const entryKey of Object.keys(child)) if (!typedValid(typed,entryKey)) push(path + PATH_PART(entryKey));
      }
      // Chaves compostas como "question:Q-POR-..." também precisam de proteção.
      if (FOREIGN.test(key) || (key.startsWith('Q-') && !knownQuestionIds.has(key))) push(path);
      if (typeof child === 'string') {
        if ((ID_FIELD.test(key) || node.idArray) &&
            (FOREIGN.test(child) || (child.startsWith('Q-') && !knownQuestionIds.has(child)))) push(path);
        if (key === 'appId' && child !== APP_ID) push(path);
        if (key === 'area' && !validArea(child)) push(path);
        if ((key === 'moduleId' || key === 'selectedModuleId') &&
            !['todos','todas'].includes(child) && !MODULE_ID.test(child)) push(path);
        if ((key === 'subtopicId' || key === 'selectedSubtopicId') &&
            !['todos','todas'].includes(child) && !SUBTOPIC_ID.test(child)) push(path);
        if ((key === 'questionId' || key === 'qid') && !knownQuestionIds.has(child)) push(path);
      }
      if (object(child)) stack.push({value:child,path,depth:node.depth+1,idArray:Array.isArray(child)&&ID_ARRAY.test(key),atProgressRoot:false});
    }
  }
  if (truncated) push('state.progress: limite de verificação atingido');
  return {ok:issues.length===0&&!truncated,issues,inspected,truncated};
}
