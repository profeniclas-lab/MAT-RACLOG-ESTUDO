/**
 * Proteção transitória da Fase B: não permitir ativação parcial do catálogo
 * herdado de Português. A Fase C substituirá o catálogo por MAT/RAC.
 */
import { ALL_PLANNED_MODULES, MODULES } from '../data/modules.js';
const ownsCurriculum = m => /^(?:MAT|RAC)-\d+$/.test(m?.id) &&
  ['MAT', 'RAC'].includes(m?.area) &&
  Array.isArray(m?.subtopics) && m.subtopics.length > 0 &&
  m.subtopics.every(t => typeof t?.id === 'string' && t.id.startsWith(m.id+'-')) &&
  (m.prerequisites || []).every(id => /^(?:MAT|RAC)-\d+$/.test(id));
export const CURRICULUM_READY = ALL_PLANNED_MODULES.length > 0 &&
  MODULES.length > 0 && ALL_PLANNED_MODULES.every(ownsCurriculum);
