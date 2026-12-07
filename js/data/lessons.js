/** Aulas MAT/RAC — subtópicos e contratos do motor preservados. */
import {MAT_LESSONS} from './matematica/lessons.js';
import {RAC_LESSONS} from './raciocinio/lessons.js';
import {LESSON_CORRECTIONS_E06} from './lesson-editorial-e06.js';
const original={...MAT_LESSONS,...RAC_LESSONS};
for(const id of Object.keys(LESSON_CORRECTIONS_E06))if(!original[id])throw new Error('Aula inválida: '+id);
export const LESSONS=Object.freeze(Object.fromEntries(Object.entries(original).map(([id,lesson])=>[id,LESSON_CORRECTIONS_E06[id]?Object.freeze({...lesson,...LESSON_CORRECTIONS_E06[id]}):lesson])));
export const getLesson=id=>LESSONS[id]||null;
