/** F00 — contrato aditivo de questões reais; não altera autorais. */
import { getModuleById } from '../data/modules.js';
import { isQuestionContextAvailable } from './question-context.js';
import { validImagePath, questionImages } from './question-media.js';
export const isRealQuestion=q=>q?.tipo==='REAL'||q?.origem==='REAL';
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const types=['ce','classica','vf','vfseq','afirmacoes','combinacao','associacao','lacunas','caso','exceto'];
const status=['OFICIAL_DEFINITIVO','OFICIAL_PRELIMINAR','OFICIAL_STATUS_NAO_INFORMADO','SEM_GABARITO_DOCUMENTAL','DIVERGENCIA_OFICIAL'];
export function realQuestionErrors(q,{studyOnly=false}={}){
 const errors=[];
 const check=(ok,msg)=>{if(!ok)errors.push(msg);};
 if(!q||typeof q!=='object')return ['Questão inválida'];
 const m=getModuleById(q.moduleId);
 const id=/^Q-REAL-(MAT|RAC)-L\d{2,}-\d{4,}(?:-V\d+)?$/.exec(q.id||'');
 check(!!id&&id[1]===m?.area,'ID/área inválidos');
 check(q.tipo==='REAL'&&q.origem==='REAL','Origem REAL obrigatória');
 check(m?.subtopics.some(t=>t.id===q.subtopicId),'Subtópico inexistente');
 check(types.includes(q.type)&&['facil','media','dificil'].includes(q.difficulty),'Formato/dificuldade inválidos');
 check(['stem','topic','explanation','concept','trap','examTip','newExample','challenge','desafioResposta'].every(k=>nonempty(q[k])),'Campos pedagógicos incompletos');
 check(q.fonte&&typeof q.fonte==='object'&&!Array.isArray(q.fonte)&&Object.keys(q.fonte).length>0,'Fonte ausente');
 check(q.revisao&&typeof q.revisao==='object','Revisão ausente');
 check(isQuestionContextAvailable(q),'Contexto indisponível');
 const opts=Array.isArray(q.options)?q.options:[];
 const media=questionImages(q);
 check(opts.length>=2&&opts.length<=26&&opts.every((v,i)=>typeof v==='string'&&(v.trim()||media.some(x=>x?.optionIndex===i))),'Alternativas incompletas');
 check(Array.isArray(q.optionComments)&&q.optionComments.length===opts.length&&q.optionComments.every(nonempty),'Comentários incompletos');
 check(media.every(x=>x&&validImagePath(x.src)&&nonempty(x.alt)&&(x.optionIndex===undefined||(Number.isInteger(x.optionIndex)&&x.optionIndex>=0&&x.optionIndex<opts.length))),'Mídia inválida');
 if(q.type==='ce')check(opts.length===2&&opts[0]==='Certo'&&opts[1]==='Errado','Ordem C/E inválida');
 check(q.embaralharAlternativas===undefined||typeof q.embaralharAlternativas==='boolean','Embaralhamento inválido');
 const st=q.revisao?.status;
 const answer=q.answer;
 const properIndex=i=>Number.isInteger(i)&&i>=0&&i<opts.length;
 if(studyOnly){
  check(['ANULADA','DIVERGENCIA_PENDENTE','AMBIGUA'].includes(st)&&answer===null,'Estudo sem pontuação exige status neutro e answer null');
  check(nonempty(q.observacaoTecnicaGabarito),'Observação técnica obrigatória');
 }else{
  check(status.includes(st)&&properIndex(answer),'Gabarito ou status pontuável inválido');
  check(properIndex(q.revisao?.resolucaoIndex),'Resolução independente inválida');
  if(st==='SEM_GABARITO_DOCUMENTAL')check(q.revisao?.gabaritoOficial==null&&answer===q.revisao?.resolucaoIndex&&nonempty(q.observacaoTecnicaGabarito),'Gabarito técnico deve ser identificado');
  else {
   check(q.revisao?.gabaritoOficial===answer,'Índice oficial deve coincidir com answer');
   if(st==='OFICIAL_PRELIMINAR'||st==='OFICIAL_STATUS_NAO_INFORMADO')check(nonempty(q.observacaoTecnicaGabarito),'Gabarito preliminar ou de estágio não informado deve ser identificado');
   if(st==='DIVERGENCIA_OFICIAL')check(answer!==q.revisao?.resolucaoIndex&&nonempty(q.observacaoTecnicaGabarito),'Divergência deve ser explicada');
   else check(answer===q.revisao?.resolucaoIndex,'Divergência não sinalizada');
  }
 }
 return errors;
}
export function assertRealQuestion(q,options){
 const errors=realQuestionErrors(q,options);
 if(errors.length)throw new Error('REAL '+(q?.id||'?')+': '+errors.join('; '));
 return q;
}
