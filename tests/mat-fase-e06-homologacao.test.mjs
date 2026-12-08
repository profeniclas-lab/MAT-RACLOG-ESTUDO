import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState} from '../js/core/state.js';
import {STORAGE_KEY} from '../js/core/storage.js';
import {establishProgressBaseline} from '../js/core/progress-conflict-guard.js';
import {RECOVERY_KEY} from '../js/core/progress-recovery-guard.js';
import {runIntegrationReport} from '../js/core/integration-report.js';
import {renderRecoveryManager} from '../js/core/recovery-manager.js';
import {settingsPageChecks} from '../js/features/settings.js';
import {renderDashboard,dashboardLayoutChecks} from '../js/features/dashboard.js';
import {buildDriveBackup,installDriveBackupUI} from '../js/core/google-drive-backup.js';
import {BASE_AUTHORIAL_QUESTIONS as ACTIVE_AUTHORIAL_QUESTIONS,QUESTIONS,BASE_AUTHORIAL_VERSIONS as ALL_AUTHORIAL_VERSIONS} from '../js/data/questions.js';
import {QUESTION_COMMENTS_E06} from '../js/data/question-editorial-e06.js';
import {LESSONS} from '../js/data/lessons.js';
const storage=initial=>{
 const data=new Map(Object.entries(initial));return {getItem:k=>data.has(k)?data.get(k):null,setItem(k,v){data.set(k,String(v))},removeItem(k){data.delete(k)}};
};
test('E06: cinco suítes internas passam sem escrita no armazenamento observado',()=>{
 const raw=JSON.stringify(createInitialState());
 globalThis.window={localStorage:{getItem:k=>k===STORAGE_KEY?raw:null,setItem(){throw Error('escrita inesperada')},removeItem(){throw Error('remoção inesperada')}}};
 const r=runIntegrationReport();assert.deepEqual(r.summary,{ok:5,failed:0,pending:0},JSON.stringify(r.suites.filter(s=>s.status!=='OK')));
 assert.equal(r.homologated,false);
});
test('E06: seção de recuperação tem estado explícito e controles apenas quando disponíveis',()=>{
 globalThis.window={localStorage:storage({})};const empty=renderRecoveryManager();
 assert.match(empty,/data-recovery-state="empty"/);assert.doesNotMatch(empty,/data-recovery-export/);
 window.localStorage.setItem(RECOVERY_KEY,JSON.stringify(createInitialState()));const present=renderRecoveryManager();
 assert.match(present,/data-recovery-state="present"/);assert.match(present,/data-recovery-export/);assert.match(present,/data-recovery-release/);
 window.localStorage={getItem(){throw Error('falha')}};
 assert.match(renderRecoveryManager(),/data-recovery-state="inaccessible"/);
});
test('E06: estrutura distingue ausência normal de cópia de erro ou controles ausentes',()=>{
 globalThis.document={documentElement:{dataset:{f22BackupControls:'ready'}},querySelector:()=>({})};
 const check=(state,controls)=>{
  const root={querySelector(sel){
   if(sel.startsWith('#settings-recovery[data-recovery-state='))return sel.includes('"'+state+'"')?{}:null;
   if(sel.includes('[data-recovery-export]')||sel.includes('[data-recovery-release]'))return controls?{}:null;
   return {};
  }};
  return settingsPageChecks(root).checks.find(c=>c.name.includes('recuperação')).passed;
 };
 assert.equal(check('empty',false),true);assert.equal(check('present',true),true);
 assert.equal(check('present',false),false);assert.equal(check('empty',true),false);assert.equal(check('inaccessible',true),false);
});
test('E06: Dashboard mantém quatro indicadores e oferece atalho real para Configurações',()=>{
 // Mock mínimo de consulta de elementos; valida o HTML gerado, não a renderização visual.
 const root={innerHTML:'',querySelector(s){if(s.startsWith('#')&&!s.includes(','))return this.innerHTML.includes('id="'+s.slice(1)+'"')?{addEventListener(){}}:null;
  if(s.startsWith('[data-nav='))return this.innerHTML.includes(s.slice(1,-1))?{}:null;return null;},
  querySelectorAll(s){return [...this.innerHTML.matchAll(/data-dashboard-summary-card="1"/g)];}};
 renderDashboard(root,createInitialState());assert.match(root.innerHTML,/38 módulos disponíveis/);
 assert.equal(dashboardLayoutChecks(root).ok,true);
 assert.match(root.innerHTML,/data-nav="configuracoes"/);
});
test('E06: 760 ativas, 813 IDs e feedback corrigido sem mudança avaliativa',()=>{
 assert.equal(ACTIVE_AUTHORIAL_QUESTIONS.length,760);assert.equal(ALL_AUTHORIAL_VERSIONS.length,813);
 for(const [id,changes] of Object.entries(QUESTION_COMMENTS_E06)){
  const a=ACTIVE_AUTHORIAL_QUESTIONS.find(q=>q.id===id),o=QUESTIONS.find(q=>q.id===id);
  for(const field of ['id','stem','options','answer','difficulty','type','explanation'])assert.deepEqual(a[field],o[field]);
  for(const [i,c] of Object.entries(changes))assert.equal(a.optionComments[i],c);
 }
});
test('E06: 190 aulas e correções geométricas e lógicas',()=>{
 assert.equal(Object.keys(LESSONS).length,190);
 assert.match(LESSONS['MAT-19-002'].example,/isósceles/);assert.doesNotMatch(LESSONS['MAT-19-002'].example,/5, 5 e 6/);
 assert.equal((180-80)/2,50);assert.equal(180-38,142);
 assert.match(LESSONS['MAT-19-001'].reviewQuestion,/ângulo interno/);
 assert.match(LESSONS['RAC-09-003'].example,/norte no sentido \+y/);
 assert.match(LESSONS['RAC-14-003'].reviewQuestion,/norte no sentido \+y/);
 assert.match(LESSONS['RAC-04-001'].example,/F,V,V,V/);
 const vals=[[true,true],[true,false],[false,true],[false,false]];
 assert.deepEqual(vals.map(([p,q])=>!(p&&q)),vals.map(([p,q])=>!p||!q));
});
test('E06: Drive simulado — autorização, criação, verificação, não reenvio, bloqueio e desconexão',async()=>{
 const initial=createInitialState(),local=storage({[STORAGE_KEY]:JSON.stringify(initial)});
 let calls=[],folder=null,remote=null,archives=0,answers=[],rejected=false;
 const nodes=Object.fromEntries(['connect','save','restore','disconnect','status'].map(k=>[k,{disabled:true,textContent:'',addEventListener(_,fn){this.click=fn}}]));
 const panel={isConnected:true,querySelector(s){return nodes[s.includes('status')?'status':s.match(/data-drive-(\w+)/)[1]]}};
 const root={querySelector:()=>panel};
 const realFetch=globalThis.fetch;
 globalThis.window={localStorage:local,confirm:()=>answers.shift()??false,google:{accounts:{oauth2:{
  initTokenClient:cfg=>({requestAccessToken(){assert.equal(cfg.scope,'https://www.googleapis.com/auth/drive.file');cfg.callback({access_token:'mock-only',expires_in:3600})}}),
  revoke:()=>{rejected=true}
 }}}};
 const json=d=>new Response(JSON.stringify(d),{headers:{'Content-Type':'application/json'}});
 globalThis.fetch=async(url,opts)=>{
  const u=new URL(url);assert.equal(u.hostname,'www.googleapis.com');assert.equal(opts.headers.Authorization,'Bearer mock-only');
  calls.push([opts.method,u.pathname,u.search]);
  if(u.searchParams.has('q'))return json({files:u.searchParams.get('q').includes('application/vnd.google-apps.folder')?(folder?[folder]:[]):(remote?[remote.meta]:[])});
  if(opts.method==='POST'&&u.pathname==='/drive/v3/files'){folder={id:'folder',name:'MAT-RACLOG-ESTUDO'};return json(folder)}
  if(opts.method==='POST'&&u.pathname==='/upload/drive/v3/files'){
   const body=await opts.body.text(),raw=body.split('Content-Type: application/json; charset=UTF-8\r\n\r\n')[2].split('\r\n--')[0];
   remote={meta:{id:'file',version:'1',size:String(raw.length)},raw};return json(remote.meta);
  }
  if(u.searchParams.get('alt')==='media')return new Response(remote.raw);
  if(u.pathname.endsWith('/copy')){archives++;return json({id:'archive'})}
  if(opts.method==='PATCH'){remote.raw=opts.body;remote.meta.version='2';return json(remote.meta)}
  if(u.pathname.endsWith('/file'))return json(remote.meta);
  throw Error('Unexpected mock request: '+url);
 };
 try{
  installDriveBackupUI(root);assert.equal(nodes.save.disabled,true);nodes.connect.click();
  assert.equal(nodes.save.disabled,false);answers=[true];await nodes.save.click();
  assert.match(nodes.status.textContent,/Primeiro backup salvo/);assert.equal(JSON.parse(remote.raw).storageKey,STORAGE_KEY);
  const prev=calls.length;await nodes.save.click();assert.match(nodes.status.textContent,/já está salvo/);
  assert.ok(calls.slice(prev).every(c=>c[0]==='GET'));
  initial.progress.modules['MAT-01']={started:true};local.setItem(STORAGE_KEY,JSON.stringify(initial));
  answers=[false];await nodes.save.click();assert.match(nodes.status.textContent,/cancelado/);assert.equal(archives,0);
  answers=[true,true];await nodes.save.click();assert.match(nodes.status.textContent,/atualizado e verificado/);assert.equal(archives,1);
  const raw=local.getItem(STORAGE_KEY);remote.raw=JSON.stringify({...buildDriveBackup(raw).payload,format:'adm-estudo-progress-backup'});
  await nodes.restore.click();assert.match(nodes.status.textContent,/outro aplicativo ou é incompatível/);assert.equal(local.getItem(STORAGE_KEY),raw);
  // Restauração legítima: cancelar preserva o estado; confirmar numa instalação vazia
  // usa somente armazenamento em memória e não aciona download de dados reais.
  remote.raw=buildDriveBackup(raw).serialized;
  answers=[false];await nodes.restore.click();assert.match(nodes.status.textContent,/cancelada/);assert.equal(local.getItem(STORAGE_KEY),raw);
  local.removeItem(STORAGE_KEY);establishProgressBaseline(null);
  let reloaded=0;window.alert=()=>{};window.location={reload(){reloaded++}};
  answers=[true,true];await nodes.restore.click();assert.match(nodes.status.textContent,/Progresso restaurado/);
  assert.deepEqual(JSON.parse(local.getItem(STORAGE_KEY)),JSON.parse(raw));assert.equal(reloaded,1);
  nodes.disconnect.click();assert.equal(rejected,true);assert.equal(nodes.save.disabled,true);
 }finally{globalThis.fetch=realFetch;}
});
