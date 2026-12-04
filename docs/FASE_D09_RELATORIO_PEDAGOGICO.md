# Fase D09 — Relatório pedagógico e técnico

**Projeto:** MAT-RACLOG-ESTUDO · branch `nova-arquitetura`
**Commit de base:** `10c851365bfa2f8444175ec3ae10bd1b87e5da7b` (D08 publicada).

## Conteúdo entregue

| Módulo | Conteúdo | Flashcards diagnósticos | Aulas | Questões autorais |
|---|---|---:|---:|---:|
| MAT-17 | Sequências numéricas, PA e PG | 5 | 5 | 20 |
| MAT-18 | Grandezas, unidades e conversões | 5 | 5 | 20 |

**Total novo:** 10 subtópicos, 10 cartões diagnósticos, 10 aulas e 40 questões autorais (20 médias e 20 difíceis).
**Total acumulado:** 18 de 38 módulos disponíveis; 90 cartões, 90 aulas e 360 questões; 20 módulos em preparação.

## Subtópicos

### MAT-17 — Sequências numéricas, PA e PG
- `MAT-17-001` — Padrões de sequências numéricas
- `MAT-17-002` — Progressão aritmética e termo geral
- `MAT-17-003` — Soma de termos de uma PA
- `MAT-17-004` — Progressão geométrica e termo geral
- `MAT-17-005` — Somas e problemas contextualizados de progressões

### MAT-18 — Grandezas, unidades e conversões
- `MAT-18-001` — Sistema internacional e prefixos métricos
- `MAT-18-002` — Comprimento, massa, capacidade e volume
- `MAT-18-003` — Tempo e conversões de unidades
- `MAT-18-004` — Área e unidades quadradas
- `MAT-18-005` — Velocidade e grandezas compostas

## Estrutura do diagnóstico, das aulas e dos exercícios

- Diagnóstico: um cartão com frente e verso por subtópico, avaliável com Eu sei / Tenho dúvida / Não sei. A D09 não modifica a pontuação.
- Aula: uma por subtópico com objetivo, conceito, explicação desenvolvida, exemplo resolvido, dica de prova, síntese e pergunta/resposta de revisão.
- Banco autoral: uma média C/E, uma média de outro formato, duas difíceis por subtópico; 20 cadastradas por módulo.
- Exercícios: **10 médias fixas** + **6 difíceis sorteadas**, pelo menos uma difícil de cada um dos cinco subtópicos; total de 16 por tentativa.
- Sete formatos do lote: Certo/Errado, sequência V/F, assertivas, associação de colunas, lacunas, múltipla escolha clássica e estudo de caso.
- Questões exibem comentários de alternativas, explicação, conceito, pegadinha, dica de concurso, exemplo inédito e desafio.
- Alternativas C/E: cinco com gabarito Certo e cinco com gabarito Errado. No motor as alternativas de outros formatos são embaralhadas.

## Pontos de atenção pedagógicos

- PA: diferença constante; aₙ=a₁+(n−1)r; soma Sₙ=n(a₁+aₙ)/2.
- PG: fator multiplicativo; aₙ=a₁q^(n−1); soma finita para q≠1 e caso específico q=1.
- Sequências: distinguir hipótese de continuidade de propriedade matematicamente garantida.
- Prefixos: converter km/m/cm/mm; unidades de área usam fator linear elevado ao quadrado, volume ao cubo.
- Capacidade e massa: 1 L=1 dm³, 1 m³=1000 L; sem densidade não converter kg em L.
- Tempo: base sexagesimal. 2h30min=2,5 horas decimais, e não 2,30.
- Velocidade: distância total dividida pelo tempo total; km/h para m/s usa ÷3,6.
- Questões sem gráficos anexos: todos os problemas são completos em texto e notação linear, não exigindo suporte LaTeX.

## Validação

- **125/125 testes automatizados passaram:** 113 de regressão e 12 exclusivos da D09.
- Conferência explícita das 40 respostas corretas; para problemas numéricos, cálculos independentes de PA, PG, unidades e velocidades.
- 100 sorteios por módulo validando níveis, distribuição, integridade da ordem das alternativas e cobertura de todos os subtópicos.
- Sessão integral com correção, autoavaliação, erro e revisão adaptativa, incluindo teste de backup MAT próprio.
- Comparação por hashes estruturais dos 320 itens, 80 aulas e 80 diagnósticos de MAT-01 a MAT-16, sem alteração.
- Identidade do aplicativo, tema, localStorage, OAuth e controles de backup não são alterados neste lote.
- **Pendente:** homologação visual e autenticação efetiva do Google Drive no aplicativo após publicar.

## Arquivos modificados e adicionados

Quatro arquivos completos de bancos pedagógicos; nove testes anteriores com apenas expectativas de contagem/estado atualizadas; um teste novo da D09; documentos e manifesto. Não altera motor, fonte dos dados de outras disciplinas, OAuth, backup, interface nem histórico de progresso.

## Próximo lote previsto

Fase D10 — MAT-19 e MAT-20, seguindo o catálogo curricular existente.
