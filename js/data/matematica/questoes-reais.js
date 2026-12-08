/** Registro REAL por lote, preservando os IDs. */
import {MAT_REAL_L01,MAT_REAL_L01_STUDY_ONLY} from "./questoes-reais-lote-01.js";
import {MAT_REAL_L03} from "./questoes-reais-lote-03.js";
import {MAT_REAL_L04} from "./questoes-reais-lote-04.js";
import {MAT_REAL_L05} from "./questoes-reais-lote-05.js";
import {MAT_REAL_L06} from "./questoes-reais-lote-06.js";
import {MAT_REAL_L07,MAT_REAL_L07_STUDY_ONLY} from "./questoes-reais-lote-07.js";
export const MAT_REAL_QUESTIONS=Object.freeze([...MAT_REAL_L01,...MAT_REAL_L03,...MAT_REAL_L04,...MAT_REAL_L05,...MAT_REAL_L06,...MAT_REAL_L07]);
export const MAT_REAL_STUDY_ONLY=Object.freeze([...MAT_REAL_L01_STUDY_ONLY,...MAT_REAL_L07_STUDY_ONLY]);
