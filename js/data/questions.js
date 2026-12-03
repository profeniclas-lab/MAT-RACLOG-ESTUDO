/** Banco ativo exclusivo de MAT/RAC. Arquivos antigos de Português não são importados. */
import {MAT_QUESTIONS} from './matematica/questions.js';
import {RAC_QUESTIONS} from './raciocinio/questions.js';
export const QUESTIONS=Object.freeze([...MAT_QUESTIONS,...RAC_QUESTIONS]);
export const questionsForModule=id=>QUESTIONS.filter(q=>q.moduleId===id);
