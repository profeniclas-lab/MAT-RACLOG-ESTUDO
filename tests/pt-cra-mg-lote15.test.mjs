/** Teste da integração de 10 questões FUMARC CRA-MG/2026. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PT_REAL_LOTE_15_CRA_MG_QUESTIONS as LOT } from '../js/data/portugues/questoes-reais-lote-15-cra-mg.js';
import { PT_TEXTOS_LOTE_15_CRA_MG as TXT } from '../js/data/portugues/textos-base-lote-15-cra-mg.js';
const official='BCDAABABAA';
const content=readFileSync(new URL('../js/data/questions.js',import.meta.url),'utf8');
const context=readFileSync(new URL('../js/data/portugues/textos-base.js',import.meta.url),'utf8');
test('10 questões de 4 alternativas, IDs únicos e gabaritos documentais',()=>{
 assert.equal(LOT.length,10);
 assert.equal(new Set(LOT.map(q=>q.id)).size,10);
 for(let i=0;i<LOT.length;i++){
  const q=LOT[i]; const number=i+1;
  assert.equal(q.id,`Q-REAL-CRA-MG-2026-${String(number).padStart(3,'0')}`);
  assert.equal(q.numeroQuestao,number);
  assert.equal(q.options.length,4);
  assert.equal(q.optionComments.length,4);
  assert.equal('ABCD'[q.answer],official[i]);
  assert.equal(q.revisao.gabaritoDocumental,official[i]);
  assert.equal(q.revisao.situacaoGabarito,'oficial_sem_classificacao_de_etapa');
  assert.ok(q.stem.length>15);
  assert.ok(q.optionComments[q.answer].startsWith('Correta'));
  assert.ok(q.optionComments.every((x,j)=>j===q.answer||x.startsWith('Incorreta')));
  assert.ok(q.explanation&&q.examTip&&q.challenge&&q.newExample&&q.concept&&q.trap);
 }
});
test('disciplinas: 8 Português e 2 Redação Oficial; demais disciplinas não entram',()=>{
 assert.deepEqual(LOT.filter(q=>q.moduleId.startsWith('POR-')).map(q=>q.numeroQuestao),[1,2,3,4,5,6,7,8]);
 assert.deepEqual(LOT.filter(q=>q.moduleId.startsWith('RED-')).map(q=>q.numeroQuestao),[9,10]);
 assert.ok(LOT.every(q=>q.tipo==='REAL'&&q.origem==='REAL'));
});
test('1 texto-base compartilhado e não duplicado; leitura na fonte original',()=>{
 assert.deepEqual(Object.keys(TXT),['TXT-REAL-CRA-MG-2026-ARTIGO']);
 assert.ok(LOT.slice(0,8).every(q=>q.textoBaseId==='TXT-REAL-CRA-MG-2026-ARTIGO'));
 assert.ok(LOT.slice(8).every(q=>!q.textoBaseId));
 assert.equal(TXT[LOT[0].textoBaseId].textoIntegralExterno,true);
 assert.ok(TXT[LOT[0].textoBaseId].fonteUrl.startsWith('https://veja.abril.com.br/'));
});
test('observações técnicas só podem aparecer na tela de correção',()=>{
 for(const q of LOT.filter(q=>q.observacaoTecnicaGabarito)){
  assert.ok(!q.stem.includes(q.observacaoTecnicaGabarito));
  assert.ok(q.options.every(s=>!s.includes(q.observacaoTecnicaGabarito)));
 }
 assert.ok(LOT[4].observacaoTecnicaGabarito.includes('coletividade'));
});
test('índices preservam todas as referências dos lotes 8 a 14 e acrescentam 15',()=>{
 for(const ident of ['PT_REAL_LOTE_08_QUESTIONS','PT_REAL_LOTE_08_IFES_QUESTIONS','PT_REAL_LOTE_09_PROCON_QUESTIONS','PT_REAL_LOTE_10_CRMV_RN_QUESTIONS','PT_REAL_LOTE_10_UFRJ_QUESTIONS','PT_REAL_LOTE_11_UFSC_QUESTIONS','PT_REAL_LOTE_12_IFC_QUESTIONS','PT_REAL_LOTE_12_CRT_RS_QUESTIONS','PT_REAL_LOTE_13_CEFET_MG_QUESTIONS','PT_REAL_LOTE_14_UFAM_QUESTIONS','PT_REAL_LOTE_15_CRA_MG_QUESTIONS']) {
  assert.ok(content.includes('...'+ident),ident);
 }
 assert.match(context,/\.\.\.PT_TEXTOS_LOTE_15_CRA_MG/);
 assert.match(context,/\.\.\.PT_TEXTOS_LOTE_14_UFAM/);
});
const full=existsSync(new URL('../js/data/portugues/por-01-questions.js',import.meta.url));
test('integração com motor, currículo e dados existentes (110+ questões)',{skip:!full},async()=>{
 const [{QUESTIONS},{MODULES},{getTextoBase},{isQuestionContextAvailable,renderQuestionContext}]=await Promise.all([
  import('../js/data/questions.js'),import('../js/data/modules.js'),import('../js/data/portugues/textos-base.js'),import('../js/core/question-context.js')
 ]);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length,'IDs globalmente únicos');
 for(const q of LOT){
  assert.equal(QUESTIONS.filter(v=>v.id===q.id).length,1);
  const mod=MODULES.find(m=>m.id===q.moduleId);assert.ok(mod,q.id);
  assert.ok(mod.subtopics.some(t=>t.id===q.subtopicId),q.id+' subtema');
  assert.equal(isQuestionContextAvailable(q),true);
  if(q.textoBaseId){assert.ok(getTextoBase(q.textoBaseId));assert.match(renderQuestionContext(q),/Abrir texto integral na fonte original/)}
 }
 const previous=QUESTIONS.filter(q=>q.tipo==='REAL'&&!(q.id.startsWith('Q-REAL-CRA-MG-2026-')));
 assert.ok(previous.length>=120,'Pelo menos 120 questões anteriores ao CRA-MG devem permanecer disponíveis');
 assert.ok(QUESTIONS.filter(q=>q.tipo==='REAL').length>=130);
});
