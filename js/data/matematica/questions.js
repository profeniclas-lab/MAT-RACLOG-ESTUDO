/** Conteúdo original MAT. Lotes D01 a D03; preservação dos IDs e gabaritos. */
export const MAT_QUESTIONS = Object.freeze([
  {
    "id": "Q-MAT-01-001-01",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-001",
    "topic": "Números naturais, inteiros, racionais e reais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Todo número inteiro pode ser representado como uma fração com denominador diferente de zero.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: n = n/1, e 1 ≠ 0.",
      "Incorreto: n/1 representa qualquer inteiro."
    ],
    "explanation": "O conjunto Z está contido em Q, pois todo inteiro n admite a escrita n/1.",
    "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
    "trap": "Achar que fração precisa ter denominador maior que 1.",
    "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
    "newExample": "−9 = −9/1.",
    "challenge": "O número 0 pode ser representado como uma fração?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-001-02",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-001",
    "topic": "Números naturais, inteiros, racionais e reais",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Considere I. √25 é natural. II. 0,4 é racional. III. √3 é racional. Assinale a opção correta.",
    "options": [
      "Somente I e II.",
      "Somente II e III.",
      "Somente I e III.",
      "I, II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: √25 = 5 e 0,4 = 2/5; √3 é irracional.",
      "Inclui III, que é falsa, e exclui I, que é verdadeira.",
      "Inclui III, falsa, e exclui II, verdadeira.",
      "Inclui a falsa classificação de √3."
    ],
    "explanation": "Raízes exatas podem ser naturais; decimais finitos são racionais; √3 é irracional.",
    "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
    "trap": "Tratar qualquer radical como irracional.",
    "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
    "newExample": "√36 = 6, enquanto √5 é irracional.",
    "challenge": "Dê um exemplo de racional não inteiro e de irracional.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-001-03",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-001",
    "topic": "Números naturais, inteiros, racionais e reais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma planilha traz quatro medidas: −2; 0,125; √49 e √7. Quantas dessas medidas pertencem ao conjunto dos números racionais?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "optionComments": [
      "Subconta: há três racionais.",
      "−2 e 0,125 não são os únicos: √49 = 7 também é racional.",
      "Correta: −2, 0,125 = 1/8 e √49 = 7 são racionais.",
      "√7 não é racional; não são quatro."
    ],
    "explanation": "Três valores podem ser escritos como fração; √7 não admite tal representação.",
    "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
    "trap": "Esquecer que uma raiz quadrada exata é inteira.",
    "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
    "newExample": "√64 = 8 e 0,375 = 3/8 são racionais.",
    "challenge": "Se √7 fosse substituída por √81, quantos seriam racionais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-001-04",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-001",
    "topic": "Números naturais, inteiros, racionais e reais",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue na ordem: (I) Todo irracional é real. (II) Todo racional é natural. (III) Toda dízima periódica é racional. Qual sequência V/F é correta?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, F, V",
      "F, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "II é falsa e III é verdadeira, portanto esta opção não serve.",
      "Correta: irracionais são reais, 1/2 é racional não natural, e dízimas periódicas são racionais.",
      "I é verdadeira: irracionais pertencem aos reais.",
      "I é verdadeira e II é falsa."
    ],
    "explanation": "Por definição, irracionais pertencem a R; Q contém frações não naturais; toda dízima periódica é razão de inteiros.",
    "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
    "trap": "Inverter relações de inclusão entre conjuntos.",
    "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
    "newExample": "0,333... = 1/3 e √2 pertence a R, mas não a Q.",
    "challenge": "Qual a sequência se III disser “toda dízima não periódica é racional”?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-002-01",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-002",
    "topic": "Ordem, comparação e reta numérica",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na reta numérica, −2 está à direita de −5.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −2 > −5, pois −2 fica à direita de −5.",
      "Incorreta: o número mais próximo de zero fica à direita entre negativos."
    ],
    "explanation": "Como −2 é maior que −5, está mais à direita.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Confundir distância ao zero com valor algébrico.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−1 fica à direita de −4.",
    "challenge": "Localize mentalmente −7, −2 e 0 em ordem crescente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-002-02",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-002",
    "topic": "Ordem, comparação e reta numérica",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete corretamente: −0,7 ___ −3/4 e 1/3 ___ 0,30.",
    "options": [
      "> e >",
      "< e >",
      "> e <",
      "< e <"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −0,7 > −0,75 e 0,333... > 0,30.",
      "A primeira comparação está invertida.",
      "A segunda comparação está invertida.",
      "As duas comparações estão invertidas."
    ],
    "explanation": "−3/4 vale −0,75; 1/3 vale 0,333... .",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Trocar o sentido da desigualdade ao comparar negativos.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−0,2 > −1/4 e 2/3 > 0,6.",
    "challenge": "Compare −5/8 com −0,6.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-002-03",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-002",
    "topic": "Ordem, comparação e reta numérica",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três sensores registraram −1,25 °C, −6/5 °C e −1,3 °C. Qual foi o maior valor e qual foi o menor?",
    "options": [
      "Maior: −1,3; menor: −6/5.",
      "Maior: −6/5; menor: −1,3.",
      "Maior: −1,25; menor: −6/5.",
      "Maior: −6/5; menor: −1,25."
    ],
    "answer": 1,
    "optionComments": [
      "−1,3 é o menor valor, não o maior.",
      "Correta: −6/5 = −1,2 é o maior e −1,3 é o menor.",
      "−1,25 fica entre −1,3 e −1,2.",
      "−1,3 é menor que −1,25."
    ],
    "explanation": "Convertendo −6/5 para −1,2: −1,3 < −1,25 < −1,2.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Dar maior valor ao número de maior módulo negativo.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−0,9 < −0,85 < −0,8.",
    "challenge": "Qual sensor registrou o valor intermediário?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-002-04",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-002",
    "topic": "Ordem, comparação e reta numérica",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. −3/5 < −0,55. II. |−7| < |−4|. III. Entre −1 e 0 existem números racionais. Qual sequência correta?",
    "options": [
      "V, F, V",
      "F, V, V",
      "V, V, F",
      "F, F, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −0,6 < −0,55; 7 não é menor que 4; existem infinitos racionais nesse intervalo.",
      "I é verdadeira e II é falsa.",
      "II é falsa e III é verdadeira, portanto esta opção não serve.",
      "I é verdadeira, portanto esta opção não serve."
    ],
    "explanation": "−3/5 = −0,6; módulos são não negativos; −1/2 é racional entre −1 e 0.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Misturar ordem dos negativos com comparação de módulos.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−0,25 pertence ao intervalo (−1, 0).",
    "challenge": "Substitua II por |−7| > |−4|: qual sequência resulta?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-003-01",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-003",
    "topic": "Adição e subtração com sinais",
    "type": "ce",
    "difficulty": "media",
    "stem": "O resultado de −9 − (−4) é −5.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −9 + 4 = −5.",
      "Incorreta: subtrair −4 é somar 4."
    ],
    "explanation": "A subtração vira soma do oposto.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Somar dois negativos por engano.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "−10 − (−7) = −3.",
    "challenge": "Quanto vale −9 − 4?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-003-02",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-003",
    "topic": "Adição e subtração com sinais",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o resultado de 12 + (−18) − (−3)?",
    "options": [
      "−9",
      "−3",
      "3",
      "9"
    ],
    "answer": 1,
    "optionComments": [
      "−9 resulta de tratar −(−3) como −3.",
      "Correta: 12 − 18 + 3 = −3.",
      "3 resulta de erro no sinal da diferença.",
      "9 ignora parte do débito de 18."
    ],
    "explanation": "12 − 18 + 3 = −3.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Esquecer que menos com menos na subtração vira mais.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "5 + (−9) − (−2) = −2.",
    "challenge": "Calcule −3 − (−8) + 1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-003-03",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-003",
    "topic": "Adição e subtração com sinais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "O caixa começou com saldo de −R$ 35. Recebeu R$ 48, pagou R$ 27 e recebeu mais R$ 19. Qual o saldo final?",
    "options": [
      "R$ 5",
      "−R$ 5",
      "R$ 15",
      "−R$ 15"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −35 + 48 − 27 + 19 = 5.",
      "O saldo final é positivo, não negativo.",
      "Desconsidera R$ 10 de saídas no cálculo.",
      "Conserva sinal negativo de etapa intermediária."
    ],
    "explanation": "−35 + 48 = 13; 13 − 27 = −14; −14 + 19 = 5.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Manter o sinal de uma etapa anterior sem recalcular.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "Saldo −20, entrada 25, saída 7 resulta em −2.",
    "challenge": "Se uma cobrança extra de R$ 8 ocorresse, qual seria o saldo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-003-04",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-003",
    "topic": "Adição e subtração com sinais",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere I. −12 − 8 = −20. II. −12 − (−8) = −4. III. 8 − (−12) = −4. Qual alternativa está correta?",
    "options": [
      "I apenas.",
      "I e II apenas.",
      "II e III apenas.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "II também é verdadeira.",
      "Correta: I e II verdadeiras; 8 − (−12) = 20, então III é falsa.",
      "I é verdadeira e III é falsa.",
      "III é falsa, porque a subtração de um negativo soma."
    ],
    "explanation": "I: −20; II: −12 + 8 = −4; III: 8 + 12 = 20.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Confundir a posição do sinal negativo nos parênteses.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "−6 − (−10) = 4.",
    "challenge": "Se III fosse 8 − 12 = −4, quais afirmações seriam verdadeiras?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-004-01",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-004",
    "topic": "Multiplicação e divisão e regras de sinais",
    "type": "ce",
    "difficulty": "media",
    "stem": "O produto de dois números negativos diferentes de zero é positivo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: negativo × negativo = positivo.",
      "Incorreta: a regra de sinais dá positivo."
    ],
    "explanation": "Um par de sinais negativos na multiplicação gera positivo.",
    "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
    "trap": "Confundir a soma com a multiplicação de negativos.",
    "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
    "newExample": "(−5)×(−2) = 10.",
    "challenge": "O produto de três negativos é positivo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-004-02",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-004",
    "topic": "Multiplicação e divisão e regras de sinais",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: (1) (−18) ÷ 3; (2) (−18) ÷ (−3); (3) (−3) × 4. Qual sequência de resultados corresponde a 1, 2 e 3?",
    "options": [
      "−6, 6, −12",
      "6, −6, −12",
      "−6, −6, 12",
      "6, 6, 12"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −6, +6, −12.",
      "Troca os sinais dos dois quocientes.",
      "Inverte o sinal do segundo quociente e do produto.",
      "Todos os sinais estão invertidos."
    ],
    "explanation": "Sinais diferentes na divisão geram negativo, iguais geram positivo; o produto de −3 por 4 é −12.",
    "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
    "trap": "Aplicar a regra de soma em vez da regra de multiplicação.",
    "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
    "newExample": "(−20) ÷ (−5) = 4 e (−5) × 2 = −10.",
    "challenge": "Quanto é (−2)×(−3)×5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-004-03",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-004",
    "topic": "Multiplicação e divisão e regras de sinais",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. (−2)×(−3)×(−4) < 0. II. (−45)÷(−9) = 5. III. 0÷(−7) é indefinido. Qual sequência correta?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "F, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: −24 é negativo, divisão de dois negativos é 5 e zero dividido por −7 é zero.",
      "II é verdadeira; III é falsa.",
      "I é verdadeira, portanto esta opção não serve.",
      "I é verdadeira e III é falsa."
    ],
    "explanation": "Três sinais negativos deixam produto negativo; 0 dividido por número não nulo é 0.",
    "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
    "trap": "Confundir zero como dividendo com zero como divisor.",
    "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
    "newExample": "0÷5 = 0, mas 5÷0 não é definido.",
    "challenge": "Troque III por (−7)÷0: qual a nova sequência?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-004-04",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-004",
    "topic": "Multiplicação e divisão e regras de sinais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma pontuação sofre três multiplicadores sucessivos: −2, −3 e −1. Partindo de 5 pontos, qual valor final?",
    "options": [
      "30",
      "−30",
      "−15",
      "15"
    ],
    "answer": 1,
    "optionComments": [
      "Ignora que há três fatores negativos.",
      "Correta: 5×(−2)×(−3)×(−1) = −30.",
      "Confunde produto com soma e magnitude.",
      "Não considera todos os multiplicadores."
    ],
    "explanation": "O módulo é 5×2×3×1 = 30 e o sinal é negativo por três fatores negativos.",
    "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
    "trap": "Contar dois negativos e esquecer o terceiro.",
    "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
    "newExample": "2×(−4)×(−5)×(−1) = −40.",
    "challenge": "Se o terceiro multiplicador fosse +1, qual seria o resultado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-005-01",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-005",
    "topic": "Problemas com operações combinadas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na expressão 16 − 3×(2+2), primeiro calcula-se o parêntese.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: agrupamentos vêm antes da multiplicação e da subtração.",
      "Incorreta: (2+2) é resolvido primeiro."
    ],
    "explanation": "16−3×4 = 4, após calcular o parêntese.",
    "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
    "trap": "Fazer a subtração antes da multiplicação.",
    "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
    "newExample": "20 − 2×(3+2) = 10.",
    "challenge": "Quanto seria 16−3×2+2, sem parênteses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-005-02",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-005",
    "topic": "Problemas com operações combinadas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Calcule 30 − 18 ÷ 3 × 2.",
    "options": [
      "18",
      "24",
      "8",
      "−6"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 18÷3×2 = 12, e 30−12 = 18.",
      "Executa 3×2 antes da divisão: 30−3 = 27, não 24; não respeita a ordem.",
      "Subtrai 18 primeiro e depois mistura as operações.",
      "Erra a prioridade ou os sinais do cálculo."
    ],
    "explanation": "Divisão e multiplicação têm a mesma prioridade e são executadas da esquerda para a direita.",
    "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
    "trap": "Fazer multiplicação antes da divisão indiscriminadamente.",
    "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
    "newExample": "48÷8×3 = 18.",
    "challenge": "Resolva 42−24÷6×3.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-005-03",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-005",
    "topic": "Problemas com operações combinadas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma equipe comprou 4 kits com (3 canetas a R$ 2 e 1 caderno a R$ 9) cada. Pagou R$ 100. Qual foi o troco?",
    "options": [
      "R$ 24",
      "R$ 40",
      "R$ 60",
      "R$ 64"
    ],
    "answer": 1,
    "optionComments": [
      "Custo de R$ 76 não corresponde aos kits.",
      "Correta: cada kit custa 3×2+9 = 15; quatro kits custam 60; troco 40.",
      "É o total gasto, não o troco.",
      "Considera de forma incompleta o custo dos cadernos."
    ],
    "explanation": "Custo = 4×(3×2+9) = 4×15 = 60; troco = 100−60 = 40.",
    "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
    "trap": "Multiplicar só as canetas ou esquecer os quatro cadernos.",
    "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
    "newExample": "2 kits de (2 lápis a 3 + 1 bloco a 5) custam 22.",
    "challenge": "Se cada caderno custasse R$ 10, qual seria o troco?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-01-005-04",
    "moduleId": "MAT-01",
    "subtopicId": "MAT-01-005",
    "topic": "Problemas com operações combinadas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise I. 36÷6×3 = 18. II. 36÷(6×3) = 2. III. 4+2×5 = 30. Quais são verdadeiras?",
    "options": [
      "Somente I.",
      "Somente I e II.",
      "Somente II e III.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "II também é verdadeira.",
      "Correta: I = 18; II = 2; III = 14, e não 30.",
      "III é falsa e I verdadeira.",
      "III viola a prioridade da multiplicação."
    ],
    "explanation": "Os parênteses tornam a II diferente da I; na III, 2×5 = 10 antes da soma.",
    "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
    "trap": "Presumir que expressões visualmente parecidas têm mesmo resultado.",
    "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
    "newExample": "24÷4×2 = 12, mas 24÷(4×2) = 3.",
    "challenge": "Qual seria III se tivéssemos (4+2)×5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-001-01",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-001",
    "topic": "Frações equivalentes e simplificação",
    "type": "ce",
    "difficulty": "media",
    "stem": "As frações 12/18 e 2/3 são equivalentes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: dividir ambos os termos de 12/18 por 6 dá 2/3.",
      "Incorreta: ambas representam o mesmo número racional."
    ],
    "explanation": "12÷6 = 2 e 18÷6 = 3.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Achar que numerador e denominador devem ser iguais aos da outra fração.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "9/15 = 3/5.",
    "challenge": "18/30 é equivalente a 3/5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-001-02",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-001",
    "topic": "Frações equivalentes e simplificação",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é a forma irredutível de 24/36?",
    "options": [
      "2/3",
      "3/4",
      "4/6",
      "6/8"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: MDC(24,36)=12; 24/36 = 2/3.",
      "3/4 não é equivalente a 24/36.",
      "4/6 é equivalente, mas ainda simplificável.",
      "6/8 corresponde a 3/4, não 2/3."
    ],
    "explanation": "Dividir por 12 reduz 24/36 a 2/3; os termos resultantes são coprimos.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Parar a simplificação antes da forma irredutível.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "16/28 = 4/7.",
    "challenge": "Simplifique 45/60.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-001-03",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-001",
    "topic": "Frações equivalentes e simplificação",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. 14/21; 2. 27/45; 3. 16/40 às formas (a) 2/5, (b) 2/3, (c) 3/5. Qual associação correta?",
    "options": [
      "1-b, 2-c, 3-a",
      "1-c, 2-b, 3-a",
      "1-b, 2-a, 3-c",
      "1-a, 2-c, 3-b"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 14/21=2/3, 27/45=3/5 e 16/40=2/5.",
      "Inverte as simplificações de 14/21 e 27/45.",
      "27/45 não vale 2/5, nem 16/40 vale 3/5.",
      "14/21 não vale 2/5 e 16/40 não vale 2/3."
    ],
    "explanation": "Simplifique cada razão por seu MDC.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Confundir equivalência com mera proximidade dos termos.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "21/35=3/5 e 18/30=3/5.",
    "challenge": "Encontre uma fração com denominador 70 equivalente a 3/5.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-001-04",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-001",
    "topic": "Frações equivalentes e simplificação",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Dois relatórios apresentam taxas 18/30 e 42/70. Qual afirmação está correta?",
    "options": [
      "A primeira taxa é maior.",
      "A segunda taxa é maior.",
      "As taxas são iguais e equivalem a 3/5.",
      "As taxas são iguais e equivalem a 2/3."
    ],
    "answer": 2,
    "optionComments": [
      "18/30 = 3/5, igual à segunda taxa.",
      "42/70 = 3/5, igual à primeira taxa.",
      "Correta: ambas simplificam para 3/5.",
      "Ambas valem 3/5, não 2/3."
    ],
    "explanation": "18/30 ÷6/6 = 3/5; 42/70 ÷14/14 = 3/5.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Comparar numeradores sem considerar denominadores.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "24/40 e 30/50 são ambos 3/5.",
    "challenge": "Qual numerador é necessário para uma fração de denominador 90 equivalente a 3/5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-002-01",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-002",
    "topic": "Operações com frações e números mistos",
    "type": "ce",
    "difficulty": "media",
    "stem": "A soma 1/2 + 1/3 é igual a 2/5.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: não se somam denominadores; a soma correta é 5/6.",
      "Correta: MMC(2,3)=6; 3/6+2/6=5/6."
    ],
    "explanation": "1/2+1/3 = 3/6+2/6 = 5/6.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "trap": "Somar numerador com numerador e denominador com denominador.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "newExample": "1/4+1/2 = 3/4.",
    "challenge": "Qual é 2/3+1/6?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-002-02",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-002",
    "topic": "Operações com frações e números mistos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Calcule (3/5) × (10/9).",
    "options": [
      "2/3",
      "3/2",
      "13/14",
      "30/14"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 30/45 = 2/3.",
      "É o inverso do resultado correto.",
      "Soma indevida dos numeradores e denominadores.",
      "Denominador incorreto: 5×9=45, não 14."
    ],
    "explanation": "(3×10)/(5×9) = 30/45 = 2/3.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "trap": "Confundir multiplicação com adição.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "newExample": "(4/7)×(14/3) = 8/3.",
    "challenge": "Quanto é (5/6)×(9/10)?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-002-03",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-002",
    "topic": "Operações com frações e números mistos",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: 2 1/3 = ___/3 e (2 1/3) ÷ (7/9) = ___.",
    "options": [
      "5; 15/7",
      "7; 3",
      "7; 7/3",
      "8; 24/7"
    ],
    "answer": 1,
    "optionComments": [
      "2 1/3 equivale a 7/3, não a 5/3.",
      "Correta: 2 1/3 = 7/3; (7/3)×(9/7) = 3.",
      "A segunda operação deve multiplicar pelo inverso, resultando em 3.",
      "A conversão do misto usa 2×3+1=7, não 8."
    ],
    "explanation": "O misto vira 7/3; dividir por 7/9 dá 7/3 × 9/7 = 3.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "trap": "Converter 2 1/3 em (2+1)/3 ou não inverter o divisor.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "newExample": "1 2/5 = 7/5 e (7/5)÷(7/10) = 2.",
    "challenge": "Resolva (1 1/4) ÷ (5/8).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-002-04",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-002",
    "topic": "Operações com frações e números mistos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma receita usa 3/4 kg de farinha por lote. Com 4 1/2 kg disponíveis, quantos lotes completos podem ser feitos?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": 1,
    "optionComments": [
      "5 lotes consumiriam 15/4 kg, menos que o disponível.",
      "Correta: (9/2) ÷ (3/4) = (9/2)×(4/3) = 6.",
      "7 lotes consumiriam 21/4 kg, mais que 9/2.",
      "8 lotes também excederiam a farinha."
    ],
    "explanation": "4 1/2 = 9/2; dividir pela quantidade por lote resulta em 6.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "trap": "Multiplicar em vez de dividir a quantidade total pela quantidade por lote.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "newExample": "Com 3 kg e 1/2 kg por lote, são 6 lotes.",
    "challenge": "Quantos lotes com 3/8 kg cada cabem em 4 1/2 kg?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-003-01",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-003",
    "topic": "Decimais finitos e valor posicional",
    "type": "ce",
    "difficulty": "media",
    "stem": "Os números 4,50 e 4,5 têm o mesmo valor.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: o zero final não modifica o valor decimal.",
      "Incorreta: 4,50 = 450/100 = 45/10 = 4,5."
    ],
    "explanation": "Zeros à direita, após os algarismos decimais, não alteram o valor.",
    "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
    "trap": "Confundir quantidade de casas com grandeza do valor.",
    "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
    "newExample": "0,600 = 0,6.",
    "challenge": "0,05 é igual a 0,5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-003-02",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-003",
    "topic": "Decimais finitos e valor posicional",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "No número 8,274, o algarismo 7 vale ___ e o algarismo 4 vale ___.",
    "options": [
      "0,07 e 0,004",
      "0,7 e 0,04",
      "0,07 e 0,04",
      "0,007 e 0,004"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 7 centésimos e 4 milésimos.",
      "O 7 não está nos décimos e o 4 não está nos centésimos.",
      "O 4 está nos milésimos, não nos centésimos.",
      "O 7 está nos centésimos, não nos milésimos."
    ],
    "explanation": "Em 8,274, 2 são décimos, 7 centésimos e 4 milésimos.",
    "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
    "trap": "Deslocar uma casa decimal no valor posicional.",
    "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
    "newExample": "Em 5,309 o 9 vale 0,009.",
    "challenge": "Qual o valor posicional do 3 em 5,309?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-003-03",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-003",
    "topic": "Decimais finitos e valor posicional",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três trechos de cabo medem 12,75 m, 8,90 m e 3,085 m. Qual é o comprimento total, em metros?",
    "options": [
      "24,735",
      "24,725",
      "24,645",
      "23,735"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 12,750+8,900+3,085=24,735.",
      "Erra a casa dos centésimos da terceira parcela.",
      "Ignora parte dos centésimos de uma parcela.",
      "Subtrai uma unidade do resultado correto."
    ],
    "explanation": "Padronize três casas decimais: 12,750 + 8,900 + 3,085 = 24,735.",
    "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
    "trap": "Desalinhar vírgulas ou descartar milésimos indevidamente.",
    "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
    "newExample": "0,125+0,875 = 1.",
    "challenge": "Se o terceiro preço fosse R$ 3,08, qual seria o total?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-003-04",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-003",
    "topic": "Decimais finitos e valor posicional",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 0,09 < 0,1. II. 2,04 = 2,4. III. 3,125 = 3125/1000. Qual sequência correta?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, F, V",
      "F, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 0,09 < 0,10; 2,04 difere de 2,40; 3,125 = 3125/1000.",
      "II é falsa, pois 2,04 ≠ 2,4.",
      "I é verdadeira, portanto esta opção não serve.",
      "I é verdadeira e II é falsa."
    ],
    "explanation": "Compare 0,09 com 0,10; zeros internos influenciam o valor; três casas equivalem a denominador mil.",
    "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
    "trap": "Tratar zeros internos como zeros finais.",
    "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
    "newExample": "1,02 < 1,2, mas 1,200 = 1,2.",
    "challenge": "Se II fosse 2,40 = 2,4, como ficaria a sequência?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-004-01",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-004",
    "topic": "Conversão entre fração, decimal e dízima",
    "type": "ce",
    "difficulty": "media",
    "stem": "O decimal 0,777... (algarismo 7 repetido indefinidamente) representa um número racional.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: a dízima 0,777... vale 7/9.",
      "Incorreta: periodicidade permite uma fração geratriz."
    ],
    "explanation": "x=0,777...; 10x−x=7, então x=7/9.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Achar que todo decimal infinito é irracional.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,222... = 2/9.",
    "challenge": "Qual a fração geratriz de 0,888...?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-004-02",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-004",
    "topic": "Conversão entre fração, decimal e dízima",
    "type": "classica",
    "difficulty": "media",
    "stem": "Escreva 0,125 como fração irredutível.",
    "options": [
      "1/8",
      "1/4",
      "5/8",
      "1/125"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 125/1000, simplificando por 125, dá 1/8.",
      "1/4 = 0,25, dobro de 0,125.",
      "5/8 = 0,625, não 0,125.",
      "1/125 = 0,008, valor diferente."
    ],
    "explanation": "Três casas decimais indicam denominador 1000, e o MDC com 125 é 125.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Usar denominador 100 ou inverter termos.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,0625 = 1/16.",
    "challenge": "Converta 0,875 para fração.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-004-03",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-004",
    "topic": "Conversão entre fração, decimal e dízima",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. 0,121212... = 4/33. II. 0,045 = 9/200. III. 1/6 é um decimal finito. Quais são corretas?",
    "options": [
      "Apenas I.",
      "Apenas I e II.",
      "Apenas II e III.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "II também é verdadeira.",
      "Correta: 12/99=4/33 e 45/1000=9/200; 1/6=0,1666... não é finito.",
      "I é verdadeira e III falsa.",
      "III é falsa, pois 1/6 é periódico após a primeira casa."
    ],
    "explanation": "Período 12 dá 12/99; 0,045 simplifica por 5; 1/6 não termina.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Trocar decimal periódico por decimal finito.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,363636... = 36/99 = 4/11.",
    "challenge": "Qual a forma fracionária de 0,181818...?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-004-04",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-004",
    "topic": "Conversão entre fração, decimal e dízima",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma medida é registrada como 0,454545... (45 se repete indefinidamente). Qual fração irredutível a representa?",
    "options": [
      "9/20",
      "5/11",
      "45/100",
      "4/9"
    ],
    "answer": 1,
    "optionComments": [
      "9/20 = 0,45 exato, sem repetição indefinida.",
      "Correta: 45/99 = 5/11.",
      "45/100 = 0,45 exato e não é igual à dízima.",
      "4/9 = 0,444..., período 4."
    ],
    "explanation": "Defina x=0,4545...; 100x−x=45, então x=45/99=5/11.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Confundir dízima 0,4545... com o decimal finito 0,45.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,232323... = 23/99.",
    "challenge": "Qual seria a fração geratriz de 0,757575...?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-005-01",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-005",
    "topic": "Problemas com partilhas e quantidades fracionárias",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se 3/5 de 100 documentos foram arquivados, faltam arquivar 40 documentos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: arquivados 60; restam 100−60=40.",
      "Incorreta: 2/5 de 100 = 40."
    ],
    "explanation": "3/5×100=60; portanto restam 40.",
    "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
    "trap": "Responder a parte realizada quando se pede a restante.",
    "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
    "newExample": "De 80 tarefas, 1/4 concluída deixa 60.",
    "challenge": "Se fossem arquivados 4/5, quantos restariam?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-005-02",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-005",
    "topic": "Problemas com partilhas e quantidades fracionárias",
    "type": "caso",
    "difficulty": "media",
    "stem": "Um setor concluiu 2/3 de 90 pedidos. Quantos pedidos ainda estão pendentes?",
    "options": [
      "20",
      "30",
      "45",
      "60"
    ],
    "answer": 1,
    "optionComments": [
      "2/9 do total é 20, mas a parte restante é 1/3.",
      "Correta: 1/3 de 90 = 30.",
      "Metade de 90 não corresponde ao restante.",
      "60 é a parte concluída, não a pendente."
    ],
    "explanation": "Concluídos = 60; pendentes = 30.",
    "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
    "trap": "Trocar quantidade concluída por quantidade pendente.",
    "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
    "newExample": "De 75 pedidos, 3/5 concluídos deixam 30.",
    "challenge": "Se houvesse 120 pedidos, quantos ficariam pendentes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-005-03",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-005",
    "topic": "Problemas com partilhas e quantidades fracionárias",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma biblioteca separa 1/4 dos 240 livros para revisão. Dos livros restantes, 2/3 são catalogados. Quantos desses livros restantes ficam sem catalogação?",
    "options": [
      "40",
      "60",
      "80",
      "120"
    ],
    "answer": 1,
    "optionComments": [
      "40 é parte incompatível com os dois estágios.",
      "Correta: restam 180 após separar 60; 1/3 desses 180 = 60 sem catalogação.",
      "80 corresponde a 1/3 do total inicial, não do restante.",
      "120 ignora uma das etapas."
    ],
    "explanation": "240−60=180; catalogados = (2/3)×180 = 120; sem catalogação = 60.",
    "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
    "trap": "Aplicar 2/3 sobre os 240 em vez dos 180 restantes.",
    "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
    "newExample": "De 100 itens, retirar 1/5 e processar 3/4 dos restantes deixa 20 sem processo.",
    "challenge": "Se apenas metade dos 180 fosse catalogada, quantos ficariam sem catalogação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-02-005-04",
    "moduleId": "MAT-02",
    "subtopicId": "MAT-02-005",
    "topic": "Problemas com partilhas e quantidades fracionárias",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 1/4 de 200 é 50. II. Se 2/5 de um total foram usados, restam 3/5. III. Metade do restante após retirar 1/3 de 90 equivale a 45. Qual sequência correta?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "F, F, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I=50; II é complementar; após 30 retirados de 90 restam 60, metade é 30, não 45.",
      "II é verdadeira e III falsa.",
      "I é verdadeira, III falsa.",
      "I e II são verdadeiras."
    ],
    "explanation": "Depois de tirar 1/3 de 90, o restante é 60; metade disso é 30.",
    "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
    "trap": "Tomar metade do total inicial quando o texto fala do restante.",
    "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
    "newExample": "Depois de usar 1/4 de 80 restam 60; metade do restante é 30.",
    "challenge": "Que valor tornaria III verdadeira se a expressão começasse com “metade de 90”?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-001-01",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-001",
    "topic": "Propriedades de potências e expoentes inteiros",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão (−3)² é igual a −9.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: os parênteses fazem o sinal negativo participar da potência; (−3)²=9.",
      "Correta: (−3)×(−3)=9, e não −9."
    ],
    "explanation": "A base é −3 e o expoente 2; um número negativo multiplicado por ele mesmo produz 9.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "trap": "Ignorar o papel dos parênteses na base negativa.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "newExample": "(−4)³=−64, mas −4³=−64: com expoente ímpar o sinal continua negativo.",
    "challenge": "Compare o valor de (−5)² e −5².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-001-02",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-001",
    "topic": "Propriedades de potências e expoentes inteiros",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete as propriedades: 2⁵ × 2³ = 2^___ e 5⁰ = ___.",
    "options": [
      "8 e 1",
      "15 e 0",
      "8 e 0",
      "2 e 1"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: na multiplicação de mesma base, 5+3=8; uma base não nula elevada a zero vale 1.",
      "O expoente do produto não é 15, e 5⁰ não é zero.",
      "A soma dos expoentes está certa, mas 5⁰ vale 1.",
      "2 é a diferença entre expoentes; aqui a operação é produto, não quociente."
    ],
    "explanation": "Aplicando aᵐ×aⁿ=aᵐ⁺ⁿ, temos 2⁵×2³=2⁸=256; 5⁰=1.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "trap": "Multiplicar expoentes quando a operação entre potências é multiplicação.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "newExample": "3²×3⁴=3⁶ e 12⁰=1.",
    "challenge": "Quanto vale 4⁻² e por quê?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-001-03",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-001",
    "topic": "Propriedades de potências e expoentes inteiros",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. (−2)⁴=16. II. 3⁻²=−9. III. (a³)²=a⁶ para qualquer número real a. Quais são verdadeiras?",
    "options": [
      "Somente I e III.",
      "Somente I e II.",
      "Somente II e III.",
      "I, II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é produto de quatro fatores −2; II deveria ser 1/9; III aplica potência de potência.",
      "II é falsa: expoente negativo representa inverso, não sinal negativo.",
      "II é falsa e I é verdadeira, independentemente do valor de a.",
      "A afirmativa II torna a opção incorreta; 3⁻²=1/9."
    ],
    "explanation": "(−2)⁴=16; 3⁻²=1/9; (a³)²=a³×a³=a⁶ inclusive quando a=0.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "trap": "Confundir expoente negativo com resultado negativo ou multiplicar expoentes em uma soma.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "newExample": "(5²)³=5⁶ e 5⁻¹=1/5.",
    "challenge": "A igualdade (a²)³=(a³)² é verdadeira para todos os reais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-001-04",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-001",
    "topic": "Propriedades de potências e expoentes inteiros",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um sistema começa com 3 registros e duplica a quantidade a cada rodada. Após 5 duplicações, os registros são distribuídos igualmente em 2³ pastas. Quantos registros ficam em cada pasta?",
    "options": [
      "8",
      "12",
      "24",
      "32"
    ],
    "answer": 1,
    "optionComments": [
      "8 subestima a quantidade: existem 3×2⁵=96 registros.",
      "Correta: 3×2⁵=96 registros, repartidos por 2³=8 pastas; 96÷8=12.",
      "24 considera apenas quatro pastas, mas 2³=8.",
      "32 ignora o fator inicial de 3 ou a divisão por oito."
    ],
    "explanation": "A cada duplicação multiplica-se por 2: total=3×2⁵=96; divisão entre oito pastas: 96/8=12.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "trap": "Tratar cinco duplicações como multiplicar por cinco, ou confundir 2³ com 6.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "newExample": "Partindo de 5 arquivos, três duplicações geram 5×2³=40 arquivos.",
    "challenge": "Se fossem 6 duplicações e 2⁴ pastas, quantos arquivos por pasta?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-002-01",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-002",
    "topic": "Raízes quadradas, cúbicas e simplificações",
    "type": "ce",
    "difficulty": "media",
    "stem": "No conjunto dos números reais, √((−7)²)=−7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: √((−7)²)=√49=7, a raiz quadrada principal positiva.",
      "Correta: √(a²)=|a|; logo √((−7)²)=7."
    ],
    "explanation": "A potência elimina o sinal: (−7)²=49; a raiz quadrada principal de 49 é 7.",
    "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
    "trap": "Ignorar que o radical √ indica o resultado não negativo.",
    "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
    "newExample": "√((−4)²)=4, não −4.",
    "challenge": "Quanto vale √((−3)²), com −3 entre parênteses dentro da potência?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-002-02",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-002",
    "topic": "Raízes quadradas, cúbicas e simplificações",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o valor numérico de ∛(−125)+√81?",
    "options": [
      "−14",
      "4",
      "14",
      "−4"
    ],
    "answer": 1,
    "optionComments": [
      "−14 resultaria de trocar o sinal da raiz quadrada, que é 9.",
      "Correta: ∛(−125)=−5 e √81=9; −5+9=4.",
      "14 desconsidera que a raiz cúbica de número negativo é negativa.",
      "−4 inverte o resultado de −5+9."
    ],
    "explanation": "A raiz cúbica é −5 porque (−5)³=−125; a raiz quadrada principal é 9; a soma é 4.",
    "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
    "trap": "Tratar raízes de índice ímpar com radicando negativo como positivas.",
    "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
    "newExample": "∛(−8)+√49=−2+7=5.",
    "challenge": "Calcule ∛(−216)+√100.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-002-03",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-002",
    "topic": "Raízes quadradas, cúbicas e simplificações",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. √(36×25)=30. II. √49+√16=√65. III. ∛(−64)=−4. Qual é a sequência?",
    "options": [
      "V, V, F",
      "F, F, V",
      "V, F, V",
      "F, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "II é falsa: 7+4=11, não √65; III é verdadeira.",
      "I é verdadeira, pois √900=30.",
      "Correta: √900=30; 7+4=11≠√65; (−4)³=−64.",
      "I é verdadeira; II é falsa, pois não se soma dentro de um radical."
    ],
    "explanation": "I: √900=30. II: √49+√16=11, enquanto √65≈8,06. III: ∛(−64)=−4.",
    "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
    "trap": "Aplicar falsamente √a+√b=√(a+b).",
    "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
    "newExample": "√(9×4)=6, mas √9+√4=5.",
    "challenge": "Substitua II por √(49×16)=√49×√16: qual a nova sequência?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-002-04",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-002",
    "topic": "Raízes quadradas, cúbicas e simplificações",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Simplificando √72−√18+√8, obtemos ___√2. Além disso, √((−6)²) equivale a ___.",
    "options": [
      "3 e −6",
      "5 e 6",
      "5 e −6",
      "7 e 6"
    ],
    "answer": 1,
    "optionComments": [
      "O coeficiente correto é 6−3+2=5, e o módulo de −6 é 6.",
      "Correta: 6√2−3√2+2√2=5√2; √((−6)²)=6.",
      "O coeficiente está certo, mas a raiz principal não pode valer −6.",
      "7 ignora que √18 deve ser subtraída, e não adicionada."
    ],
    "explanation": "72=36×2 → √72=6√2; 18=9×2 → 3√2; 8=4×2 → 2√2. Soma algébrica: 5√2; √36=6.",
    "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
    "trap": "Somar coeficientes sem respeitar o sinal e esquecer o módulo.",
    "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
    "newExample": "√98−√50=7√2−5√2=2√2.",
    "challenge": "Simplifique √200−√32 e explique a etapa de fatoração.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-003-01",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-003",
    "topic": "Potências de dez e notação científica",
    "type": "ce",
    "difficulty": "media",
    "stem": "O número 0,00048 pode ser representado por 4,8×10⁻⁴.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 4,8 dividido por 10.000 resulta em 0,00048.",
      "Incorreta: a potência 10⁻⁴ desloca a vírgula quatro casas para a esquerda."
    ],
    "explanation": "4,8×10⁻⁴=4,8×0,0001=0,00048; o coeficiente 4,8 está entre 1 e 10.",
    "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
    "trap": "Escrever expoente positivo para números positivos menores que 1.",
    "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
    "newExample": "0,0000063=6,3×10⁻⁶.",
    "challenge": "Expresse 0,000092 em notação científica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-003-02",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-003",
    "topic": "Potências de dez e notação científica",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: 7,2×10⁶ corresponde a ___ unidades, e 5,1×10⁻³ corresponde a ___.",
    "options": [
      "720.000 e 0,051",
      "7.200.000 e 0,0051",
      "72.000.000 e 0,00051",
      "7.200.000 e 0,051"
    ],
    "answer": 1,
    "optionComments": [
      "Deslocar a vírgula apenas cinco casas provoca erro de fator dez.",
      "Correta: desloca seis casas à direita no primeiro e três à esquerda no segundo.",
      "Ambos os deslocamentos foram ampliados em uma casa.",
      "O primeiro valor está certo, mas 5,1×10⁻³ vale 0,0051."
    ],
    "explanation": "7,2×1.000.000=7.200.000; 5,1÷1.000=0,0051.",
    "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
    "trap": "Trocar casas decimais por zeros sem preservar o valor posicional.",
    "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
    "newExample": "2,3×10⁴=23.000 e 6,4×10⁻²=0,064.",
    "challenge": "Converta 8,05×10⁻⁵ para forma decimal.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-003-03",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-003",
    "topic": "Potências de dez e notação científica",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. 0,000006; 2. 72.000; 3. 0,45 às representações (a) 4,5×10⁻¹, (b) 6×10⁻⁶ e (c) 7,2×10⁴. Qual associação está correta?",
    "options": [
      "1-a, 2-c, 3-b",
      "1-b, 2-a, 3-c",
      "1-b, 2-c, 3-a",
      "1-c, 2-b, 3-a"
    ],
    "answer": 2,
    "optionComments": [
      "0,000006 não vale 4,5×10⁻¹, que corresponde a 0,45.",
      "72.000 é 7,2×10⁴, não 4,5×10⁻¹.",
      "Correta: 0,000006=6×10⁻⁶; 72.000=7,2×10⁴; 0,45=4,5×10⁻¹.",
      "As três ordens de grandeza foram atribuídas a números errados."
    ],
    "explanation": "Para cada valor, mova a vírgula até o coeficiente ficar entre 1 e 10 e conte as casas com sinal adequado.",
    "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
    "trap": "Comparar apenas os dígitos e ignorar expoentes negativos.",
    "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
    "newExample": "0,00042=4,2×10⁻⁴ e 420.000=4,2×10⁵.",
    "challenge": "Escreva 0,0036, 360 e 3.600.000 em notação científica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-003-04",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-003",
    "topic": "Potências de dez e notação científica",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um sistema registra 1,5×10⁵ bytes por minuto durante 4×10² minutos. Qual é o total de bytes em notação científica?",
    "options": [
      "6×10⁷",
      "6×10³",
      "5,5×10⁷",
      "6×10⁶"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 1,5×4=6 e 10⁵×10²=10⁷; total=6×10⁷ bytes.",
      "O expoente deve somar 5+2, não subtrair 5−2.",
      "Os coeficientes devem ser multiplicados, não somados.",
      "6×10⁶ é dez vezes menor que o produto correto."
    ],
    "explanation": "(1,5×10⁵)(4×10²)=(1,5×4)×10^(5+2)=6×10⁷ bytes.",
    "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
    "trap": "Somar coeficientes em vez de multiplicá-los ou subtrair expoentes no produto.",
    "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
    "newExample": "(2×10³)(3×10⁴)=6×10⁷.",
    "challenge": "Qual seria o total se o registro fosse 2,5×10⁵ bytes/min por 6×10² min?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-004-01",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-004",
    "topic": "Operações com expressões de potências e raízes",
    "type": "ce",
    "difficulty": "media",
    "stem": "O valor de 2³+√49×2 é igual a 30.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: a multiplicação da raiz por 2 precede a soma; valor=22.",
      "Correta: 2³=8, √49=7; 8+7×2=22."
    ],
    "explanation": "Primeiro obtenha as potências e raízes, depois multiplique: 8+14=22.",
    "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
    "trap": "Somar 8+7 antes de multiplicar por 2, alterando a ordem correta.",
    "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
    "newExample": "3²+√16×2=9+4×2=17.",
    "challenge": "Quanto vale 2⁴+√36×3?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-004-02",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-004",
    "topic": "Operações com expressões de potências e raízes",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual o resultado exato de (3²+√64) ÷ (2²+1)?",
    "options": [
      "17/5",
      "5",
      "17/4",
      "4"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: (9+8)/(4+1)=17/5.",
      "O denominador é 5, mas o numerador é 17, não 25.",
      "O denominador inclui +1; por isso deve ser 5, não 4.",
      "O resultado não é inteiro; 17 não é múltiplo de 5."
    ],
    "explanation": "Potências e raízes: 3²=9, √64=8, 2²=4. Assim a divisão é 17/5.",
    "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
    "trap": "Ignorar a unidade somada ao denominador ou fazer cálculos antes dos agrupamentos.",
    "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
    "newExample": "(√25+2²)/(3²−6)=(5+4)/3=3.",
    "challenge": "Calcule (√121−3²)/(2³−6).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-004-03",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-004",
    "topic": "Operações com expressões de potências e raízes",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. 2³×2⁻¹=4. II. √(9+16)=√9+√16. III. (−3)²−3²=0. Quais estão corretas?",
    "options": [
      "Somente II e III.",
      "Somente I e III.",
      "Somente I e II.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "A afirmativa II é falsa: √25=5, mas 3+4=7.",
      "Correta: I=2²=4, II é falsa, III=9−9=0.",
      "II é falsa; III é verdadeira.",
      "Não se pode distribuir raiz sobre soma como proposto em II."
    ],
    "explanation": "I: subtraia expoentes: 2^(3−1)=4. II: 5≠7. III: bases com parênteses: 9−9=0.",
    "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
    "trap": "Aplicar propriedades de produtos indevidamente a somas ou esquecer parênteses.",
    "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
    "newExample": "√(16×9)=√16×√9=12, quando os fatores são não negativos.",
    "challenge": "Que valor assume (−2)³−(−2)²?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-004-04",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-004",
    "topic": "Operações com expressões de potências e raízes",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma planilha, um indicador é calculado pela expressão [√144+2⁴]÷7. Qual valor deve ser registrado?",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "answer": 2,
    "optionComments": [
      "2 é metade do valor correto e não resulta de 28÷7.",
      "3 não corresponde ao quociente 28÷7.",
      "Correta: √144=12, 2⁴=16, soma=28 e divisão por 7=4.",
      "8 resultaria de dividir 28 por 3,5, o que não aparece no cálculo."
    ],
    "explanation": "Resolva os termos do colchete: √144+2⁴=12+16=28. Depois calcule 28÷7=4.",
    "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
    "trap": "Fazer a divisão antes de concluir a soma dentro dos colchetes.",
    "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
    "newExample": "[√81+3²]÷6=(9+9)÷6=3.",
    "challenge": "Qual será o indicador se o denominador passar de 7 para 4?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-005-01",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-005",
    "topic": "Ordens de grandeza e estimativas numéricas",
    "type": "ce",
    "difficulty": "media",
    "stem": "O número 6,2×10⁷ é maior que 5,9×10⁸.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 6,2×10⁷=62 milhões e 5,9×10⁸=590 milhões.",
      "Correta: o expoente 8 produz escala dez vezes maior; neste caso, 590 milhões supera 62 milhões."
    ],
    "explanation": "Coloque ambos na mesma potência: 6,2×10⁷=0,62×10⁸, que é menor que 5,9×10⁸.",
    "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
    "trap": "Comparar apenas os coeficientes (6,2 e 5,9) ignorando expoentes.",
    "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
    "newExample": "8,0×10⁵ é menor que 1,1×10⁶.",
    "challenge": "Compare 9,9×10⁶ e 1,01×10⁷.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-005-02",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-005",
    "topic": "Ordens de grandeza e estimativas numéricas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual dos números apresenta o maior valor?",
    "options": [
      "9,1×10⁵",
      "1,2×10⁶",
      "8,5×10⁵",
      "3,0×10⁴"
    ],
    "answer": 1,
    "optionComments": [
      "Corresponde a 910.000, menos que 1.200.000.",
      "Correta: 1,2×10⁶=1.200.000, maior que os demais.",
      "Corresponde a 850.000, menos que 1.200.000.",
      "Corresponde a 30.000, muito abaixo de um milhão."
    ],
    "explanation": "Normalize: 9,1×10⁵=0,91×10⁶; 8,5×10⁵=0,85×10⁶; 3×10⁴=0,03×10⁶; maior=1,2×10⁶.",
    "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
    "trap": "Considerar 9,1 o maior sem observar a potência de dez.",
    "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
    "newExample": "3,2×10⁵ > 9,7×10⁴.",
    "challenge": "Ordene 7,5×10⁴, 1,1×10⁵ e 8,0×10³.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-005-03",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-005",
    "topic": "Ordens de grandeza e estimativas numéricas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma unidade estima 2,4×10³ atendimentos por dia durante 3,1×10¹ dias. Qual é o total estimado, em notação científica, mantendo três algarismos significativos?",
    "options": [
      "7,44×10⁴",
      "7,44×10⁵",
      "5,5×10⁴",
      "7,44×10³"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 2,4×3,1=7,44; 10³×10¹=10⁴, então 7,44×10⁴.",
      "Multiplica o total por dez a mais: os expoentes somam 4, não 5.",
      "5,5 resulta de somar coeficientes 2,4+3,1, e não multiplicá-los.",
      "O expoente 3 ignora que 31 dias são 3,1×10¹."
    ],
    "explanation": "(2,4×10³)(3,1×10¹)=7,44×10⁴, que corresponde a 74.400 atendimentos e tem três algarismos significativos.",
    "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
    "trap": "Acertar o coeficiente, mas não somar os expoentes, ou esquecer a exigência de três algarismos.",
    "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
    "newExample": "2,5×10² por 4,0×10¹ dias produz 1,0×10⁴.",
    "challenge": "Estime o total com 1 algarismo significativo e justifique o arredondamento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-03-005-04",
    "moduleId": "MAT-03",
    "subtopicId": "MAT-03-005",
    "topic": "Ordens de grandeza e estimativas numéricas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 0,008=8×10⁻³. II. 3,2×10⁷<9×10⁶. III. √50 está entre 7 e 8. A sequência é:",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, F, V",
      "F, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I=0,008; II é falsa pois 32 milhões>9 milhões; III vale pois 49<50<64.",
      "II é falsa: o expoente maior prevalece nesta comparação.",
      "I é verdadeira, então a terceira opção não serve.",
      "I é verdadeira e II falsa, ao contrário da sequência dada."
    ],
    "explanation": "I: 8×0,001=0,008. II: 3,2×10⁷=32.000.000>9.000.000. III: 7²=49<50<64=8².",
    "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
    "trap": "Trocar o sentido da desigualdade por causa dos coeficientes ou não verificar os quadrados dos limites.",
    "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
    "newExample": "Como 100<110<121, temos 10<√110<11.",
    "challenge": "Entre quais inteiros está √130?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-001-01",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-001",
    "topic": "Critérios de divisibilidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Todo número natural divisível por 9 também é divisível por 3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: todo múltiplo de 9 é 9k=3(3k), também múltiplo de 3.",
      "Incorreta: 9 possui o fator 3 e, por isso, seus múltiplos são divisíveis por 3."
    ],
    "explanation": "Se n=9k, então n=3×(3k); logo todo múltiplo de 9 é múltiplo de 3.",
    "concept": "Critérios: por 2 (último algarismo par), 3/9 (soma dos algarismos múltipla de 3/9), 4 (últimos dois algarismos), 5 (termina em 0 ou 5), 6 (por 2 e 3) e 10 (termina em 0).",
    "trap": "Confundir a implicação com a recíproca; múltiplos de 3 nem sempre são de 9.",
    "examTip": "Uma banca pode exigir duas condições simultâneas e apresentar respostas que cumprem apenas uma delas; verifique ambas.",
    "newExample": "27 é divisível por 9 e por 3; 21 somente por 3.",
    "challenge": "Todo múltiplo de 3 precisa ser múltiplo de 9? Dê um contraexemplo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-001-02",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-001",
    "topic": "Critérios de divisibilidade",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "O número 4.572 é divisível por 4 porque seus dois últimos algarismos formam ___; ele é divisível por 9 porque a soma de seus algarismos vale ___.",
    "options": [
      "57 e 14",
      "72 e 18",
      "72 e 17",
      "45 e 18"
    ],
    "answer": 1,
    "optionComments": [
      "Os últimos dois algarismos são 72, e a soma correta é 18.",
      "Correta: 72 é múltiplo de 4 e 4+5+7+2=18 é múltiplo de 9.",
      "O par 72 está certo, mas a soma dos algarismos é 18, não 17.",
      "45 são os dois primeiros algarismos, não os dois últimos."
    ],
    "explanation": "Em 4572, os dois últimos algarismos são 72; a soma total é 18. Logo os dois critérios são satisfeitos.",
    "concept": "Critérios: por 2 (último algarismo par), 3/9 (soma dos algarismos múltipla de 3/9), 4 (últimos dois algarismos), 5 (termina em 0 ou 5), 6 (por 2 e 3) e 10 (termina em 0).",
    "trap": "Olhar os primeiros dígitos para o critério de 4 e errar a soma dos algarismos.",
    "examTip": "Uma banca pode exigir duas condições simultâneas e apresentar respostas que cumprem apenas uma delas; verifique ambas.",
    "newExample": "3.456 é divisível por 4 porque 56 é múltiplo de 4; a soma é 18, múltiplo de 9.",
    "challenge": "O número 2.736 é divisível por 4, 6 e 9?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-001-03",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-001",
    "topic": "Critérios de divisibilidade",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere o número 3.615. I. É divisível por 5. II. É divisível por 9. III. É divisível por 3. Quais afirmações estão corretas?",
    "options": [
      "Somente I.",
      "Somente I e III.",
      "Somente II e III.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "III também é verdadeira: a soma dos dígitos é 15.",
      "Correta: termina em 5; soma dos algarismos 15 (múltiplo de 3, não de 9).",
      "II é falsa: 15 não é múltiplo de 9, mas I é verdadeira.",
      "A afirmativa II é falsa; 3.615 não é divisível por 9."
    ],
    "explanation": "O último dígito 5 confirma divisibilidade por 5; 3+6+1+5=15, divisível por 3 e não por 9.",
    "concept": "Critérios: por 2 (último algarismo par), 3/9 (soma dos algarismos múltipla de 3/9), 4 (últimos dois algarismos), 5 (termina em 0 ou 5), 6 (por 2 e 3) e 10 (termina em 0).",
    "trap": "Supor que a divisibilidade por 3 já garante a divisibilidade por 9.",
    "examTip": "Uma banca pode exigir duas condições simultâneas e apresentar respostas que cumprem apenas uma delas; verifique ambas.",
    "newExample": "4.725 é múltiplo de 5 e de 9, pois soma 18.",
    "challenge": "O que mudaria se o número fosse 3.618?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-001-04",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-001",
    "topic": "Critérios de divisibilidade",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um código numérico tem a forma 24□4, em que □ representa um único algarismo. Qual algarismo torna o código divisível ao mesmo tempo por 9 e por 4?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 3,
    "optionComments": [
      "Com 2, a soma dos algarismos é 12, que não é múltipla de 9.",
      "Com 4, a soma é 14, que não é múltipla de 9.",
      "Com 6, a soma é 16, que não é múltipla de 9.",
      "Correta: com 8, a soma é 18 e os dois últimos algarismos são 84, múltiplo de 4."
    ],
    "explanation": "A soma dos dígitos é 2+4+x+4=10+x. O único algarismo que gera 18 é x=8; então 84 é divisível por 4.",
    "concept": "Critérios: por 2 (último algarismo par), 3/9 (soma dos algarismos múltipla de 3/9), 4 (últimos dois algarismos), 5 (termina em 0 ou 5), 6 (por 2 e 3) e 10 (termina em 0).",
    "trap": "Satisfazer apenas o critério de 4 e esquecer a condição de divisibilidade por 9.",
    "examTip": "Uma banca pode exigir duas condições simultâneas e apresentar respostas que cumprem apenas uma delas; verifique ambas.",
    "newExample": "Para 12□6 ser divisível por 9, a soma 9+x precisa ser 9 ou 18; logo x=0 ou 9.",
    "challenge": "Determine os algarismos que tornam 24□4 divisível por 4, ignorando a condição de 9.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-002-01",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-002",
    "topic": "Números primos e fatoração",
    "type": "ce",
    "difficulty": "media",
    "stem": "O número 1 é primo, pois somente pode ser dividido exatamente por 1.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: primo precisa ter exatamente dois divisores positivos distintos; 1 tem apenas um.",
      "Correta: 1 não é primo nem composto."
    ],
    "explanation": "Primo é o natural maior que 1 com somente dois divisores positivos, 1 e ele mesmo.",
    "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
    "trap": "Acreditar que ter poucos divisores basta: o número 1 é exceção fundamental.",
    "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
    "newExample": "2 é primo e é o único primo par.",
    "challenge": "Por que 0 não é um número primo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-002-02",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-002",
    "topic": "Números primos e fatoração",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe 1. 60, 2. 84 e 3. 45 às fatorações (a) 3²×5, (b) 2²×3×5 e (c) 2²×3×7. Qual alternativa está correta?",
    "options": [
      "1-b, 2-c, 3-a",
      "1-c, 2-b, 3-a",
      "1-b, 2-a, 3-c",
      "1-a, 2-c, 3-b"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 60=4×3×5; 84=4×3×7; 45=9×5.",
      "84 tem fator 7, não 5, enquanto 60 tem fator 5, não 7.",
      "84 não vale 3²×5=45, e 45 não possui fatores 2 e 7.",
      "60 não vale 45, e 45 não possui o fator 2."
    ],
    "explanation": "Decomposições: 60=2²×3×5, 84=2²×3×7 e 45=3²×5.",
    "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
    "trap": "Confundir os fatores 5 e 7 em números com uma parte comum 2²×3.",
    "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
    "newExample": "90=2×3²×5, e 126=2×3²×7.",
    "challenge": "Fatore 150 e 210 em primos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-002-03",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-002",
    "topic": "Números primos e fatoração",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um número de fichas é igual a 360. Considerando todos os divisores positivos desse número, quantos valores distintos podem dividir a quantidade sem deixar resto?",
    "options": [
      "12",
      "18",
      "24",
      "36"
    ],
    "answer": 2,
    "optionComments": [
      "12 aparece ao desconsiderar escolhas de expoentes dos fatores primos.",
      "18 é o total de divisores de 180, não de 360.",
      "Correta: 360=2³×3²×5¹; número de divisores=(3+1)(2+1)(1+1)=24.",
      "36 exigiria uma combinação de expoentes diferente da fatoração de 360."
    ],
    "explanation": "Fatore: 360=2³×3²×5. Cada divisor seleciona um dos 4 expoentes de 2, 3 de 3 e 2 de 5; total=4×3×2=24.",
    "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
    "trap": "Multiplicar os expoentes sem somar 1, ou confundir 360 com 180.",
    "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
    "newExample": "O número 48=2⁴×3 tem (4+1)(1+1)=10 divisores positivos.",
    "challenge": "Quantos divisores positivos tem 540=2²×3³×5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-002-04",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-002",
    "topic": "Números primos e fatoração",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 97 é primo. II. 2 é o único número primo par. III. 91 é primo. A sequência correta é:",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 97 não é divisível por 2, 3, 5 ou 7; 2 é o único primo par; 91=7×13.",
      "II é verdadeira, e III é falsa: 91 tem divisores 7 e 13.",
      "I é verdadeira, e III é falsa: 91 é composto.",
      "III é falsa porque 91=7×13, portanto não é primo."
    ],
    "explanation": "Para 97, basta testar os primos até √97<10; nenhum o divide. O 2 é primo e par. Já 91=7×13.",
    "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
    "trap": "Confiar na aparência de um número ímpar e declarar que ele é primo sem testar divisores.",
    "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
    "newExample": "89 também é primo: nenhum primo até √89 o divide.",
    "challenge": "O número 119 é primo ou composto? Justifique.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-003-01",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-003",
    "topic": "Mínimo múltiplo comum (MMC)",
    "type": "ce",
    "difficulty": "media",
    "stem": "O mínimo múltiplo comum de 12 e 18 é 36.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 12×3=36 e 18×2=36; nenhum múltiplo comum positivo menor existe.",
      "Incorreta: 36 é o menor múltiplo comum positivo de 12 e 18."
    ],
    "explanation": "12=2²×3 e 18=2×3²; MMC=2²×3²=36.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "trap": "Trocar MMC por MDC, cujo valor seria 6.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "newExample": "MMC(8,12)=24.",
    "challenge": "Calcule MMC(10,15).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-003-02",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-003",
    "topic": "Mínimo múltiplo comum (MMC)",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o MMC(8,12,15)?",
    "options": [
      "60",
      "90",
      "120",
      "240"
    ],
    "answer": 2,
    "optionComments": [
      "60 não é múltiplo de 8.",
      "90 não é múltiplo de 8 e nem de 12.",
      "Correta: 8=2³, 12=2²×3, 15=3×5; MMC=2³×3×5=120.",
      "240 é múltiplo comum, mas não é o menor, pois 120 já satisfaz."
    ],
    "explanation": "Selecione 2³ (de 8), 3 (de 12/15) e 5 (de 15): 8×3×5=120.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "trap": "Escolher um múltiplo comum que não seja o mínimo.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "newExample": "MMC(4,6,9)=36.",
    "challenge": "Calcule MMC(6,14,21).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-003-03",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-003",
    "topic": "Mínimo múltiplo comum (MMC)",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três alarmes soam juntos agora. Eles se repetem a cada 12, 18 e 30 minutos, respectivamente. Após quantos minutos voltarão a soar juntos pela primeira vez?",
    "options": [
      "60",
      "90",
      "120",
      "180"
    ],
    "answer": 3,
    "optionComments": [
      "60 não é múltiplo de 18, portanto o segundo alarme não coincidiria.",
      "90 não é múltiplo de 12, portanto não serve.",
      "120 não é múltiplo de 18, portanto não há coincidência.",
      "Correta: MMC(12,18,30)=2²×3²×5=180 minutos."
    ],
    "explanation": "12=2²×3; 18=2×3²; 30=2×3×5. MMC=2²×3²×5=180.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "trap": "Aplicar MDC, somar os três períodos ou aceitar um valor que não seja múltiplo de todos.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "newExample": "Se períodos fossem 8, 12 e 18 minutos, a primeira coincidência seria em 72 minutos.",
    "challenge": "Se os alarmes começassem juntos às 07h35, a que horas soariam juntos após 180 min?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-003-04",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-003",
    "topic": "Mínimo múltiplo comum (MMC)",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Dois avisos se repetem a cada 16 e 24 minutos e coincidiram às 9h10. O intervalo até a próxima coincidência é ___ minutos, que ocorrerá às ___.",
    "options": [
      "48 e 9h58",
      "8 e 9h18",
      "24 e 9h34",
      "96 e 10h46"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: MMC(16,24)=48; 9h10+48 min=9h58.",
      "8 é o MDC(16,24), não o MMC.",
      "24 não é múltiplo de 16, portanto os eventos não coincidiriam.",
      "96 é múltiplo comum, mas não é o menor."
    ],
    "explanation": "16=2⁴ e 24=2³×3; MMC=2⁴×3=48. Somando 48 minutos a 9h10 chegamos a 9h58.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "trap": "Usar MDC ou selecionar um múltiplo comum que não seja o menor.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "newExample": "Períodos 15 e 20 minutos coincidem novamente após MMC=60 min.",
    "challenge": "Se o encontro inicial fosse às 23h40, quando ocorreria a próxima coincidência?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-004-01",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-004",
    "topic": "Máximo divisor comum (MDC)",
    "type": "ce",
    "difficulty": "media",
    "stem": "O máximo divisor comum de 28 e 42 é 14.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 28=2²×7 e 42=2×3×7; fatores comuns 2×7=14.",
      "Incorreta: 14 divide ambos e não existe divisor comum maior."
    ],
    "explanation": "MDC(28,42)=2×7=14, a partir dos fatores primos comuns com os menores expoentes.",
    "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
    "trap": "Confundir com MMC(28,42)=84.",
    "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
    "newExample": "MDC(18,30)=6.",
    "challenge": "Calcule MDC(45,75).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-004-02",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-004",
    "topic": "Máximo divisor comum (MDC)",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "O MDC(48,72) vale ___. Com 48 canetas e 72 blocos, o maior número de conjuntos idênticos, sem sobra e usando tudo, é ___.",
    "options": [
      "12 e 12",
      "24 e 24",
      "8 e 24",
      "24 e 72"
    ],
    "answer": 1,
    "optionComments": [
      "12 é divisor comum, mas não o maior possível.",
      "Correta: MDC(48,72)=24; são 24 conjuntos, cada um com 2 canetas e 3 blocos.",
      "O primeiro valor está incorreto: o MDC é 24, não 8.",
      "O MDC é 24, mas não é possível fazer 72 conjuntos com 48 canetas."
    ],
    "explanation": "48=2⁴×3; 72=2³×3². Fatores comuns dão 2³×3=24, a quantidade máxima de conjuntos.",
    "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
    "trap": "Aceitar um divisor comum menor como se fosse máximo.",
    "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
    "newExample": "MDC(36,60)=12, logo 36 e 60 itens geram no máximo 12 conjuntos idênticos.",
    "challenge": "Quantos itens de cada tipo há por conjunto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-004-03",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-004",
    "topic": "Máximo divisor comum (MDC)",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um almoxarifado possui 90 pastas e 126 envelopes. Quer montar o maior número possível de kits idênticos, sem sobra, utilizando todos os itens. Qual composição correta?",
    "options": [
      "9 kits com 10 pastas e 14 envelopes cada.",
      "18 kits com 5 pastas e 7 envelopes cada.",
      "42 kits com 3 pastas e 2 envelopes cada.",
      "6 kits com 15 pastas e 21 envelopes cada."
    ],
    "answer": 1,
    "optionComments": [
      "9 kits são possíveis, mas não representam o número máximo de kits idênticos.",
      "Correta: MDC(90,126)=18; 90/18=5 pastas e 126/18=7 envelopes por kit.",
      "42 não divide 90 nem 126, e os itens por kit não fecham o total.",
      "6 kits são possíveis, mas não são a quantidade máxima."
    ],
    "explanation": "90=2×3²×5; 126=2×3²×7. MDC=2×3²=18; cada um dos 18 kits contém 5 pastas e 7 envelopes.",
    "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
    "trap": "Dividir pelo MMC ou parar em um divisor comum que não seja o maior.",
    "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
    "newExample": "Com 72 lápis e 96 borrachas, o maior número de kits é MDC(72,96)=24.",
    "challenge": "Se fossem 90 pastas e 135 envelopes, quantos kits máximos e quantos itens por kit?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-004-04",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-004",
    "topic": "Máximo divisor comum (MDC)",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. MDC(16,24)=8. II. MDC(15,28)=1. III. MDC(40,60)=10. Quais assertivas são verdadeiras?",
    "options": [
      "Somente I e II.",
      "Somente I e III.",
      "Somente II e III.",
      "I, II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I=8, II=1 (coprimos) e III é falsa porque MDC(40,60)=20.",
      "III é falsa; dois números coprimos ainda possuem MDC=1.",
      "III é falsa e I é verdadeira.",
      "III é falsa: 20 divide 40 e 60 e é maior que 10."
    ],
    "explanation": "MDC(16,24)=8; 15=3×5 e 28=2²×7 (MDC=1); 40=2³×5 e 60=2²×3×5 (MDC=20).",
    "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
    "trap": "Confundir um divisor comum qualquer (10) com o maior divisor comum (20).",
    "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
    "newExample": "MDC(18,35)=1 e MDC(50,75)=25.",
    "challenge": "Explique por que todo par de números primos distintos possui MDC 1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-005-01",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-005",
    "topic": "Problemas de ciclos, agrupamentos e repartições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para descobrir quando dois eventos periódicos voltarão a coincidir, costuma-se utilizar o MMC de seus intervalos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: a primeira nova coincidência é o menor múltiplo positivo comum dos períodos.",
      "Incorreta: o MDC resolve repartições por divisores; coincidências usam MMC."
    ],
    "explanation": "Os instantes de cada evento formam múltiplos de seu intervalo. A primeira coincidência positiva é o MMC.",
    "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
    "trap": "Trocar o MMC pelo MDC apenas porque o enunciado menciona menor tempo.",
    "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
    "newExample": "Ciclos de 6 e 8 minutos voltam a coincidir em 24 minutos.",
    "challenge": "Quando dois períodos são coprimos, como 7 e 9, quanto é seu MMC?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-005-02",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-005",
    "topic": "Problemas de ciclos, agrupamentos e repartições",
    "type": "classica",
    "difficulty": "media",
    "stem": "Dois ônibus partem juntos às 8h e repetem as partidas a cada 20 e 30 minutos, respectivamente. A próxima partida simultânea será às:",
    "options": [
      "8h30",
      "8h40",
      "9h00",
      "9h30"
    ],
    "answer": 2,
    "optionComments": [
      "30 minutos não são múltiplos de 20.",
      "40 minutos não são múltiplos de 30.",
      "Correta: MMC(20,30)=60 minutos, e 8h+60min=9h.",
      "90 minutos são múltiplos de 30, mas não de 20."
    ],
    "explanation": "20=2²×5 e 30=2×3×5; MMC=2²×3×5=60 min. Portanto 8h+1h=9h.",
    "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
    "trap": "Usar apenas o intervalo de um dos ônibus.",
    "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
    "newExample": "Partidas a cada 12 e 15 minutos coincidem novamente após 60 minutos.",
    "challenge": "Se começassem às 7h45, a que horas voltariam a partir juntos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-005-03",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-005",
    "topic": "Problemas de ciclos, agrupamentos e repartições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma instituição possui 84 lápis e 126 canetas e quer montar o maior número de kits idênticos, sem qualquer sobra. Quantos kits são possíveis e quantos itens de cada tipo terá cada kit?",
    "options": [
      "21 kits, com 4 lápis e 6 canetas cada.",
      "42 kits, com 2 lápis e 3 canetas cada.",
      "63 kits, com 2 lápis e 2 canetas cada.",
      "14 kits, com 6 lápis e 9 canetas cada."
    ],
    "answer": 1,
    "optionComments": [
      "21 divide ambos os totais, mas não é o maior número de kits possível.",
      "Correta: MDC(84,126)=42; cada kit reúne 84/42=2 lápis e 126/42=3 canetas.",
      "63 não divide 84; a composição também não recompõe o total de lápis.",
      "14 kits são possíveis, mas não representam o máximo."
    ],
    "explanation": "84=2²×3×7; 126=2×3²×7; MDC=2×3×7=42. O quociente por 42 fornece 2 lápis e 3 canetas.",
    "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
    "trap": "Interpretar máximo de kits como MMC, ou parar em um divisor menor.",
    "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
    "newExample": "Com 48 e 80 unidades, MDC=16; são 16 kits iguais.",
    "challenge": "Se o material fosse 126 lápis e 210 canetas, quantos kits máximos seriam possíveis?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-04-005-04",
    "moduleId": "MAT-04",
    "subtopicId": "MAT-04-005",
    "topic": "Problemas de ciclos, agrupamentos e repartições",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. Dois ciclos de 9 e 12 min têm primeira nova coincidência após 36 min. II. Em 72 e 90 objetos, podem ser formados no máximo 18 grupos idênticos sem sobra. III. MMC(8,12)×MDC(8,12)=8×12. Qual sequência está correta?",
    "options": [
      "V, F, V",
      "F, V, V",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "II também é verdadeira, pois MDC(72,90)=18.",
      "I é verdadeira: MMC(9,12)=36.",
      "Correta: MMC=36, MDC(72,90)=18 e MMC(8,12)×MDC(8,12)=24×4=96=8×12.",
      "III é verdadeira pela identidade MMC×MDC=a×b para inteiros positivos."
    ],
    "explanation": "I: MMC(9,12)=36; II: MDC(72,90)=18; III: MMC(8,12)=24 e MDC(8,12)=4, produto 96=8×12.",
    "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
    "trap": "Trocar as operações em um item e deixar de conferir a identidade entre MMC e MDC.",
    "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
    "newExample": "MMC(6,15)×MDC(6,15)=30×3=90=6×15.",
    "challenge": "Se na III usássemos 12 e 18, a identidade continuaria verdadeira?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-001-01",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-001",
    "topic": "Hierarquia das operações e agrupamentos",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão 24 ÷ 6 × 2 é igual a 2, porque multiplicações devem ser feitas antes das divisões.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A prioridade não estabelece que multiplicação preceda divisão; a expressão produz 8.",
      "Correta: Multiplicação e divisão têm a mesma prioridade: 24÷6×2=4×2=8, e não 24÷(6×2)=2."
    ],
    "explanation": "Multiplicação e divisão têm a mesma prioridade: 24÷6×2=4×2=8, e não 24÷(6×2)=2.",
    "concept": "Parênteses, colchetes e chaves determinam agrupamentos. Dentro de cada um, potências e raízes precedem multiplicação/divisão, que precedem adição/subtração.",
    "trap": "Trocar a ordem de operações com a mesma prioridade.",
    "examTip": "Questões costumam explorar multiplicação e divisão no mesmo nível e a remoção prematura de parênteses.",
    "newExample": "Para 36÷3×2, o resultado é 24, pois 12×2=24.",
    "challenge": "Calcule 45÷5×3 sem acrescentar parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-001-02",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-001",
    "topic": "Hierarquia das operações e agrupamentos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o valor de 18 − 2×(3+4)?",
    "options": [
      "112",
      "4",
      "16",
      "32"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O número 112 não resulta da hierarquia válida dessas operações.",
      "Correta: Parênteses: 3+4=7. Multiplicação: 2×7=14. Subtração: 18−14=4.",
      "Incorreta: 16 surge de uma execução que ignora o agrupamento ou a multiplicação.",
      "Incorreta: 32 corresponde à soma de 18 com 14, mas a operação indicada é subtração."
    ],
    "explanation": "Parênteses: 3+4=7. Multiplicação: 2×7=14. Subtração: 18−14=4.",
    "concept": "Parênteses, colchetes e chaves determinam agrupamentos. Dentro de cada um, potências e raízes precedem multiplicação/divisão, que precedem adição/subtração.",
    "trap": "Resolver a expressão da esquerda para a direita sem priorizar o agrupamento.",
    "examTip": "Questões costumam explorar multiplicação e divisão no mesmo nível e a remoção prematura de parênteses.",
    "newExample": "Em 20−3×(2+2), obtém-se 20−12=8.",
    "challenge": "Resolva 25−3×(6−2) e justifique cada etapa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-001-03",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-001",
    "topic": "Hierarquia das operações e agrupamentos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 36÷6×3=18. II. 40−(8+2)²÷5=20. III. 7+2×3²=81. Qual é a sequência V/F?",
    "options": [
      "V, V, F",
      "F, V, V",
      "V, F, F",
      "F, F, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira: 36÷6×3=6×3=18. II é verdadeira: 10²÷5=20; 40−20=20. III é falsa: 7+2×9=25.",
      "Incorreta: I vale 18 e, portanto, não pode ser falsa; III vale 25.",
      "Incorreta: II vale 20, portanto não pode ser falsa; III vale 25.",
      "Incorreta: I e II são verdadeiras e III é falsa."
    ],
    "explanation": "I é verdadeira: 36÷6×3=6×3=18. II é verdadeira: 10²÷5=20; 40−20=20. III é falsa: 7+2×9=25.",
    "concept": "Parênteses, colchetes e chaves determinam agrupamentos. Dentro de cada um, potências e raízes precedem multiplicação/divisão, que precedem adição/subtração.",
    "trap": "Confundir prioridade das potências e divisão com a ordem de leitura.",
    "examTip": "Questões costumam explorar multiplicação e divisão no mesmo nível e a remoção prematura de parênteses.",
    "newExample": "Em 6+3×2², 2²=4 e a expressão vale 18.",
    "challenge": "Calcule 64÷(2+2)²×3, preservando a ordem das operações.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-001-04",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-001",
    "topic": "Hierarquia das operações e agrupamentos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um almoxarifado tinha 120 caixas. Enviou 3 lotes com (8+4) caixas cada e recebeu 2 lotes com 9 caixas. Quantas caixas restaram?",
    "options": [
      "66",
      "102",
      "138",
      "84"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 66 subtrai lotes que deveriam ser recebidos.",
      "Correta: Os três lotes enviados totalizam 3×(8+4)=36 caixas; os dois recebidos somam 18. Saldo: 120−36+18=102.",
      "Incorreta: 138 considera apenas os envios ou confunde sinais no saldo.",
      "Incorreta: 84 subtrai os 36 enviados e não incorpora as 18 recebidas."
    ],
    "explanation": "Os três lotes enviados totalizam 3×(8+4)=36 caixas; os dois recebidos somam 18. Saldo: 120−36+18=102.",
    "concept": "Parênteses, colchetes e chaves determinam agrupamentos. Dentro de cada um, potências e raízes precedem multiplicação/divisão, que precedem adição/subtração.",
    "trap": "Não respeitar a diferença entre saída e entrada nos dados narrados.",
    "examTip": "Questões costumam explorar multiplicação e divisão no mesmo nível e a remoção prematura de parênteses.",
    "newExample": "Com 50 itens, saída de 2×8 e entrada de 5, o saldo é 39.",
    "challenge": "E se fossem enviados mais dois lotes de 6 caixas, qual seria o saldo final?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-002-01",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-002",
    "topic": "Uso de sinais e valores absolutos",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão −|−7| é igual a 7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O módulo vale +7, porém o sinal externo transforma o resultado em −7.",
      "Correta: O módulo de −7 é 7, mas o sinal negativo que está fora das barras permanece: −|−7|=−7."
    ],
    "explanation": "O módulo de −7 é 7, mas o sinal negativo que está fora das barras permanece: −|−7|=−7.",
    "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
    "trap": "Eliminar o sinal negativo situado fora do valor absoluto.",
    "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
    "newExample": "−|−3|=−3, enquanto |−3|=3.",
    "challenge": "Calcule −|−10|+|−4| e explique o sinal de cada parcela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-002-02",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-002",
    "topic": "Uso de sinais e valores absolutos",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: |−12+5| = ___ e 6−(−4) = ___.",
    "options": [
      "−7 e 2",
      "7 e 10",
      "7 e 2",
      "−7 e 10"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O módulo não pode ser negativo e subtrair −4 equivale a adicionar 4.",
      "Correta: Dentro do módulo, −12+5=−7, cuja distância a zero é 7; 6−(−4)=6+4=10.",
      "Incorreta: O primeiro resultado está correto, mas 6−(−4) não é 2.",
      "Incorreta: O segundo resultado está certo, mas o módulo tem resultado não negativo."
    ],
    "explanation": "Dentro do módulo, −12+5=−7, cuja distância a zero é 7; 6−(−4)=6+4=10.",
    "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
    "trap": "Confundir o sinal interno do módulo e a subtração de negativo.",
    "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
    "newExample": "|−9+2|=7 e 4−(−3)=7.",
    "challenge": "Calcule |−15+6|−(−2) de duas maneiras.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-002-03",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-002",
    "topic": "Uso de sinais e valores absolutos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. |−4−3|=7. II. −|2−8|=6. III. 5−(−3+1)=7. Quais estão corretas?",
    "options": [
      "Somente I e II",
      "Somente II e III",
      "Somente I e III",
      "Todas"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é falsa porque o sinal negativo fora das barras permanece.",
      "Incorreta: II é falsa e I é verdadeira.",
      "Correta: I é verdadeira: |−7|=7. II é falsa: −|−6|=−6. III é verdadeira: −3+1=−2 e 5−(−2)=7.",
      "Incorreta: II é falsa e, portanto, não podem ser todas verdadeiras."
    ],
    "explanation": "I é verdadeira: |−7|=7. II é falsa: −|−6|=−6. III é verdadeira: −3+1=−2 e 5−(−2)=7.",
    "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
    "trap": "Assumir que módulo torna positiva toda a expressão, inclusive sinais externos.",
    "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
    "newExample": "−|1−5|=−4 e 3−(−4)=7.",
    "challenge": "Avalie 8−|−2−5|−(−3) e identifique os sinais externos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-002-04",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-002",
    "topic": "Uso de sinais e valores absolutos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um marcador começou em −8 pontos. Ganhou |−5| pontos, perdeu |3−9| pontos e depois recebeu 4 pontos. Qual foi a pontuação final?",
    "options": [
      "−5",
      "−1",
      "7",
      "−17"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O ganho foi de 5 pontos, a perda de 6 e o acréscimo final de 4. Assim, −8+5−6+4=−5.",
      "Incorreta: −1 ignora parte das perdas ou o saldo inicial.",
      "Incorreta: 7 trata um saldo negativo como positivo no início.",
      "Incorreta: −17 soma perdas sem considerar os pontos ganhos."
    ],
    "explanation": "O ganho foi de 5 pontos, a perda de 6 e o acréscimo final de 4. Assim, −8+5−6+4=−5.",
    "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
    "trap": "Tratar o módulo de uma diferença como operação de ganho, independentemente do verbo.",
    "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
    "newExample": "Partindo de −2, ganhando |−3| e perdendo |1−5|, termina em −3.",
    "challenge": "Se o marcador ganhar mais |−7| pontos, qual será a nova pontuação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-003-01",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-003",
    "topic": "Estimativas e checagem da plausibilidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "O produto 198×51 é da ordem de 10.000, pois pode ser estimado por 200×50.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os arredondamentos 198≈200 e 51≈50 levam a 200×50=10.000; o produto exato, 10.098, é compatível.",
      "Incorreta: O produto exato 10.098 confirma que a estimativa de 10.000 tem ordem de grandeza adequada."
    ],
    "explanation": "Os arredondamentos 198≈200 e 51≈50 levam a 200×50=10.000; o produto exato, 10.098, é compatível.",
    "concept": "Estimar significa substituir valores por números próximos e convenientes, mantendo a escala. A resposta exata deve ser confirmada quando solicitada.",
    "trap": "Confundir aproximação útil com a exigência de igualdade exata.",
    "examTip": "Use limites para descartar alternativas distantes sem perder de vista os valores exatos e as unidades.",
    "newExample": "Para 101×29, 100×30≈3.000; o exato é 2.929.",
    "challenge": "Estime e calcule exatamente 49×19, explicando se os valores são compatíveis.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-003-02",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-003",
    "topic": "Estimativas e checagem da plausibilidade",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma escola compra 49 cadernos a R$ 21 cada. Qual valor aproximado é uma estimativa adequada?",
    "options": [
      "R$ 100",
      "R$ 1.000",
      "R$ 10.000",
      "R$ 20"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: R$ 100 é dez vezes menor do que 50×20.",
      "Correta: Arredondando 49 para 50 e 21 para 20, temos 50×20=1.000 reais, valor próximo do total exato de 1.029 reais.",
      "Incorreta: R$ 10.000 é dez vezes maior do que 50×20.",
      "Incorreta: R$ 20 representa aproximadamente o preço unitário, não o total."
    ],
    "explanation": "Arredondando 49 para 50 e 21 para 20, temos 50×20=1.000 reais, valor próximo do total exato de 1.029 reais.",
    "concept": "Estimar significa substituir valores por números próximos e convenientes, mantendo a escala. A resposta exata deve ser confirmada quando solicitada.",
    "trap": "Esquecer que o valor unitário deve ser multiplicado pelo número de itens.",
    "examTip": "Use limites para descartar alternativas distantes sem perder de vista os valores exatos e as unidades.",
    "newExample": "Para 98 kits a R$ 11, estime 100×10≈R$ 1.000.",
    "challenge": "Qual é o total exato dos 49 cadernos e qual a diferença para a estimativa?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-003-03",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-003",
    "topic": "Estimativas e checagem da plausibilidade",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 0,2×450 deve ser menor que 450. II. 975÷25=390 é plausível. III. 49×21 deve ser próximo de 1.000. Qual sequência?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, F, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é falsa porque 25×390=9.750, não 975.",
      "Correta: I é verdadeira, pois multiplicar quantidade positiva por 0,2 reduz seu valor. II é falsa: 975÷25=39. III é verdadeira: 49×21=1.029.",
      "Incorreta: I é verdadeira: o produto por 0,2 é 90.",
      "Incorreta: III é verdadeira porque o produto exato está próximo de 1.000."
    ],
    "explanation": "I é verdadeira, pois multiplicar quantidade positiva por 0,2 reduz seu valor. II é falsa: 975÷25=39. III é verdadeira: 49×21=1.029.",
    "concept": "Estimar significa substituir valores por números próximos e convenientes, mantendo a escala. A resposta exata deve ser confirmada quando solicitada.",
    "trap": "Erro de fator dez em estimativas e multiplicações por decimais menores que um.",
    "examTip": "Use limites para descartar alternativas distantes sem perder de vista os valores exatos e as unidades.",
    "newExample": "0,5×200=100, e 990÷30=33.",
    "challenge": "Qual seria uma faixa plausível para 198×51 antes de fazer a conta?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-003-04",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-003",
    "topic": "Estimativas e checagem da plausibilidade",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Foram registrados 203 pacotes de 48 folhas. Um relatório indicou aproximadamente 974 folhas. Qual avaliação identifica o erro?",
    "options": [
      "O relatório está adequado porque 203≈200.",
      "O valor deveria ficar perto de 10.000 folhas.",
      "O valor deveria ficar perto de 1.000.000 de folhas.",
      "Aproximar é impossível sem multiplicação exata."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Falta considerar que cada pacote possui dezenas de folhas.",
      "Correta: Estimando 203≈200 e 48≈50, o total deve ficar próximo de 200×50=10.000 folhas; o exato é 9.744.",
      "Incorreta: Milhões exigiriam milhares de folhas por pacote, o que não foi dado.",
      "Incorreta: Uma estimativa válida pode ser feita sem obter o produto exato primeiro."
    ],
    "explanation": "Estimando 203≈200 e 48≈50, o total deve ficar próximo de 200×50=10.000 folhas; o exato é 9.744.",
    "concept": "Estimar significa substituir valores por números próximos e convenientes, mantendo a escala. A resposta exata deve ser confirmada quando solicitada.",
    "trap": "Usar apenas um dos fatores ou deslocar a vírgula na ordem de grandeza.",
    "examTip": "Use limites para descartar alternativas distantes sem perder de vista os valores exatos e as unidades.",
    "newExample": "Se 150 caixas contêm 62 unidades, estime 150×60≈9.000.",
    "challenge": "Calcule exatamente 203×48 e informe o desvio em relação à estimativa de 10.000.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-004-01",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-004",
    "topic": "Tradução de enunciados em operações",
    "type": "ce",
    "difficulty": "media",
    "stem": "A frase “o dobro da soma de um número x com 3” é representada por 2x+3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O enunciado exige multiplicar por dois também o número 3, usando 2(x+3).",
      "Correta: O dobro recai sobre toda a soma: 2(x+3)=2x+6. A expressão 2x+3 duplica apenas x."
    ],
    "explanation": "O dobro recai sobre toda a soma: 2(x+3)=2x+6. A expressão 2x+3 duplica apenas x.",
    "concept": "Expressões como dobro, metade, diferença e restante indicam operações; parênteses delimitam a parte do enunciado sobre a qual a operação age.",
    "trap": "Aplicar “dobro” apenas a uma parcela quando a frase indica uma soma inteira.",
    "examTip": "Sublinhe o alvo de “dobro”, “metade” e “restante” e use parênteses quando a operação envolve uma expressão inteira.",
    "newExample": "O triplo de (x−2) é 3(x−2)=3x−6.",
    "challenge": "Escreva a diferença entre “a metade da soma” e “a soma da metade”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-004-02",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-004",
    "topic": "Tradução de enunciados em operações",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Se n é uma quantidade, “cinco unidades a menos que o triplo de n” corresponde a ___; para n=7, vale ___.",
    "options": [
      "3(n−5) e 6",
      "3n−5 e 16",
      "5−3n e −16",
      "3n+5 e 26"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 3(n−5) representa o triplo da diferença n−5.",
      "Correta: O triplo é 3n; reduzir cinco unidades produz 3n−5. Com n=7, obtemos 21−5=16.",
      "Incorreta: 5−3n inverte o sentido da expressão “a menos que o triplo”.",
      "Incorreta: 3n+5 soma cinco unidades em vez de retirá-las."
    ],
    "explanation": "O triplo é 3n; reduzir cinco unidades produz 3n−5. Com n=7, obtemos 21−5=16.",
    "concept": "Expressões como dobro, metade, diferença e restante indicam operações; parênteses delimitam a parte do enunciado sobre a qual a operação age.",
    "trap": "Trocar a ordem de subtração ou a abrangência dos parênteses.",
    "examTip": "Sublinhe o alvo de “dobro”, “metade” e “restante” e use parênteses quando a operação envolve uma expressão inteira.",
    "newExample": "Para n=9, o dobro diminuído de três é 2×9−3=15.",
    "challenge": "Qual seria a expressão se a frase dissesse “o triplo do número diminuído de cinco”?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-004-03",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-004",
    "topic": "Tradução de enunciados em operações",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Com n=12, julgue: I. A metade do restante após retirar 4 é (n−4)/2=4. II. O triplo da diferença n−2 vale 3n−2=34. III. n−(3+2)=7. Quais estão corretas?",
    "options": [
      "Somente I",
      "Somente II e III",
      "Somente I e III",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A afirmativa III também é verdadeira.",
      "Incorreta: A II erra por não distribuir o fator 3 sobre a diferença.",
      "Correta: I é verdadeira: (12−4)/2=4. II é falsa: o triplo de (12−2) é 30, não 34. III é verdadeira: 12−5=7.",
      "Incorreta: A II é falsa porque 3(n−2)=30."
    ],
    "explanation": "I é verdadeira: (12−4)/2=4. II é falsa: o triplo de (12−2) é 30, não 34. III é verdadeira: 12−5=7.",
    "concept": "Expressões como dobro, metade, diferença e restante indicam operações; parênteses delimitam a parte do enunciado sobre a qual a operação age.",
    "trap": "Escrever 3(n−2) como 3n−2, sem distribuir o fator 3.",
    "examTip": "Sublinhe o alvo de “dobro”, “metade” e “restante” e use parênteses quando a operação envolve uma expressão inteira.",
    "newExample": "Com n=8, 2(n+1)=18, enquanto 2n+1=17.",
    "challenge": "Explique por que metade do restante não equivale ao restante da metade.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-004-04",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-004",
    "topic": "Tradução de enunciados em operações",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma biblioteca tem 72 livros. Separa 12 para reparo e distribui 1/3 dos restantes para uma sala. Quantos livros vão para a sala?",
    "options": [
      "24",
      "20",
      "28",
      "60"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 24 corresponde a um terço do estoque inicial, ignorando os 12 livros retirados.",
      "Correta: Os livros disponíveis após o reparo são 72−12=60. A terça parte dos restantes é 60÷3=20 livros.",
      "Incorreta: 28 resulta de uma distribuição que não respeita o “restante” de 60.",
      "Incorreta: 60 é o estoque restante, não a fração que vai à sala."
    ],
    "explanation": "Os livros disponíveis após o reparo são 72−12=60. A terça parte dos restantes é 60÷3=20 livros.",
    "concept": "Expressões como dobro, metade, diferença e restante indicam operações; parênteses delimitam a parte do enunciado sobre a qual a operação age.",
    "trap": "Aplicar a fração sobre a quantidade inicial quando o enunciado pede o restante.",
    "examTip": "Sublinhe o alvo de “dobro”, “metade” e “restante” e use parênteses quando a operação envolve uma expressão inteira.",
    "newExample": "Com 90 itens, retiro 30 e destino metade do restante: 30 itens.",
    "challenge": "Se 1/4 do restante fosse destinado à sala, quantos livros seriam distribuídos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-005-01",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-005",
    "topic": "Problemas aritméticos contextualizados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um estoque de 100 unidades, após receber 4 pacotes de 10 e entregar 35 unidades, termina com 105 unidades.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O recebimento acrescenta 4×10=40; a entrega subtrai 35. Assim, 100+40−35=105 unidades.",
      "Incorreta: O estoque aumenta quarenta e diminui trinta e cinco; o saldo líquido é +5."
    ],
    "explanation": "O recebimento acrescenta 4×10=40; a entrega subtrai 35. Assim, 100+40−35=105 unidades.",
    "concept": "Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições.",
    "trap": "Somar entregas ao estoque em vez de subtraí-las.",
    "examTip": "A banca pode misturar unidades e movimentos; traduza cada verbo e teste a consistência do saldo final.",
    "newExample": "50 unidades, entrada de 2×6 e saída de 8 resultam em 54.",
    "challenge": "Qual seria o saldo se a entrega fosse de 45, em vez de 35 unidades?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-005-02",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-005",
    "topic": "Problemas aritméticos contextualizados",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um setor tinha 180 pastas, recebeu 4 pacotes de 25 e entregou 3 caixas de 40. Qual é o saldo?",
    "options": [
      "100 pastas",
      "160 pastas",
      "200 pastas",
      "280 pastas"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 100 conta apenas as pastas recebidas, não o saldo completo.",
      "Correta: O saldo é 180+4×25−3×40=180+100−120=160 pastas.",
      "Incorreta: 200 ignora ou calcula incorretamente a saída de 120 pastas.",
      "Incorreta: 280 soma o recebimento ao início, mas não subtrai a entrega."
    ],
    "explanation": "O saldo é 180+4×25−3×40=180+100−120=160 pastas.",
    "concept": "Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições.",
    "trap": "Omitir a saída ou confundir quantidade por pacote com quantidade total.",
    "examTip": "A banca pode misturar unidades e movimentos; traduza cada verbo e teste a consistência do saldo final.",
    "newExample": "20 itens +3×10 recebidos −2×5 entregues =40 itens.",
    "challenge": "Se fossem entregues mais 25 pastas, qual seria o saldo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-005-03",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-005",
    "topic": "Problemas aritméticos contextualizados",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os movimentos ao cálculo: 1. Receber 3 pacotes de 12. 2. Retirar 40 do estoque de 95. 3. Distribuir igualmente 84 itens entre 7 setores. Cálculos: (a) 95−40; (b) 84÷7; (c) 3×12.",
    "options": [
      "1-a, 2-c, 3-b",
      "1-c, 2-a, 3-b",
      "1-b, 2-a, 3-c",
      "1-c, 2-b, 3-a"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Recebimento não é subtração, e retirada não multiplica pacotes.",
      "Correta: Receber pacotes iguais corresponde a 3×12; retirar itens usa 95−40; distribuir igualmente exige 84÷7. A associação é 1-c, 2-a, 3-b.",
      "Incorreta: A distribuição igual usa divisão, não multiplicação.",
      "Incorreta: Retirar 40 de 95 é uma subtração; distribuir 84 por 7 requer divisão."
    ],
    "explanation": "Receber pacotes iguais corresponde a 3×12; retirar itens usa 95−40; distribuir igualmente exige 84÷7. A associação é 1-c, 2-a, 3-b.",
    "concept": "Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições.",
    "trap": "Reconhecer verbos isolados sem interpretar as quantidades a que se referem.",
    "examTip": "A banca pode misturar unidades e movimentos; traduza cada verbo e teste a consistência do saldo final.",
    "newExample": "Quatro caixas com seis itens totalizam 4×6=24.",
    "challenge": "Escreva uma situação diferente que exija exatamente 72÷9.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-05-005-04",
    "moduleId": "MAT-05",
    "subtopicId": "MAT-05-005",
    "topic": "Problemas aritméticos contextualizados",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma unidade tem 276 processos. Arquiva 4 lotes de 38 e recebe 3 lotes de 24. Depois reparte igualmente o saldo entre 7 servidores. Quantos processos cabem a cada servidor?",
    "options": [
      "28",
      "56",
      "35",
      "49"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Arquivou 4×38=152, restando 124. Recebeu 3×24=72, totalizando 196. Dividindo 196 por 7, cada servidor recebe 28 processos.",
      "Incorreta: 56 resulta de um erro de divisão ou de contagem de servidores.",
      "Incorreta: 35 não é a divisão exata de 196 por sete.",
      "Incorreta: 49 seria o resultado de repartir 196 por quatro, não por sete."
    ],
    "explanation": "Arquivou 4×38=152, restando 124. Recebeu 3×24=72, totalizando 196. Dividindo 196 por 7, cada servidor recebe 28 processos.",
    "concept": "Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições.",
    "trap": "Distribuir antes de terminar os recebimentos e arquivamentos, alterando o saldo.",
    "examTip": "A banca pode misturar unidades e movimentos; traduza cada verbo e teste a consistência do saldo final.",
    "newExample": "100 itens menos 20 mais 40, para seis pessoas, dá 20 por pessoa.",
    "challenge": "Se o saldo de 196 fosse dividido entre 8 servidores, quantos caberiam a cada um?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-001-01",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-001",
    "topic": "Razão entre grandezas e taxas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma equipe que conclui 48 processos em 4 horas tem taxa média de 12 processos por hora.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A taxa média é a quantidade pelo tempo: 48÷4=12 processos por hora, com a unidade identificada corretamente.",
      "Incorreta: Dividindo 48 por 4, obtém-se 12 processos/hora, não um valor diferente."
    ],
    "explanation": "A taxa média é a quantidade pelo tempo: 48÷4=12 processos por hora, com a unidade identificada corretamente.",
    "concept": "Razão é quociente a/b com b≠0; taxa relaciona grandezas com unidades distintas, como km/h, R$/kg e páginas/minuto.",
    "trap": "Inverter a ordem da razão, confundindo processos por hora com horas por processo.",
    "examTip": "Confirme a unidade resultante da divisão e converta minutos em horas antes de comparar velocidades ou produtividades.",
    "newExample": "75 documentos em 5 horas representam 15 documentos por hora.",
    "challenge": "Quantos documentos seriam concluídos em 6 horas mantendo 12 por hora?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-001-02",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-001",
    "topic": "Razão entre grandezas e taxas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma pessoa percorre 150 km em 3 horas. Qual é sua velocidade média?",
    "options": [
      "450 km/h",
      "50 km/h",
      "53 km/h",
      "0,02 km/h"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 450 resulta de multiplicar, quando a taxa exige divisão.",
      "Correta: Velocidade média é distância dividida pelo tempo: 150 km÷3 h=50 km/h, sem alterar as unidades.",
      "Incorreta: 53 não corresponde à divisão de 150 por 3.",
      "Incorreta: 0,02 inverte a razão e não representa quilômetros por hora."
    ],
    "explanation": "Velocidade média é distância dividida pelo tempo: 150 km÷3 h=50 km/h, sem alterar as unidades.",
    "concept": "Razão é quociente a/b com b≠0; taxa relaciona grandezas com unidades distintas, como km/h, R$/kg e páginas/minuto.",
    "trap": "Escrever a taxa invertida ou sem a unidade correspondente.",
    "examTip": "Confirme a unidade resultante da divisão e converta minutos em horas antes de comparar velocidades ou produtividades.",
    "newExample": "120 km em 2 h equivalem a 60 km/h.",
    "challenge": "Na mesma velocidade média, quantos quilômetros percorreria em 4,5 horas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-001-03",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-001",
    "topic": "Razão entre grandezas e taxas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. 180 páginas em 3 h. 2. R$ 84 por 7 kg. 3. 90 km em 1,5 h. Taxas: (a) 12 R$/kg; (b) 60 páginas/h; (c) 60 km/h.",
    "options": [
      "1-b, 2-a, 3-c",
      "1-a, 2-b, 3-c",
      "1-c, 2-a, 3-b",
      "1-b, 2-c, 3-a"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 180÷3=60 páginas/h; 84÷7=12 R$/kg; 90÷1,5=60 km/h. A sequência correta é 1-b, 2-a, 3-c.",
      "Incorreta: As dimensões e os valores de 1 e 2 foram trocados indevidamente.",
      "Incorreta: Página por hora não pode ser identificada como quilômetro por hora.",
      "Incorreta: Preço por quilograma não é velocidade, e as unidades são incompatíveis."
    ],
    "explanation": "180÷3=60 páginas/h; 84÷7=12 R$/kg; 90÷1,5=60 km/h. A sequência correta é 1-b, 2-a, 3-c.",
    "concept": "Razão é quociente a/b com b≠0; taxa relaciona grandezas com unidades distintas, como km/h, R$/kg e páginas/minuto.",
    "trap": "Olhar apenas o número 60 e desconsiderar as unidades distintas.",
    "examTip": "Confirme a unidade resultante da divisão e converta minutos em horas antes de comparar velocidades ou produtividades.",
    "newExample": "300 palavras em 5 minutos dão 60 palavras/minuto.",
    "challenge": "Se a taxa 3 fosse expressa em metros por segundo, qual conversão seria necessária?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-001-04",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-001",
    "topic": "Razão entre grandezas e taxas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um atendente resolve 27 solicitações em 45 minutos, mantendo ritmo constante. Quantas solicitações faria em 2 horas?",
    "options": [
      "54",
      "60",
      "72",
      "81"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 54 duplica 27, mas o período final é maior que o dobro de 45 minutos.",
      "Incorreta: 60 não decorre da taxa de 36 por hora.",
      "Correta: 45 minutos correspondem a 3/4 de hora. A taxa é 27÷0,75=36 solicitações por hora. Em 2 horas são 72.",
      "Incorreta: 81 seria o triplo de 27, mas 2 horas não são três períodos de 45 minutos."
    ],
    "explanation": "45 minutos correspondem a 3/4 de hora. A taxa é 27÷0,75=36 solicitações por hora. Em 2 horas são 72.",
    "concept": "Razão é quociente a/b com b≠0; taxa relaciona grandezas com unidades distintas, como km/h, R$/kg e páginas/minuto.",
    "trap": "Misturar minutos e horas sem convertê-los antes de calcular a taxa.",
    "examTip": "Confirme a unidade resultante da divisão e converta minutos em horas antes de comparar velocidades ou produtividades.",
    "newExample": "15 pedidos em 30 minutos correspondem a 30 pedidos por hora.",
    "challenge": "Quantas solicitações faria em 1 hora e 15 minutos, à mesma taxa?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-002-01",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-002",
    "topic": "Proporções e propriedade fundamental",
    "type": "ce",
    "difficulty": "media",
    "stem": "As razões 4/6 e 10/15 são proporcionais porque 4×15 = 6×10.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os dois produtos cruzados são 60, comprovando 4/6=10/15; os denominadores são diferentes de zero.",
      "Incorreta: Os produtos cruzados são iguais a 60 e as duas razões equivalem a 2/3."
    ],
    "explanation": "Os dois produtos cruzados são 60, comprovando 4/6=10/15; os denominadores são diferentes de zero.",
    "concept": "Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
    "trap": "Confundir igualdade de razões com igualdade de numeradores separados.",
    "examTip": "Em provas, uma proporção escrita com razões invertidas pode parecer semelhante: confira que cada linha compara as mesmas grandezas.",
    "newExample": "2/3=8/12, pois 2×12=3×8=24.",
    "challenge": "As razões 7/10 e 21/30 são equivalentes? Justifique por duas estratégias.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-002-02",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-002",
    "topic": "Proporções e propriedade fundamental",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Na proporção 5/8=x/24, temos x=___. Logo, 5/8 equivale a ___/24.",
    "options": [
      "12 e 12",
      "15 e 15",
      "18 e 18",
      "20 e 20"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 12/24 equivale a 1/2, não a 5/8.",
      "Correta: Multiplicação cruzada: 5×24=8x. Portanto 120=8x e x=15; 5/8=15/24.",
      "Incorreta: 18/24 equivale a 3/4, não a 5/8.",
      "Incorreta: 20/24 equivale a 5/6, não a 5/8."
    ],
    "explanation": "Multiplicação cruzada: 5×24=8x. Portanto 120=8x e x=15; 5/8=15/24.",
    "concept": "Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
    "trap": "Multiplicar o numerador por um fator diferente do aplicado ao denominador.",
    "examTip": "Em provas, uma proporção escrita com razões invertidas pode parecer semelhante: confira que cada linha compara as mesmas grandezas.",
    "newExample": "3/7=9/21: numerador e denominador multiplicados por três.",
    "challenge": "Resolva 9/12=x/20 e confirme a resposta por simplificação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-002-03",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-002",
    "topic": "Proporções e propriedade fundamental",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 9/12=3/4. II. Se 3/7=x/28, então x=12. III. 6/10=8/15. Qual sequência?",
    "options": [
      "V, F, V",
      "F, V, F",
      "V, V, F",
      "V, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é verdadeira, pois 28=7×4 e x=3×4=12; III é falsa.",
      "Incorreta: I também é verdadeira, e III permanece falsa.",
      "Correta: I é verdadeira: 9/12 simplifica para 3/4. II é verdadeira: 3×28=7x, x=12. III é falsa: 6×15=90, mas 10×8=80.",
      "Incorreta: III é falsa: os produtos cruzados são 90 e 80."
    ],
    "explanation": "I é verdadeira: 9/12 simplifica para 3/4. II é verdadeira: 3×28=7x, x=12. III é falsa: 6×15=90, mas 10×8=80.",
    "concept": "Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
    "trap": "Declarar proporção apenas porque as frações possuem números parecidos.",
    "examTip": "Em provas, uma proporção escrita com razões invertidas pode parecer semelhante: confira que cada linha compara as mesmas grandezas.",
    "newExample": "4/9=12/27 porque a segunda fração é o triplo da primeira em numerador e denominador.",
    "challenge": "Determine y em 7/12=y/36, verificando os produtos cruzados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-002-04",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-002",
    "topic": "Proporções e propriedade fundamental",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Para manter a mesma proporção entre etiquetas azuis e brancas, uma equipe utiliza 7 etiquetas azuis para 12 brancas. Se usar 35 azuis, quantas brancas precisará?",
    "options": [
      "42",
      "48",
      "60",
      "84"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 42 não preserva a razão inicial de 7 para 12.",
      "Incorreta: 48 é quatro vezes 12, mas o fator de escala é cinco.",
      "Correta: A razão azul/branca é 7/12. Para 35 azuis, o fator é 35/7=5; brancas=12×5=60.",
      "Incorreta: 84 supera o valor correto por não usar o fator de cinco."
    ],
    "explanation": "A razão azul/branca é 7/12. Para 35 azuis, o fator é 35/7=5; brancas=12×5=60.",
    "concept": "Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
    "trap": "Multiplicar as quantidades de cada cor por fatores diferentes.",
    "examTip": "Em provas, uma proporção escrita com razões invertidas pode parecer semelhante: confira que cada linha compara as mesmas grandezas.",
    "newExample": "Se 4 envelopes vermelhos acompanham 9 verdes, 12 vermelhos exigem 27 verdes.",
    "challenge": "Quantas azuis seriam necessárias para acompanhar 96 etiquetas brancas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-003-01",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-003",
    "topic": "Grandezas diretamente proporcionais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se o preço unitário permanece fixo, dobrar a quantidade de um produto dobra o preço total.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Com preço unitário p constante, o total é T=p×q. Se q dobra, T também dobra; trata-se de proporção direta.",
      "Incorreta: Sem taxa fixa ou desconto, o total é quantidade vezes preço unitário; dobrá-la dobra o total."
    ],
    "explanation": "Com preço unitário p constante, o total é T=p×q. Se q dobra, T também dobra; trata-se de proporção direta.",
    "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
    "trap": "Aplicar regra de proporção direta quando existe taxa fixa ou desconto variável.",
    "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
    "newExample": "Se dois livros custam R$ 30, quatro custam R$ 60 com preço constante.",
    "challenge": "O que mudaria se houvesse uma taxa de entrega fixa de R$ 10?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-003-02",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-003",
    "topic": "Grandezas diretamente proporcionais",
    "type": "classica",
    "difficulty": "media",
    "stem": "Quatro cadernos custam R$ 28. Quanto custam sete cadernos ao mesmo preço unitário?",
    "options": [
      "R$ 42",
      "R$ 49",
      "R$ 56",
      "R$ 196"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: R$ 42 equivale a seis cadernos, não sete.",
      "Correta: O valor por caderno é 28÷4=R$ 7. Logo, sete cadernos custam 7×7=R$ 49.",
      "Incorreta: R$ 56 corresponde a oito cadernos nesse preço unitário.",
      "Incorreta: R$ 196 multiplica totais sem encontrar o custo por unidade."
    ],
    "explanation": "O valor por caderno é 28÷4=R$ 7. Logo, sete cadernos custam 7×7=R$ 49.",
    "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
    "trap": "Multiplicar valores totais sem identificar a taxa unitária.",
    "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
    "newExample": "Três unidades a R$ 9 cada custam R$ 27.",
    "challenge": "Quanto custariam 11 cadernos na mesma condição?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-003-03",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-003",
    "topic": "Grandezas diretamente proporcionais",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. Se 3 kg custam R$ 24 e 6 kg custam R$ 48, há taxa unitária constante. II. Se uma taxa fixa de R$ 12 é acrescida ao preço por km, o total é diretamente proporcional à distância. III. A 15 documentos/h, a produção em 4 h é 60 documentos. Quais são verdadeiras?",
    "options": [
      "Somente I e II",
      "Somente I e III",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é falsa porque a parcela fixa impede T=k×distância.",
      "Correta: I é verdadeira: 24/3=48/6=8 reais/kg. II é falsa: a taxa fixa quebra a razão constante entre total e distância. III é verdadeira: 15×4=60.",
      "Incorreta: II é falsa e I é verdadeira, independentemente da tarifa de deslocamento.",
      "Incorreta: Como II é falsa, não podem ser todas verdadeiras."
    ],
    "explanation": "I é verdadeira: 24/3=48/6=8 reais/kg. II é falsa: a taxa fixa quebra a razão constante entre total e distância. III é verdadeira: 15×4=60.",
    "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
    "trap": "Supor que duas grandezas crescentes são necessariamente diretamente proporcionais.",
    "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
    "newExample": "Uma corrida com R$ 5 fixos mais R$ 2/km custa R$ 5 mesmo com zero km.",
    "challenge": "Construa duas linhas de uma tabela de custo com tarifa fixa e mostre a razão variável.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-003-04",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-003",
    "topic": "Grandezas diretamente proporcionais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma equipe arquiva 96 documentos em 4 horas, com produtividade constante. Outra tarefa exige 210 documentos no mesmo ritmo. Quantas horas e minutos serão necessários?",
    "options": [
      "8 h 15 min",
      "8 h 30 min",
      "8 h 45 min",
      "9 h"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 8 h 15 min corresponderiam a 198 documentos, com taxa de 24 por hora.",
      "Incorreta: 8 h 30 min corresponderiam a 204 documentos.",
      "Correta: A taxa é 96÷4=24 documentos/h. Para 210 documentos: 210÷24=8,75 h, isto é, 8 horas e 45 minutos.",
      "Incorreta: 9 h corresponderiam a 216 documentos, mais do que a tarefa exige."
    ],
    "explanation": "A taxa é 96÷4=24 documentos/h. Para 210 documentos: 210÷24=8,75 h, isto é, 8 horas e 45 minutos.",
    "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
    "trap": "Interpretar 0,75 hora como 75 minutos; uma hora contém 60 minutos.",
    "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
    "newExample": "A taxa de 30 páginas/h exige 2,5 horas para 75 páginas.",
    "challenge": "Quantos documentos seriam arquivados em 7h30min mantendo o mesmo ritmo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-004-01",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-004",
    "topic": "Grandezas inversamente proporcionais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se a tarefa e a produtividade individual são fixas, dobrar o número de trabalhadores reduz o prazo à metade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O produto trabalhadores×tempo mantém-se constante; duplicar trabalhadores divide o tempo por dois.",
      "Incorreta: Uma tarefa constante exige a mesma quantidade total de trabalhador-horas; o prazo cai pela metade."
    ],
    "explanation": "O produto trabalhadores×tempo mantém-se constante; duplicar trabalhadores divide o tempo por dois.",
    "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
    "trap": "Inverter o raciocínio e tratar trabalhadores e prazo como grandezas diretamente proporcionais.",
    "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
    "newExample": "Três trabalhadores em 10 dias equivalem a seis em 5 dias, sob as mesmas hipóteses.",
    "challenge": "Se o rendimento de cada trabalhador cair, ainda será válida essa conclusão?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-004-02",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-004",
    "topic": "Grandezas inversamente proporcionais",
    "type": "classica",
    "difficulty": "media",
    "stem": "Quatro trabalhadores executam uma tarefa em 12 dias, com produtividade igual. Quantos dias levam seis trabalhadores?",
    "options": [
      "6",
      "8",
      "18",
      "24"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 6 dias corresponderiam a 36 trabalhador-dias, abaixo do necessário.",
      "Correta: Trabalho total constante: 4×12=48 trabalhador-dias. Com 6 trabalhadores: 48÷6=8 dias.",
      "Incorreta: 18 dias aumentaria o tempo, contrariando a relação inversa.",
      "Incorreta: 24 dias dobraria o prazo, quando a equipe cresceu."
    ],
    "explanation": "Trabalho total constante: 4×12=48 trabalhador-dias. Com 6 trabalhadores: 48÷6=8 dias.",
    "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
    "trap": "Usar proporção direta entre trabalhadores e tempo de conclusão.",
    "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
    "newExample": "Oito trabalhadores em 3 dias realizam 24 trabalhador-dias.",
    "challenge": "Quantos dias levariam três trabalhadores com o mesmo rendimento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-004-03",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-004",
    "topic": "Grandezas inversamente proporcionais",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue, com tarefas fixas e produtividades constantes: I. 4 máquinas em 9 h equivalem a 6 máquinas em 6 h. II. 5 pessoas em 8 dias equivalem a 10 pessoas em 16 dias. III. Dobrar a velocidade num trajeto fixo reduz o tempo pela metade. Sequência?",
    "options": [
      "F, F, V",
      "V, V, F",
      "V, F, V",
      "F, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira porque ambos os produtos valem 36.",
      "Incorreta: II é falsa e III é verdadeira.",
      "Correta: I é verdadeira: 4×9=6×6=36. II é falsa: 5×8=40, mas 10×16=160. III é verdadeira, pois tempo=distância/velocidade.",
      "Incorreta: I é verdadeira e II é falsa."
    ],
    "explanation": "I é verdadeira: 4×9=6×6=36. II é falsa: 5×8=40, mas 10×16=160. III é verdadeira, pois tempo=distância/velocidade.",
    "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
    "trap": "Aplicar igualdade de razões onde o correto é manter o produto constante.",
    "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
    "newExample": "A 60 km/h, 120 km levam 2 h; a 120 km/h, levam 1 h.",
    "challenge": "Quanto tempo a mesma tarefa exigiria com 12 máquinas, se 4 máquinas usam 9 horas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-004-04",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-004",
    "topic": "Grandezas inversamente proporcionais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um lote é produzido por 8 máquinas idênticas em 15 horas. Após um reforço, 12 máquinas idênticas ficam disponíveis desde o início da tarefa. Qual será o tempo estimado?",
    "options": [
      "7 h 30 min",
      "10 h",
      "18 h",
      "22 h 30 min"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 7h30min forneceriam apenas 90 máquina-horas, insuficientes.",
      "Correta: A quantidade de trabalho é 8×15=120 máquina-horas. Com 12 máquinas, tempo=120÷12=10 horas.",
      "Incorreta: 18 horas representariam 216 máquina-horas, trabalho excessivo.",
      "Incorreta: 22h30min aumentaria o prazo apesar do reforço de máquinas."
    ],
    "explanation": "A quantidade de trabalho é 8×15=120 máquina-horas. Com 12 máquinas, tempo=120÷12=10 horas.",
    "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
    "trap": "Calcular sobre o prazo original sem preservar a quantidade total de trabalho.",
    "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
    "newExample": "Se seis máquinas levam 8 horas, doze levam 4 horas na mesma tarefa.",
    "challenge": "E se apenas 10 máquinas estivessem disponíveis desde o início: qual seria o prazo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-005-01",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-005",
    "topic": "Divisão em partes proporcionais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Dividir R$ 600 diretamente na razão 2:3 resulta em parcelas de R$ 240 e R$ 360.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os pesos somam 5. Cada unidade vale 600÷5=120; as partes são 2×120=240 e 3×120=360 reais.",
      "Incorreta: Os valores somam R$ 600 e a razão 240:360 simplifica para 2:3."
    ],
    "explanation": "Os pesos somam 5. Cada unidade vale 600÷5=120; as partes são 2×120=240 e 3×120=360 reais.",
    "concept": "Divisão direta em pesos a,b,c: as partes são T·a/S, T·b/S, T·c/S, com S=a+b+c. Divisão inversa usa os recíprocos dos pesos.",
    "trap": "Dividir o total por um peso individual em vez de pela soma dos pesos.",
    "examTip": "Primeiro determine se o enunciado pede divisão direta ou inversa; faça sempre a conferência da soma dos valores.",
    "newExample": "R$ 500 na razão 1:4 gera R$ 100 e R$ 400.",
    "challenge": "Divida R$ 750 diretamente na proporção 2:3.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-005-02",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-005",
    "topic": "Divisão em partes proporcionais",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um prêmio de R$ 900 será dividido diretamente na razão 1:2:3. Qual é a maior parcela?",
    "options": [
      "R$ 150",
      "R$ 300",
      "R$ 450",
      "R$ 600"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: R$ 150 é a menor parte, correspondente ao peso um.",
      "Incorreta: R$ 300 é a parte intermediária, correspondente ao peso dois.",
      "Correta: A soma dos pesos é 1+2+3=6. Cada unidade vale R$ 900÷6=R$ 150; a maior parte vale 3×150=R$ 450.",
      "Incorreta: R$ 600 não preserva a soma das três parcelas proporcionalmente."
    ],
    "explanation": "A soma dos pesos é 1+2+3=6. Cada unidade vale R$ 900÷6=R$ 150; a maior parte vale 3×150=R$ 450.",
    "concept": "Divisão direta em pesos a,b,c: as partes são T·a/S, T·b/S, T·c/S, com S=a+b+c. Divisão inversa usa os recíprocos dos pesos.",
    "trap": "Escolher a segunda parcela por confundir peso com ordem das pessoas.",
    "examTip": "Primeiro determine se o enunciado pede divisão direta ou inversa; faça sempre a conferência da soma dos valores.",
    "newExample": "R$ 480 na razão 1:3 gera R$ 120 e R$ 360.",
    "challenge": "Determine também as duas outras parcelas desse prêmio de R$ 900.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-005-03",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-005",
    "topic": "Divisão em partes proporcionais",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre dividir 840: I. Na razão direta 2:5, as partes são 240 e 600. II. Inversamente a 2 e 4, as partes são 560 e 280. III. Diretamente a 3 e 4, a maior parte é 480. Quais são verdadeiras?",
    "options": [
      "Somente I e II",
      "Somente I e III",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III também é correta: a maior parcela da razão 3:4 vale 480.",
      "Incorreta: II também é correta, pois dividir inversamente a 2 e 4 equivale à razão direta 2:1.",
      "Incorreta: I é correta, pois 240+600=840 e as parcelas respeitam a razão 2:5.",
      "Correta: I: 840×2/7=240 e 840×5/7=600. II: pesos inversos 1/2:1/4=2:1; partes 560 e 280. III: 840×4/7=480. Todas são verdadeiras."
    ],
    "explanation": "I: 840×2/7=240 e 840×5/7=600. II: pesos inversos 1/2:1/4=2:1; partes 560 e 280. III: 840×4/7=480. Todas são verdadeiras.",
    "concept": "Divisão direta em pesos a,b,c: as partes são T·a/S, T·b/S, T·c/S, com S=a+b+c. Divisão inversa usa os recíprocos dos pesos.",
    "trap": "Divisão inversa usa o inverso dos pesos, não a mesma proporção direta.",
    "examTip": "Primeiro determine se o enunciado pede divisão direta ou inversa; faça sempre a conferência da soma dos valores.",
    "newExample": "R$ 300 inversamente a 1 e 2 dão R$ 200 e R$ 100.",
    "challenge": "Refaça a assertiva II partindo dos pesos fracionários 1/2 e 1/4.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-06-005-04",
    "moduleId": "MAT-06",
    "subtopicId": "MAT-06-005",
    "topic": "Divisão em partes proporcionais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma gratificação de R$ 2.400 é dividida entre três equipes na razão direta 3:4:5. Quanto recebem a equipe com maior peso e a com menor peso, respectivamente?",
    "options": [
      "R$ 1.000 e R$ 600",
      "R$ 800 e R$ 600",
      "R$ 1.200 e R$ 400",
      "R$ 500 e R$ 300"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A soma 3+4+5=12 dá R$ 200 por unidade. A maior parcela é 5×200=R$ 1.000; a menor é 3×200=R$ 600.",
      "Incorreta: R$ 800 é a parcela intermediária, não a maior.",
      "Incorreta: R$ 1.200 e R$ 400 não correspondem aos pesos 5 e 3.",
      "Incorreta: R$ 500 e R$ 300 ignoram que cada peso representa R$ 200."
    ],
    "explanation": "A soma 3+4+5=12 dá R$ 200 por unidade. A maior parcela é 5×200=R$ 1.000; a menor é 3×200=R$ 600.",
    "concept": "Divisão direta em pesos a,b,c: as partes são T·a/S, T·b/S, T·c/S, com S=a+b+c. Divisão inversa usa os recíprocos dos pesos.",
    "trap": "Usar o maior peso como se fosse diretamente um valor monetário.",
    "examTip": "Primeiro determine se o enunciado pede divisão direta ou inversa; faça sempre a conferência da soma dos valores.",
    "newExample": "R$ 1.200 divididos 2:4:6 dão R$ 200, R$ 400 e R$ 600.",
    "challenge": "Quanto recebe a equipe intermediária e qual é a soma das três parcelas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
