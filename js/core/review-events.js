/** Fase 14, lote 2: registra eventos de questões na agenda unificada.
 * Não altera schema, não elimina histórico e não duplica entradas por ID.
 */
import { scheduleAdaptiveReview } from './adaptive-review.js';
import { refreshUnifiedReviewQueue } from './spaced-review.js';
const DAY = 86400000;
const obj = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
/** Banco de questões: agenda provisória sem autoavaliação (acerto: 7 dias; erro: 1 dia). */
export function recordBankReview(state, question, choice) {
  if (!state || !question || typeof question.id !== 'string' || !Number.isInteger(choice)) return false;
  if (!Array.isArray(question.options) || choice < 0 || choice >= question.options.length) return false;
  state.progress ??= {};
  const p = state.progress;
  const now = new Date();
  const correct = choice === question.answer;
  const adaptive = scheduleAdaptiveReview(state, 'question', question.id, correct ? 'acerto_banco' : 'erro_banco');
  const intervalDays = adaptive.intervalDays;
  const dueAt = new Date(now.getTime() + intervalDays * DAY).toISOString();
  const updatedAt = now.toISOString();
  const id = question.id;
  p.questionHistory = obj(p.questionHistory);
  p.reviewSchedule = obj(p.reviewSchedule);
  p.questionHistory[id] = {
    ...obj(p.questionHistory[id]), lastAnswer: choice, correct,
    assessment: correct ? 'acerto_banco' : 'erro_banco',
    reviewAt: dueAt, intervalDays, updatedAt
  };
  p.reviewSchedule[id] = {
    ...obj(p.reviewSchedule[id]), questionId: id,
    moduleId: question.moduleId || null,
    subtopicId: question.subtopicId || null,
    reason: correct ? 'acerto_banco' : 'erro_banco',
    correct, intervalDays, dueAt, updatedAt
  };
  if (!correct) {
    if (!Array.isArray(p.errors)) p.errors = [];
    if (!p.errors.some(e => e?.questionId === id)) {
      p.errors.push({questionId: id, moduleId: question.moduleId || null,
        subtopicId: question.subtopicId || null, createdAt: updatedAt});
    }
  }
  refreshUnifiedReviewQueue(state);
  return true;
}
/**
 * Substitui o agendamento provisório do Banco pela classificação do estudante.
 * Quando foi registrado nesta versão, o agendamento automático é recalculado a
 * partir do estado ANTERIOR à resposta: uma resposta = uma tentativa adaptativa.
 * Sessões legadas sem essa referência continuam compatíveis.
 */
export function assessBankReview(state, question, choice, reason, provisional) {
  if (!state?.progress || !question || !Number.isInteger(choice)) return null;
  const correct = choice === question.answer;
  const valid = correct ? ['seguro', 'duvida', 'chute']
    : ['desconhecimento', 'pegadinha', 'interpretacao', 'desatencao'];
  if (!valid.includes(reason)) return null;
  const p = state.progress, id = question.id, key = `question:${id}`;
  const current = p.adaptiveReview?.[key];
  const provisionalRating = correct ? 'acerto_banco' : 'erro_banco';
  const pendingIsCurrent = provisional && typeof provisional === 'object'
    && typeof provisional.provisionalAt === 'string'
    && current?.updatedAt === provisional.provisionalAt
    && current?.rating === provisionalRating;
  // Sessões iniciadas antes desta atualização não têm snapshot. Caso a
  // avaliação automática ainda seja a atual, recupera conservadoramente o
  // estado prévio para NÃO duplicar a contagem de tentativas antigas.
  const legacyProvisional = !provisional && current?.rating === provisionalRating
    && p.questionHistory?.[id]?.assessment === provisionalRating
    && p.questionHistory?.[id]?.lastAnswer === choice;
  if (pendingIsCurrent || legacyProvisional) {
    const events = p.errorAttemptHistory?.[key];
    if (Array.isArray(events) && events.at(-1)?.at === current.updatedAt)
      events.pop();
    if (pendingIsCurrent) {
      if (provisional.previousAdaptive && typeof provisional.previousAdaptive === 'object')
        p.adaptiveReview[key] = {...provisional.previousAdaptive};
      else delete p.adaptiveReview[key];
    } else {
      // Acertos provisórios aumentam a sequência; erros a zeram. A sequência
      // anterior a um erro legado não é recuperável: usa-se 0 conservadoramente.
      p.adaptiveReview[key] = {...current,
        attempts:Math.max(0,(Number(current.attempts)||1)-1),
        streak:correct?Math.max(0,(Number(current.streak)||0)-1):0,
        lapses:Math.max(0,(Number(current.lapses)||0)-(correct?0:1))};
    }
  }
  const adaptive = scheduleAdaptiveReview(state, 'question', id, reason);
  if (!adaptive) return null;
  p.questionHistory = obj(p.questionHistory);
  p.reviewSchedule = obj(p.reviewSchedule);
  const record = obj(p.questionHistory[id]);
  p.questionHistory[id] = {...record, lastAnswer:choice, correct,
    assessment:reason, reviewAt:adaptive.dueAt,
    intervalDays:adaptive.intervalDays, updatedAt:adaptive.updatedAt};
  p.reviewSchedule[id] = {...obj(p.reviewSchedule[id]), questionId:id,
    moduleId:question.moduleId || null, subtopicId:question.subtopicId || null,
    reason, correct, intervalDays:adaptive.intervalDays,
    dueAt:adaptive.dueAt, updatedAt:adaptive.updatedAt};
  refreshUnifiedReviewQueue(state);
  return adaptive;
}

/** Exercícios já registram agenda e histórico: apenas reconcilia o índice. */
export function syncExerciseReview(state) {
  refreshUnifiedReviewQueue(state);
  return true;
}
