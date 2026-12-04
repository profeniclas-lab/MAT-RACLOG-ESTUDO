# Fase D10 — Relatório pedagógico e técnico

**Projeto:** MAT-RACLOG-ESTUDO · branch `nova-arquitetura`
**Commit de base:** `e0fc0e7b3425c2e5815705f2c46980e39bfd70aa` (D09 publicada).

## Conteúdo entregue

| Módulo | Conteúdo | Flashcards de diagnóstico | Aulas | Questões autorais |
|---|---|---:|---:|---:|
| MAT-19 | Ângulos, triângulos e relações geométricas | 5 | 5 | 20 |
| MAT-20 | Geometria plana: perímetros e áreas | 5 | 5 | 20 |

**Total novo:** 10 subtópicos, 10 cartões diagnósticos, 10 aulas, 40 questões (20 médias e 20 difíceis).
**Total acumulado:** 20 de 38 módulos disponíveis; 100 cartões, 100 aulas e 400 questões autorais; 18 módulos em preparação.

## Subtópicos

### MAT-19 — Ângulos, triângulos e relações geométricas
- `MAT-19-001` — Ângulos e retas paralelas
- `MAT-19-002` — Triângulos: tipos e soma dos ângulos
- `MAT-19-003` — Congruência e semelhança básicas
- `MAT-19-004` — Teorema de Pitágoras
- `MAT-19-005` — Perímetros, diagonais e problemas geométricos

### MAT-20 — Geometria plana: perímetros e áreas
- `MAT-20-001` — Quadriláteros e polígonos usuais
- `MAT-20-002` — Perímetros e áreas de retângulos e triângulos
- `MAT-20-003` — Áreas de paralelogramos e trapézios
- `MAT-20-004` — Circunferência, círculo e setor básico
- `MAT-20-005` — Figuras compostas e áreas sombreadas

## Regras pedagógicas mantidas

- Diagnóstico: **1 cartão por subtópico**, frente e verso, com autoavaliação Eu sei / Tenho dúvida / Não sei.
- Aulas: 1 por subtópico, com objetivo, conceito, explicação, exemplo resolvido, dica de prova, síntese e pergunta/resposta de revisão.
- Banco autoral: 1 média C/E + 1 média variada + 2 difíceis por subtópico; total de 20 por módulo.
- Exercícios: 10 médias fixas e **6 difíceis sorteadas** entre os 10 itens difíceis de cada módulo, com cobertura dos 5 subtópicos; 16 questões por tentativa.
- Sete formatos contemplados: C/E, sequência V/F, assertivas I–III, associação, lacunas, clássica e estudo de caso curto.
- Correção explicada, comentários individuais, conceito, pegadinha, dica, exemplo inédito e desafio.
- Cinco C/E com gabarito Certo e cinco com Errado; alternativas variáveis embaralhadas pelo motor.

## Verificações matemáticas e pedagógicas

- MAT-19: suplementares 180°, complementares 90°, alternos internos em paralelas; desigualdade triangular estrita e soma angular 180°.
- Semelhança: ângulos preservados; comprimentos/perímetros multiplicados por k; áreas por k². Não confundir com congruência.
- Pitágoras: apenas triângulos retângulos; hipotenusa oposta ao ângulo reto, sendo maior lado.
- Perímetro é comprimento do contorno, distinto da diagonal e da área.
- MAT-20: soma interna de polígonos convexos (n−2)180°; retângulos e triângulos com altura perpendicular.
- Paralelogramo=bh; trapézio=(B+b)h/2; losango=Dd/2.
- Circunferência C=2πr; círculo A=πr²; setores proporcionais ao ângulo central; perímetro de semicírculo inclui diâmetro.
- Figuras compostas: subtrair recortes ou acrescentar áreas não sobrepostas; cuidado com uniões e interseções.
- Quando a definição de trapézio é necessária, usar explicitamente a convenção adotada (exatamente um par de paralelas).
- Todas as perguntas são autossuficientes em texto e não necessitam de imagem externa ou renderizador LaTeX.

## Validação técnica

- **137/137 testes automatizados aprovados:** 125 de regressão e 12 específicos da D10.
- Conferência explícita das 40 respostas corretas e validações aritméticas independentes de geometria.
- 100 sorteios por módulo, validando número de questões, cobertura e ordem das alternativas.
- Sessão integral com correção, autoavaliação, erro e revisão adaptativa; diagnóstico e backup MAT/RAC preservados.
- Hash JSON estrutural dos 360 itens, 90 aulas e 90 grupos diagnósticos anteriores, sem alteração.
- Sintaxe de todos os JS/MJS distribuídos e integridade ZIP verificadas.
- Não foram modificados: Client ID OAuth, identidade localStorage, backups, interface, motor, conteúdos PT/INF/ADM ou o repositório original.
- **Pendente:** homologação manual no navegador e autenticação real Google Drive após publicação.

## Próxima etapa

Fase D11 — MAT-21 (geometria espacial) e MAT-22 (tabelas, gráficos e indicadores), segundo catálogo.
