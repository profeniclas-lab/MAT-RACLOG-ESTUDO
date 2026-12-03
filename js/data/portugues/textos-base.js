import { PT_TEXTOS_LOTE_19_UFT } from './textos-base-lote-19-uft.js';
import { PT_TEXTOS_LOTE_18_FAFIPA } from './textos-base-lote-18-fafipa.js';
import { PT_TEXTOS_LOTE_17_UNIFAE } from './textos-base-lote-17-unifae.js';
import { PT_TEXTOS_LOTE_15_CRA_MG } from './textos-base-lote-15-cra-mg.js';
import { PT_TEXTOS_LOTE_14_UFAM } from './textos-base-lote-14-ufam.js';
import { PT_TEXTOS_LOTE_12_IFC_CRT } from './textos-base-lote-12-ifc-crt.js';
import { PT_TEXTOS_LOTE_13_CEFET_MG } from './textos-base-lote-13-cefet-mg.js';
import { PT_TEXTOS_LOTE_11_UFSC } from './textos-base-lote-11-ufsc.js';
import { PT_TEXTOS_LOTE_08 } from './textos-base-lote-08.js';
import { PT_TEXTOS_LOTE_08_IFES } from './textos-base-lote-08-ifes.js';
import { PT_TEXTOS_LOTE_09_PROCON } from './textos-base-lote-09-procon.js';
import { PT_TEXTOS_LOTE_10_CRMV_RN } from './textos-base-lote-10-crmv-rn.js';
import { PT_TEXTOS_LOTE_01 } from './textos-base-lote-01.js';
/** Um texto por ID; questões e simulados recuperam o mesmo registro. */
export const PT_TEXTOS_BASE = Object.freeze({...PT_TEXTOS_LOTE_01,...PT_TEXTOS_LOTE_08,...PT_TEXTOS_LOTE_08_IFES,...PT_TEXTOS_LOTE_09_PROCON,...PT_TEXTOS_LOTE_10_CRMV_RN,...PT_TEXTOS_LOTE_11_UFSC,...PT_TEXTOS_LOTE_12_IFC_CRT,...PT_TEXTOS_LOTE_13_CEFET_MG,...PT_TEXTOS_LOTE_14_UFAM,...PT_TEXTOS_LOTE_15_CRA_MG,...PT_TEXTOS_LOTE_17_UNIFAE,...PT_TEXTOS_LOTE_18_FAFIPA,...PT_TEXTOS_LOTE_19_UFT});
export const getTextoBase = id => typeof id==='string' && Object.hasOwn(PT_TEXTOS_BASE,id) ? PT_TEXTOS_BASE[id] : null;
