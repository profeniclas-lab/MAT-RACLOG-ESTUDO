/** F05 — Lote REAL 05. */
export const RAC_REAL_L05=Object.freeze([
  {
    "id": "Q-REAL-RAC-L05-0001",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-003",
    "tipo": "REAL",
    "origem": "REAL",
    "type": "classica",
    "difficulty": "media",
    "topic": "Contrapositiva de uma afirmação universal",
    "stem": "Considerando verdadeira a proposição “todo alimento natural faz bem à saúde”, pode-se afirmar, baseado exclusivamente nessa afirmação, que:",
    "options": [
      "todo alimento que faz bem à saúde é natural.",
      "todo alimento processado, ou seja, que não é natural, faz mal à saúde.",
      "se um alimento faz mal à saúde, então não é natural.",
      "se um alimento faz bem à saúde, logo é natural.",
      "todas as anteriores estão corretas."
    ],
    "answer": 2,
    "optionComments": [
      "A é a recíproca Q→P, que não é garantida.",
      "B é a inversa ¬P→¬Q, que não é garantida.",
      "C expressa a consequência da contrapositiva: se não faz bem, não é natural, segundo a hipótese.",
      "D repete a recíproca de A.",
      "E é falsa porque A, B e D não são deduções válidas."
    ],
    "explanation": "Trate a frase como premissa hipotética da questão, não como orientação nutricional. Para cada alimento, P significa natural e Q significa faz bem à saúde. A premissa é P→Q. Sua contrapositiva é ¬Q→¬P. Na interpretação da prova, fazer mal implica não fazer bem; assim, quem faz mal não pode pertencer ao grupo P. A recíproca Q→P e a inversa ¬P→¬Q não decorrem da premissa.",
    "concept": "A implicação P→Q é logicamente equivalente a ¬Q→¬P.",
    "trap": "Trocar antecedente e consequente sem negar ambos.",
    "examTip": "Para uma frase do tipo todo P é Q, pense P contido em Q: quem está fora de Q não está em P.",
    "newExample": "Todo quadrado é retângulo; quem não é retângulo não é quadrado.",
    "challenge": "Todo múltiplo de 6 é par. O que se conclui sobre um número ímpar?",
    "desafioResposta": "Não é múltiplo de 6.",
    "banca": "IFES (executora; banca não explicitada no caderno)",
    "orgao": "IFES",
    "ano": 2026,
    "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
    "cargo": "Assistente em Administração",
    "numeroQuestao": 12,
    "fonte": {
      "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
      "pagina": "7",
      "disciplinaOriginal": "Raciocínio Lógico",
      "gabaritoTXT": "C",
      "situacaoTXT": "FINAL/PÓS-RECURSO",
      "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
      "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
      "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
      "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
      "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "embaralharAlternativas": true,
    "revisao": {
      "status": "OFICIAL_PRELIMINAR",
      "gabaritoOficial": 2,
      "resolucaoIndex": 2
    },
    "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
  },
  {
    "id": "Q-REAL-RAC-L05-0002",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-004",
    "tipo": "REAL",
    "origem": "REAL",
    "type": "classica",
    "difficulty": "media",
    "topic": "Diagrama de Venn com duas classes",
    "stem": "Em um grupo de 27 amigos que não se viam desde os tempos da escola, descobriu-se que 13 tocam violão, 7 sabem contar piadas e 12 não tocam violão nem sabem contar piadas. É CORRETO concluir que",
    "options": [
      "3 pessoas tocam violão e sabem contar piadas.",
      "6 pessoas tocam violão e não sabem contar piadas.",
      "6 pessoas sabem contar piadas e não tocam violão.",
      "2 pessoas sabem contar piadas e não tocam violão.",
      "11 pessoas tocam violão e não sabem contar piadas."
    ],
    "answer": 3,
    "optionComments": [
      "A interseção contém 5, não 3.",
      "Apenas violão contém 8, não 6.",
      "Apenas piadas contém 2, não 6.",
      "2 amigos contam piadas sem tocar violão.",
      "Apenas violão contém 8, não 11."
    ],
    "explanation": "Se V é o grupo que toca violão e P o que conta piadas, 27−12=15 amigos pertencem à união. Pela fórmula |V∪P|=|V|+|P|−|V∩P|, temos 15=13+7−x, logo x=5. Apenas violão: 13−5=8; apenas piadas: 7−5=2. Conferência: 8+5+2+12=27.",
    "concept": "Inclusão-exclusão: some os conjuntos e subtraia a interseção contada duas vezes.",
    "trap": "Usar o total de 27 como união, ignorando os 12 de fora.",
    "examTip": "Preencha primeiro a interseção, depois as regiões exclusivas e a parte de fora.",
    "newExample": "Em 20 pessoas, 5 não praticam A nem B, 10 praticam A e 8 praticam B: interseção 3.",
    "challenge": "Em 30 pessoas, 8 não praticam A nem B, 15 praticam A e 12 B. Quantas apenas B?",
    "desafioResposta": "7: interseção 15+12−22=5; 12−5=7.",
    "banca": "IFES (executora; banca não explicitada no caderno)",
    "orgao": "IFES",
    "ano": 2026,
    "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
    "cargo": "Assistente em Administração",
    "numeroQuestao": 15,
    "fonte": {
      "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
      "pagina": "8",
      "disciplinaOriginal": "Raciocínio Lógico",
      "gabaritoTXT": "D",
      "situacaoTXT": "FINAL/PÓS-RECURSO",
      "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
      "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
      "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
      "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
      "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "embaralharAlternativas": true,
    "revisao": {
      "status": "OFICIAL_PRELIMINAR",
      "gabaritoOficial": 3,
      "resolucaoIndex": 3
    },
    "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
  }
]);
