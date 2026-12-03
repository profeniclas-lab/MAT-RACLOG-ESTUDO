/** Aulas MAT/RAC — subtópicos e contratos do motor preservados. */
import {MAT_LESSONS} from './matematica/lessons.js';
import {RAC_LESSONS} from './raciocinio/lessons.js';
export const LESSONS=Object.freeze({...MAT_LESSONS,...RAC_LESSONS});
export const getLesson=id=>LESSONS[id]||null;
