# MAT-RACLOG-ESTUDO — Fase F06 / Lote REAL 06

**Entrada:** quatro arquivos Lote9 (IFSP, IFPB, MANAUS e MIRASSOL) e oito imagens anexadas. **Data:** 08/12/2026. **Base:** F05, selo confirmado na branch nova-arquitetura. Pacote incremental; nenhum commit remoto.

## 1. Triagem de 200 questões

| Concurso | Recebidas | MAT | RAC | Outras disciplinas | Fora do currículo |
|---|---:|---:|---:|---:|---:|
| IFSP | 50 | 3 | 2 | 45 | 0 |
| Manaus | 60 | 7 | 3 | 50 | 0 |
| Mirassol | 40 | 9 | 0 | 30 | 1 |
| IFPB | 50 | 1 | 0 | 49 | 0 |
| Total | 200 | 20 | 5 | 174 | 1 |

### Inventário integral
| Prova | Questões | Tratamento |
|---|---|---|
| IFSP | 01–15, 21–50 | 45 excluídas: Português, Legislação, Informática ou Administração |
| IFSP | 16–20 | 5 incorporadas |
| Manaus | 01–10, 21–60 | 50 excluídas: Português, Legislação, Informática, Administração, Redação |
| Manaus | 11–20 | 10 incorporadas |
| Mirassol | 01–10, 21–40 | 30 excluídas: Português, Informática, Direito Administrativo |
| Mirassol | 11–12, 14–20 | 9 incorporadas |
| Mirassol | 13 | Fora do catálogo: logaritmos |
| IFPB | 01–32, 34–50 | 49 excluídas: Português, Legislação, Informática, Redação e Administração/Contabilidade |
| IFPB | 33 | 1 incorporada (leitura de gráfico de funções de custo, MAT-16-005) |

IFPB 35 exige classificação de ativo/passivo e patrimônio líquido (Contabilidade), não apenas cálculo; não foi adicionada. IFSP 22 avalia funções de planilha, não Matemática. Manaus 18 é preenchimento de matriz por índices, explicitamente previsto em RAC-14-004 (a aula já usa a regra 2i+j). Não foram criados módulos ou subtópicos.

### Inventário de imagens e fórmulas

| Imagem fornecida | Decisão |
|---|---|
| IFSP 16 | Frações 1/3 e 2/5 e opções A–C conferidas; D (11/15) preservada do TXT, pois imagem termina antes dela. Prova correspondente localizada. Texto suficiente. |
| IFSP 22 | Excluída, Informática |
| IFPB 33 | PNG original incorporado com legenda e texto alternativo neutro; obrigatório, ampliável |
| IFPB 35 | Excluída, Contabilidade |
| Manaus 18 | Matriz e quatro alternativas conferidas visualmente; representação textual integral em linhas de matriz, sem duplicar imagem |
| Mirassol 13 | log₂(t−1)=4 conferido; fora do currículo |
| Mirassol 14 | Frações 2/5 e 1/3 conferidas; texto suficiente |
| Mirassol 15 | L(x)=−2x²+120x−1000 conferida; texto suficiente |

Ajustes de OCR: unidas palavras quebradas no fim de linha; Manaus 15 “banexaram” → “anexaram”; Manaus 18 índices e dimensão em Unicode; Mirassol 20 unidades corrompidas (“dm?”, “dmº”, etc.) normalizadas para dm³, unidade explicitamente solicitada pelo próprio enunciado, preservados todos os valores. A imagem de Mirassol 20 não foi fornecida; a correção de notação é inferível com segurança do enunciado, não uma reconstrução de dados. Nenhuma fórmula ilegível remanescente. Não se alteraram alternativas por conveniência pedagógica.

- 25 incorporadas, todas pontuáveis; nenhuma nova anulada ou neutra.
- Nenhuma questão incompleta entre as selecionadas, 0 pendentes por extração, 0 por imagem ausente.
- 1 imagem efetivamente usada; 0 textos-base compartilhados novos, 0 vínculos novos.
- 0 divergências entre solução independente e gabaritos informados.
- 1 questão candidata fora do currículo: Mirassol 13 (página PDF 5), resolução log₂(t−1)=4 implica t−1=16, t=17 h, domínio t>1, alternativa B. Pode ser retomada se for aprovado um subtópico de logaritmos. Não há pendência de imagem.
- As questões são 24 de quatro alternativas e uma de cinco, todas classica.
- Dificuldades: 9 fáceis, 16 médias, 0 difíceis.

## 2. Conferência de gabaritos

