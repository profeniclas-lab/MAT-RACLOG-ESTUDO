# Relatório pedagógico — Fase D05

**Aplicativo:** MAT-RACLOG-ESTUDO  
**Lote:** D05 — Matemática financeira inicial (MAT-09 e MAT-10)  
**Fonte do catálogo:** `js/data/matematica/modules.js`, branch `nova-arquitetura`, commit `8396e314fffa88cfd9086c5ccf0ff225e0eae1a6`.

## 1. Matriz produzida

| Módulo | Subtópico | Objetivo essencial |
|---|---|---|
| MAT-09 — Juros simples e descontos | MAT-09-001: Capital, taxa, prazo, juros e montante | Identificar variáveis e calcular `J=C×i×n` e `M=C+J` |
| | MAT-09-002: Regime de juros simples | Compreender crescimento linear e calcular incógnitas |
| | MAT-09-003: Conversão coerente de taxa e período | Converter taxas proporcionalmente em juros simples |
| | MAT-09-004: Descontos simples e valores nominais | Separar desconto comercial e racional simples |
| | MAT-09-005: Problemas financeiros em compras e pagamentos | Comparar totais nominais sem inferir taxa mensal indevida |
| MAT-10 — Juros compostos e capitalização | MAT-10-001: Diferença entre juros simples e compostos | Comparar fatores lineares e exponenciais |
| | MAT-10-002: Montante e valor inicial em juros compostos | Calcular `M=C×(1+i)^n` e valor presente |
| | MAT-10-003: Taxas e períodos no regime composto | Contar corretamente períodos de capitalização |
| | MAT-10-004: Taxa equivalente e crescimento acumulado | Usar equivalência entre fatores compostos |
| | MAT-10-005: Problemas de financiamentos e aplicações hipotéticas | Resolver pagamentos únicos e reconhecer diferenças entre datas |

## 2. Inventário por módulo

| Item | MAT-09 | MAT-10 | Lote |
|---|---:|---:|---:|
| Flashcards de diagnóstico (um por subtópico) | 5 | 5 | 10 |
| Aulas com oito campos obrigatórios | 5 | 5 | 10 |
| Médias de Certo/Errado | 5 | 5 | 10 |
| Médias de outro formato | 5 | 5 | 10 |
| Difíceis de formato variado | 10 | 10 | 20 |
| Total autoral cadastrado | 20 | 20 | 40 |
| Questões usadas por sessão | 16 | 16 | — |

**Sete formatos presentes:** C/E; sequência V/F; assertivas I, II, III; associação; lacunas; múltipla escolha; estudo de caso. **Cinco itens C/E têm gabarito Certo e cinco têm Errado** para evitar previsibilidade.

Os gabaritos estão em `docs/FASE_D05_GABARITOS_CONFERENCIA.json`. Cada item inclui comentários individuais das alternativas, explicação fundamentada, conceito, pegadinha, dica de concurso, exemplo inédito e desafio. Os campos `tipo='AUTORAL'` e `origem='AUTORAL_INEDITA'` identificam as questões; nenhuma questão é anunciada como questão real de concurso.

## 3. Critérios numéricos e editoriais

1. Nos juros simples, os juros são sempre calculados sobre o capital inicial (`C×i×n`), com taxa e prazo coerentes. Para converter taxa anual em mensal, usa-se proporcionalidade **apenas no contexto de juros simples**.
2. Nos juros compostos, o fator é `(1+i)^n`. Taxas compostas equivalentes preservam fatores acumulados, não a soma das porcentagens.
3. Desconto comercial simples incide sobre valor nominal: `D_c=N×i×n`. Desconto racional simples calcula valor atual `A_r=N/(1+i×n)`; os dois modelos não foram confundidos.
4. Em compra parcelada, acréscimo nominal não é anunciado como taxa de juros mensal: datas das parcelas e método de cálculo financeiro são indispensáveis.
5. As questões de matemática financeira usam hipóteses explícitas: regimes, taxas, períodos, pagamentos únicos e tarifas quando houver. Resultados com centavos são arredondados no final.
6. Exemplos são hipotéticos, não são aconselhamento financeiro nem estimativas de taxas atuais.

## 4. Validação

- Catálogo íntegro: **38 módulos planejados, 10 disponíveis e 28 em preparação**.
- Dados publicados: **50 diagnósticos, 50 aulas, 200 questões**.
- Aprovados: **77/77 testes automatizados** — 65 regressivos e 12 exclusivos D05.
- Testes novos: contagem; oito campos por aula; 40 gabaritos com comparação literal independente; cálculos matemáticos; distribuição dos sorteios; fluxo completo de diagnóstico, aula, exercícios, erro e revisão; validação de backup e identidade.
- Preservação de MAT-01 a MAT-08: SHA-256 de `JSON.stringify` do conteúdo anterior verificado para 160 questões, 40 aulas e diagnósticos dos 8 módulos, sem alteração.
- Requisitos de interface visual no navegador e autorização real do Drive: **homologação prática pendente**, sem alegação de aprovação.

## 5. Continuidade

A Fase D06 pode avançar para MAT-11 e MAT-12 após a publicação manual deste lote. A matriz curricular deve ser consultada antes de definir o conteúdo pedagógico de cada módulo seguinte.
