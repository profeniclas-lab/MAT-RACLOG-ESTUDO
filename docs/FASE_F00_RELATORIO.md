# MAT-RACLOG-ESTUDO — Fase F00
## Preparação técnica para incorporação de questões reais

Data: 07/12/2026. Base: Fase E06 instalada, branch `nova-arquitetura`.
Escopo: implementação aprovada da preparação prevista no diagnóstico da Fase F. Sem importação de provas, sem publicação direta no GitHub.

## 1. Estado do catálogo

| Indicador | E06 | F00 |
|---|---:|---:|
| Questões autorais ativas | 760 | 760 |
| Versões autorais arquivadas | 53 | 53 |
| Versões autorais totais (ativas + arquivadas) | 813 | 813 |
| Questões REAL pontuáveis | 0 | 0 |
| Questões REAL para estudo sem pontuação | 0 | 0 |
| Módulos | 38 | 38 |

Os arrays efetivos de questões ativas e de todas as versões têm JSON serializado rigorosamente idêntico entre E06 e F00. SHA-256:
- Ativas: `d3e080aaac8b5a907cd5f8da687f3d9463d99c769ec9b7f7baf6b17158a24ffd`.
- Todas as versões: `7c249e401479e47708deb73bb37d8f056fa13753d03fdf2d88cdaa98315b12aa`.

Os arquivos originais de questões/aulas/diagnósticos, revisões E04/E05 e comentários E06 permanecem intactos. Identidade do aplicativo, chave de armazenamento, formato de backup e esquema do progresso não foram alterados.

## 2. Alterações funcionais

| Componente | Preparação implementada |
|---|---|
| Registros REAL | Arquivos separados de MAT e RAC (inicialmente vazios); IDs Q-REAL-MAT-L01-0001 ou Q-REAL-RAC-L01-0001 e versões -V2 etc. |
| Contrato | Validação de módulo/subtópico, origem, formato, dificuldade, campos pedagógicos, fonte, revisão, alternativas, gabarito, mídia, contexto e ID único. |
| Versionamento | Camadas aditivas em question-versions-real.js; consulta do ID arquivado preserva a versão anterior. |
| Gabarito | Índices oficiais e resolução independente separados; status definitivo, preliminar, sem gabarito documental e divergência oficial, com observação técnica quando necessária. |
| Consulta neutra | Anulada, ambígua ou divergência pendente: answer null; consulta sem resposta pontuável, sem histórico de tentativa, sem simulado ou revisão. |
| Banco | Filtro de origem REAL, metadados documentais, imagem no enunciado/alternativa, texto-base completo e consulta neutra; resposta e comentário após escolha. |
| Ordem | Ordem fixa de C/E e de itens com embaralharAlternativas:false. Imagens acompanhando o índice original mesmo com alternativas embaralhadas. |
| Simulado e revisão | Suporte a questões REAL válidas, correção, comentários, notas técnicas e mídia. |
| Exercícios | Mantidos exclusivamente com autorais no pool de exercícios do módulo; suporte comum de renderização. |
| Backup | Identificação dos módulos também por IDs REAL resolvidos no catálogo, sem alteração de formato. |
| Fórmulas e contexto | Unicode, texto multilinha, tabelas, blocos compartilhados, imagens locais com alt e ampliação por link separado da escolha. |
| Desafio | Resposta opcional em bloco expansível após correção. |
| Interface | Sem redesenho. Sobre exibe a contagem dinâmica; index.html altera apenas o selo de E06 para F00. |

## 3. Dados e fluxo do primeiro lote

Os arrays exportados em js/data/matematica/questoes-reais.js e js/data/raciocinio/questoes-reais.js são distintos para itens pontuáveis e consulta neutra. Tipos e campos aceitos estão no contrato js/core/real-question-contract.js. O campo imagens pode conter src local em assets/questoes-reais/, alt, legenda e optionIndex (índice original, começando em zero). Os textos compartilhados são cadastrados nos arquivos de textos-base da área, com blocos completos; referências inexistentes ou estruturas incompletas são rejeitadas. O objeto fonte deve identificar a procedência documental, a ser conferida manualmente no lote; o contrato não comprova a autenticidade do documento por si só.

Na F01, confrontar prova, caderno, gabaritos e eventuais anulações/revisões. Classificar a questão por área/módulo/subtópico, revisar a solução independentemente, identificar status documental e divergências, transcrever com fidelidade, preservar contexto e figuras, revisar comentários e cadastrar somente quando apta. Questões sem decisão segura permanecem em consulta neutra quando houver conteúdo íntegro, ou fora do catálogo quando faltarem dados imprescindíveis. Não inventar alternativas, figuras, fontes ou gabaritos.

## 4. Verificação

Com Node.js 24:
- Regressão E06: 292/292.
- F00: 300/300 testes aprovados (292 herdados, 7 novos testes de contrato e 1 integração isolada). Asserções históricas das fases D/E foram delimitadas aos itens autorais; as contagens do aplicativo e verificações de coerência aceitam o catálogo ampliado.
- A integração isolada inseriu três itens REAL pontuáveis sintéticos (2 MAT e 1 RAC), um item neutro, uma revisão com predecessor arquivado, dois itens com contexto compartilhado e uma imagem. Validou filtros, sessão do banco, ordem, correção, autoavaliação, exercícios autorais, simulado, revisão, histórico, backup, estatística e reset. Executou também as demais 299 verificações nessa cópia com registros preenchidos. A cópia foi descartada; os números reais do catálogo permanecem 760 e zero REAL.
- A comparação SHA-256 dos arrays efetivos confirma a preservação integral dos dados autorais e versões.
- A auditoria do ZIP verifica caminhos, CRC, hashes do manifesto e aplicação em cópia da E06.

## 5. Limitações e etapas antes da F01

Não houve importação de questões de prova, edição de conteúdo autoral, mudança de gabarito autoral, envio ao GitHub ou homologação da publicação F00.
O navegador local não iniciou por falta do executável Chromium; a validação de HTML e fluxos foi automatizada, mas a inspeção visual em desktop/celular, os 28 checks da auditoria integrada no navegador publicado e a homologação real do Google Drive permanecem tarefas de instalação. Não é necessário limpar o progresso para verificar.
A renderização matemática permanece Unicode/HTML escapado, sem bibliotecas novas. Fórmulas complexas exigirão análise quando surgirem nas provas. A transição de uma questão já pontuável para anulada depois de publicada exige decisão específica sobre pontuação histórica; a F00 não apaga nem recalcula esses registros automaticamente.

Conclusão: F00 tecnicamente preparada e validada por testes automatizados; instalação manual e verificação no ambiente publicado são necessárias antes de importar o primeiro lote REAL.
