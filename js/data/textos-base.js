/** Textos, tabelas ou contextos compartilhados por questões MAT/RAC. */
import {MAT_TEXTOS_BASE} from './matematica/textos-base.js';
import {RAC_TEXTOS_BASE} from './raciocinio/textos-base.js';
for(const id of Object.keys(MAT_TEXTOS_BASE))if(Object.hasOwn(RAC_TEXTOS_BASE,id))throw new Error('Texto-base duplicado: '+id);
export const TEXTOS_BASE=Object.freeze({...MAT_TEXTOS_BASE,...RAC_TEXTOS_BASE});
export const getTextoBase=id=>typeof id==='string'&&Object.hasOwn(TEXTOS_BASE,id)?TEXTOS_BASE[id]:null;
