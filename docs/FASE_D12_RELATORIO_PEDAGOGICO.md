# Fase D12 — Relatório pedagógico e técnico

**Projeto:** MAT-RACLOG-ESTUDO · branch `nova-arquitetura`
**Commit de base:** `df56d3a1f97c1ee7b87bb1ec2bb31e6b993a3ec3` (D11 publicada).

## Entrega curricular

| Módulo | Conteúdo | Diagnósticos | Aulas | Questões autorais |
|---|---|---:|---:|---:|
| MAT-23 | Estatística descritiva | 5 | 5 | 20 |
| MAT-24 | Contagem, combinatória e probabilidade | 5 | 5 | 20 |

**Novidade:** 10 subtópicos; 10 flashcards diagnósticos; 10 aulas; 40 questões autorais, sendo 20 médias e 20 difíceis.
**Acumulado:** 24/38 módulos disponíveis; 120 cartões de diagnóstico; 120 aulas e 480 questões autorais. Todos os 14 módulos RAC permanecem em preparação.

## Subtópicos

### MAT-23 — Estatística descritiva
- `MAT-23-001` — População, amostra e variáveis
- `MAT-23-002` — Média aritmética simples e ponderada
- `MAT-23-003` — Mediana e moda
- `MAT-23-004` — Amplitude e noções de dispersão
- `MAT-23-005` — Leitura crítica de indicadores e médias

### MAT-24 — Contagem, combinatória e probabilidade
- `MAT-24-001` — Princípios aditivo e multiplicativo de contagem
- `MAT-24-002` — Permutações, arranjos e combinações básicas
- `MAT-24-003` — Espaço amostral e eventos
- `MAT-24-004` — Probabilidade clássica e evento complementar
- `MAT-24-005` — Probabilidade de eventos sucessivos simples

## Estrutura pedagógica

- Diagnóstico: **um cartão por subtópico**, pergunta na frente e resposta no verso; estudante informa Eu sei, Tenho dúvida ou Não sei.
- Aula: **uma por subtópico**, incluindo objetivo, conceito, explicação, exemplo resolvido, dica de prova, síntese, pergunta de revisão e resposta.
- Questões por subtópico: 1 média C/E, 1 média de formato variado e 2 difíceis de formatos variados.
- Exercícios por módulo: 10 médias (2 de cada subtópico) + 6 difíceis sorteadas, totalizando **16 por tentativa**.
- Banco de questões: todas as 20 questões autorais de cada novo módulo permanecem disponíveis.
- Sete formatos: C/E, sequência V/F, assertivas I/II/III, associação, lacunas, múltipla escolha clássica e situação-problema.
- Questões com correção, comentários de cada alternativa, pegadinhas, dica de concurso, exemplo inédito e desafio.
- C/E tem 5 respostas Certo e 5 respostas Errado, evitando uniformidade de gabarito.

## Critérios de precisão matemática

- MAT-23: população e amostra; classificação das variáveis; médias simples e ponderadas; mediana e moda; dispersão e variância populacional explicitamente definida; leitura de médias de grupos com tamanhos diferentes.
- Na variância, o divisor n foi declarado expressamente para evitar confusão entre variância populacional e amostral.
- MAT-24: princípios aditivo e multiplicativo; comissão sem ordem versus atribuição de cargos; espaço amostral com ordem definida; probabilidades clássicas apenas sob equiprobabilidade; eventos complementares e retiradas com/sem reposição.
- Nenhuma questão depende de imagens externas; todos os dados necessários constam nos enunciados.

## Validação automatizada

- **161/161 testes passaram**: 149 testes de regressão mais 12 testes da D12.
- Gabaritos das 40 questões conferidos por tabela literal de alternativas corretas.
- Duas baterias de cálculos independentes verificam operações de estatística, combinatória e probabilidade.
- 100 sorteios por módulo conferem 10 médias, 6 difíceis, uma média C/E por subtópico e cobertura de todos os cinco subtópicos.
- Diagnóstico, aula, sessão inteira de 16 questões, correção, autoclassificação, registro de erro, revisão adaptativa e validação do backup foram exercitados.
- SHA-256 do JSON original confirma preservação de **440 questões, 110 aulas e 110 diagnósticos** de MAT-01 a MAT-22.
- Checagem sintática de todos os JavaScript modificados; hashes de cada arquivo do pacote e integridade do ZIP.
- Não alterados: motor do aplicativo, Client ID OAuth, localStorage, backup, dados PT, Info, Admin ou repositório original.
- **Pendências:** homologação visual manual no navegador publicado e teste real de Google Drive.

## Próxima fase

A Matemática (MAT-01 a MAT-24) está inteiramente publicada com conteúdos autorais. A próxima fase pedagógica será RAC-01 e RAC-02, iniciando os 14 módulos de Raciocínio Lógico.
