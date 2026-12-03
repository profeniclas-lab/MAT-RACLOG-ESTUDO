/** Fase D01 — quatro autorais por subtópico: 2 médias (1 C/E) e 2 difíceis. */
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
  }
]);
