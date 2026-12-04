# MAT-RACLOG-ESTUDO — Fase E03: auditoria de mérito (resultado)

**Base exata:** `nova-arquitetura`, commit `180cec904fa8714eee0e1ae30a9c1b040584864b` (Fase E02).  
**Escopo:** questões autorais de Matemática e Raciocínio Lógico; auditoria técnica e amostra estratificada de mérito.  
**Conclusão:** **homologação pedagógica integral NÃO concedida**. Não foi identificada divergência demonstrável nos gabaritos efetivamente recalculados nesta fase, mas a verificação independente individual das 760 questões ainda não foi realizada.

## O que foi conferido

| Verificação | Resultado | Alcance / limite |
|---|---|---|
| Integridade da E02, arquitetura e bancos | Aprovada | 760 questões; 38 módulos; 190 subtópicos |
| Regressão do aplicativo | **270/270 testes** | 265 existentes + 5 novos |
| Recalcular ou enumerar a resposta sem utilizar `q.answer` como fonte da conta | **76/76 resultados concordantes** | **2 itens por módulo**, 10% do banco; cálculo, lógica e enumeração; não substitui resolução cega dos outros 684 |
| Gabaritos e alternativas originais | **Preservados** | Bancos `questions.js` MAT/RAC idênticos à E02 |
| C/E | 190 questões | Lidos para triagem de consistência; o padrão editorial exige melhor variedade |
| Distratores de até 39 caracteres identificados na E02 | **92 comentários revisados por triagem textual** | Não foi demonstrado que um comentário curto esteja matematicamente errado; análise integral de plausibilidade dos 1.710 distratores permanece pendente |
| Equivalências numéricas entre alternativas | **2 questões sinalizadas** | Ver notas abaixo; não há segunda alternativa correta demonstrada |
| Sorteio das médias no início de nova tentativa | **Corrigido** | Mantidas duas médias por subtópico e as seis difíceis; nenhuma resposta ou tentativa antiga alterada |

## Achados de mérito e qualidade

### 1. Padrão previsível de Certo/Errado

Em **19 de 38 módulos**, a sequência dos cinco gabaritos C/E alterna perfeitamente (`C-E-C-E-C` ou `E-C-E-C-E`). Em **MAT-01 e MAT-06**, as cinco respostas são **Certo**. Isso é um sinal de construção artificial dos itens, não uma prova de que o gabarito esteja incorreto.

**Correção segura aplicada:** a ordem das dez questões médias é embaralhada quando uma **nova** sessão de exercícios é criada. Continuam existindo cinco médias C/E e cinco médias variadas em um módulo com cinco subtópicos, seguidas de seis difíceis sorteadas. O embaralhamento das alternativas das questões não-C/E já existia e foi preservado. Sessões iniciadas anteriormente continuam com sua lista persistida. Os gabaritos originais de C/E não foram alterados.

**Pendência de mérito:** versões futuras das questões C/E precisam ser redigidas com respostas verdadeiras e falsas menos previsíveis, com **versionamento de ID** e plano de compatibilidade do histórico antes de substituir itens que já podem ter sido respondidos.

### 2. Alternativas com a mesma representação numérica

- `Q-MAT-02-001-02`: a resposta `2/3` é a fração irredutível de `24/36`; a alternativa `4/6` tem o mesmo valor **mas não é irredutível**. Portanto, o gabarito atual permanece único no contexto do enunciado. Há também duas representações de `3/4` entre os distratores, o que pode reduzir seu poder discriminatório.
- `Q-MAT-02-004-04`: os distratores `9/20` e `45/100` são ambos iguais a `0,45`; nenhum representa a dízima `0,454545...` cujo resultado irredutível é `5/11`. **Não há segundo gabarito correto**, mas existe redundância de distratores, que merece substituição versionada.

**Decisão:** não alterar opções, enunciados nem IDs silenciosamente. Isso protegerá a interpretação de históricos de respostas, erros e revisões já gravados.

### 3. Distribuição das alternativas salvas no código

Entre as 570 questões com quatro opções, os índices do gabarito na **ordem de armazenamento** são A=146, B=214, C=161 e D=49. Esse desequilíbrio existe no arquivo, mas o motor já embaralha a ordem visível das alternativas; ele **não deve ser interpretado automaticamente como desequilíbrio na tela**. Não foi modificada a lógica de embaralhamento de alternativas.

## Independência e limites da auditoria

A bateria E03 contém 76 conferências com **cálculo, avaliação de lógica ou enumeração de casos construídos a partir dos dados do enunciado**; o teste compara o resultado obtido com a opção marcada no banco. Os 760 itens continuam submetidos às verificações estruturais já presentes. **Isso não equivale à resolução cega dos 760 itens**: permanecem 684 sem uma resolução independente individual documentada nesta etapa, além da necessidade de revisar a plausibilidade de todos os distratores e as aulas de ponta a ponta.

Em especial, a análise de comentários curtos não demonstra que os outros comentários estejam corretos ou que todas as alternativas sejam pedagogicamente adequadas. Os testes em execução não substituem revisão por especialistas de Matemática e Raciocínio Lógico.

## Mudanças no pacote

- `js/features/exercises.js`: embaralhamento da **ordem** das questões médias ao criar uma sessão, sem alterar quantidade nem campos pedagógicos.
- `tests/mat-fase-e03-merito.test.mjs`: cinco testes novos (76 cálculos/enumerações, previsibilidade de C/E, opções textualmente distintas, variabilidade de ordem da sessão e equivalência de frações).
- `docs/FASE_E03_INVENTARIO_MERITO.json`: inventário de **760 IDs**, com indicação explícita dos **76** conferidos por cálculo e dos **684** ainda pendentes de resolução individual, e alertas por item.
- Documentação, instalação e manifesto SHA-256.

## Critérios para concluir a homologação integral

1. Registrar resolução **sem consultar o gabarito** para os 684 itens ainda não cobertos por cálculo/enumeração nesta fase; revisar também a qualidade contextual dos 76 itens amostrados.
2. Examinar plausibilidade e unicidade de todas as alternativas, tratando especialmente os dois itens com equivalências numéricas.
3. Reescrever questões C/E excessivamente previsíveis **com versionamento**, preservando histórico e respostas de tentativas anteriores.
4. Homologar navegação, acessibilidade, gráficos e autenticação/restauração efetiva do Google Drive em navegador real.

**Nenhum commit foi criado.** OAuth, localStorage, arquivos de backup, IDs de questões, gabaritos, diagnósticos e aulas permanecem intactos. Os bancos de questões não estão no ZIP porque não sofreram alterações.
