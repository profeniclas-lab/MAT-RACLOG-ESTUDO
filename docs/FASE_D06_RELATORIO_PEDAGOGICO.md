# MAT-RACLOG-ESTUDO — Fase D06: relatório pedagógico

## Identificação e objetivo

- **Base de código:** branch `nova-arquitetura`, commit `a541c52f0eeb8324781cfe2ff9ddb41fffd50ba0` (D05 publicada).
- **Módulos novos:** MAT-11 e MAT-12. Os demais módulos não tiveram seus enunciados, comentários, gabaritos, aulas ou cartões modificados.
- **Escopo:** acrescentar produção pedagógica completa ao catálogo já estruturado; nenhum ajuste de identidade, backup, Google Drive, OAuth, tema ou motor de exercícios.

## Inventário curricular

| Módulo | Subtópico | Conteúdo |
|---|---|---|
| MAT-11 | MAT-11-001 | Valor presente e valor futuro |
| MAT-11 | MAT-11-002 | Fluxo de caixa: entradas, saídas e saldos |
| MAT-11 | MAT-11-003 | Comparação de pagamentos à vista e parcelados |
| MAT-11 | MAT-11-004 | Taxa interna de retorno (TIR): interpretação básica |
| MAT-11 | MAT-11-005 | Custos e orçamento em problemas administrativos |
| MAT-12 | MAT-12-001 | Variáveis e tradução algébrica de problemas |
| MAT-12 | MAT-12-002 | Operações e redução de termos semelhantes |
| MAT-12 | MAT-12-003 | Distributiva e fator comum em evidência |
| MAT-12 | MAT-12-004 | Produtos notáveis fundamentais |
| MAT-12 | MAT-12-005 | Fatoração e simplificação de expressões |

## Composição do conteúdo novo

Em **cada subtópico** há exatamente:

- **1 flashcard diagnóstico**: frente com pergunta conceitual; verso com resposta explicativa, para autoavaliação `sei`, `duvida` ou `nao`.
- **1 aula completa** com os campos `objective`, `concept`, `explanation`, `example`, `examTip`, `summary`, `reviewQuestion`, `reviewAnswer`.
- **4 questões autorais**: 1 média C/E; 1 média de formato não C/E; 2 difíceis de formatos variados.

No lote D06 são **10 cartões, 10 aulas e 40 questões**. As 20 questões médias de ambos os módulos são apresentadas em suas respectivas sessões e as 20 difíceis integram o banco para sorteio. O motor apresenta por módulo **10 médias + 6 difíceis**, equilibrando os cinco subtópicos, totalizando 16 exercícios por tentativa. As 20 questões de cada módulo permanecem disponíveis no Banco de Questões.

Os **sete formatos** são contemplados: C/E, sequência V/F, assertivas, associação, lacunas, múltipla escolha clássica e caso/situação-problema. Gabaritos C/E: **5 Certo e 5 Errado**. As 30 questões com quatro alternativas possuem distratores distintos e comentários individuais. Todas trazem `explanation`, `concept`, `trap`, `examTip`, `newExample` e `challenge`.

## Decisões didáticas

- **MAT-11:** valor presente e valor futuro usam o regime composto e datas explícitas; fluxo de caixa não é confundido com saldo inicial; preço à vista e parcelas são comparados em uma data-base comum. A TIR é tratada apenas como taxa que zera o VPL, com exemplo de um ou dois períodos e advertência sobre a possibilidade de TIR não única em fluxos não convencionais. As situações financeiras são hipotéticas, para estudo.
- **MAT-12:** tradução algébrica ressalta o papel dos parênteses, redução exige termos semelhantes, distributiva é conferida pela expansão inversa, produtos notáveis incluem termo central, e frações algébricas preservam restrições de domínio após cancelamento.
- **MAT-12-003, questão 04:** pede explicitamente a fatoração por **maior fator comum inteiro e literal**; uma alternativa que usa um fator comum menor não satisfaz essa exigência.
- **Exposição de expressões:** utilizam caracteres matemáticos UTF-8 e sintaxe de texto já suportada pela interface existente; não foi acrescentada dependência LaTeX externa.

## Verificações realizadas

- **89/89 testes automatizados aprovados** (`node --test tests/mat-*.test.mjs`): 77 testes herdados das fases B–D05 e 12 próprios da D06.
- Verificação de sintaxe de todos os arquivos JavaScript alterados pelo lote.
- Conferência literal independente dos 40 gabaritos, comentários, 10 aulas e 10 cartões.
- Cálculos de valor presente, caixa, TIR e orçamento verificados de forma numérica; equivalências algébricas testadas em vários valores da incógnita.
- Testes de 100 sorteios de exercícios para cada módulo, sem repetição, com 10 médias e 6 difíceis e pelo menos uma difícil de cada subtópico.
- Sessão completa com registro de erro, autoavaliação e agendamento de revisão.
- Integridade anterior: hash SHA-256 sobre JSON em memória confirma que **200 questões, 50 aulas e 10 conjuntos de diagnóstico (50 cartões)** dos módulos MAT-01 a MAT-10 foram preservados.

## Resultado após instalação

| Medida | Total previsto |
|---|---:|
| Módulos planejados | 38 |
| Módulos disponíveis (MAT-01 a MAT-12) | 12 |
| Módulos em preparação | 26 |
| Cartões de diagnóstico | 60 |
| Aulas | 60 |
| Questões autorais | 240 |

## Pendências externas

Os testes automatizados **não** substituem a inspeção visual do aplicativo publicado nem uma operação real do Google Drive. Após o commit manual no GitHub, conferir navegação, renderização das fórmulas, restauração de progresso próprio e comportamento de backup. Não há novas configurações OAuth nesta fase.
