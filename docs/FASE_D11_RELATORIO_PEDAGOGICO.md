# Fase D11 — Relatório pedagógico e técnico

**Projeto:** MAT-RACLOG-ESTUDO · branch `nova-arquitetura`
**Commit de base:** `78215b7c6bd3d2dae2b3d1aa5fe3d44cb88b806c` (D10 publicada).

## Conteúdo entregue

| Módulo | Conteúdo | Cartões de diagnóstico | Aulas | Questões autorais |
|---|---|---:|---:|---:|
| MAT-21 | Geometria espacial: áreas e volumes | 5 | 5 | 20 |
| MAT-22 | Leitura de tabelas, gráficos e indicadores | 5 | 5 | 20 |

**Total novo:** 10 subtópicos, 10 cartões diagnósticos, 10 aulas, 40 questões (20 médias e 20 difíceis).
**Total acumulado:** 22 de 38 módulos disponíveis; 110 cartões, 110 aulas e 440 questões autorais; 16 módulos em preparação.

## Subtópicos

### MAT-21 — Geometria espacial: áreas e volumes
- `MAT-21-001` — Prismas e paralelepípedos
- `MAT-21-002` — Cubo, cilindro e volume
- `MAT-21-003` — Pirâmide, cone e esfera: noções
- `MAT-21-004` — Área superficial e planificações simples
- `MAT-21-005` — Problemas com caixas, reservatórios e capacidade

### MAT-22 — Leitura de tabelas, gráficos e indicadores
- `MAT-22-001` — Tabelas de frequências e totais
- `MAT-22-002` — Gráficos de barras, colunas e linhas
- `MAT-22-003` — Gráficos de setores e percentuais
- `MAT-22-004` — Taxas de crescimento e comparação temporal
- `MAT-22-005` — Questões com múltiplas fontes de dados

## Regras pedagógicas mantidas

- Diagnóstico: **um cartão por subtópico**, com frente, verso e autoavaliação Eu sei / Tenho dúvida / Não sei.
- Aulas: uma por subtópico, com objetivo, conceito, explicação, exemplo resolvido, dica de prova, síntese e pergunta/resposta de revisão.
- Banco autoral: uma média C/E + uma média variada + duas difíceis por subtópico; 20 por módulo.
- Exercícios: 10 médias fixas e **6 difíceis sorteadas**, com cobertura dos 5 subtópicos; 16 questões por tentativa.
- Sete formatos: Certo/Errado, V/F, assertivas, associação, lacunas, múltipla escolha e caso curto.
- Comentários individuais das alternativas, conceito, pegadinha, dica, exemplo inédito e desafio.
- Distribuição C/E: 5 gabaritos Certo e 5 Errado; motor embaralha alternativas de questões aplicáveis.

## Conteúdos e observações editoriais

- MAT-21: volume de prisma e paralelepípedo = área da base × altura; cubo = a³; cilindro = πr²h.
- Pirâmide e cone têm volume com divisor 3; esfera = 4πr³/3. Diferenciar altura perpendicular e geratriz.
- Áreas superficiais: caixa fechada, sem tampa e planificações; cilindro com fundo e sem tampa.
- Capacidade: 1 m³=1.000 L e 1 cm³=1 mL; considerar percentuais e vazão líquida.
- MAT-22: frequência absoluta, relativa e acumulada; barras, colunas, linhas e legenda das séries.
- Gráfico de setores: graus/360 e proporção do total; não confundir graus com percentuais.
- Comparações temporais: taxas de crescimento sobre a base inicial correta e composições sucessivas.
- Fontes múltiplas: conciliar estoque inicial, entradas e conclusões sem contar subtotais duas vezes.
- Todas as questões possuem enunciado autossuficiente em texto e não dependem de gráfico externo ausente.

## Validação técnica

- **149/149 testes automatizados aprovados:** 137 de regressão e 12 novos da D11.
- Checagem explícita dos 40 gabaritos; cálculos independentes de geometria espacial e leitura de indicadores.
- 100 sorteios por módulo, conferindo 10 médias, 6 difíceis, cobertura dos subtópicos e embaralhamento.
- Sessão integral testada com correção, classificação da resposta, erro e revisão adaptativa; diagnóstico e backup MAT/RAC preservados.
- Comparação por hash JSON dos 400 itens, 100 aulas e 100 grupos diagnósticos anteriores sem alteração.
- Sintaxe JavaScript e integridade ZIP com SHA-256 verificadas.
- Não modificados: Client ID OAuth, localStorage, backups, motor, conteúdos PT/INF/ADM ou repositório original.
- **Pendente:** teste visual manual no navegador publicado e autenticação Google Drive real.

## Próxima etapa

Fase D12 — MAT-23 (Estatística descritiva) e MAT-24 (Contagem, combinatória e probabilidade), conforme catálogo.
