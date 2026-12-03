/** Etapa A: apenas dados simulados em memória; não lê localStorage do usuário. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES } from '../js/data/modules.js';
import { PT_REAL_LOTE_01_QUESTIONS } from '../js/data/portugues/questoes-reais-lote-01.js';
import { getTextoBase } from '../js/data/portugues/textos-base.js';
import { questionsForModule } from '../js/data/questions.js';
import { renderTextoBase, renderQuestionContext, isQuestionContextAvailable } from '../js/core/question-context.js';
import { renderQuestionMedia, renderTechnicalNote } from '../js/core/question-media.js';
import { createInitialState } from '../js/core/state.js';
import { startBankSession, answerBankQuestion, assessBankQuestion, nextBankQuestion, updateBankFilter, renderQuestionBank } from '../js/features/banco-questoes.js';
import { exercisePool } from '../js/features/exercises.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';

test('reserva lotes vazios e preserva o catálogo de 27 módulos',()=>{
 assert.equal(MODULES.length,27);
 assert.equal(PT_REAL_LOTE_01_QUESTIONS.length,0);
 assert.equal(getTextoBase('TXT-REAL-LOTE01-001'),null);
});
test('blocos de texto mantêm imagens e não interpretam HTML do arquivo TXT',()=>{
 const html=renderTextoBase({titulo:'Texto I',autor:'Autoria fictícia',blocos:[
  {tipo:'paragrafo',linhaInicio:1,segmentos:[{texto:'Leia '},{texto:'com atenção',negrito:true}]},
  {tipo:'imagem',src:'assets/questoes-reais/lote-01/exemplo.png',alt:'Ilustração de teste'},
  {tipo:'tabela',cabecalho:['Tema'],linhas:[['Conteúdo']]}]});
 assert.match(html,/Consultar texto-base completo/);
 assert.match(html,/<strong>com atenção<\/strong>/);
 assert.match(html,/exemplo.png/);
 assert.match(html,/<table>/);
 assert.doesNotMatch(renderTextoBase({blocos:[{tipo:'paragrafo',texto:'<script>não executar</script>'}]}),/<script>/);
});
test('questões sem material obrigatório não entram no sorteio',()=>{
 const q={textoBaseId:'TXT-AUSENTE'};
 assert.equal(isQuestionContextAvailable(q),false);
 assert.match(renderQuestionContext(q),/indisponível/);
 assert.equal(isQuestionContextAvailable({imagemObrigatoria:true}),false);
 assert.equal(isQuestionContextAvailable({imagemObrigatoria:true,imagens:[{src:'assets/questoes-reais/lote-01/figura.png',obrigatoria:true}]}),true);
 assert.equal(renderQuestionMedia({imagens:[{src:'https://terceiro.org/imagem.png'}]}),'');
 assert.match(renderTechnicalNote({observacaoTecnicaGabarito:'Não oficial'}),/Não oficial/);
});
test('filtros, nova autoavaliação, não duplicação e sessão legada',()=>{
 const s=createInitialState(),m=MODULES[0];
 assert.equal(updateBankFilter(s,'area',m.area),true);
 assert.equal(updateBankFilter(s,'moduleId',m.id),true);
 assert.equal(updateBankFilter(s,'subtopicId',m.subtopics[0].id),true);
 assert.equal(updateBankFilter(s,'origem','real'),true);
 const html={innerHTML:''};renderQuestionBank(html,s);
 assert.match(html.innerHTML,/Subtópico/);
 assert.match(html.innerHTML,/Origem das questões/);
 assert.equal(startBankSession(s),false); // lote real ainda vazio
 assert.equal(updateBankFilter(s,'origem','autoral'),true);
 assert.equal(updateBankFilter(s,'subtopicId','todos'),true);
 assert.equal(startBankSession(s),true);
 const sess=s.progress.questionBank.session;
 assert.equal(sess.assessmentRequired,true);
 const q=questionsForModule(m.id).find(q=>q.id===sess.ids[0]);
 assert.ok(q);
 assert.equal(answerBankQuestion(s,q.id,q.answer),true);
 assert.equal(nextBankQuestion(s),false);
 const before=s.progress.adaptiveReview['question:'+q.id].attempts;
 assert.equal(assessBankQuestion(s,q.id,'seguro'),true);
 assert.equal(s.progress.adaptiveReview['question:'+q.id].attempts,before);
 assert.equal(nextBankQuestion(s),true);
 assert.ok(validateStateForSaving(s));
 assert.ok(exercisePool(m.id).every(q=>q.tipo!=='REAL'&&q.origem!=='REAL'));
 const old=createInitialState(),qs=questionsForModule(m.id);
 old.progress.questionBank={filter:{area:m.area,moduleId:m.id,difficulty:'todas',situation:'todas',limit:'10'},
  session:{ids:[qs[0].id,qs[1].id],cursor:0,answers:{[qs[0].id]:qs[0].answer},orders:{}}};
 assert.equal(nextBankQuestion(old),true);
});
