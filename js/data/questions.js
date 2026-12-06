/** Banco MAT/RAC: QUESTIONS é a fotografia original, preservada para auditorias
 * anteriores. O catálogo de prática usa exclusivamente as versões ativas. */
import {MAT_QUESTIONS} from './matematica/questions.js';
import {RAC_QUESTIONS} from './raciocinio/questions.js';
import {QUESTION_REVISIONS} from './question-versions.js';
export const QUESTIONS=Object.freeze([...MAT_QUESTIONS,...RAC_QUESTIONS]);
export const ACTIVE_QUESTIONS=Object.freeze(QUESTIONS.map(q=>{
 const revision=QUESTION_REVISIONS[q.id];
 return revision?Object.freeze({...q,...revision}):q;
}));
const archived = QUESTIONS.filter(q=>Object.hasOwn(QUESTION_REVISIONS,q.id));
export const ALL_QUESTION_VERSIONS=Object.freeze([...ACTIVE_QUESTIONS,...archived]);
const byId=new Map(ALL_QUESTION_VERSIONS.map(q=>[q.id,q]));
export const questionById=id=>byId.get(id)||null;
export const questionsForModule=id=>ACTIVE_QUESTIONS.filter(q=>q.moduleId===id);
export const allQuestionVersionsForModule=id=>ALL_QUESTION_VERSIONS.filter(q=>q.moduleId===id);
