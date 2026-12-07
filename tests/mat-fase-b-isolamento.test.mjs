/** Testes isolados da Fase B — não dependem do navegador nem da conta Google. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { APP_ID, APP_NAME, STORAGE_KEY, BACKUP_FORMAT, THEME_KEY } from '../js/core/app-identity.js';
import { APP_ID as STATE_APP_ID, STATE_SCHEMA_VERSION, createInitialState } from '../js/core/state.js';
import { STORAGE_KEY as CORE_STORAGE_KEY, loadState, saveState } from '../js/core/storage.js';
import { inspectStoredProgress, validateStateForSaving } from '../js/core/storage-safety.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { BACKUP_FORMAT as CORE_BACKUP_FORMAT, validateProgressBackup } from '../js/core/progress-backup-validator.js';
import { prepareProgressRestore, restoreProgressBackup } from '../js/core/progress-restore.js';
import { RECOVERY_KEY, normalizeRecoveryInput } from '../js/core/progress-recovery-guard.js';
import { DRIVE_OAUTH_CONFIG } from '../js/config/google-drive-oauth.js';
import { buildDriveBackup, samePedagogicalProgress } from '../js/core/google-drive-backup.js';
import { CURRICULUM_READY } from '../js/core/curriculum-status.js';
import { executeProgressReset } from '../js/core/reset-progress.js';
import { runBackupIntegrityChecks } from '../js/core/backup-integrity-tests.js';

class TrackingStorage {
  constructor(seed = {}) { this.data = new Map(Object.entries(seed)); this.calls = []; }
  getItem(k) {this.calls.push(['get',k]);return this.data.has(k)?this.data.get(k):null;}
  setItem(k,v) {this.calls.push(['set',k]);this.data.set(k,String(v));}
  removeItem(k) {this.calls.push(['remove',k]);this.data.delete(k);}
  clear(){throw Error('clear() is prohibited in this test');}
  foreignSnapshot(){return Object.fromEntries([...this.data].filter(([k])=>!k.startsWith('matRaclogEstudo.')));}
}
const foreign = {
  'ptEstudo.v1.state': '{"appId":"pt-estudo","keep":"PT"}',
  'ptEstudo.ui.theme': 'dark',
  'admEstudo.v2.state': '{"appId":"adm-estudo","keep":"ADM"}',
  'infoEstudo.v1.state': '{"appId":"info-estudo","keep":"INF"}'
};
const makeBackup = (state, overrides={}) => ({
  format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),
  storageKey:STORAGE_KEY,schemaVersion:STATE_SCHEMA_VERSION,state,...overrides
});
const clone = x=>JSON.parse(JSON.stringify(x));

test('B01: identidade, armazenamento e Drive são exclusivos; OAuth reutilizado',()=>{
  assert.equal(APP_ID, 'mat-raclog-estudo');
  assert.equal(STATE_APP_ID,APP_ID);
  assert.equal(APP_NAME,'MAT-RACLOG-ESTUDO');
  assert.equal(CORE_STORAGE_KEY,STORAGE_KEY);
  assert.equal(CORE_BACKUP_FORMAT,BACKUP_FORMAT);
  assert.equal(STORAGE_KEY,'matRaclogEstudo.v1.state');
  assert.equal(THEME_KEY,'matRaclogEstudo.ui.theme');
  assert.equal(DRIVE_OAUTH_CONFIG.folderName,APP_NAME);
  assert.equal(DRIVE_OAUTH_CONFIG.fileName,APP_NAME+'-progresso.json');
  assert.equal(DRIVE_OAUTH_CONFIG.clientId,'790773011179-asqekk0d7v06vusutktnp8pvdonl06m4.apps.googleusercontent.com');
});

test('B02: novo aplicativo não lê nem escreve as chaves de outros aplicativos',()=>{
  const store = new TrackingStorage(foreign);
  const before = store.foreignSnapshot();
  globalThis.window = {localStorage:store,addEventListener(){}};
  const initial=loadState();
  assert.equal(initial.appId,APP_ID);
  const save=saveState(initial);
  assert.equal(save.ok,true,JSON.stringify(save));
  assert.deepEqual(store.foreignSnapshot(),before);
  assert.ok(store.calls.every(([,k])=>k===STORAGE_KEY),JSON.stringify(store.calls));
  assert.equal(inspectStoredProgress(store).code,'compatible');
});

test('B03: corrupção de chave própria não permite sobrescrever dado existente',()=>{
  const store = new TrackingStorage({...foreign,[STORAGE_KEY]:'{invalid'});
  const before=store.foreignSnapshot();
  assert.equal(inspectStoredProgress(store).code,'invalid-json');
  assert.deepEqual(store.foreignSnapshot(),before);
  assert.equal(validateStateForSaving(createInitialState()),true);
});

test('B04: filtros estruturados bloqueiam Português, Informática e Administração',()=>{
  const mutations = [
    s=>{s.progress.modules['POR-01']={started:true};},
    s=>{s.progress.modules['INF-26']={started:true};},
    s=>{s.progress.modules['ADM-01']={started:true};},
    s=>{s.progress.reviewQueue=[{moduleId:'RED-01'}];},
    s=>{s.progress.simulados={active:{ids:['Q-DA-17-001-01']}};},
    s=>{s.progress.questionHistory['Q-REAL-UFRJ-SELECON-2026-023']={lastAnswer:0};},
    s=>{s.progress.questionBank={filter:{moduleId:'POR-12'}};},
    s=>{s.progress.journey={events:[{id:'question:2026-12-03:Q-ADM-01-001-01'}]};},
    s=>{s.progress.lessons['POR-01-001']={completed:true};},
    s=>{s.navigation.selectedModuleId='INF-01';},
    s=>{s.progress.errors=[{questionId:'Q-POR-01-001-01'}];},
    s=>{s.progress.simulados={history:[{area:'RED'}]};},
  ];
  for(const mutate of mutations){const s=createInitialState();mutate(s);
    const outcome=inspectProgressIdentity(s);
    assert.equal(outcome.ok,false,JSON.stringify(s));
    assert.equal(validateStateForSaving(s),false,JSON.stringify(s));
    assert.equal(validateProgressBackup(makeBackup(s)).valid,false,JSON.stringify(s));
  }
  const legitimate=createInitialState();
  legitimate.progress.modules['MAT-01']={started:true};
  legitimate.progress.note='Exemplo: ADM-01 e POR-01 são códigos mencionados num texto livre.';
  assert.equal(inspectProgressIdentity(legitimate).ok,true);
  assert.equal(validateProgressBackup(makeBackup(legitimate)).valid,true);
});

test('B05: restaurar somente envelope do próprio aplicativo',async()=>{
  const current=createInitialState();current.progress.modules['MAT-01']={started:true};
  const wrongs=[
    {format:'pt-estudo-progress-backup'},
    {storageKey:'ptEstudo.v1.state'},
    {state:{...current,appId:'info-estudo'}},
    {state:{...current,appId:'pt-estudo'}},
    {state:{...current,appId:'adm-estudo'}}
  ];
  for(const change of wrongs){const wrong=makeBackup(current,change);
    assert.equal(validateProgressBackup(wrong).valid,false);
    const file=new File([JSON.stringify(wrong)],'outro-app.json',{type:'application/json'});
    const parsed=await prepareProgressRestore(file);
    assert.equal(parsed.ok,false);
  }
});

test('B06: restauração válida usa somente chave própria e cópia de recuperação própria',async()=>{
  const local=createInitialState();local.progress.modules['MAT-01']={percentage:22};
  const store=new TrackingStorage({...foreign});
  globalThis.window={localStorage:store,addEventListener(){}};
  loadState();
  assert.equal(saveState(local).ok,true);
  const target=clone(local);target.progress.modules['MAT-01'].percentage=85;
  const prepared=await prepareProgressRestore(new File([JSON.stringify(makeBackup(target))],'backup-mat.json',{type:'application/json'}));
  assert.equal(prepared.ok,true,JSON.stringify(prepared));
  const originalForeign=store.foreignSnapshot();
  const originalDoc=globalThis.document, originalTimer=globalThis.setTimeout;
  globalThis.document={body:{appendChild(){}},createElement(){return {click(){},remove(){}};}};
  globalThis.setTimeout=fn=>{fn();return 0;};
  const restored=restoreProgressBackup(prepared,true,store);
  globalThis.document=originalDoc;globalThis.setTimeout=originalTimer;
  assert.equal(restored.ok,true,JSON.stringify(restored));
  assert.equal(JSON.parse(store.getItem(STORAGE_KEY)).progress.modules['MAT-01'].percentage,85);
  assert.ok(store.getItem(RECOVERY_KEY));
  assert.deepEqual(store.foreignSnapshot(),originalForeign);
  assert.ok(store.calls.every(([,k])=>[STORAGE_KEY,RECOVERY_KEY].includes(k)),JSON.stringify(store.calls));
  assert.equal(executeProgressReset({scope:'modulo',moduleId:'POR-01',confirmed:true},store).ok,false);
});

test('B07: backup do Drive preserva identidade e recusa dados externos',()=>{
  const state=createInitialState();state.progress.modules['RAC-02']={started:true};
  const backup=buildDriveBackup(JSON.stringify(state));
  assert.equal(backup.payload.storageKey,STORAGE_KEY);
  assert.equal(backup.payload.format,BACKUP_FORMAT);
  assert.equal(backup.payload.state.appId,APP_ID);
  assert.equal(samePedagogicalProgress(backup.payload,clone(backup.payload)),true);
  assert.throws(()=>buildDriveBackup(JSON.stringify({...state,appId:'pt-estudo'})));
});

test('B08: somente catálogo MAT/RAC estruturalmente válido está disponível',async()=>{
  assert.equal(CURRICULUM_READY,true);
  const index=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const app=await readFile(new URL('../js/app.js',import.meta.url),'utf8');
  const theme=await readFile(new URL('../js/core/theme-toggle.js',import.meta.url),'utf8');
  assert.ok(index.includes("localStorage.getItem('matRaclogEstudo.ui.theme')"));
  assert.ok(theme.includes("'matRaclogEstudo.ui.theme'"));
  assert.ok(app.includes('if (!CURRICULUM_READY'));
  assert.ok(app.includes("!['configuracoes','sobre'].includes"));
  assert.ok(!index.includes('ptEstudo.v1.state'));
});

test('B09: teste de integridade próprio permanece válido',()=>{
  const storage=new TrackingStorage();
  const result=runBackupIntegrityChecks(storage);
  assert.equal(result.ok,true,JSON.stringify(result.checks.filter(c=>!c.pass)));
});

test('B10: backup cru de outro aplicativo é recusado',()=>{
  assert.equal(normalizeRecoveryInput({...createInitialState(),appId:'pt-estudo'}).ok,false);
  assert.equal(normalizeRecoveryInput({...createInitialState(),appId:'info-estudo'}).ok,false);
});

test('B11: inicialização mostra painel MAT/RAC sem acessar outras chaves',async()=>{
  const storage=new TrackingStorage({...foreign});
  const main={innerHTML:'',textContent:'',querySelector(){return null;},querySelectorAll(){return[];}};
  globalThis.window={localStorage:storage,addEventListener(){}};
  globalThis.document={title:'',getElementById:k=>k==='main'?main:null,
    addEventListener(){},querySelectorAll(){return[]},querySelector(){return null},documentElement:{dataset:{}}};
  globalThis.Element=class Element {};
  await import('../js/app.js');
  assert.match(document.title,/MAT-RACLOG-ESTUDO/);
  assert.match(main.innerHTML,/Seu painel de estudos/);
  assert.match(main.innerHTML,/38 módulos disponíveis/);
  assert.equal(document.documentElement.dataset.f22BackupControls,'ready');
  assert.ok(storage.calls.every(([,key])=>key===STORAGE_KEY),JSON.stringify(storage.calls));
});
