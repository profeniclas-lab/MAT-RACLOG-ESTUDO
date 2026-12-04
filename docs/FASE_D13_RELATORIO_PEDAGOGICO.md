# Fase D13 — Relatório pedagógico e técnico

**Projeto:** MAT-RACLOG-ESTUDO · branch `nova-arquitetura`
**Commit de base:** `c2d2a7d5cc76775696c0ffa3d3feddb45004534f` (D12 publicada).

## Entrega curricular

| Módulo | Conteúdo | Cartões | Aulas | Questões |
|---|---|---:|---:|---:|
| RAC-01 | Proposições, sentenças e valores lógicos | 5 | 5 | 20 |
| RAC-02 | Conectivos e linguagem simbólica | 5 | 5 | 20 |

**Acumulado:** 26 módulos publicados (24 MAT e 2 RAC), 12 módulos RAC em preparação; 130 diagnósticos, 130 aulas e 520 questões autorais.

## Subtópicos

### RAC-01 — Proposições, sentenças e valores lógicos
- `RAC-01-001` — Sentenças abertas, fechadas e não proposições
- `RAC-01-002` — Proposições simples e compostas
- `RAC-01-003` — Valores lógicos e princípio da não contradição
- `RAC-01-004` — Representação simbólica de proposições
- `RAC-01-005` — Leitura de enunciados sem ambiguidades

### RAC-02 — Conectivos e linguagem simbólica
- `RAC-02-001` — Negação e conjunção
- `RAC-02-002` — Disjunção inclusiva e exclusiva
- `RAC-02-003` — Condicional: se... então
- `RAC-02-004` — Bicondicional: se e somente se
- `RAC-02-005` — Tradução entre linguagem natural e símbolos

## Estrutura pedagógica

- Diagnóstico: **um flashcard por subtópico**, frente com pergunta e verso com resposta completa; autoavaliação Eu sei / Tenho dúvida / Não sei.
- Aulas: uma por subtópico, contendo objetivo, conceito, explicação, exemplo, dica de concurso, síntese, pergunta e resposta de revisão.
- Questões: quatro por subtópico: **uma média C/E, uma média de outro formato e duas difíceis de formatos variados**.
- Exercícios: **10 médias obrigatórias** (duas por cada subtópico) e **6 difíceis sorteadas** entre as 10 disponíveis = 16 por tentativa.
- Banco de Questões: as 40 novas questões estão disponíveis para filtros e sessões independentes.
- Formatos contemplados: C/E, sequência V/F, assertivas I-II-III, associação, lacunas, múltipla escolha e situação-problema.
- Cada item possui quatro alternativas ou C/E; gabarito por índice começando em zero; explicação, comentários para cada alternativa, conceito, pegadinha, dica, exemplo inédito e desafio.
- Os itens C/E foram equilibrados: cinco “Certo” e cinco “Errado”.

## Rigor lógico e boas práticas

- Na lógica proposicional clássica, perguntas, comandos e sentenças abertas sem atribuição não são proposições com valor lógico determinado.
- “Ou” inclusivo (∨) aceita (V,V); “ou” exclusivo (⊕) aceita exatamente uma proposição V.
- Condicional (p→q) é falsa só em (V,F); equivale a ¬p∨q e a ¬q→¬p; recíproca q→p não equivale em geral.
- Bicondicional (p↔q) vale V quando os valores coincidem; equivale a (p→q)∧(q→p).
- De Morgan: ¬(p∧q)=¬p∨¬q e ¬(p∨q)=¬p∧¬q. Parênteses explicitam o escopo.
- Traduções: “A se B” = B→A; “A somente se B” = A→B; “A se e somente se B” = A↔B.
- Não foram usadas figuras externas; todos os contextos e símbolos constam dos textos das questões.

## Homologação técnica

- **173 de 173 testes automatizados aprovados**: 161 de regressão mais 12 específicos da D13.
- Conferência explícita das 40 alternativas corretas; contratos de publicação completos; sete formatos; contagens e exclusividade das alternativas.
- Tabelas-verdade independentes do conteúdo das questões (quatro combinações de p,q) para conjunção, disjunções, negações, implicação, contrapositiva e bicondicional.
- 100 sorteios simulados para cada um dos novos módulos; 10 médias + 6 difíceis, uma difícil de cada subtópico.
- Sessão completa de 16 exercícios, correção, justificativas, autoavaliação, fila de revisão e validação de backup próprio.
- Comparação de SHA-256 do JSON: **480 questões, 120 aulas e 24 grupos diagnósticos de Matemática preservados sem qualquer mudança**.
- Checagem sintática dos arquivos JS modificados, SHA-256 individual e integridade de ZIP.
- Arquivos de Matemática não são incluídos no pacote nem modificados.
- Motor de exercícios, identidade, Client ID OAuth, localStorage, tema, backups e Google Drive não foram alterados.
- **Pendente:** homologação visual na versão publicada e autorização real do Google Drive em navegador com usuário autenticado.

## Próximo lote

Fase D14 — RAC-03 e RAC-04, prosseguindo a produção de Raciocínio Lógico.
