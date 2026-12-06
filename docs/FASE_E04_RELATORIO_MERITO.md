# MAT-RACLOG-ESTUDO — Fase E04
## Revisão de mérito ampliada e versionamento das questões

**Base:** branch `nova-arquitetura`, commit `066a42dd08e4837d8fd57f3861be55e687063966` (E03 publicada).
**Data:** 06/12/2026.
**Resultado:** pacote incremental de correção e ampliação da auditoria. **Não constitui homologação integral de mérito.**

## 1. Revisão de conteúdo

| Indicador | Resultado |
|---|---:|
| Questões originais no catálogo E03 | 760 |
| Conferências individuais E03 | 76 |
| Questões originais conferidas na E04 | 250 |
| C/E avaliados na E04 | 190 de 190 |
| Demais itens revistos na E04 | 60 (MAT-01 a MAT-04) |
| Itens E04 já incluídos na amostra E03 | 8 |
| Novas verificações de originais | 242 |
| Originais cobertos cumulativamente | 318 de 760 (41,8%) |
| Originais ainda pendentes | 442 |
| Divergências de gabarito encontradas nas conferências E04 | 0 |
| Itens reeditados com novo ID V2 | 44 |
| Questões ativas após E04 | 760 |
| Versões arquivadas e resolvíveis por ID | 44 |
| Testes MAT/RAC | 278/278 |

Método: extração de enunciado, tipo e alternativas, sem os campos `answer`, explicação e comentários; julgamento de cada C/E e solução das questões de MAT-01 a MAT-04 com fundamento registrado, seguido de comparação com o banco. Alguns itens da amostra anterior já eram conhecidos. O inventário registra a sobreposição, não soma as conferências repetidas ao total. Não se trata de auditoria por uma segunda pessoa nem de prova formal de todos os itens.

As 44 versões V2 receberam fundamento de elaboração e conferência do gabarito; não houve revisão cega por outro examinador das novas redações. Dos 318 itens originais cobertos, 274 permanecem ativos sem alteração e 44 foram substituídos por versões V2 conferidas na elaboração. Assim, a cobertura de 318 posições curriculares inclui 44 versões novas cuja validação independente externa ainda é recomendada. Permanecem **442 questões ativas sem resolução individual documentada**.

## 2. Correções de alternativas em MAT-02

| Identificador original | Novo identificador | Mudança |
|---|---|---|
| Q-MAT-02-001-02 | Q-MAT-02-001-02-V2 | Troca 6/8 por 3/5; elimina duplicidade do distrator 3/4. Mantém 4/6 como distrator intencional por não ser irredutível. Gabarito 2/3. |
| Q-MAT-02-004-04 | Q-MAT-02-004-04-V2 | Troca 45/100 por 5/9; quatro valores distintos. Gabarito 5/11. |

Os comentários correspondentes foram reescritos. Nenhum índice de alternativa ou resposta de uma tentativa anterior é traduzido automaticamente.

## 3. Diversidade de Certo/Errado

Foram reescritos 42 itens em 21 módulos: os 19 de alternância perfeita e os dois com todas as respostas Certo. Cada módulo conserva cinco médias C/E. O catálogo resultante não tem módulo com as cinco respostas iguais ou alternância perfeita. O sortear de médias da E03 permanece ativo. Isso reduz a previsibilidade, mas não garante aleatoriedade estatística; alguns padrões canônicos ainda se repetem.

## 4. Identidade, histórico e versão ativa

- Os dois bancos originais MAT/RAC permanecem byte a byte iguais à E03; `QUESTIONS` é a fotografia original para comparações históricas. `ACTIVE_QUESTIONS` e `questionsForModule` são o catálogo de prática atual.
- Novas sessões de exercícios, banco e simulado usam apenas IDs ativos. Não aumentam a carga de exercícios (10 médias + 6 difíceis).
- O catálogo completo (`ALL_QUESTION_VERSIONS`, `questionById`, `allQuestionVersionsForModule`) resolve as 760 ativas e as 44 arquivadas, com 804 IDs únicos.
- Sessões iniciadas anteriormente, avaliação, revisões, erros, registro de novas tentativas e validação de backup resolvem o conteúdo da versão exata. Não há migração de respostas, remoção de histórico ou mudança do schema, chave local ou OAuth.
- Os indicadores de domínio e os filtros de novas práticas consideram apenas as questões ativas. Uma versão V2 ainda não respondida não herda como acerto o histórico da anterior; por isso os indicadores podem variar no módulo. Os registros antigos continuam preservados e revisáveis.
- A versão anterior também é reconhecida no planejamento de reinício intencional por módulo. A fase não executa nenhum reinício.

## 5. Testes e limites

Executados os testes `node --test tests/mat-*.test.mjs`: 278 aprovados, zero falhas. O teste D03-08 foi atualizado somente para consultar o catálogo ativo durante uma sessão nova; os testes de gabarito e integridade históricos continuam usando a fotografia original. Oito novos testes verificam a cobertura do inventário, versões e distribuição C/E, frações, seleção ativa e retomada de sessões, revisão, backup e integridade de IDs.

A interface foi exercitada em testes Node com objetos DOM simulados. Não foram executados testes visuais em navegador móvel/desktop nem autenticação/restauração efetiva por Google Drive. Nenhuma questão real de concurso foi importada. A plausibilidade pedagógica de todos os distratores e a revisão integral das aulas permanecem em aberto.

## 6. Próxima etapa proposta (E05)

Concluir a solução dos 442 itens pendentes, em lotes rastreáveis por ID, conferir as 44 versões V2 por nova resolução e revisar todos os distratores ainda não examinados. Só depois considerar encerrada a homologação pedagógica e avançar para a homologação efetiva em navegador/Drive e importação de questões reais.

Nenhum commit foi criado; o ZIP contém apenas arquivos novos ou modificados.
