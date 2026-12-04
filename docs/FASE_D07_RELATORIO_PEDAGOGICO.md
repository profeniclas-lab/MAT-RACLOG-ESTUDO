# Fase D07 — Relatório pedagógico e técnico

Projeto: **MAT-RACLOG-ESTUDO** · branch `nova-arquitetura` · base `0c5353b23607dced04926c9bfdc45ee318f2fd70`

## Conteúdo entregue

| Módulo | Tema | Diagnósticos | Aulas | Questões autorais |
|---|---|---:|---:|---:|
| MAT-13 | Equações e inequações do primeiro grau | 5 | 5 | 20 |
| MAT-14 | Sistemas de equações lineares | 5 | 5 | 20 |

Foram publicados **10 subtópicos**, **10 cartões diagnósticos**, **10 aulas**, **20 questões médias** e **20 questões difíceis**. O currículo acumulado contém 14 de 38 módulos disponíveis, 70 diagnósticos, 70 aulas, 280 questões autorais e 24 módulos em preparação.

## Subtópicos e objetivos

### MAT-13
- **MAT-13-001** — Princípio da igualdade e operações equivalentes
- **MAT-13-002** — Equações lineares e resolução passo a passo
- **MAT-13-003** — Problemas de idades, preços e quantidades
- **MAT-13-004** — Inequações de primeiro grau
- **MAT-13-005** — Verificação e interpretação das soluções

### MAT-14
- **MAT-14-001** — Modelagem de sistemas 2 × 2
- **MAT-14-002** — Método da substituição
- **MAT-14-003** — Método da adição ou eliminação
- **MAT-14-004** — Classificação e consistência de sistemas
- **MAT-14-005** — Problemas de misturas, preços e quantidades

## Padrão de exercícios

Cada subtópico recebe: 1 média Certo/Errado + 1 média de outro formato + 2 difíceis. Para cada módulo há 10 médias obrigatórias e 6 difíceis sorteadas entre as 10 cadastradas (16 questões por tentativa). Os sorteios alternam subtópicos para cobrir todos os cinco, sem repetição e preservando comentários e gabaritos ao embaralhar opções.

Formatos contemplados: C/E, sequência V/F, assertivas, associação, lacunas, múltipla escolha clássica e estudo de caso.

## Critérios de revisão pedagógica

- Nenhuma questão classificada como real; todas foram marcadas `AUTORAL` / `AUTORAL_INEDITA`.
- Cada opção inclui comentário específico, além de fundamentação, conceito, pegadinha, dica de concurso, exemplo inédito e desafio.
- Validação de domínio nas equações fracionárias e de interpretação em situações de quantidades inteiras.
- Verificação de desigualdades com divisores negativos e extremos abertos ou fechados.
- Sistemas 2 × 2 distinguem SPD, SPI e SI e conferem simultaneamente ambas as equações.
- 5 gabaritos C/E certos e 5 errados, para evitar padrão previsível.

## Verificações automáticas

- **101/101** testes (`node --test tests/mat-*.test.mjs`): 89 regressões + 12 testes D07.
- Testes de sintaxe JavaScript (`node --check`) em todos os arquivos JS novos/substituídos.
- 100 sorteios de exercícios por módulo, verificando exatamente 10 médias, 6 difíceis e cobertura mínima de uma difícil por subtópico.
- Teste de correção, autoavaliação obrigatória e agendamento de revisão.
- Verificação de backups e identidade MAT/RAC.
- Hash dos 240 itens, das 60 aulas e dos 60 diagnósticos anteriores comparado com a D06; conteúdo anterior preservado.
- **Pendente:** homologação visual no navegador real, implantação e acesso efetivo ao Google Drive. Os testes automatizados não provam essas etapas.

## Escopo técnico

O pacote modifica apenas `js/data/matematica/{modules,diagnostics,lessons,questions}.js` e testes `tests/mat-fase-{c-catalogo,d01,d02,d03,d04,d05,d06,d07}-*.mjs`. Não inclui `index.html`, dados de Português, configuração OAuth, gerenciamento de estado, localStorage ou backup. Nenhuma alteração remota foi feita.

## Próximo lote previsto

D08 — MAT-15 e MAT-16 (equações e funções quadráticas; funções e interpretação de gráficos).
