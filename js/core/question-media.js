/** PT-ESTUDO | Renderização opcional de imagens e observações técnicas.
 * Não modifica estado, progresso, ordem de alternativas ou gabarito.
 */
const safe = text => String(text ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const validPath = x => typeof x === 'string' && /^assets\/questoes-reais\/[a-z0-9\/_-]+\.(?:png|jpe?g|webp|gif)$/i.test(x) && !x.includes('..');

export function renderQuestionMedia(q,escapeHtml=safe) {
 const raw=Array.isArray(q?.imagens) ? q.imagens : q?.imagemQuestao ? [{src:q.imagemQuestao,alt:q.imagemAlt,obrigatoria:q.imagemObrigatoria}] : [];
 return raw.filter(x=>x&&validPath(x.src)).map(x=>{
   const src=escapeHtml(x.src),alt=escapeHtml(x.alt||'Imagem relacionada à questão'),legend=x.legenda?`<figcaption>${escapeHtml(x.legenda)}</figcaption>`:'';
   return `<figure class="question-media"><a href="${src}" target="_blank" rel="noopener noreferrer" title="Abrir imagem em tamanho completo"><img src="${src}" alt="${alt}" loading="lazy" decoding="async"></a>${legend}</figure>`;
 }).join('');
}

/** Única função usada nas correções; não deve ser invocada antes da resposta. */
export function renderTechnicalNote(q,escapeHtml=safe) {
 return q?.observacaoTecnicaGabarito ? `<aside class="question-technical-note"><h4>Observação técnica sobre o gabarito</h4><p>${escapeHtml(q.observacaoTecnicaGabarito)}</p></aside>` : '';
}
