# Fase D15 — Relatório técnico-pedagógico

**Projeto:** MAT-RACLOG-ESTUDO
**Branch:** `nova-arquitetura`
**Commit público de referência:** `641a59f7cdc537cefa97462ceec1365cca5a6d91` (Fase D14 já publicada e comparada por hash).
**Base de conteúdo obrigatória:** ZIP da Fase D14, SHA-256 `c008663c3f4667130796fa398ce8e4139f31bcceaabbc117199585e2717ce393`.

## Conteúdo incorporado

| Módulo | Tema | Diagnósticos | Aulas | Questões |
|---|---|---:|---:|---:|
| RAC-05 | Negações de frases e quantificadores | 5 | 5 | 20 |
| RAC-06 | Argumentação lógica e validade | 5 | 5 | 20 |

**Acumulado após D15:** 30 módulos disponíveis (24 MAT e 6 RAC), oito RAC em preparação, 150 cartões diagnósticos, 150 aulas e 600 questões autorais.

## Subtópicos e cobertura

### RAC-05 — Negações de frases e quantificadores
- `RAC-05-001` — Negação de conjunção e disjunção
- `RAC-05-002` — Negação de condicionais e bicondicionais
- `RAC-05-003` — Quantificadores universal e existencial
- `RAC-05-004` — Negação de todo, algum e nenhum
- `RAC-05-005` — Problemas com afirmações e negações em provas

### RAC-06 — Argumentação lógica e validade
- `RAC-06-001` — Premissas, conclusão e estrutura argumentativa
- `RAC-06-002` — Validade versus verdade factual
- `RAC-06-003` — Modus ponens e modus tollens
- `RAC-06-004` — Falácias de afirmação do consequente e negação do antecedente
- `RAC-06-005` — Testes de validade por contraexemplo

## Estrutura pedagógica

- Um flashcard diagnóstico por subtópico (pergunta e resposta) para autoavaliação Eu sei / Tenho dúvida / Não sei.
- Uma aula por subtópico com objetivo, conceito, explicação aprofundada, exemplo resolvido, dica de prova, resumo, pergunta de revisão e resposta.
- Para cada subtópico: 1 média C/E + 1 média em outro formato + 2 difíceis em formatos variados (4 autorais).
- Cada tentativa de exercícios por módulo usa as 10 médias obrigatórias e 6 difíceis sorteadas entre 10 disponíveis.
- As seis difíceis cobrem ao menos os cinco subtópicos de cada módulo, antes de repetir algum.
- Os 7 formatos são: C/E, sequência V/F, assertivas, associação, lacunas, múltipla escolha, estudo de caso.
- A correção contém comentários por alternativa, fundamento, conceito, pegadinha, dica de concurso, exemplo inédito e desafio.
- As 40 questões estão disponíveis também no Banco de Questões.
- C/E: 5 gabaritos Certo e 5 Errado para não favorecer padrão previsível.

## Conferência lógica independente

- De Morgan: ¬(p∧q)=¬p∨¬q; ¬(p∨q)=¬p∧¬q. Confirmação das quatro linhas possíveis.
- Negação de implicação: ¬(p→q)=p∧¬q. Contrapositiva ¬q→¬p é equivalente à condicional, não sua negação.
- Negação de bicondicional: ¬(p↔q)=(p∧¬q)∨(¬p∧q) (discordância de valores).
- Quantificadores: ¬∀x P(x) = ∃x ¬P(x); ¬∃x P(x) = ∀x ¬P(x), conferidos em conjuntos finitos.
- Negação de um universal disjuntivo: ¬∀x(D(x)∨P(x))=∃x(¬D(x)∧¬P(x)).
- Argumento válido: impossível premissas todas V e conclusão F; contraexemplo refuta validade.
- Modus ponens (p→q; p ⊢ q) e modus tollens (p→q; ¬q ⊢ ¬p) válidos nas quatro atribuições.
- Afirmação do consequente (p→q; q ⊬ p) e negação do antecedente (p→q; ¬p ⊬ ¬q) falham em p=F,q=V.
- Disjuntivo p∨q; ¬p ⊢ q válido nas quatro atribuições.

## Testes automatizados

**197 de 197 passaram:** 185 testes D01–D14 e isolamentos + 12 novos D15.
- Catálogo 30 publicados/8 pendentes e pré-requisitos RAC-05/RAC-06.
- 10 flashcards, 10 aulas, 40 gabaritos, 7 formatos e validação de comentários.
- 100 sorteios por módulo com 10 médias, 6 difíceis e representação de cinco subtópicos.
- Sessão com erro, correção, autoavaliação, revisão e backup próprio.
- Verificação de identidade da aplicação e rejeição de progresso POR.
- SHA256/JSON de 480 questões MAT, suas 120 aulas e diagnósticos; 80 questões RAC anteriores e aulas/diagnósticos anteriores preservados.
- Verificação sintática de arquivos JavaScript e integridade do ZIP.

## Limites e restrições

- **Ordem garantida:** o ZIP D14 já foi enviado ao GitHub (commit 641a59f7); o ZIP D15 está preparado sobre a versão D14 conferida por hash.
- Nenhum arquivo de Matemática integra este ZIP, e nenhuma questão preexistente foi modificada.
- Cliente OAuth, estado, localStorage, tema e backups inalterados.
- Não foram feitos commits nem alterações remotas.
- Homologação visual e login real do Google Drive são verificações locais pendentes.

## Próxima etapa

Fase D16 — RAC-07 e RAC-08.