- [IFSP — Comunicado 1/2026, 20/01/2026, definitivo, página 1](https://arquivos.qconcursos.com/prova/arquivo_gabarito/142299/if-sp-2025-if-sp-assistente-em-administracao-gabarito.pdf): cargo Assistente em Administração, 16–20 C/A/B/A/D. O [portal oficial](https://concursopublico.ifsp.edu.br/editais/edital-2292025-t%C3%A9cnico-administrativos) lista o definitivo; prova de 2025. Não confundir com outros gabaritos IFSP de edital distinto.
- [Manaus — PDF pós-recurso tipo 1 branca, p. 51](https://arquivos.qconcursos.com/prova/arquivo_gabarito/146118/instituto-consulplan-2025-prefeitura-de-manaus-am-professor-nivel-superior-lingua-inglesa-gabarito.pdf#page=51): arquivo multicarreiras contém a página correta para Técnico Municipal – Assistente de Administração. 11–20 C/C/B/D/A/D/A/B/D/C. Questão 16 retificada para D, pois os três têm seis bilhetes, contando 1 como não primo. Prova em 07/12/2025 conforme [Prefeitura](https://www.manaus.am.gov.br/noticia/concurso/concurso-publico-da-semed-2/).
- [Mirassol — portal Instituto Unique](https://portal.unique.selecao.site/edital/ver/84): gabarito preliminar de 12/01/2026 declarado pelo TXT, coincidindo com resolução independente. Portal lista definitivo de 23/01/2026, mas PDF não pôde ser lido. 9 itens classificados OFICIAL_PRELIMINAR com nota técnica; não foi assumido que o gabarito final permaneceu idêntico.
- [IFPB — questão 33 na Gran](https://questoes.grancursosonline.com.br/questoes-de-concursos/administracao-de-recursos-materiais-427647/4290863): enunciado e figura conferidos; consulta pública AOCP declarada no TXT com B, sem etapa ou correspondência de caderno confirmada. Status OFICIAL_STATUS_NAO_INFORMADO. Ano de referência 2025 conforme edital e prova catalogada; o TXT mantém “não confirmado”. A data anunciada pelo IFPB foi 14/12/2025 ([fonte](https://www.ifpb.edu.br/noticias/2025/10/data-da-prova-para-o-concurso-de-tecnico-administrativo-mudou)).
- Pendência documental não impeditiva: confirmar definitivo de Mirassol e etapa/caderno do IFPB. 15 gabaritos definitivos conferidos, 9 preliminares declarados no TXT e 1 de etapa não informada. A confirmação externa das letras de Mirassol e IFPB não foi obtida; os resultados concordam com as resoluções independentes.
- A autorização de uso/publicação pública dos materiais deve ser observada pelo responsável pelo repositório, conforme advertência dos próprios TXT. Não houve publicação ou commit direto.

| Prova / nº | Página PDF | ID | Subtópico | Dificuldade | Gabarito | Assunto |
|---|---:|---|---|---|---|---|
| Câmara Municipal de Mirassol/SP 11 | 4 | Q-REAL-MAT-L06-0011 | MAT-08-004 | facil | B | Descontos sucessivos |
| Câmara Municipal de Mirassol/SP 12 | 4 | Q-REAL-MAT-L06-0012 | MAT-24-005 | media | A | Sorteio sem reposição |
| Câmara Municipal de Mirassol/SP 14 | 5 | Q-REAL-MAT-L06-0013 | MAT-02-005 | media | C | Frações sucessivas do restante |
| Câmara Municipal de Mirassol/SP 15 | 5 | Q-REAL-MAT-L06-0014 | MAT-15-005 | media | D | Vértice de função quadrática |
| Câmara Municipal de Mirassol/SP 16 | 5 | Q-REAL-MAT-L06-0015 | MAT-07-003 | media | B | Regra de três composta com produtividade |
| Câmara Municipal de Mirassol/SP 17 | 5 | Q-REAL-MAT-L06-0016 | MAT-09-005 | facil | D | Juros simples e parcelas iguais |
| Câmara Municipal de Mirassol/SP 18 | 5 | Q-REAL-MAT-L06-0017 | MAT-23-002 | media | C | Média ponderada e salário desconhecido |
| Câmara Municipal de Mirassol/SP 19 | 5 | Q-REAL-MAT-L06-0018 | MAT-07-004 | facil | A | Escala cartográfica |
| Câmara Municipal de Mirassol/SP 20 | 6 | Q-REAL-MAT-L06-0019 | MAT-21-005 | media | D | Volume e porcentagem de capacidade |
| Instituto Federal da Paraíba (IFPB) 33 | 12 | Q-REAL-MAT-L06-0020 | MAT-16-005 | media | B | Interpretação de curva de custo total |
| Instituto Federal de São Paulo 16 | 6 | Q-REAL-MAT-L06-0001 | MAT-06-001 | media | C | Razão de partes de um todo |
| Instituto Federal de São Paulo 17 | 6 | Q-REAL-MAT-L06-0002 | MAT-08-002 | media | A | Percentual inicial de um grupo |
| Instituto Federal de São Paulo 18 | 6, 7 | Q-REAL-RAC-L06-0001 | RAC-10-002 | media | B | Associação por restrições |
| Instituto Federal de São Paulo 19 | 7 | Q-REAL-MAT-L06-0003 | MAT-18-003 | facil | A | Duração e conversão em minutos |
| Instituto Federal de São Paulo 20 | 7 | Q-REAL-RAC-L06-0002 | RAC-05-001 | facil | D | Negação da conjunção |
| Prefeitura de Manaus — SEMED 11 | 5 | Q-REAL-MAT-L06-0004 | MAT-07-001 | facil | C | Proporção direta de preço |
| Prefeitura de Manaus — SEMED 12 | 5 | Q-REAL-MAT-L06-0005 | MAT-07-003 | media | C | Produtividade por servidor-hora |
| Prefeitura de Manaus — SEMED 13 | 5 | Q-REAL-MAT-L06-0006 | MAT-16-002 | media | B | Função afim: taxa fixa e variável |
| Prefeitura de Manaus — SEMED 14 | 5 | Q-REAL-MAT-L06-0007 | MAT-15-005 | media | D | Área e equação quadrática |
| Prefeitura de Manaus — SEMED 15 | 6 | Q-REAL-RAC-L06-0003 | RAC-07-004 | facil | A | Exatamente um dos dois conjuntos |
| Prefeitura de Manaus — SEMED 16 | 6 | Q-REAL-MAT-L06-0008 | MAT-24-004 | media | D | Probabilidade por contagem de bilhetes |
| Prefeitura de Manaus — SEMED 17 | 6 | Q-REAL-RAC-L06-0004 | RAC-07-004 | facil | A | Complementar da união |
| Prefeitura de Manaus — SEMED 18 | 7 | Q-REAL-RAC-L06-0005 | RAC-14-004 | media | B | Preenchimento de matriz por índices |
| Prefeitura de Manaus — SEMED 19 | 7 | Q-REAL-MAT-L06-0009 | MAT-14-001 | media | D | Sistema de equações: escolas e pessoas |
| Prefeitura de Manaus — SEMED 20 | 7, 8 | Q-REAL-MAT-L06-0010 | MAT-07-002 | facil | C | Produtividade e proporcionalidade inversa |

Cada questão contém resolução, comentários individuais, conceito, pegadinha, dica, exemplo inédito e desafio com resposta. As alternativas permanecem embaralháveis, inclusive matrizes textuais que não dependem da ordem de exibição. As fórmulas são texto Unicode/ASCII suportado pelo motor existente. IFPB 33 tem figura original preservada; gráfico esquemático não autoriza inferir medidas exatas. O foco pedagógico é interpretação de curvas, incluindo o conceito de LEC indicado no enunciado.

## 3. Cobertura acumulada por módulo

| Módulo | Título | Pontuáveis | Consulta neutra |
|---|---|---:|---:|
| MAT-01 | Conjuntos numéricos e operações fundamentais | 0 | 0 |
| MAT-02 | Frações, decimais e dízimas | 2 | 0 |
| MAT-03 | Potenciação, radiciação e notação científica | 1 | 0 |
| MAT-04 | Divisibilidade, números primos, MMC e MDC | 0 | 0 |
| MAT-05 | Expressões numéricas e resolução de problemas | 2 | 0 |
| MAT-06 | Razão, proporção e divisão proporcional | 1 | 0 |
| MAT-07 | Regra de três, escalas e grandezas | 7 | 0 |
| MAT-08 | Porcentagem e variação percentual | 6 | 0 |
| MAT-09 | Juros simples e descontos | 3 | 0 |
| MAT-10 | Juros compostos e capitalização | 1 | 0 |
| MAT-11 | Matemática financeira aplicada à gestão | 0 | 0 |
| MAT-12 | Expressões algébricas e produtos notáveis | 0 | 0 |
| MAT-13 | Equações e inequações do primeiro grau | 1 | 0 |
| MAT-14 | Sistemas de equações lineares | 2 | 0 |
| MAT-15 | Equações e funções quadráticas | 2 | 0 |
| MAT-16 | Funções, relações e interpretação de gráficos | 3 | 0 |
| MAT-17 | Sequências numéricas, PA e PG | 2 | 0 |
| MAT-18 | Grandezas, unidades e conversões | 1 | 0 |
| MAT-19 | Ângulos, triângulos e relações geométricas | 0 | 0 |
| MAT-20 | Geometria plana: perímetros e áreas | 1 | 0 |
| MAT-21 | Geometria espacial: áreas e volumes | 2 | 0 |
| MAT-22 | Leitura de tabelas, gráficos e indicadores | 0 | 0 |
| MAT-23 | Estatística descritiva | 11 | 0 |
| MAT-24 | Contagem, combinatória e probabilidade | 5 | 0 |
| RAC-01 | Proposições, sentenças e valores lógicos | 0 | 0 |
| RAC-02 | Conectivos e linguagem simbólica | 1 | 0 |
| RAC-03 | Tabelas-verdade e proposições compostas | 5 | 1 |
| RAC-04 | Equivalências lógicas fundamentais | 5 | 0 |
| RAC-05 | Negações de frases e quantificadores | 2 | 0 |
| RAC-06 | Argumentação lógica e validade | 3 | 0 |
| RAC-07 | Conjuntos e diagramas lógicos | 5 | 0 |
| RAC-08 | Sequências, padrões e regularidades | 1 | 0 |
| RAC-09 | Ordenação, posições e relações | 1 | 0 |
| RAC-10 | Associação de informações e dedução | 3 | 0 |
| RAC-11 | Raciocínio lógico-matemático aplicado | 2 | 0 |
| RAC-12 | Princípios de contagem e probabilidade lógica | 1 | 0 |
| RAC-13 | Condicionais e raciocínio por hipóteses | 2 | 1 |
| RAC-14 | Raciocínio visual, espacial e interpretação | 3 | 0 |

**7 módulos sem reais pontuáveis:** MAT-01, MAT-04, MAT-11, MAT-12, MAT-19, MAT-22, RAC-01.

**24 módulos com 1 a 3 reais pontuáveis:** MAT-02, MAT-03, MAT-05, MAT-06, MAT-09, MAT-10, MAT-13, MAT-14, MAT-15, MAT-16, MAT-17, MAT-18, MAT-20, MAT-21, RAC-02, RAC-05, RAC-06, RAC-08, RAC-09, RAC-10, RAC-11, RAC-12, RAC-13, RAC-14.

**7 módulos com mais de 3 reais pontuáveis:** MAT-07, MAT-08, MAT-23, MAT-24, RAC-03, RAC-04, RAC-07.

**Acumulado:** 53 MAT + 34 RAC = 87 reais pontuáveis; duas RAC anteriores neutras, total de 89 registros reais. Banco ativo: 760 autorais + 87 reais = 847; incluindo neutras: 849 registros. Versões pontuáveis ativas e arquivadas: 900 (53 autorais arquivadas). MAT-06, MAT-15 e MAT-18 recebem primeiras questões reais.

## 4. Arquivos e testes

| Caminho | Ação |
|---|---|
| js/data/matematica/questoes-reais-lote-06.js | Adicionar |
| js/data/raciocinio/questoes-reais-lote-06.js | Adicionar |
| js/data/matematica/questoes-reais.js | Substituir — importa L06 |
| js/data/raciocinio/questoes-reais.js | Substituir — importa L06 |
| assets/questoes-reais/lote-06/ifpb-q33-lec.png | Adicionar |
| index.html | Substituir — somente selo F05 → F06 |
| tests/mat-fase-f06-lote06.test.mjs | Adicionar |
| docs/FASE_F06_LOTE06_RELATORIO.md | Adicionar |
| INSTALACAO_FASE_F06.md | Adicionar |
| MANIFESTO_FASE_F06.json | Adicionar |

325/325 testes aprovados (320 herdados e cinco novos), incluindo hashes de questões autorais, lotes reais anteriores, neutras, contextos, gabaritos, cálculo independente, imagem PNG e renderização da mídia, integração banco e simulados. ZIP verificado independentemente sobre cópia de F05. Nenhuma alteração no motor, CSS, aulas, progresso, backup, Drive, imagens anteriores ou contextos. Não realizado teste visual no site publicado nem teste com Drive real.
