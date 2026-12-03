/** MAT-RACLOG-ESTUDO — 14 módulos de Raciocínio Lógico. Fase C: planejamento, não conteúdo liberado. */
export const RAC_MODULES = Object.freeze([
  {
    "id": "RAC-01",
    "area": "RAC",
    "title": "Proposições, sentenças e valores lógicos",
    "priority": "alta",
    "objective": "Diferenciar proposições e identificar condições de verdade ou falsidade.",
    "prerequisites": [],
    "subtopics": [
      {
        "id": "RAC-01-001",
        "title": "Sentenças abertas, fechadas e não proposições",
        "priority": "alta"
      },
      {
        "id": "RAC-01-002",
        "title": "Proposições simples e compostas",
        "priority": "alta"
      },
      {
        "id": "RAC-01-003",
        "title": "Valores lógicos e princípio da não contradição",
        "priority": "alta"
      },
      {
        "id": "RAC-01-004",
        "title": "Representação simbólica de proposições",
        "priority": "alta"
      },
      {
        "id": "RAC-01-005",
        "title": "Leitura de enunciados sem ambiguidades",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-02",
    "area": "RAC",
    "title": "Conectivos e linguagem simbólica",
    "priority": "alta",
    "objective": "Interpretar negação, conjunção, disjunção, condicional e bicondicional.",
    "prerequisites": [
      "RAC-01"
    ],
    "subtopics": [
      {
        "id": "RAC-02-001",
        "title": "Negação e conjunção",
        "priority": "alta"
      },
      {
        "id": "RAC-02-002",
        "title": "Disjunção inclusiva e exclusiva",
        "priority": "alta"
      },
      {
        "id": "RAC-02-003",
        "title": "Condicional: se... então",
        "priority": "alta"
      },
      {
        "id": "RAC-02-004",
        "title": "Bicondicional: se e somente se",
        "priority": "alta"
      },
      {
        "id": "RAC-02-005",
        "title": "Tradução entre linguagem natural e símbolos",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-03",
    "area": "RAC",
    "title": "Tabelas-verdade e proposições compostas",
    "priority": "alta",
    "objective": "Determinar valores lógicos por meio de tabelas-verdade.",
    "prerequisites": [
      "RAC-02"
    ],
    "subtopics": [
      {
        "id": "RAC-03-001",
        "title": "Construção de tabelas para duas proposições",
        "priority": "alta"
      },
      {
        "id": "RAC-03-002",
        "title": "Tabelas com três ou mais proposições",
        "priority": "alta"
      },
      {
        "id": "RAC-03-003",
        "title": "Tautologia, contradição e contingência",
        "priority": "alta"
      },
      {
        "id": "RAC-03-004",
        "title": "Precedência de conectivos e parênteses",
        "priority": "alta"
      },
      {
        "id": "RAC-03-005",
        "title": "Resolução de questões com tabelas-verdade",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-04",
    "area": "RAC",
    "title": "Equivalências lógicas fundamentais",
    "priority": "alta",
    "objective": "Reconhecer transformações válidas sem alterar o valor lógico.",
    "prerequisites": [
      "RAC-02",
      "RAC-03"
    ],
    "subtopics": [
      {
        "id": "RAC-04-001",
        "title": "Dupla negação e leis de De Morgan",
        "priority": "alta"
      },
      {
        "id": "RAC-04-002",
        "title": "Equivalência da condicional",
        "priority": "alta"
      },
      {
        "id": "RAC-04-003",
        "title": "Contrapositiva da implicação",
        "priority": "alta"
      },
      {
        "id": "RAC-04-004",
        "title": "Equivalências envolvendo bicondicional",
        "priority": "alta"
      },
      {
        "id": "RAC-04-005",
        "title": "Simplificação de expressões lógicas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-05",
    "area": "RAC",
    "title": "Negações de frases e quantificadores",
    "priority": "alta",
    "objective": "Negar corretamente sentenças compostas e quantificadas.",
    "prerequisites": [
      "RAC-04"
    ],
    "subtopics": [
      {
        "id": "RAC-05-001",
        "title": "Negação de conjunção e disjunção",
        "priority": "alta"
      },
      {
        "id": "RAC-05-002",
        "title": "Negação de condicionais e bicondicionais",
        "priority": "alta"
      },
      {
        "id": "RAC-05-003",
        "title": "Quantificadores universal e existencial",
        "priority": "alta"
      },
      {
        "id": "RAC-05-004",
        "title": "Negação de todo, algum e nenhum",
        "priority": "alta"
      },
      {
        "id": "RAC-05-005",
        "title": "Problemas com afirmações e negações em provas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-06",
    "area": "RAC",
    "title": "Argumentação lógica e validade",
    "priority": "alta",
    "objective": "Avaliar argumentos a partir de premissas e conclusões.",
    "prerequisites": [
      "RAC-03",
      "RAC-04"
    ],
    "subtopics": [
      {
        "id": "RAC-06-001",
        "title": "Premissas, conclusão e estrutura argumentativa",
        "priority": "alta"
      },
      {
        "id": "RAC-06-002",
        "title": "Validade versus verdade factual",
        "priority": "alta"
      },
      {
        "id": "RAC-06-003",
        "title": "Modus ponens e modus tollens",
        "priority": "alta"
      },
      {
        "id": "RAC-06-004",
        "title": "Falácias de afirmação do consequente e negação do antecedente",
        "priority": "alta"
      },
      {
        "id": "RAC-06-005",
        "title": "Testes de validade por contraexemplo",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-07",
    "area": "RAC",
    "title": "Conjuntos e diagramas lógicos",
    "priority": "alta",
    "objective": "Interpretar relações de pertencimento e inclusão em diagramas.",
    "prerequisites": [
      "RAC-01"
    ],
    "subtopics": [
      {
        "id": "RAC-07-001",
        "title": "Elementos, conjuntos e subconjuntos",
        "priority": "alta"
      },
      {
        "id": "RAC-07-002",
        "title": "União, interseção e diferença",
        "priority": "alta"
      },
      {
        "id": "RAC-07-003",
        "title": "Complementar de conjuntos",
        "priority": "alta"
      },
      {
        "id": "RAC-07-004",
        "title": "Diagramas de Venn com duas e três classes",
        "priority": "alta"
      },
      {
        "id": "RAC-07-005",
        "title": "Problemas com quantificadores e contagem de elementos",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-08",
    "area": "RAC",
    "title": "Sequências, padrões e regularidades",
    "priority": "alta",
    "objective": "Identificar a regra de formação de sequências numéricas, alfabéticas e visuais.",
    "prerequisites": [
      "RAC-01",
      "MAT-05"
    ],
    "subtopics": [
      {
        "id": "RAC-08-001",
        "title": "Sequências aritméticas e relações alternadas",
        "priority": "alta"
      },
      {
        "id": "RAC-08-002",
        "title": "Sequências por diferenças e razões",
        "priority": "alta"
      },
      {
        "id": "RAC-08-003",
        "title": "Padrões com letras, símbolos e códigos",
        "priority": "alta"
      },
      {
        "id": "RAC-08-004",
        "title": "Regularidades em quadros e matrizes",
        "priority": "alta"
      },
      {
        "id": "RAC-08-005",
        "title": "Seleção da continuação logicamente consistente",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-09",
    "area": "RAC",
    "title": "Ordenação, posições e relações",
    "priority": "alta",
    "objective": "Resolver problemas com ordens, posições e restrições.",
    "prerequisites": [
      "RAC-01"
    ],
    "subtopics": [
      {
        "id": "RAC-09-001",
        "title": "Ordenação linear e classificação",
        "priority": "alta"
      },
      {
        "id": "RAC-09-002",
        "title": "Posições relativas e vizinhança",
        "priority": "alta"
      },
      {
        "id": "RAC-09-003",
        "title": "Direções e deslocamentos básicos",
        "priority": "alta"
      },
      {
        "id": "RAC-09-004",
        "title": "Problemas com filas, lugares e rankings",
        "priority": "alta"
      },
      {
        "id": "RAC-09-005",
        "title": "Restrições simultâneas de posição",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-10",
    "area": "RAC",
    "title": "Associação de informações e dedução",
    "priority": "alta",
    "objective": "Cruzar pistas para determinar correspondências possíveis e impossíveis.",
    "prerequisites": [
      "RAC-06",
      "RAC-09"
    ],
    "subtopics": [
      {
        "id": "RAC-10-001",
        "title": "Quadros de associação entre pessoas e atributos",
        "priority": "alta"
      },
      {
        "id": "RAC-10-002",
        "title": "Construção de tabelas de possibilidades",
        "priority": "alta"
      },
      {
        "id": "RAC-10-003",
        "title": "Pistas negativas e exclusões",
        "priority": "alta"
      },
      {
        "id": "RAC-10-004",
        "title": "Dedução por implicações encadeadas",
        "priority": "alta"
      },
      {
        "id": "RAC-10-005",
        "title": "Problemas com múltiplas condições",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-11",
    "area": "RAC",
    "title": "Raciocínio lógico-matemático aplicado",
    "priority": "alta",
    "objective": "Resolver problemas quantitativos e dedutivos sem depender apenas de fórmulas.",
    "prerequisites": [
      "RAC-07",
      "RAC-08",
      "MAT-06"
    ],
    "subtopics": [
      {
        "id": "RAC-11-001",
        "title": "Problemas de idades e relações entre quantidades",
        "priority": "alta"
      },
      {
        "id": "RAC-11-002",
        "title": "Sistemas simples de restrições e comparação",
        "priority": "alta"
      },
      {
        "id": "RAC-11-003",
        "title": "Problemas de proporções e repartições",
        "priority": "alta"
      },
      {
        "id": "RAC-11-004",
        "title": "Raciocínio reverso e operações inversas",
        "priority": "alta"
      },
      {
        "id": "RAC-11-005",
        "title": "Estratégias de casos e eliminação de alternativas",
        "priority": "alta"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-12",
    "area": "RAC",
    "title": "Princípios de contagem e probabilidade lógica",
    "priority": "media",
    "objective": "Combinar estratégias lógicas com contagem de casos e probabilidades simples.",
    "prerequisites": [
      "RAC-07",
      "MAT-24"
    ],
    "subtopics": [
      {
        "id": "RAC-12-001",
        "title": "Contagem por etapas e princípio multiplicativo",
        "priority": "media"
      },
      {
        "id": "RAC-12-002",
        "title": "Casos possíveis versus casos favoráveis",
        "priority": "media"
      },
      {
        "id": "RAC-12-003",
        "title": "Contagem sem duplicação de possibilidades",
        "priority": "media"
      },
      {
        "id": "RAC-12-004",
        "title": "Probabilidade em sorteios hipotéticos",
        "priority": "media"
      },
      {
        "id": "RAC-12-005",
        "title": "Problemas integrados com diagramas e tabelas",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-13",
    "area": "RAC",
    "title": "Condicionais e raciocínio por hipóteses",
    "priority": "media",
    "objective": "Resolver situações com regras condicionais e testes de hipóteses.",
    "prerequisites": [
      "RAC-04",
      "RAC-06"
    ],
    "subtopics": [
      {
        "id": "RAC-13-001",
        "title": "Necessidade e suficiência",
        "priority": "media"
      },
      {
        "id": "RAC-13-002",
        "title": "Condições encadeadas e exceções",
        "priority": "media"
      },
      {
        "id": "RAC-13-003",
        "title": "Hipóteses incompatíveis e casos possíveis",
        "priority": "media"
      },
      {
        "id": "RAC-13-004",
        "title": "Contradição e exclusão lógica",
        "priority": "media"
      },
      {
        "id": "RAC-13-005",
        "title": "Problemas de verdadeiros e falsos",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  },
  {
    "id": "RAC-14",
    "area": "RAC",
    "title": "Raciocínio visual, espacial e interpretação",
    "priority": "media",
    "objective": "Identificar padrões espaciais e relações visuais comuns em provas.",
    "prerequisites": [
      "RAC-08",
      "RAC-09"
    ],
    "subtopics": [
      {
        "id": "RAC-14-001",
        "title": "Padrões em figuras e transformações",
        "priority": "media"
      },
      {
        "id": "RAC-14-002",
        "title": "Simetria, rotação e reflexão básicas",
        "priority": "media"
      },
      {
        "id": "RAC-14-003",
        "title": "Orientação espacial e trajetórias",
        "priority": "media"
      },
      {
        "id": "RAC-14-004",
        "title": "Grades, matrizes e posições",
        "priority": "media"
      },
      {
        "id": "RAC-14-005",
        "title": "Interpretação de esquemas e fluxogramas",
        "priority": "media"
      }
    ],
    "status": "em_preparacao"
  }
]);
