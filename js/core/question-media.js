/** PT-ESTUDO | Renderização opcional de imagens e observações técnicas.
 * Não modifica estado, progresso, ordem de alternativas ou gabarito.
 */
const safe = text => String(text ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const validImagePath = x => typeof x === 'string' && /^assets\/questoes-(?:reais|autorais)\/[a-z0-9\/_-]+\.(?:png|jpe?g|webp|gif)$/i.test(x) && !x.includes('..');

export function questionImages(q) {
 return Array.isArray(q?.imagens) ? q.imagens : q?.imagemQuestao ? [{src:q.imagemQuestao,alt:q.imagemAlt,obrigatoria:q.imagemObrigatoria}] : [];
}

export function renderQuestionMedia(q,escapeHtml=safe) {
 return questionImages(q).filter(x=>x&&x.optionIndex===undefined&&validImagePath(x.src)).map(x=>{
   const src=escapeHtml(x.src),alt=escapeHtml(x.alt||'Imagem relacionada à questão'),legend=x.legenda?`<figcaption>${escapeHtml(x.legenda)}</figcaption>`:'';
   return `<figure class="question-media"><a href="${src}" target="_blank" rel="noopener noreferrer" title="Abrir imagem em tamanho completo"><img src="${src}" alt="${alt}" loading="lazy" decoding="async"></a>${legend}</figure>`;
 }).join('');
}

/** Única função usada nas correções; não deve ser invocada antes da resposta. */
export function renderTechnicalNote(q,escapeHtml=safe) {
 return q?.observacaoTecnicaGabarito ? `<aside class="question-technical-note"><h4>Observação técnica sobre o gabarito</h4><p>${escapeHtml(q.observacaoTecnicaGabarito)}</p></aside>` : '';
}

/** Imagem na opção acompanha o índice original. Sem links dentro de botões. */
export function renderOptionContent(q,index,escapeHtml=safe){
 const figures=questionImages(q).filter(x=>x?.optionIndex===index&&validImagePath(x.src)).map(x=>`<span class="question-option-media"><img src="${escapeHtml(x.src)}" alt="${escapeHtml(x.alt||'Imagem da alternativa')}" loading="lazy" decoding="async">${x.legenda?`<span class="question-option-caption">${escapeHtml(x.legenda)}</span>`:''}</span>`).join('');
 const label=escapeHtml(q.options[index]);
 return q.tipo==='REAL'||q.origem==='REAL'?`<span class="question-math-text">${label}</span>${figures}`:label+figures;
}
/** Links separados da escolha, para ampliar sem registrar resposta. */
export function renderOptionZoom(q,order,escapeHtml=safe){
 const links=order.flatMap((index,pos)=>questionImages(q).filter(x=>x?.optionIndex===index&&validImagePath(x.src)).map((x,i)=>`<a href="${escapeHtml(x.src)}" target="_blank" rel="noopener noreferrer">Ampliar imagem ${String.fromCharCode(65+pos)}${i?'-'+(i+1):''}</a>`));
 return links.length?`<div class="question-option-zoom" aria-label="Ampliação de imagens">${links.join('')}</div>`:'';
}
export function renderChallengeAnswer(q,escapeHtml=safe){
 return q?.desafioResposta?`<details class="question-challenge-answer"><summary>Conferir resposta do desafio</summary><p>${escapeHtml(q.desafioResposta)}</p></details>`:'';
}

/** Origem e dados documentais visíveis sem revelar gabarito. */
export function renderRealSource(q,escapeHtml=safe){
 if(q?.tipo!=='REAL'&&q?.origem!=='REAL')return '';
 const metadata=[q.banca,q.orgao,q.ano,q.prova,q.cargo,q.numeroQuestao!=null?'Questão '+q.numeroQuestao:null].filter(v=>v!=null&&v!=='').map(escapeHtml);
 return '<p class="question-source"><strong>Questão REAL</strong>'+ (metadata.length?' · '+metadata.join(' · '):'')+'</p>';
}
