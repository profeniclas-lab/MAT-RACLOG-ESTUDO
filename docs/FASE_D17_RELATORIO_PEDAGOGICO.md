# Fase D17 — Relatório técnico e pedagógico

**Projeto:** MAT-RACLOG-ESTUDO
**Branch:** `nova-arquitetura`
**Pré-requisito:** Fase D16 instalada; esta D17 foi construída sobre a cópia byte a byte dos quatro bancos da D16.
**Último commit do GitHub consultado (D15):** `59ff178cb3b044e0d017fd4097b8f5910efdbe53`.

## Conteúdos incorporados

| Módulo | Tema | Diagnósticos | Aulas | Questões |
|---|---|---:|---:|---:|
| RAC-09 | Ordenação, posições e relações | 5 | 5 | 20 |
| RAC-10 | Associação de informações e dedução | 5 | 5 | 20 |

**Acumulado após D17:** 34 módulos disponíveis (24 MAT e 10 RAC); quatro módulos RAC em preparação; 170 cartões diagnósticos, 170 aulas e 680 questões autorais.

## Subtópicos e cobertura

### RAC-09 — Ordenação, posições e relações
- `RAC-09-001` — Ordenação linear e classificação
- `RAC-09-002` — Posições relativas e vizinhança
- `RAC-09-003` — Direções e deslocamentos básicos
- `RAC-09-004` — Problemas com filas, lugares e rankings
- `RAC-09-005` — Restrições simultâneas de posição

### RAC-10 — Associação de informações e dedução
- `RAC-10-001` — Quadros de associação entre pessoas e atributos
- `RAC-10-002` — Construção de tabelas de possibilidades
- `RAC-10-003` — Pistas negativas e exclusões
- `RAC-10-004` — Dedução por implicações encadeadas
- `RAC-10-005` — Problemas com múltiplas condições

## Estrutura pedagógica

- Um cartão diagnóstico por subtópico: uma pergunta e resposta para autoavaliação (Eu sei, Tenho dúvida, Não sei).
- Uma aula por subtópico: objetivo, conceito, explicação, exemplo resolvido, dica, resumo, questão de revisão e resposta.
- Quatro questões autorais por subtópico: uma média Certo/Errado, uma média em outro formato, duas difíceis de formatos variados.
- Por tentativa: dez médias obrigatórias (duas por subtópico) e seis difíceis sorteadas, cobrindo todos os cinco subtópicos.
- Sete formatos: C/E, sequência V/F, assertivas I–III, associação, lacunas, múltipla escolha e situação-problema.
- Comentário para cada alternativa, explicação, conceito, pegadinha, dica de concurso, exemplo inédito e desafio.
- As 40 questões também entram no Banco de Questões, com cinco C/E de gabarito Certo e cinco Errado.

## Conferência de raciocínios e gabaritos

- RAC-09: ordem transitiva, relações não determinadas, posições consecutivas, giros e coordenadas cartesianas.
- RAC-09: contagem em filas da frente e de trás; soluções únicas de ordenações testadas por enumeração de permutações.
- RAC-10: associações bijetivas, propagação de exclusões, detecção de indeterminação e número de distribuições compatíveis.
- RAC-10: inferências válidas de modus ponens e modus tollens, além da identificação de afirmação do consequente.
- RAC-10: quadros de quatro pessoas e quatro categorias, conferidos por enumeração completa de permutações.

## Testes

**221 de 221 passaram:** 209 testes de regressão da Fase B até D16 e 12 testes específicos da D17.
- Catálogo com 38 módulos planejados, 34 disponíveis e quatro pendentes.
- Dez diagnósticos e dez aulas completos, 40 questões novas e sete formatos.
- Quarenta gabaritos comparados com mapa estático; verificação das alternativas e comentários individuais.
- Problemas de ordenação e associação verificados por enumeração independente de combinações.
- Cem sorteios por módulo, com dez médias, seis difíceis e cobertura de todos os subtópicos.
- Sessão completa com respostas, erro, correção, autoavaliação e registro de revisão.
- Progresso e backup de MAT-RACLOG íntegros, com rejeição de histórico POR.
- Preservação exata dos 640 itens autorais anteriores, além das 160 aulas e 160 diagnósticos.
- Verificação de sintaxe Node.js e de integridade do arquivo ZIP.

## Limitações e instalação

- Nenhum commit foi criado e o código de OAuth, o isolamento local, os backups e os temas não foram alterados.
- A D17 é incremental sobre a **D16**, que não constava no último commit consultado no momento da preparação.
- Publique a D16 antes da D17 se a sua branch ainda estiver na D15.
- A homologação visual no navegador e a autenticação real do Google Drive exigem verificação após a publicação.

## Próxima etapa

Fase D18 — RAC-11 e RAC-12.
