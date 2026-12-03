/** MAT-RACLOG-ESTUDO — 24 módulos de Matemática. Fase C: planejamento, não conteúdo liberado. */
export const MAT_MODULES = Object.freeze([
  {
    "id": "MAT-01",
    "area": "MAT",
    "title": "Conjuntos numéricos e operações fundamentais",
    "priority": "alta",
    "objective": "Dominar operações com números naturais, inteiros e racionais na resolução de situações cotidianas.",
    "prerequisites": [],
    "subtopics": [
      {
        "id": "MAT-01-001",
        "title": "Números naturais, inteiros, racionais e reais",
        "priority": "alta"
      },
      {
        "id": "MAT-01-002",
        "title": "Ordem, comparação e reta numérica",
        "priority": "alta"
      },
      {
        "id": "MAT-01-003",
        "title": "Adição e subtração com sinais",
        "priority": "alta"
      },
      {
        "id": "MAT-01-004",
        "title": "Multiplicação e divisão e regras de sinais",
        "priority": "alta"
      },
      {
        "id": "MAT-01-005",
        "title": "Problemas com operações combinadas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-02",
    "area": "MAT",
    "title": "Frações, decimais e dízimas",
    "priority": "alta",
    "objective": "Converter e operar representações fracionárias e decimais sem erros de interpretação.",
    "prerequisites": [
      "MAT-01"
    ],
    "subtopics": [
      {
        "id": "MAT-02-001",
        "title": "Frações equivalentes e simplificação",
        "priority": "alta"
      },
      {
        "id": "MAT-02-002",
        "title": "Operações com frações e números mistos",
        "priority": "alta"
      },
      {
        "id": "MAT-02-003",
        "title": "Decimais finitos e valor posicional",
        "priority": "alta"
      },
      {
        "id": "MAT-02-004",
        "title": "Conversão entre fração, decimal e dízima",
        "priority": "alta"
      },
      {
        "id": "MAT-02-005",
        "title": "Problemas com partilhas e quantidades fracionárias",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-03",
    "area": "MAT",
    "title": "Potenciação, radiciação e notação científica",
    "priority": "media",
    "objective": "Empregar potências, raízes e ordens de grandeza em cálculos e problemas.",
    "prerequisites": [
      "MAT-01",
      "MAT-02"
    ],
    "subtopics": [
      {
        "id": "MAT-03-001",
        "title": "Propriedades de potências e expoentes inteiros",
        "priority": "media"
      },
      {
        "id": "MAT-03-002",
        "title": "Raízes quadradas, cúbicas e simplificações",
        "priority": "media"
      },
      {
        "id": "MAT-03-003",
        "title": "Potências de dez e notação científica",
        "priority": "media"
      },
      {
        "id": "MAT-03-004",
        "title": "Operações com expressões de potências e raízes",
        "priority": "media"
      },
      {
        "id": "MAT-03-005",
        "title": "Ordens de grandeza e estimativas numéricas",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-04",
    "area": "MAT",
    "title": "Divisibilidade, números primos, MMC e MDC",
    "priority": "alta",
    "objective": "Reconhecer múltiplos e divisores e selecionar MMC ou MDC em problemas.",
    "prerequisites": [
      "MAT-01"
    ],
    "subtopics": [
      {
        "id": "MAT-04-001",
        "title": "Critérios de divisibilidade",
        "priority": "alta"
      },
      {
        "id": "MAT-04-002",
        "title": "Números primos e fatoração",
        "priority": "alta"
      },
      {
        "id": "MAT-04-003",
        "title": "Mínimo múltiplo comum (MMC)",
        "priority": "alta"
      },
      {
        "id": "MAT-04-004",
        "title": "Máximo divisor comum (MDC)",
        "priority": "alta"
      },
      {
        "id": "MAT-04-005",
        "title": "Problemas de ciclos, agrupamentos e repartições",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-05",
    "area": "MAT",
    "title": "Expressões numéricas e resolução de problemas",
    "priority": "alta",
    "objective": "Executar cálculos com prioridade correta e interpretar problemas aritméticos.",
    "prerequisites": [
      "MAT-01",
      "MAT-02"
    ],
    "subtopics": [
      {
        "id": "MAT-05-001",
        "title": "Hierarquia das operações e agrupamentos",
        "priority": "alta"
      },
      {
        "id": "MAT-05-002",
        "title": "Uso de sinais e valores absolutos",
        "priority": "alta"
      },
      {
        "id": "MAT-05-003",
        "title": "Estimativas e checagem da plausibilidade",
        "priority": "alta"
      },
      {
        "id": "MAT-05-004",
        "title": "Tradução de enunciados em operações",
        "priority": "alta"
      },
      {
        "id": "MAT-05-005",
        "title": "Problemas aritméticos contextualizados",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-06",
    "area": "MAT",
    "title": "Razão, proporção e divisão proporcional",
    "priority": "alta",
    "objective": "Identificar relações proporcionais e resolver repartições diretas ou inversas.",
    "prerequisites": [
      "MAT-02"
    ],
    "subtopics": [
      {
        "id": "MAT-06-001",
        "title": "Razão entre grandezas e taxas",
        "priority": "alta"
      },
      {
        "id": "MAT-06-002",
        "title": "Proporções e propriedade fundamental",
        "priority": "alta"
      },
      {
        "id": "MAT-06-003",
        "title": "Grandezas diretamente proporcionais",
        "priority": "alta"
      },
      {
        "id": "MAT-06-004",
        "title": "Grandezas inversamente proporcionais",
        "priority": "alta"
      },
      {
        "id": "MAT-06-005",
        "title": "Divisão em partes proporcionais",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-07",
    "area": "MAT",
    "title": "Regra de três, escalas e grandezas",
    "priority": "alta",
    "objective": "Resolver situações de proporcionalidade simples e composta com unidades compatíveis.",
    "prerequisites": [
      "MAT-06",
      "MAT-18"
    ],
    "subtopics": [
      {
        "id": "MAT-07-001",
        "title": "Regra de três simples direta",
        "priority": "alta"
      },
      {
        "id": "MAT-07-002",
        "title": "Regra de três simples inversa",
        "priority": "alta"
      },
      {
        "id": "MAT-07-003",
        "title": "Regra de três composta",
        "priority": "alta"
      },
      {
        "id": "MAT-07-004",
        "title": "Escalas e leitura de mapas e plantas",
        "priority": "alta"
      },
      {
        "id": "MAT-07-005",
        "title": "Consumo, produtividade e velocidade média",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-08",
    "area": "MAT",
    "title": "Porcentagem e variação percentual",
    "priority": "alta",
    "objective": "Calcular percentuais, acréscimos, descontos e variações sucessivas.",
    "prerequisites": [
      "MAT-02",
      "MAT-06"
    ],
    "subtopics": [
      {
        "id": "MAT-08-001",
        "title": "Porcentagem como razão centesimal",
        "priority": "alta"
      },
      {
        "id": "MAT-08-002",
        "title": "Cálculo de partes e totais",
        "priority": "alta"
      },
      {
        "id": "MAT-08-003",
        "title": "Aumentos e descontos percentuais",
        "priority": "alta"
      },
      {
        "id": "MAT-08-004",
        "title": "Variações percentuais sucessivas",
        "priority": "alta"
      },
      {
        "id": "MAT-08-005",
        "title": "Lucro, prejuízo, margem e comparação de preços",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-09",
    "area": "MAT",
    "title": "Juros simples e descontos",
    "priority": "alta",
    "objective": "Resolver cálculos de juros simples, taxas, prazos e descontos usuais.",
    "prerequisites": [
      "MAT-08"
    ],
    "subtopics": [
      {
        "id": "MAT-09-001",
        "title": "Capital, taxa, prazo, juros e montante",
        "priority": "alta"
      },
      {
        "id": "MAT-09-002",
        "title": "Regime de juros simples",
        "priority": "alta"
      },
      {
        "id": "MAT-09-003",
        "title": "Conversão coerente de taxa e período",
        "priority": "alta"
      },
      {
        "id": "MAT-09-004",
        "title": "Descontos simples e valores nominais",
        "priority": "alta"
      },
      {
        "id": "MAT-09-005",
        "title": "Problemas financeiros em compras e pagamentos",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-10",
    "area": "MAT",
    "title": "Juros compostos e capitalização",
    "priority": "alta",
    "objective": "Calcular crescimento exponencial em operações de juros compostos.",
    "prerequisites": [
      "MAT-08",
      "MAT-09"
    ],
    "subtopics": [
      {
        "id": "MAT-10-001",
        "title": "Diferença entre juros simples e compostos",
        "priority": "alta"
      },
      {
        "id": "MAT-10-002",
        "title": "Montante e valor inicial em juros compostos",
        "priority": "alta"
      },
      {
        "id": "MAT-10-003",
        "title": "Taxas e períodos no regime composto",
        "priority": "alta"
      },
      {
        "id": "MAT-10-004",
        "title": "Taxa equivalente e crescimento acumulado",
        "priority": "alta"
      },
      {
        "id": "MAT-10-005",
        "title": "Problemas de financiamentos e aplicações hipotéticas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-11",
    "area": "MAT",
    "title": "Matemática financeira aplicada à gestão",
    "priority": "media",
    "objective": "Interpretar fluxos de caixa, valores no tempo e comparações financeiras básicas.",
    "prerequisites": [
      "MAT-09",
      "MAT-10"
    ],
    "subtopics": [
      {
        "id": "MAT-11-001",
        "title": "Valor presente e valor futuro",
        "priority": "media"
      },
      {
        "id": "MAT-11-002",
        "title": "Fluxo de caixa: entradas, saídas e saldos",
        "priority": "media"
      },
      {
        "id": "MAT-11-003",
        "title": "Comparação de pagamentos à vista e parcelados",
        "priority": "media"
      },
      {
        "id": "MAT-11-004",
        "title": "Taxa interna de retorno (TIR): interpretação básica",
        "priority": "media"
      },
      {
        "id": "MAT-11-005",
        "title": "Custos e orçamento em problemas administrativos",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-12",
    "area": "MAT",
    "title": "Expressões algébricas e produtos notáveis",
    "priority": "media",
    "objective": "Representar relações por expressões e simplificá-las com segurança.",
    "prerequisites": [
      "MAT-05"
    ],
    "subtopics": [
      {
        "id": "MAT-12-001",
        "title": "Variáveis e tradução algébrica de problemas",
        "priority": "media"
      },
      {
        "id": "MAT-12-002",
        "title": "Operações e redução de termos semelhantes",
        "priority": "media"
      },
      {
        "id": "MAT-12-003",
        "title": "Distributiva e fator comum em evidência",
        "priority": "media"
      },
      {
        "id": "MAT-12-004",
        "title": "Produtos notáveis fundamentais",
        "priority": "media"
      },
      {
        "id": "MAT-12-005",
        "title": "Fatoração e simplificação de expressões",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-13",
    "area": "MAT",
    "title": "Equações e inequações do primeiro grau",
    "priority": "alta",
    "objective": "Modelar e resolver equações e desigualdades lineares.",
    "prerequisites": [
      "MAT-12"
    ],
    "subtopics": [
      {
        "id": "MAT-13-001",
        "title": "Princípio da igualdade e operações equivalentes",
        "priority": "alta"
      },
      {
        "id": "MAT-13-002",
        "title": "Equações lineares e resolução passo a passo",
        "priority": "alta"
      },
      {
        "id": "MAT-13-003",
        "title": "Problemas de idades, preços e quantidades",
        "priority": "alta"
      },
      {
        "id": "MAT-13-004",
        "title": "Inequações de primeiro grau",
        "priority": "alta"
      },
      {
        "id": "MAT-13-005",
        "title": "Verificação e interpretação das soluções",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-14",
    "area": "MAT",
    "title": "Sistemas de equações lineares",
    "priority": "media",
    "objective": "Resolver e interpretar sistemas de duas incógnitas.",
    "prerequisites": [
      "MAT-13"
    ],
    "subtopics": [
      {
        "id": "MAT-14-001",
        "title": "Modelagem de sistemas 2 × 2",
        "priority": "media"
      },
      {
        "id": "MAT-14-002",
        "title": "Método da substituição",
        "priority": "media"
      },
      {
        "id": "MAT-14-003",
        "title": "Método da adição ou eliminação",
        "priority": "media"
      },
      {
        "id": "MAT-14-004",
        "title": "Classificação e consistência de sistemas",
        "priority": "media"
      },
      {
        "id": "MAT-14-005",
        "title": "Problemas de misturas, preços e quantidades",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-15",
    "area": "MAT",
    "title": "Equações e funções quadráticas",
    "priority": "media",
    "objective": "Resolver equações do segundo grau e reconhecer comportamentos quadráticos.",
    "prerequisites": [
      "MAT-12",
      "MAT-13"
    ],
    "subtopics": [
      {
        "id": "MAT-15-001",
        "title": "Equações completas e incompletas do segundo grau",
        "priority": "media"
      },
      {
        "id": "MAT-15-002",
        "title": "Fatoração, raízes e discriminante",
        "priority": "media"
      },
      {
        "id": "MAT-15-003",
        "title": "Fórmula de resolução e verificação",
        "priority": "media"
      },
      {
        "id": "MAT-15-004",
        "title": "Relação entre raízes e coeficientes",
        "priority": "media"
      },
      {
        "id": "MAT-15-005",
        "title": "Problemas simples com máximos, mínimos e áreas",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-16",
    "area": "MAT",
    "title": "Funções, relações e interpretação de gráficos",
    "priority": "media",
    "objective": "Reconhecer funções e interpretar gráficos em contextos quantitativos.",
    "prerequisites": [
      "MAT-13"
    ],
    "subtopics": [
      {
        "id": "MAT-16-001",
        "title": "Conceito de função, domínio e imagem",
        "priority": "media"
      },
      {
        "id": "MAT-16-002",
        "title": "Função afim e coeficientes",
        "priority": "media"
      },
      {
        "id": "MAT-16-003",
        "title": "Gráficos, zeros e taxa de variação",
        "priority": "media"
      },
      {
        "id": "MAT-16-004",
        "title": "Introdução ao gráfico de função quadrática",
        "priority": "media"
      },
      {
        "id": "MAT-16-005",
        "title": "Interpretação de funções em tabelas e situações reais",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-17",
    "area": "MAT",
    "title": "Sequências numéricas, PA e PG",
    "priority": "media",
    "objective": "Reconhecer regularidades e aplicar fórmulas básicas de progressões.",
    "prerequisites": [
      "MAT-05",
      "MAT-12"
    ],
    "subtopics": [
      {
        "id": "MAT-17-001",
        "title": "Padrões de sequências numéricas",
        "priority": "media"
      },
      {
        "id": "MAT-17-002",
        "title": "Progressão aritmética e termo geral",
        "priority": "media"
      },
      {
        "id": "MAT-17-003",
        "title": "Soma de termos de uma PA",
        "priority": "media"
      },
      {
        "id": "MAT-17-004",
        "title": "Progressão geométrica e termo geral",
        "priority": "media"
      },
      {
        "id": "MAT-17-005",
        "title": "Somas e problemas contextualizados de progressões",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-18",
    "area": "MAT",
    "title": "Grandezas, unidades e conversões",
    "priority": "alta",
    "objective": "Converter medidas e interpretar grandezas físicas e financeiras em problemas.",
    "prerequisites": [
      "MAT-01",
      "MAT-02"
    ],
    "subtopics": [
      {
        "id": "MAT-18-001",
        "title": "Sistema internacional e prefixos métricos",
        "priority": "alta"
      },
      {
        "id": "MAT-18-002",
        "title": "Comprimento, massa, capacidade e volume",
        "priority": "alta"
      },
      {
        "id": "MAT-18-003",
        "title": "Tempo e conversões de unidades",
        "priority": "alta"
      },
      {
        "id": "MAT-18-004",
        "title": "Área e unidades quadradas",
        "priority": "alta"
      },
      {
        "id": "MAT-18-005",
        "title": "Velocidade e grandezas compostas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-19",
    "area": "MAT",
    "title": "Ângulos, triângulos e relações geométricas",
    "priority": "media",
    "objective": "Empregar propriedades geométricas básicas na resolução de problemas.",
    "prerequisites": [
      "MAT-18"
    ],
    "subtopics": [
      {
        "id": "MAT-19-001",
        "title": "Ângulos e retas paralelas",
        "priority": "media"
      },
      {
        "id": "MAT-19-002",
        "title": "Triângulos: tipos e soma dos ângulos",
        "priority": "media"
      },
      {
        "id": "MAT-19-003",
        "title": "Congruência e semelhança básicas",
        "priority": "media"
      },
      {
        "id": "MAT-19-004",
        "title": "Teorema de Pitágoras",
        "priority": "media"
      },
      {
        "id": "MAT-19-005",
        "title": "Perímetros, diagonais e problemas geométricos",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-20",
    "area": "MAT",
    "title": "Geometria plana: perímetros e áreas",
    "priority": "alta",
    "objective": "Calcular perímetros e áreas de figuras planas e composições.",
    "prerequisites": [
      "MAT-18",
      "MAT-19"
    ],
    "subtopics": [
      {
        "id": "MAT-20-001",
        "title": "Quadriláteros e polígonos usuais",
        "priority": "alta"
      },
      {
        "id": "MAT-20-002",
        "title": "Perímetros e áreas de retângulos e triângulos",
        "priority": "alta"
      },
      {
        "id": "MAT-20-003",
        "title": "Áreas de paralelogramos e trapézios",
        "priority": "alta"
      },
      {
        "id": "MAT-20-004",
        "title": "Circunferência, círculo e setor básico",
        "priority": "alta"
      },
      {
        "id": "MAT-20-005",
        "title": "Figuras compostas e áreas sombreadas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-21",
    "area": "MAT",
    "title": "Geometria espacial: áreas e volumes",
    "priority": "media",
    "objective": "Calcular capacidades e volumes de sólidos geométricos usuais.",
    "prerequisites": [
      "MAT-18",
      "MAT-20"
    ],
    "subtopics": [
      {
        "id": "MAT-21-001",
        "title": "Prismas e paralelepípedos",
        "priority": "media"
      },
      {
        "id": "MAT-21-002",
        "title": "Cubo, cilindro e volume",
        "priority": "media"
      },
      {
        "id": "MAT-21-003",
        "title": "Pirâmide, cone e esfera: noções",
        "priority": "media"
      },
      {
        "id": "MAT-21-004",
        "title": "Área superficial e planificações simples",
        "priority": "media"
      },
      {
        "id": "MAT-21-005",
        "title": "Problemas com caixas, reservatórios e capacidade",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-22",
    "area": "MAT",
    "title": "Leitura de tabelas, gráficos e indicadores",
    "priority": "alta",
    "objective": "Extrair, comparar e calcular informações quantitativas de representações visuais.",
    "prerequisites": [
      "MAT-08"
    ],
    "subtopics": [
      {
        "id": "MAT-22-001",
        "title": "Tabelas de frequências e totais",
        "priority": "alta"
      },
      {
        "id": "MAT-22-002",
        "title": "Gráficos de barras, colunas e linhas",
        "priority": "alta"
      },
      {
        "id": "MAT-22-003",
        "title": "Gráficos de setores e percentuais",
        "priority": "alta"
      },
      {
        "id": "MAT-22-004",
        "title": "Taxas de crescimento e comparação temporal",
        "priority": "alta"
      },
      {
        "id": "MAT-22-005",
        "title": "Questões com múltiplas fontes de dados",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-23",
    "area": "MAT",
    "title": "Estatística descritiva",
    "priority": "alta",
    "objective": "Calcular e interpretar medidas estatísticas usuais em provas de nível médio.",
    "prerequisites": [
      "MAT-22"
    ],
    "subtopics": [
      {
        "id": "MAT-23-001",
        "title": "População, amostra e variáveis",
        "priority": "alta"
      },
      {
        "id": "MAT-23-002",
        "title": "Média aritmética simples e ponderada",
        "priority": "alta"
      },
      {
        "id": "MAT-23-003",
        "title": "Mediana e moda",
        "priority": "alta"
      },
      {
        "id": "MAT-23-004",
        "title": "Amplitude e noções de dispersão",
        "priority": "alta"
      },
      {
        "id": "MAT-23-005",
        "title": "Leitura crítica de indicadores e médias",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "MAT-24",
    "area": "MAT",
    "title": "Contagem, combinatória e probabilidade",
    "priority": "media",
    "objective": "Aplicar princípios de contagem e probabilidades elementares.",
    "prerequisites": [
      "MAT-04",
      "MAT-23"
    ],
    "subtopics": [
      {
        "id": "MAT-24-001",
        "title": "Princípios aditivo e multiplicativo de contagem",
        "priority": "media"
      },
      {
        "id": "MAT-24-002",
        "title": "Permutações, arranjos e combinações básicas",
        "priority": "media"
      },
      {
        "id": "MAT-24-003",
        "title": "Espaço amostral e eventos",
        "priority": "media"
      },
      {
        "id": "MAT-24-004",
        "title": "Probabilidade clássica e evento complementar",
        "priority": "media"
      },
      {
        "id": "MAT-24-005",
        "title": "Probabilidade de eventos sucessivos simples",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  }
]);
