# Fase D18 — Relatório pedagógico

**Aplicativo:** MAT-RACLOG-ESTUDO  
**Base:** D17 publicada no repositório `profeniclas-lab/MAT-RACLOG-ESTUDO`, branch `nova-arquitetura`, commit `dc269a7898fa5ad89b0bda512e55c6c16f3313b7`.  
**Disciplina:** Raciocínio Lógico.  
**Módulos:** RAC-11 e RAC-12, cada um com cinco subtópicos.

## Objetivo e abrangência

RAC-11 — Raciocínio lógico-matemático aplicado:
1. Problemas de idades e relações entre quantidades.
2. Sistemas simples de restrições e comparação.
3. Problemas de proporções e repartições.
4. Raciocínio reverso e operações inversas.
5. Estratégias de casos e eliminação de alternativas.

RAC-12 — Princípios de contagem e probabilidade lógica:
1. Contagem por etapas e princípio multiplicativo.
2. Casos possíveis versus casos favoráveis.
3. Contagem sem duplicação de possibilidades.
4. Probabilidade em sorteios hipotéticos.
5. Problemas integrados com diagramas e tabelas.

## Contrato pedagógico atendido

Cada um dos dez subtópicos contém:
- Um cartão de diagnóstico com pergunta frontal e resposta explicativa no verso.
- Uma aula individual com objetivo, conceito, explicação, exemplo resolvido, dica de prova, resumo, pergunta de revisão e resposta.
- Quatro questões autorais comentadas: uma média C/E; uma média em formato variado; duas difíceis.

Em cada tentativa, o motor apresenta todas as dez médias de um módulo e sorteia seis dentre as dez difíceis. As questões não selecionadas continuam disponíveis no Banco de Questões. Todos os sete formatos previstos estão presentes no lote: `ce`, `vfseq`, `afirmacoes`, `associacao`, `lacunas`, `classica` e `caso`.

As questões incluem enunciado, quatro alternativas na maioria dos formatos (duas em C/E), índice da resposta correta, comentários específicos por alternativa, explicação, conceito, pegadinha, dica de concurso, exemplo inédito e desafio. O sistema embaralha as alternativas não C/E e atualiza o índice visual de correção sem trocar o gabarito semântico.

## Revisão matemática e editorial

- Idades: teste de diferença constante, equações com datas e checagem por substituição.
- Restrições: casos enumerados, desigualdades estritas, unicidade e pares de valores.
- Repartições: pesos diretos e inversos e conferência da soma de parcelas.
- Operações inversas: reversão de etapas e ordem das operações.
- Contagem: princípio multiplicativo com exclusões, combinações sem ordem, filas com blocos.
- Probabilidade: espaço amostral, inclusão-exclusão, com e sem reposição, evento condicional.
- Diagramas: interseção, união, partes exclusivas e complemento.

A bateria D18 usa respostas estáticas para os 40 itens e enumeração independente para problemas selecionados de combinatória, probabilidade e restrições. Não se deve interpretar o teste automático como revisão humana exaustiva de cada frase; a homologação pedagógica final pode incluir leitura amostral no navegador.

## Inventário acumulado após instalar

| Medida | Valor |
|---|---:|
| Módulos planejados | 38 |
| Módulos disponíveis | 36 |
| Módulos em preparação (RAC-13 e RAC-14) | 2 |
| Aulas | 180 |
| Diagnósticos | 180 |
| Questões autorais | 720 |
| RAC-11/RAC-12 novos | 40 questões, 10 aulas, 10 diagnósticos |

**Preservação:** hashes dos 480 itens de Matemática e dos 200 itens anteriores de Raciocínio Lógico foram conferidos; aulas e diagnósticos prévios também foram comparados por hash. O isolamento de `appId`, localStorage, formato de backup e tema permanece inalterado.

## Homologação

- [x] Validação dos IDs e pré-requisitos do currículo.
- [x] Estrutura dos cartões e oito campos de cada aula.
- [x] Gabaritos estáticos das 40 questões.
- [x] Integridade dos sete formatos e distribuição das dificuldades.
- [x] Sorteios de 100 tentativas por módulo.
- [x] Fluxo de correção, autoavaliação, banco de erros e revisão.
- [x] Regressão das fases anteriores.
- [x] Testes automatizados: **233/233 aprovados**.
- [x] Sintaxe dos arquivos JavaScript.
- [ ] Navegação visual no navegador após publicação.
- [ ] Login e operação real do Google Drive após publicação.

**Não houve commit no GitHub durante a preparação.**
