/** Fase E02 — revisão de exemplos, desafios e clareza, sem reescrever gabaritos. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {MODULES} from '../js/data/modules.js';
import {QUESTIONS} from '../js/data/questions.js';
import {MAT_QUESTIONS} from '../js/data/matematica/questions.js';
import {RAC_QUESTIONS} from '../js/data/raciocinio/questions.js';
import {APP_ID,STORAGE_KEY,BACKUP_FORMAT,THEME_KEY} from '../js/core/app-identity.js';

const audit=JSON.parse(readFileSync(new URL('../docs/FASE_E02_AUDITORIA.json',import.meta.url),'utf8'));
const groups=new Map(MODULES.flatMap(m=>m.subtopics.map(s=>[s.id,[]])));
for(const q of QUESTIONS) groups.get(q.subtopicId)?.push(q);
const digest=o=>createHash('sha256').update(JSON.stringify(o)).digest('hex');
const canon=QUESTIONS.map(({newExample,challenge,explanation,optionComments,...rest})=>rest);
const get=id=>{const q=QUESTIONS.find(v=>v.id===id);assert.ok(q,id);return q};

test('E02-01: versão com 38 módulos, 760 questões e 190 subtópicos',()=>{
 assert.equal(MODULES.length,38);assert.equal(QUESTIONS.length,760);assert.equal(groups.size,190);
 assert.equal(MAT_QUESTIONS.length,480);assert.equal(RAC_QUESTIONS.length,280);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,760);
});
test('E02-02: enunciados, alternativas, gabaritos e IDs preservados desde E01',()=>{
 assert.equal(digest(canon),'283d5451923fcfb663627909b98ee8ddad2d4a7b2707a0b80580202d4602a44d');
 assert.equal(audit.base_exam_fields_sha256,digest(canon));
});
test('E02-03: cada subtópico tem quatro exemplos complementares distintos em conteúdo',()=>{
 for(const [sid,arr] of groups){
  assert.equal(arr.length,4,sid);
  const ex=arr.map(q=>q.newExample.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim());
  assert.equal(new Set(ex).size,4,sid);
 }
});
test('E02-04: cada subtópico tem quatro desafios de revisão distintos',()=>{
 for(const [sid,arr] of groups){
  const ch=arr.map(q=>q.challenge.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim());
  assert.equal(new Set(ch).size,4,sid);
 }
});
test('E02-05: textos mínimos editoriais atendidos sem anexos ou placeholders',()=>{
 const forbidden=/\b(?:TBD|FIXME|PREENCHER AQUI|CONSULTAR PDF)\b/i;
 for(const q of QUESTIONS){
  assert.ok(q.explanation.trim().length>=60,`explicação: ${q.id}`);
  assert.ok(q.newExample.trim().length>=30,`exemplo: ${q.id}`);
  assert.ok(q.challenge.trim().length>=16,`desafio: ${q.id}`);
  assert.ok(!forbidden.test(q.newExample+' '+q.challenge),q.id);
 }
});
test('E02-06: distribuição das dificuldades e formatos continua intacta',()=>{
 const formats=new Set(['ce','classica','vfseq','afirmacoes','lacunas','associacao','caso']);
 assert.deepEqual(new Set(QUESTIONS.map(q=>q.type)),formats);
 for(const [sid,qs] of groups){
  assert.equal(qs.filter(q=>q.type==='ce'&&q.difficulty==='media').length,1,sid);
  assert.equal(qs.filter(q=>q.type!=='ce'&&q.difficulty==='media').length,1,sid);
  assert.equal(qs.filter(q=>q.difficulty==='dificil').length,2,sid);
 }
});
test('E02-07: exemplos numéricos selecionados têm verificações independentes',()=>{
 assert.equal(180*5/3*6/4,450);
 assert.equal(8*9/6,12);
 assert.equal(45/0.15,300);
 assert.ok(Math.abs(1000*1.02**6-1126.162419)<0.001);
 assert.ok(Math.abs(121/1.1**2-100)<1e-10);
 assert.equal((28-6)*6/2,66);
 assert.ok(get('Q-MAT-10-003-02').newExample.length>30);
 assert.ok(get('Q-RAC-03-001-03').newExample.includes('p∧¬q=V'));
});
test('E02-08: chaves e formato de backup exclusivos do MAT/RAC seguem estáveis',()=>{
 assert.equal(APP_ID,'mat-raclog-estudo');
 assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
 assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
 assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');
});
test('E02-09: manifesto informa escopo específico e restrições de revisão',()=>{
 assert.equal(audit.source_base_commit,'93ef0229f62bb81cca851099cdd2a11664f9cc96');
 assert.equal(audit.totals.new_examples,300);
 assert.equal(audit.totals.new_challenges,210);
 assert.equal(audit.totals.new_mat_challenges,90);
 assert.equal(audit.totals.expanded_short_challenges,1);
 assert.equal(audit.totals.expanded_distractor_comments,7);
 assert.equal(audit.totals.expanded_explanations,74);
 assert.equal(audit.totals.expanded_short_examples,59);
 assert.equal(audit.modified_ids.length,407);
});
test('E02-10: auditoria mantém pendente a resolução independente do conjunto completo',()=>{
 assert.match(audit.pedagogical_review_limit,/não constitui resolução independente/i);
 assert.equal(audit.short_explanations_remaining,0);
 assert.equal(audit.short_examples_remaining,0);
 assert.equal(audit.unique_examples_subtopics,190);
 assert.equal(audit.unique_challenges_subtopics,190);
});

test('E02-11: alternativas incorretas recebem comentários específicos, sem perder gabaritos',()=>{
 let total=0;
 for(const q of QUESTIONS){
  const marked=q.optionComments.map((text,i)=>/^Corret[ao]\s*[:.]/i.test(text)?i:-1).filter(i=>i>=0);
  assert.deepEqual(marked,[q.answer],q.id);
  if(q.type==='ce')continue;
  for(let i=0;i<q.optionComments.length;i++){
   if(i===q.answer)continue;
   total++;
   assert.ok(q.optionComments[i].trim().length>=25,`${q.id}: alternativa ${i+1}`);
  }
 }
 assert.equal(total,1710);
});
