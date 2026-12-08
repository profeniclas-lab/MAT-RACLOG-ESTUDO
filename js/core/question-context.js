/** MAT-RACLOG-ESTUDO — texto-base por ID e blocos com elementos visuais na ordem original. */
import { getTextoBase } from '../data/textos-base.js';
import { renderQuestionMedia } from './question-media.js';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const validContextImage = path => typeof path === 'string' && /^assets\/questoes-(?:reais|autorais)\/[a-z0-9\/_-]+\.(png|jpe?g|webp|gif)$/i.test(path) && !path.includes('..');
const validSource = url => typeof url==='string' && /^https:\/\/[a-z0-9.-]+(?:\/[^\s\"'<>]*)?$/i.test(url);
const formatText = (v, fn) => fn(v).replace(/\r?\n/g, '<br>');
const rich = (b,fn) => Array.isArray(b?.segmentos) ? b.segmentos.map(part => {
  let value = formatText(part?.texto,fn);
  if(part?.negrito)value='<strong>'+value+'</strong>';
  if(part?.italico)value='<em>'+value+'</em>';
  if(part?.sublinhado)value='<u>'+value+'</u>';
  return value;
}).join('') : formatText(b?.texto,fn);
const line = (b,fn) => b?.linhaInicio==null ? '' : '<span class="question-context-line">Linha '+fn(b.linhaInicio)+'</span> ';
function renderBlock(b,fn){
 if(!b||typeof b!=='object')return '';
 if(b.tipo==='imagem')return renderQuestionMedia({imagens:[b]},fn);
 if(b.tipo==='titulo')return '<h4>'+rich(b,fn)+'</h4>';
 if(b.tipo==='subtitulo')return '<h5>'+rich(b,fn)+'</h5>';
 if(b.tipo==='citacao')return '<blockquote>'+line(b,fn)+rich(b,fn)+'</blockquote>';
 if(b.tipo==='nota')return '<p class="question-context-note">'+rich(b,fn)+'</p>';
 if(b.tipo==='tabela'){
  const head=(Array.isArray(b.cabecalho)?b.cabecalho:[]).map(x=>'<th scope="col">'+fn(x)+'</th>').join('');
  const rows=(Array.isArray(b.linhas)?b.linhas:[]).map(row=>'<tr>'+(Array.isArray(row)?row:[]).map(x=>'<td>'+fn(x)+'</td>').join('')+'</tr>').join('');
  return '<div class="question-context-table"><table>'+(head?'<thead><tr>'+head+'</tr></thead>':'')+'<tbody>'+rows+'</tbody></table></div>';
 }
 if(b.tipo==='paragrafo')return '<p>'+line(b,fn)+rich(b,fn)+'</p>';
 return '';
}
export function renderTextoBase(base,fn=esc){
 if(!base||typeof base!=='object')return '';
 const html=(Array.isArray(base.blocos)?base.blocos:[]).map(b=>renderBlock(b,fn)).join('');
 const title=base.titulo?'<h3>'+fn(base.titulo)+'</h3>':'';
 const meta=[base.autor,base.fonte,base.data].filter(Boolean).map(fn).join(' · ');
 const external = base.textoIntegralExterno===true;
 const sourceLink = validSource(base.fonteUrl) ? '<p class="question-context-external"><a href="'+fn(base.fonteUrl)+'" target="_blank" rel="noopener noreferrer">Abrir texto integral na fonte original</a></p>' : '';
 return '<section class="question-context" aria-label="Texto-base da questão"><details open><summary>'+(external?'Referências e material de apoio (texto integral externo)':'Consultar texto-base completo')+'</summary><div class="question-context-body">'+title+(meta?'<p class="question-context-meta">'+meta+'</p>':'')+sourceLink+html+'</div></details></section>';
}
export function renderQuestionContext(q,fn=esc){
 if(!q||typeof q!=='object')return '';
 const base=q.textoBaseId?getTextoBase(q.textoBaseId):null;
 if(q.textoBaseId&&!base)return '<p class="question-context-unavailable" role="alert">Texto-base indisponível. Questão pendente.</p>';
 if(base)return renderTextoBase(base,fn);
 if(typeof q.textoBase==='string'&&q.textoBase.trim())return renderTextoBase({titulo:'Texto de referência',blocos:[{tipo:'paragrafo',texto:q.textoBase}]},fn);
 return '';
}
/** Dados incompletos não entram em novas sessões. Arquivos locais serão validados em testes. */
export function isQuestionContextAvailable(q){
 if(!q||q.materialPendente===true)return false;
 if(q.textoBaseId&&!getTextoBase(q.textoBaseId))return false;
 const shared=q.textoBaseId?getTextoBase(q.textoBaseId):null;
 if(shared&&(q.tipo==='REAL'||q.origem==='REAL'||q.expansionLot)){
  if(shared.textoIntegralExterno===true||!Array.isArray(shared.blocos)||!shared.blocos.length)return false;
  if(shared.blocos.some(b=>!b||!['imagem','titulo','subtitulo','citacao','nota','tabela','paragrafo'].includes(b.tipo)
   ||(b.tipo==='imagem'&&(!validContextImage(b.src)||typeof b.alt!=='string'||!b.alt.trim()))
   ||(b.tipo==='tabela'&&(!Array.isArray(b.cabecalho)||!b.cabecalho.length||!Array.isArray(b.linhas)||!b.linhas.length||b.linhas.some(r=>!Array.isArray(r)||r.length!==b.cabecalho.length)))
   ||(!['imagem','tabela'].includes(b.tipo)&&!(typeof b.texto==='string'&&b.texto.trim())&&!(Array.isArray(b.segmentos)&&b.segmentos.length&&b.segmentos.every(s=>typeof s?.texto==='string')))))return false;
 }
 const media=Array.isArray(q.imagens)?q.imagens:q.imagemQuestao?[{src:q.imagemQuestao,obrigatoria:q.imagemObrigatoria}]:[];
 if(q.imagemObrigatoria&&!media.some(item=>validContextImage(item?.src)))return false;
 if(media.some(item=>item?.obrigatoria&&!validContextImage(item.src)))return false;
 const base=q.textoBaseId?getTextoBase(q.textoBaseId):null;
 if(base?.blocos?.some(b=>b?.tipo==='imagem'&&b?.obrigatoria&&!validContextImage(b.src)))return false;
 return true;
}
