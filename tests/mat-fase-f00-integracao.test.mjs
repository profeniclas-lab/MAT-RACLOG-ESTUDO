import test from 'node:test';
import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,rmSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
test('F00: catálogo sintético em cópia isolada, incluindo regressão das fases anteriores',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mat-f00-'));
 try{
  const base=fileURLToPath(new URL('../',import.meta.url));
  for(const name of ['js','tests','docs','css','index.html','style.css','app.js'])cpSync(join(base,name),join(dir,name),{recursive:true});
  cpSync(join(base,'assets/questoes-autorais'),join(dir,'assets/questoes-autorais'),{recursive:true});
  const q={id:'Q-REAL-MAT-L99-0001',moduleId:'MAT-01',subtopicId:'MAT-01-001',tipo:'REAL',origem:'REAL',type:'classica',difficulty:'facil',topic:'Fixture',stem:'Qual o resultado de 2²?',options:['4','5'],answer:0,optionComments:['2 × 2 = 4','Não é 5'],explanation:'2² = 4',concept:'Potência',trap:'Somar',examTip:'Multiplique',newExample:'3² = 9',challenge:'4²?',desafioResposta:'16',fonte:{arquivo:'fixture de teste, não é prova real'},revisao:{status:'SEM_GABARITO_DOCUMENTAL',resolucaoIndex:0,gabaritoOficial:null},observacaoTecnicaGabarito:'Resposta técnica independente',textoBaseId:'TXT-REAL-MAT-L99-0001',embaralharAlternativas:false,imagens:[{src:'assets/questoes-reais/lote-99/fixture.png',alt:'Figura sintética',optionIndex:1}]};
  const b={...q,id:'Q-REAL-MAT-L99-0002',imagens:[],embaralharAlternativas:true};
  const neutral={...q,id:'Q-REAL-MAT-L99-0003',imagens:[],answer:null,revisao:{status:'ANULADA'},observacaoTecnicaGabarito:'Anulação fictícia de teste'};
  const rac={...b,id:'Q-REAL-RAC-L99-0001',moduleId:'RAC-01',subtopicId:'RAC-01-001',textoBaseId:undefined,type:'ce',options:['Certo','Errado']};
  const put=(p,s)=>writeFileSync(join(dir,p),s);
  put('js/data/matematica/questoes-reais.js','export const MAT_REAL_QUESTIONS='+JSON.stringify([q,b])+';export const MAT_REAL_STUDY_ONLY='+JSON.stringify([neutral])+';');
  put('js/data/raciocinio/questoes-reais.js','export const RAC_REAL_QUESTIONS='+JSON.stringify([rac])+';export const RAC_REAL_STUDY_ONLY=[];');
  put('js/data/matematica/textos-base.js','export const MAT_TEXTOS_BASE='+JSON.stringify({'TXT-REAL-MAT-L99-0001':{titulo:'Dados compartilhados de teste',blocos:[{tipo:'tabela',cabecalho:['x','x²'],linhas:[['2','4'],['3','9']]}]}})+';');
  put('js/data/question-versions-real.js','export const REAL_REVISION_LAYERS='+JSON.stringify([{[q.id]:{id:q.id+'-V2',previousId:q.id,version:2,explanation:'2² = 4, pois 2 × 2 = 4.'}}])+';');
  mkdirSync(join(dir,'assets/questoes-reais/lote-99'),{recursive:true});
  put('assets/questoes-reais/lote-99/fixture.png',Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j4ioAAAAASUVORK5CYII=','base64'));
  const check=spawnSync(process.execPath,['tests/f00-fixture-scenarios.js'],{cwd:dir,encoding:'utf8'});assert.equal(check.status,0,check.stdout+check.stderr);
  const files=readdirSync(join(dir,'tests')).filter(n=>n.endsWith('.test.mjs')&&n!=='mat-fase-f00-integracao.test.mjs'&&!/^mat-fase-g/.test(n)&&!/^mat-fase-f\d+-lote\d+\.test\.mjs$/.test(n)).map(n=>'tests/'+n);
  const regression=spawnSync(process.execPath,['--test',...files],{cwd:dir,encoding:'utf8',maxBuffer:4*1024*1024});
  assert.equal(regression.status,0,(regression.stdout+regression.stderr).slice(-14000));
 }finally{rmSync(dir,{recursive:true,force:true});}
});
