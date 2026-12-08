/** F03 — Lote REAL 03, questões revisadas. */
export const RAC_REAL_L03=Object.freeze([
  {
    "id": "Q-REAL-RAC-L03-0001",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-005",
    "tipo": "REAL",
    "origem": "REAL",
    "type": "classica",
    "difficulty": "media",
    "topic": "Dedução por múltiplas restrições",
    "stem": "Marcos, João e Luís foram a uma loja de roupas e sapatos. Os itens vendidos para eles foram: cinto, calça, camiseta, bermuda, jaqueta e um par de sapatos. Cada um deles comprou dois itens diferentes e nenhum deles comprou itens repetidos ou iguais. Além disso, sabe-se que:\nI. Quem comprou cinto não comprou camiseta.\nII. Quem comprou camiseta comprou também uma bermuda.\nIII. Marcos comprou uma calça.\nIV. Quem comprou sapatos comprou também uma jaqueta.\nV. Luís comprou sapatos.\n\nDiante dessas condições, é correto afirmar que:",
    "options": [
      "João comprou cinto.",
      "Luís comprou calça e jaqueta.",
      "João não comprou bermuda.",
      "Marcos comprou cinto.",
      "Marcos comprou bermuda."
    ],
    "answer": 3,
    "optionComments": [
      "João comprou camiseta e bermuda, não cinto.",
      "Luís comprou sapatos e jaqueta, não calça.",
      "João comprou bermuda pela pista II.",
      "Marcos comprou calça e cinto, os itens restantes.",
      "Bermuda pertence a João, em par com camiseta."
    ],
    "explanation": "Luís comprou sapatos; pela pista IV, também comprou jaqueta. Marcos comprou calça. Camiseta e bermuda devem pertencer à mesma pessoa, que não pode ser Luís nem Marcos, pois já têm sapatos ou calça ocupando vagas. Logo João comprou camiseta e bermuda. Sobra cinto para Marcos, junto à calça. A solução satisfaz todas as cinco pistas.",
    "concept": "Vincular atributos obrigatórios e eliminar possibilidades incompatíveis.",
    "trap": "Usar apenas uma pista e esquecer que cada pessoa tem exatamente dois itens distintos.",
    "examTip": "Preencha primeiro os pares obrigatórios e os itens já atribuídos.",
    "newExample": "Se Ana tem livro e quem tem livro também tem lápis, suas duas vagas estão preenchidas.",
    "challenge": "Três pessoas recebem dois itens exclusivos cada: A tem X, X exige Y; B tem Z, Z exige W. C recebe quais dentre X,Y,Z,W,U,V?",
    "desafioResposta": "U e V, por eliminação.",
    "banca": "FUNDATEC",
    "orgao": "CRT-RS",
    "ano": 2026,
    "prova": "CRT-RS 2026 — Agente Administrativo, código 11",
    "cargo": "Agente Administrativo, código 11",
    "numeroQuestao": 19,
    "fonte": {
      "arquivo": "fundatec-2026-crt-rs-agente-administrativo-prova.pdf",
      "arquivoGabarito": "fundatec-2026-crt-rs-agente-administrativo-gabarito.pdf",
      "arquivoTranscricao": "Lote6_CRT_questoes(3).txt",
      "pagina": "7",
      "disciplinaOriginal": "Matemática e Raciocínio Lógico",
      "gabaritoTXT": "D",
      "situacaoTXT": "OFICIAL DEFINITIVO",
      "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150410/fundatec-2026-crt-rs-tecnico-fiscal-tecnico-em-mecatronica-gabarito.pdf#page=22",
      "conferencia": "Edital 10/2026, Anexo II, código 11, gabarito definitivo (espelho público); resolução independente coincide."
    },
    "embaralharAlternativas": true,
    "revisao": {
      "status": "OFICIAL_DEFINITIVO",
      "gabaritoOficial": 3,
      "resolucaoIndex": 3
    }
  }
]);
