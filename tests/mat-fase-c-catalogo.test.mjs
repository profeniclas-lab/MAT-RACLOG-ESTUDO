/** Fase C — validação do catálogo e das interfaces sem gravar progresso real. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {existsSync} from 'node:fs';
import {dirname, resolve, normalize} from 'node:path';
import {ALL_PLANNED_MODULES,AREAS,MODULES,PENDING_MODULES,validateCatalog,getModuleById,getPlannedModuleById,getSubtopicById} from '../js/data/modules.js';
import {MAT_MODULES} from '../js/data/matematica/modules.js';
import {RAC_MODULES} from '../js/data/raciocinio/modules.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {LESSONS,getLesson} from '../js/data/lessons.js';
import {DIAGNOSTICS,getDiagnosticCards} from '../js/data/diagnostics.js';
import {TEXTOS_BASE,getTextoBase} from '../js/data/textos-base.js';
import {renderQuestionContext,isQuestionContextAvailable} from '../js/core/question-context.js';
import {CATALOG_READY,CURRICULUM_READY,PUBLISHED_MODULE_COUNT,isPublishedModuleReady} from '../js/core/curriculum-status.js';
import {renderModules} from '../js/features/modules.js';
import {renderDashboard,dashboardSummary} from '../js/features/dashboard.js';
import {APP_ID,STORAGE_KEY,BACKUP_FORMAT,THEME_KEY} from '../js/core/app-identity.js';
import {createInitialState} from '../js/core/state.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateProgressBackup} from '../js/core/progress-backup-validator.js';

const dirnameHere=dirname(fileURLToPath(import.meta.url));
const root=resolve(dirnameHere,'..');
const content=async p=>readFile(resolve(root,p),'utf8');
const clone=x=>JSON.parse(JSON.stringify(x));
const makeBackup=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:3,state});

test('C01: catálogo contém 24 módulos MAT e 14 RAC, com 190 subtópicos',()=>{
  assert.deepEqual(AREAS,{MAT:'Matemática',RAC:'Raciocínio Lógico'});
  assert.equal(MAT_MODULES.length,24);
  assert.equal(RAC_MODULES.length,14);
  assert.equal(ALL_PLANNED_MODULES.length,38);
  assert.equal(ALL_PLANNED_MODULES.reduce((n,m)=>n+m.subtopics.length,0),190);
});

test('C02: somente módulos ainda não publicados; nunca entregar questões de PT',()=>{
  assert.equal(MODULES.length,0);
  assert.equal(PENDING_MODULES.length,38);
  assert.ok(ALL_PLANNED_MODULES.every(m=>m.status==='em_preparacao'));
  assert.equal(QUESTIONS.length,0);
  assert.equal(Object.keys(LESSONS).length,0);
  assert.equal(Object.keys(DIAGNOSTICS).length,0);
  assert.equal(Object.keys(TEXTOS_BASE).length,0);
  assert.deepEqual(questionsForModule('POR-01'),[]);
  assert.equal(getLesson('POR-01-001'),null);
});

test('C03: IDs, prioridade, subtópicos e dependências são consistentes',()=>{
  assert.deepEqual(validateCatalog(),[]);
  const allModuleIds=new Set(ALL_PLANNED_MODULES.map(m=>m.id));
  const allTopics=new Set();
  for(const m of ALL_PLANNED_MODULES){
    assert.match(m.id,/^(?:MAT|RAC)-\d{2}$/);
    assert.ok(['alta','media','baixa'].includes(m.priority));
    assert.ok(m.title&&m.objective);
    for(const pre of m.prerequisites)assert.ok(allModuleIds.has(pre));
    assert.ok(m.subtopics.length>=5);
    for(const t of m.subtopics){assert.match(t.id,new RegExp('^'+m.id+'-\\d{3}$'));assert.ok(!allTopics.has(t.id));allTopics.add(t.id);}
  }
});

test('C04: seleção do motor distingue planejados e publicados',()=>{
  assert.equal(getModuleById('MAT-01'),null);
  assert.equal(getModuleById('RAC-01'),null);
  assert.equal(getSubtopicById('MAT-01-001'),null);
  assert.equal(getPlannedModuleById('MAT-01')?.area,'MAT');
  assert.equal(getPlannedModuleById('RAC-14')?.area,'RAC');
  assert.equal(getPlannedModuleById('POR-01'),null);
});

test('C05: catálogo estruturado é permitido; material incompleto não é publicado',()=>{
  assert.equal(CATALOG_READY,true);
  assert.equal(CURRICULUM_READY,true);
  assert.equal(PUBLISHED_MODULE_COUNT,0);
  const candidate=clone(getPlannedModuleById('MAT-01'));
  candidate.status='disponivel';
  assert.equal(isPublishedModuleReady(candidate),false);
  assert.equal(getDiagnosticCards(candidate),null);
});

test('C06: tela Módulos lista toda a matriz e não inicia módulos pendentes',()=>{
  const root={innerHTML:''};
  renderModules(root,createInitialState());
  assert.match(root.innerHTML,/38 módulos planejados/);
  assert.match(root.innerHTML,/24\)/);
  assert.match(root.innerHTML,/14\)/);
  assert.match(root.innerHTML,/MAT-01/);
  assert.match(root.innerHTML,/RAC-14/);
  assert.match(root.innerHTML,/Em preparação/);
  assert.match(root.innerHTML,/Ver conteúdo planejado/);
  assert.doesNotMatch(root.innerHTML,/data-module-id=/);
  assert.doesNotMatch(root.innerHTML,/Português|Redação Oficial/);
});

test('C07: painel vazio orienta a consulta, sem simular estudo',()=>{
  const state=createInitialState(), root={innerHTML:'',querySelector(){return null;}};
  assert.equal(dashboardSummary(state).modules.length,0);
  renderDashboard(root,state);
  assert.match(root.innerHTML,/matriz curricular/);
  assert.match(root.innerHTML,/0<\/div>/);
});

test('C08: contexto de enunciados usa agregador MAT/RAC e preserva texto-base',()=>{
  assert.equal(getTextoBase('PT-LOTE-01'),null);
  assert.equal(isQuestionContextAvailable({id:'Q-MAT-01-001',textoBaseId:'MISSING'}),false);
  assert.match(renderQuestionContext({textoBase:'Texto auxiliar matemático'}),/Texto auxiliar matemático/);
});

test('C09: backup próprio MAT/RAC continua válido; PT é recusado',()=>{
  const s=createInitialState();
  s.progress.modules['MAT-01']={started:true};
  s.progress.modules['RAC-14']={started:true};
  assert.equal(inspectProgressIdentity(s).ok,true);
  assert.equal(validateProgressBackup(makeBackup(s)).valid,true);
  const foreign=clone(s);foreign.progress.modules['POR-01']={started:true};
  assert.equal(inspectProgressIdentity(foreign).ok,false);
  assert.equal(validateProgressBackup(makeBackup(foreign)).valid,false);
});

test('C10: appId, storage, backup e tema continuam idênticos à Fase B',()=>{
  assert.equal(APP_ID,'mat-raclog-estudo');
  assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
  assert.equal(BACKUP_FORMAT,'mat-raclog-estudo-progress-backup');
  assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');
});

test('C11: camada de dados ativa não importa os materiais de Português',async()=>{
  const imports=['js/data/modules.js','js/data/questions.js','js/data/lessons.js','js/data/diagnostics.js','js/data/textos-base.js','js/core/question-context.js','js/app.js'];
  for(const path of imports){
    const file=await content(path);
    assert.doesNotMatch(file,/(?:import|export)\s[^\n]*(?:from\s*)?['"][^'"]*(?:portugues|content\/)[^'"]*['"]/i,`Carga legada em ${path}`);
  }
  assert.doesNotMatch(await content('js/app.js'),/import\s*['"]\.\/data\/questions-f23/);
});

test('C12: todos os imports locais partindo do motor existem e não atingem arquivo PT',async()=>{
  const seen=new Set(), queue=['js/app.js','js/core/theme-toggle.js'];
  while(queue.length){
    const path=queue.pop();
    if(seen.has(path))continue;
    seen.add(path);
    assert.ok(existsSync(resolve(root,path)),`Arquivo ausente: ${path}`);
    assert.doesNotMatch(path,/^js\/data\/portugues\//);
    const source=await content(path);
    const regexp=/(?:^|\n)\s*(?:import\s+(?:[\s\S]*?\s+from\s+)?|export\s+[^\n]*?\s+from\s+)['"](\.[^'"]+)['"]/g;
    for(const match of source.matchAll(regexp)){
      const target=normalize(resolve(root,dirname(path),match[1]));
      const rel=target.slice(root.length+1).replaceAll('\\','/');
      assert.ok(target.startsWith(root+'/'),`Import fora do app: ${path} -> ${rel}`);
      assert.ok(existsSync(target),`Import não encontrado: ${path} -> ${rel}`);
      queue.push(rel);
    }
  }
  assert.ok(seen.size>55,`Poucos imports: ${seen.size}`);
});

test('C13: Banco, Simulados, Flashcards e Estatísticas renderizam catálogo vazio sem erros',async()=>{
  const {renderQuestionBank}=await import('../js/features/banco-questoes.js');
  const {renderSimulados}=await import('../js/features/simulados.js');
  const {renderFlashcards}=await import('../js/features/flashcards.js');
  const {renderStatistics}=await import('../js/features/estatisticas.js');
  const state=createInitialState();
  const root={innerHTML:'',querySelector(){return null;},querySelectorAll(){return[];}};
  for(const render of [renderQuestionBank,renderSimulados,renderFlashcards,renderStatistics]){
    assert.doesNotThrow(()=>render(root,state));
    assert.ok(root.innerHTML.length>150);
    assert.doesNotMatch(root.innerHTML,/POR-\d+|RED-\d+|Questões de Português/i);
  }
});
