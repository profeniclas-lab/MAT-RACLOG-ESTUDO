# Fase D08 — Relatório pedagógico e técnico

**Projeto:** MAT-RACLOG-ESTUDO · branch `nova-arquitetura`
**Commit de base:** `505a8c23bc4a01df9fcb44ca98c0e59090939f25` (D07 presente no repositório).

## Conteúdo entregue

| Módulo | Tema | Diagnósticos | Aulas | Questões autorais |
|---|---|---:|---:|---:|
| MAT-15 | Equações e funções quadráticas | 5 | 5 | 20 |
| MAT-16 | Funções, relações e interpretação de gráficos | 5 | 5 | 20 |

A D08 produz **10 subtópicos**, **10 cartões diagnósticos**, **10 aulas** e **40 questões autorais**, sendo 20 médias (10 C/E + 10 variadas) e 20 difíceis. No acumulado: **16/38 módulos**, **80 cartões**, **80 aulas**, **320 questões**, com 22 módulos em preparação.

## Conteúdo por subtópico

### MAT-15 — Equações e funções quadráticas
- `MAT-15-001` — Equações completas e incompletas do segundo grau
- `MAT-15-002` — Fatoração, raízes e discriminante
- `MAT-15-003` — Fórmula de resolução e verificação
- `MAT-15-004` — Relação entre raízes e coeficientes
- `MAT-15-005` — Problemas simples com máximos, mínimos e áreas

### MAT-16 — Funções, relações e interpretação de gráficos
- `MAT-16-001` — Conceito de função, domínio e imagem
- `MAT-16-002` — Função afim e coeficientes
- `MAT-16-003` — Gráficos, zeros e taxa de variação
- `MAT-16-004` — Introdução ao gráfico de função quadrática
- `MAT-16-005` — Interpretação de funções em tabelas e situações reais

## Contrato dos exercícios

Cada subtópico possui exatamente 1 questão média C/E, 1 média de outro formato e 2 difíceis de formatos variados. Cada módulo tem 10 médias fixas e 6 difíceis sorteadas entre 10 disponíveis, com cobertura mínima de uma difícil de cada subtópico. Assim, são 16 exercícios por tentativa em módulos de 5 subtópicos. Todas as 20 questões de cada módulo são mantidas no Banco de Questões.
Os sete formatos presentes são: C/E; sequência V/F; assertivas; associação; lacunas; múltipla escolha clássica; estudo de caso.

## Critérios pedagógicos

- Equações incompletas: apresentar o produto nulo e não perder a raiz zero.
- Discriminante e raízes: distinguir quantidade de raízes reais de sinais e valores das raízes.
- Fórmula quadrática: preservar denominador `(2a)` e conferir resultados por substituição.
- Viète: soma `−b/a`, produto `c/a`, com `a ≠ 0`.
- Otimização: distinguir x do vértice do valor extremo; respeitar medidas positivas.
- Funções: diferença entre domínio, contradomínio e imagem; testar uma saída por entrada.
- Gráficos: taxa `Δy/Δx`, interceptos e escala; modelos de tabela exigem hipótese para extrapolar.
- Os 10 diagnósticos têm frente e verso explicativo. As aulas contêm objetivo, conceito, explicação detalhada, exemplo resolvido, dica de prova, resumo, pergunta e resposta de revisão.
- As 40 questões contêm explicação, comentários individuais para cada alternativa, conceito, pegadinha, dica de concurso, exemplo inédito e desafio. Marcação `AUTORAL` / `AUTORAL_INEDITA`.
- Certo/Errado: 5 gabaritos Certo e 5 Errado, sem padrão sempre igual.

## Testes realizados

- **113/113 testes automatizados**: 101 dos lotes anteriores + 12 da D08.
- Sintaxe aprovada com `node --check` nos quatro arquivos JS pedagógicos e testes MAT.
- 100 sorteios por módulo, validando 10 médias, 6 difíceis e cobertura de todos os subtópicos.
- Sessões de exercícios até o fim, incluindo erro, classificação obrigatória, resumo e agendamento da revisão.
- Testes independentes de discriminantes, raízes, soma/produto, extremos e funções afins/quadráticas.
- Comparação por hash com D07: **280 questões, 70 aulas e 70 módulos de cartões anteriores preservados sem alteração**.
- Identidade do aplicativo, chaves de estado, tema e validação de backup preservadas.
- **Não homologado nesta etapa:** experiência visual num navegador após publicação e autorização real do Google Drive.

## Arquivos e escopo

O pacote substitui quatro arquivos de dados `js/data/matematica/{modules,diagnostics,lessons,questions}.js`; atualiza oito testes existentes e acrescenta o teste `tests/mat-fase-d08-pedagogia.test.mjs`, além de documentos e manifesto. Não modifica JavaScript do motor, OAuth, estado, localStorage, recuperação, backups ou aplicativos de outras disciplinas.

## Próximo lote previsto

D09 — MAT-17 e MAT-18, respeitando o catálogo existente.
