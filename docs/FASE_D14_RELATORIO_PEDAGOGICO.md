# Fase D14 — Relatório técnico-pedagógico

**Projeto:** MAT-RACLOG-ESTUDO
**Branch:** `nova-arquitetura`
**Commit de base:** `cc33fd0df53138a707b906a01420c485765756d1` (Fase D13 publicada).

## Conteúdos incorporados

| Módulo | Tema | Diagnósticos | Aulas | Questões |
|---|---|---:|---:|---:|
| RAC-03 | Tabelas-verdade e proposições compostas | 5 | 5 | 20 |
| RAC-04 | Equivalências lógicas fundamentais | 5 | 5 | 20 |

**Inventário acumulado:** 28 módulos disponíveis (24 MAT + 4 RAC), 10 RAC em preparação, 140 cartões de diagnóstico, 140 aulas e 560 questões autorais.

## Subtópicos

### RAC-03 — Tabelas-verdade e proposições compostas
- `RAC-03-001` — Construção de tabelas para duas proposições
- `RAC-03-002` — Tabelas com três ou mais proposições
- `RAC-03-003` — Tautologia, contradição e contingência
- `RAC-03-004` — Precedência de conectivos e parênteses
- `RAC-03-005` — Resolução de questões com tabelas-verdade

### RAC-04 — Equivalências lógicas fundamentais
- `RAC-04-001` — Dupla negação e leis de De Morgan
- `RAC-04-002` — Equivalência da condicional
- `RAC-04-003` — Contrapositiva da implicação
- `RAC-04-004` — Equivalências envolvendo bicondicional
- `RAC-04-005` — Simplificação de expressões lógicas

## Estrutura obrigatória

- Diagnóstico: um flashcard por subtópico; pergunta na frente, resposta explicativa no verso, autoavaliação Eu sei / Tenho dúvida / Não sei.
- Aula: objetivo, conceito, explicação (superior a 450 caracteres), exemplo, dica de concurso, resumo, pergunta e resposta de revisão.
- Para cada subtópico: uma questão média Certo/Errado, uma média em outro formato e duas difíceis de formatos variados.
- Exercícios por módulo: dez médias (duas por cada um dos cinco subtópicos) + seis difíceis sorteadas entre as dez disponíveis; total de 16 por tentativa.
- A distribuição das difíceis procura cobrir todos os subtópicos antes de repetir um mesmo subtópico.
- Banco de Questões: os 40 novos itens passam a integrar o acervo global, com identificadores RAC e classificação AUTORAL.
- Formatos: C/E, sequência V/F, assertivas I–III, associação, lacunas, múltipla escolha e situação-problema contextualizada.
- Correção: comentários individuais por alternativa, explicação, conceito, pegadinha, dica de concurso, exemplo inédito e desafio.
- Gabaritos Certo/Errado: cinco Certo e cinco Errado, evitando previsibilidade de resposta.

## Conferência conceitual independente

- 2 proposições: 4 linhas; 3 proposições: 8 linhas; 4 proposições: 16 linhas.
- A coluna de p→q em (V,V), (V,F), (F,V), (F,F) é V,F,V,V.
- Em 8 linhas, (p∨q)∧r é verdadeira em exatamente 3; p∧(q∨r) também é V em 3.
- Tautologia tem apenas V; contradição tem apenas F; contingência mistura V e F.
- De Morgan: ¬(p∧q) ≡ ¬p∨¬q e ¬(p∨q) ≡ ¬p∧¬q.
- Condicional: p→q ≡ ¬p∨q ≡ ¬(p∧¬q). Contrapositiva: ¬q→¬p.
- Bicondicional: p↔q ≡ (p→q)∧(q→p) ≡ (p∧q)∨(¬p∧¬q).
- Absorção: p∨(p∧q) ≡ p e p∧(p∨q) ≡ p.
- Distributividade + complemento: (p∨q)∧(p∨¬q) ≡ p.
- Os exemplos foram escritos sem figuras externas e usam símbolos Unicode disponíveis em texto.

## Testes automatizados

**185/185 aprovados:** 173 testes de regressão + 12 testes específicos da D14.
- Conteúdo publicado: 28 de 38 módulos; RAC-05 a RAC-14 seguem em preparação.
- 10 diagnósticos e 10 aulas novos; 40 itens e comentários por alternativa; sete formatos; resposta por índice zero-based.
- 100 sorteios em cada módulo; todas as médias e seis difíceis, com ao menos uma difícil por subtópico.
- Sessão completa com resposta correta e incorreta, seleção do desempenho, fila de revisão e backup validado.
- Avaliação independente das tabelas-verdade (2 e 3 variáveis), De Morgan, contrapositiva, bicondicional e absorção.
- Hashes SHA-256 dos conteúdos pré-existentes: 480 itens de Matemática, 40 itens de RAC-01/02, 120 aulas MAT e 10 RAC, diagnósticos anteriores intactos.
- Sintaxe dos arquivos JavaScript e integridade de arquivo ZIP verificadas.

## Preservação e limites

- Nenhum arquivo pedagógico de Matemática foi alterado ou incluído no ZIP.
- Os dados existentes de RAC-01 e RAC-02 foram preservados; apenas anexamos o novo lote e alteramos status de RAC-03 e RAC-04.
- Motor de exercícios, estado, Client ID OAuth, localStorage, tema e backups permanecem inalterados.
- Não foi realizado commit nem alteração remota no GitHub.
- **Pendente:** homologação visual no GitHub Pages e teste autenticado real do Google Drive em navegador.

## Fase seguinte

Fase D15 — RAC-05 e RAC-06.
