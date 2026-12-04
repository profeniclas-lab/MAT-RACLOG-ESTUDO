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
    "newExample": "−9 = −9/1. O caso ilustra: N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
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
    "explanation": "Como −2 é maior que −5, está mais à direita. A regra utilizada é: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Confundir distância ao zero com valor algébrico.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−1 fica à direita de −4. O caso ilustra: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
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
    "explanation": "Converta as representações para a mesma forma antes de comparar. Temos −3/4 = −0,75; na reta numérica, −0,7 fica à direita de −0,75, portanto −0,7 > −3/4. Além disso, 1/3 = 0,333... é maior que 0,30. As duas lacunas recebem o sinal >.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Trocar o sentido da desigualdade ao comparar negativos.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−0,2 > −1/4 e 2/3 > 0,6. O caso ilustra: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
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
      "Incorreta: −1,3 é menor que −1,25, pois fica mais à esquerda na reta numérica; assim não pode ser o segundo valor da comparação proposta."
    ],
    "explanation": "Convertendo −6/5 para −1,2: −1,3 < −1,25 < −1,2. A regra utilizada é: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "trap": "Dar maior valor ao número de maior módulo negativo.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "newExample": "−0,9 < −0,85 < −0,8. O caso ilustra: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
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
      "Correta: subtrair −4 significa somar seu oposto, +4; logo −9−(−4)=−9+4=−5, exatamente como na afirmação.",
      "Incorreta: subtrair −4 é somar 4."
    ],
    "explanation": "Ao subtrair um número negativo, somamos seu oposto: −9 − (−4) = −9 + 4. Como 9 tem módulo maior que 4, o resultado permanece negativo e vale −5. Por isso, a afirmação é verdadeira.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Somar dois negativos por engano.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "−10 − (−7) = −3. O caso ilustra: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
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
    "explanation": "Transforme a subtração do número negativo em adição do oposto: 12 + (−18) − (−3) = 12 − 18 + 3. Primeiro, 12 − 18 = −6; depois, −6 + 3 = −3. Não confunda o sinal do número com a operação de subtração.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Esquecer que menos com menos na subtração vira mais.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "5 + (−9) − (−2) = −2. O caso ilustra: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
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
    "explanation": "−35 + 48 = 13; 13 − 27 = −14; −14 + 19 = 5. A regra utilizada é: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
      "Incorreta: II também é verdadeira, pois −12−(−8)=−12+8=−4. Logo não é possível selecionar somente I.",
      "Correta: I e II verdadeiras; 8 − (−12) = 20, então III é falsa.",
      "I é verdadeira e III é falsa.",
      "III é falsa, porque a subtração de um negativo soma."
    ],
    "explanation": "I: −20; II: −12 + 8 = −4; III: 8 + 12 = 20. A regra utilizada é: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "trap": "Confundir a posição do sinal negativo nos parênteses.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "newExample": "−6 − (−10) = 4. O caso ilustra: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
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
    "explanation": "Um par de sinais negativos na multiplicação gera positivo. A regra utilizada é: Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
    "trap": "Confundir a soma com a multiplicação de negativos.",
    "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
    "newExample": "(−5)×(−2) = 10. O caso ilustra: Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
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
      "Correta: (−18)÷3=−6; (−18)÷(−3)=+6; e (−3)×4=−12. A ordem dos resultados é −6, 6, −12.",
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
    "newExample": "2×(−4)×(−5)×(−1) = −40. O caso ilustra: Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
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
    "explanation": "Na ordem das operações, resolvemos os agrupamentos antes de produtos e somas. Assim, 2 + 2 = 4; em seguida, 3 × 4 = 12; finalmente, 16 − 12 = 4. Portanto, é correto afirmar que o primeiro cálculo é o do parêntese.",
    "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
    "trap": "Fazer a subtração antes da multiplicação.",
    "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
    "newExample": "20 − 2×(3+2) = 10. O caso ilustra: Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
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
    "newExample": "48÷8×3 = 18. O caso ilustra: Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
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
    "explanation": "Custo = 4×(3×2+9) = 4×15 = 60; troco = 100−60 = 40. A regra utilizada é: Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
      "Incorreta: II também é verdadeira: 36÷(6×3)=36÷18=2. A alternativa deixa de considerar a expressão com parênteses.",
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
    "explanation": "Frações equivalentes representam a mesma razão. Dividindo o numerador e o denominador de 12/18 pelo mesmo fator não nulo, 6, obtemos 12 ÷ 6 = 2 e 18 ÷ 6 = 3. Portanto, 12/18 = 2/3 e a afirmação está correta.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Achar que numerador e denominador devem ser iguais aos da outra fração.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "9/15 = 3/5. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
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
    "newExample": "16/28 = 4/7. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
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
    "explanation": "Simplifique as três frações separadamente: 14/21 = 2/3 (divida por 7), que corresponde a b; 27/45 = 3/5 (divida por 9), que corresponde a c; e 16/40 = 2/5 (divida por 8), que corresponde a a. A associação é 1-b, 2-c, 3-a.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Confundir equivalência com mera proximidade dos termos.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "21/35=3/5 e 18/30=3/5. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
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
    "explanation": "As duas taxas são frações equivalentes: simplificando 18/30 por 6, obtemos 3/5; simplificando 42/70 por 14, obtemos novamente 3/5. Como representam o mesmo valor, a alternativa correta afirma que as taxas são iguais e equivalem a 3/5.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "trap": "Comparar numeradores sem considerar denominadores.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "newExample": "24/40 e 30/50 são ambos 3/5. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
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
    "explanation": "Não se somam diretamente os numeradores e denominadores de frações com denominadores distintos. Use o MMC de 2 e 3, que é 6: 1/2 = 3/6 e 1/3 = 2/6. A soma correta é 5/6, e não 2/5. Logo, a afirmação é falsa.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "trap": "Somar numerador com numerador e denominador com denominador.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "newExample": "1/4+1/2 = 3/4. O caso ilustra: Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "challenge": "Calcule 2/3 + 1/6 e indique o denominador comum utilizado na soma.",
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
      "Correta: multiplicando numeradores e denominadores, (3×10)/(5×9)=30/45; a simplificação por 15 fornece 2/3.",
      "É o inverso do resultado correto.",
      "Soma indevida dos numeradores e denominadores.",
      "Denominador incorreto: 5×9=45, não 14."
    ],
    "explanation": "Na multiplicação de frações, multiplicamos numeradores e denominadores: (3/5) × (10/9) = (3×10)/(5×9) = 30/45. Simplificando ambos os termos por 15, obtemos 2/3. Não se deve somar os denominadores.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "trap": "Confundir multiplicação com adição.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "newExample": "(4/7)×(14/3) = 8/3. O caso ilustra: Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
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
    "explanation": "O misto vira 7/3; dividir por 7/9 dá 7/3 × 9/7 = 3. A regra utilizada é: Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
    "explanation": "4 1/2 = 9/2; dividir pela quantidade por lote resulta em 6. A regra utilizada é: Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
    "newExample": "0,600 = 0,6. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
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
    "explanation": "Em 8,274, 2 são décimos, 7 centésimos e 4 milésimos. A regra utilizada é: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
    "trap": "Deslocar uma casa decimal no valor posicional.",
    "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
    "newExample": "Em 5,309 o 9 vale 0,009. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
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
    "newExample": "0,125+0,875 = 1. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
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
    "newExample": "1,02 < 1,2, mas 1,200 = 1,2. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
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
    "explanation": "Uma dízima periódica é racional porque admite representação fracionária. Seja x = 0,777...; multiplicando por 10, temos 10x = 7,777.... Subtraindo as igualdades, 9x = 7; logo, x = 7/9. Por isso, a afirmação é verdadeira.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Achar que todo decimal infinito é irracional.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,222... = 2/9. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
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
      "Incorreta: 5/8=0,625, valor cinco vezes maior que 0,125. A forma irredutível de 125/1000 é 1/8.",
      "1/125 = 0,008, valor diferente."
    ],
    "explanation": "Três casas decimais indicam denominador 1000, e o MDC com 125 é 125.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Usar denominador 100 ou inverter termos.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,0625 = 1/16. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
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
      "Incorreta: II também é verdadeira, pois 0,045=45/1000=9/200. A assertiva III é falsa: 1/6 possui dízima periódica.",
      "Correta: 12/99=4/33 e 45/1000=9/200; 1/6=0,1666... não é finito.",
      "I é verdadeira e III falsa.",
      "III é falsa, pois 1/6 é periódico após a primeira casa."
    ],
    "explanation": "Período 12 dá 12/99; 0,045 simplifica por 5; 1/6 não termina.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Trocar decimal periódico por decimal finito.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,363636... = 36/99 = 4/11. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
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
      "Correta: se x=0,454545..., então 100x−x=45; assim, x=45/99=5/11, fração irredutível.",
      "45/100 = 0,45 exato e não é igual à dízima.",
      "4/9 = 0,444..., período 4."
    ],
    "explanation": "Defina x=0,4545...; 100x−x=45, então x=45/99=5/11. A regra utilizada é: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "trap": "Confundir dízima 0,4545... com o decimal finito 0,45.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "newExample": "0,232323... = 23/99. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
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
    "explanation": "A parcela arquivada é 3/5 de 100 = (3×100)/5 = 60 documentos. O restante corresponde a 100 − 60 = 40 documentos, ou, de forma equivalente, a 2/5 do total. Portanto, a afirmação está correta.",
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
      "Correta: dos 90 pedidos, foram concluídos (2/3)×90=60; os 30 restantes são os pendentes.",
      "Metade de 90 não corresponde ao restante.",
      "60 é a parte concluída, não a pendente."
    ],
    "explanation": "O setor concluiu 2/3 dos 90 pedidos: (2×90)/3 = 60. A parte pendente é a diferença entre o total e o concluído: 90 − 60 = 30 pedidos. Alternativamente, faltou 1/3 de 90, que também é 30.",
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
      "Incorreta: as assertivas I e II são verdadeiras, pois 200÷4=50 e, após usar 2/5, restam 3/5. A III é falsa: a metade de 60 é 30."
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
    "explanation": "Aplicando aᵐ×aⁿ=aᵐ⁺ⁿ, temos 2⁵×2³=2⁸=256; 5⁰=1. A regra utilizada é: Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "trap": "Multiplicar expoentes quando a operação entre potências é multiplicação.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "newExample": "3²×3⁴=3⁶ e 12⁰=1. O caso ilustra: Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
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
    "explanation": "(−2)⁴=16; 3⁻²=1/9; (a³)²=a³×a³=a⁶ inclusive quando a=0. A regra utilizada é: Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "trap": "Confundir expoente negativo com resultado negativo ou multiplicar expoentes em uma soma.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "newExample": "(5²)³=5⁶ e 5⁻¹=1/5. O caso ilustra: Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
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
    "newExample": "√((−4)²)=4, não −4. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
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
    "newExample": "∛(−8)+√49=−2+7=5. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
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
    "newExample": "√(9×4)=6, mas √9+√4=5. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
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
    "newExample": "√98−√50=7√2−5√2=2√2. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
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
    "newExample": "0,0000063=6,3×10⁻⁶. O caso ilustra: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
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
    "explanation": "7,2×1.000.000=7.200.000; 5,1÷1.000=0,0051. A regra utilizada é: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
    "explanation": "(1,5×10⁵)(4×10²)=(1,5×4)×10^(5+2)=6×10⁷ bytes. A regra utilizada é: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
    "trap": "Somar coeficientes em vez de multiplicá-los ou subtrair expoentes no produto.",
    "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
    "newExample": "(2×10³)(3×10⁴)=6×10⁷. O caso ilustra: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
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
    "newExample": "3²+√16×2=9+4×2=17. O caso ilustra: Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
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
    "newExample": "(√25+2²)/(3²−6)=(5+4)/3=3. O caso ilustra: Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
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
    "newExample": "[√81+3²]÷6=(9+9)÷6=3. O caso ilustra: Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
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
    "newExample": "8,0×10⁵ é menor que 1,1×10⁶. O caso ilustra: Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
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
    "newExample": "3,2×10⁵ > 9,7×10⁴. O caso ilustra: Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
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
    "explanation": "Decomposições: 60=2²×3×5, 84=2²×3×7 e 45=3²×5. A regra utilizada é: Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
    "trap": "Confundir os fatores 5 e 7 em números com uma parte comum 2²×3.",
    "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
    "newExample": "90=2×3²×5, e 126=2×3²×7. O caso ilustra: Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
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
    "explanation": "Fatore os dois números: 12 = 2²×3 e 18 = 2×3². No mínimo múltiplo comum, escolha os maiores expoentes de cada fator primo: MMC(12,18) = 2²×3² = 36. Esse número é divisível tanto por 12 quanto por 18.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "trap": "Trocar MMC por MDC, cujo valor seria 6.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "newExample": "MMC(8,12)=24. O caso ilustra: O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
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
      "Incorreta: 60 não é múltiplo de 8, pois 60÷8=7,5. O MMC deve ser divisível por 8, 12 e 15, o que ocorre com 120.",
      "90 não é múltiplo de 8 e nem de 12.",
      "Correta: 8=2³, 12=2²×3, 15=3×5; MMC=2³×3×5=120.",
      "240 é múltiplo comum, mas não é o menor, pois 120 já satisfaz."
    ],
    "explanation": "Selecione 2³ (de 8), 3 (de 12/15) e 5 (de 15): 8×3×5=120. A regra utilizada é: O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "trap": "Escolher um múltiplo comum que não seja o mínimo.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "newExample": "MMC(4,6,9)=36. O caso ilustra: O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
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
    "explanation": "12=2²×3; 18=2×3²; 30=2×3×5. MMC=2²×3²×5=180. A regra utilizada é: O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
    "newExample": "MDC(18,30)=6. O caso ilustra: MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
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
    "newExample": "MDC(18,35)=1 e MDC(50,75)=25. O caso ilustra: MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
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
    "explanation": "20=2²×5 e 30=2×3×5; MMC=2²×3×5=60 min. Portanto 8h+1h=9h. A regra utilizada é: MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
    "newExample": "−|−3|=−3, enquanto |−3|=3. O caso ilustra: O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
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
    "newExample": "|−9+2|=7 e 4−(−3)=7. O caso ilustra: O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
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
    "newExample": "−|1−5|=−4 e 3−(−4)=7. O caso ilustra: O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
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
    "newExample": "0,5×200=100, e 990÷30=33. O caso ilustra: Estimar significa substituir valores por números próximos e convenientes, mantendo a escala. A resposta exata deve ser confirmada quando solicitada.",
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
    "explanation": "O saldo é 180+4×25−3×40=180+100−120=160 pastas. A regra utilizada é: Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições. Confira os dados do enunciado e a condição exigida antes de concluir.",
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
    "newExample": "2/3=8/12, pois 2×12=3×8=24. O caso ilustra: Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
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
  },

  {
    "id": "Q-MAT-07-001-01",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-001",
    "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Mantido o mesmo preço unitário, se cinco cadernos custam R$ 40, oito cadernos custam R$ 64.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto. Cada caderno custa 40÷5=R$ 8; oito custam 8×8=R$ 64. O valor cresce na mesma razão da quantidade.",
      "Incorreto. Cada caderno custa 40÷5=R$ 8; oito custam 8×8=R$ 64. O valor cresce na mesma razão da quantidade."
    ],
    "explanation": "Cada caderno custa 40÷5=R$ 8; oito custam 8×8=R$ 64. O valor cresce na mesma razão da quantidade.",
    "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
    "trap": "Confundir preço total com preço unitário.",
    "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
    "newExample": "Uma copiadora cobra R$ 18 por 60 impressões, sem taxa fixa. Para 150 impressões: x/18=150/60=2,5; x=R$ 45. Confira: 18/60=0,30 real por impressão e 150×0,30=45.",
    "challenge": "Quanto custariam treze cadernos na mesma condição?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-001-02",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-001",
    "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Sete canetas idênticas custam R$ 31,50. Quanto custam doze canetas, sem desconto por quantidade?",
    "options": [
      "R$ 54,00",
      "R$ 49,00",
      "R$ 58,50",
      "R$ 37,80"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Uma caneta custa 31,50÷7=R$ 4,50; doze custam 12×4,50=R$ 54,00.",
      "Incorreta: Calcula quantidade por valor unitário incorreto.",
      "Incorreta: Acrescenta o preço de seis canetas ao valor inicial, em vez de cinco.",
      "Incorreta: Aplica um fator de 1,2, embora a razão de quantidades seja 12/7."
    ],
    "explanation": "Uma caneta custa 31,50÷7=R$ 4,50; doze custam 12×4,50=R$ 54,00.",
    "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
    "trap": "Confundir variação absoluta de cinco unidades com variação percentual.",
    "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
    "newExample": "Cinco cadernos iguais custam R$ 35; oito custam 8×7=R$ 56, pois o preço unitário é R$ 7.",
    "challenge": "Mantendo R$ 7 por caderno, quanto custarão 12 cadernos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-001-03",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-001",
    "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma papelaria vende papel especial por massa, com preço fixo por quilograma. Se 3,5 kg custam R$ 43,75, qual o custo de 5,2 kg do mesmo papel?",
    "options": [
      "R$ 70,00",
      "R$ 60,00",
      "R$ 65,00",
      "R$ 62,50"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Superestima o preço por quilograma.",
      "Incorreta: Subestima o preço por quilograma e a quantidade.",
      "Correta: O preço unitário é 43,75÷3,5=R$ 12,50/kg. Multiplique por 5,2: R$ 65,00.",
      "Incorreta: Equivale ao custo de 5 kg, não 5,2 kg."
    ],
    "explanation": "O preço unitário é 43,75÷3,5=R$ 12,50/kg. Multiplique por 5,2: R$ 65,00.",
    "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
    "trap": "O decimal 5,2 representa 5,2 kg, não 5 kg e 20 g.",
    "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
    "newExample": "Nove metros do mesmo tecido custam R$ 72; três metros custam 72÷9×3=R$ 24.",
    "challenge": "Se 9 m custam R$ 72, quanto custarão 7 m do mesmo tecido?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-001-04",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-001",
    "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue as afirmações: I. Se 4 pastas custam R$ 28, então 6 pastas custam R$ 42 ao mesmo preço unitário. II. A tarifa T(n)=10+2n é diretamente proporcional ao número n de cópias. III. Se 5 kg custam R$ 15, então 8 kg custam R$ 24 ao mesmo preço/kg. Qual é a sequência V/F?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, V, V",
      "V, F, F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira (R$ 7 por pasta); II é falsa porque a taxa fixa 10 impede a razão T(n)/n constante; III é verdadeira (R$ 3/kg).",
      "Incorreta: II é falsa e III é verdadeira.",
      "Incorreta: I é verdadeira e II é falsa.",
      "Incorreta: III é verdadeira, pois 8×3=24."
    ],
    "explanation": "I é verdadeira (R$ 7 por pasta); II é falsa porque a taxa fixa 10 impede a razão T(n)/n constante; III é verdadeira (R$ 3/kg).",
    "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
    "trap": "Toda função crescente não é necessariamente proporcional: taxa fixa muda a razão.",
    "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
    "newExample": "Uma gráfica imprime 480 etiquetas por R$ 96; 120 etiquetas custam 96×120/480=R$ 24, sem tarifa fixa.",
    "challenge": "Se 480 etiquetas custam R$ 96, qual será o custo de 300 etiquetas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-002-01",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-002",
    "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para executar o mesmo trabalho, doze servidores com igual produtividade levam o dobro do prazo de seis servidores.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto. O produto servidores×tempo é constante: 6t=12(t/2). A afirmação pressupõe jornada e produtividade individual iguais.",
      "Correto. O produto servidores×tempo é constante: 6t=12(t/2). A afirmação pressupõe jornada e produtividade individual iguais."
    ],
    "explanation": "O produto servidores×tempo é constante: 6t=12(t/2). A afirmação pressupõe jornada e produtividade individual iguais.",
    "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
    "trap": "Usar proporção direta para número de servidores e prazo.",
    "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
    "newExample": "Quatro máquinas idênticas completam um lote em 18 horas. Seis máquinas iguais completam o mesmo lote em t horas: 4×18=6t, portanto t=12 horas.",
    "challenge": "Se seis servidores levam 14 dias, quantos dias levam doze servidores?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-002-02",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-002",
    "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Oito torneiras de mesma vazão enchem um reservatório em 6 horas. Quanto tempo levam doze torneiras iguais, simultaneamente?",
    "options": [
      "3 horas",
      "4 horas",
      "9 horas",
      "6 horas"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Reduz o tempo mais do que a proporção efetiva.",
      "Correta: O trabalho total equivale a 8×6=48 torneira-horas. Com 12 torneiras, t=48/12=4 horas.",
      "Incorreta: É o resultado indevido da proporção direta.",
      "Incorreta: Desconsidera o aumento do número de torneiras."
    ],
    "explanation": "O trabalho total equivale a 8×6=48 torneira-horas. Com 12 torneiras, t=48/12=4 horas.",
    "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
    "trap": "Mais vazão total implica menos tempo, não mais.",
    "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
    "newExample": "Três bombas iguais esvaziam um reservatório em 20 horas; cinco bombas levam 3×20/5=12 horas.",
    "challenge": "Se três bombas levam 20 horas, quanto tempo levarão seis bombas idênticas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-002-03",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-002",
    "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Doze servidores, trabalhando 6 horas diárias, concluem um lote em 15 dias. Dez servidores de mesma produtividade passarão a trabalhar 9 horas diárias. Em quantos dias terminarão o mesmo lote?",
    "options": [
      "18 dias",
      "10 dias",
      "15 dias",
      "12 dias"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Ignora parte do aumento da jornada e aplica relação direta indevida.",
      "Incorreta: Exagera a redução do tempo.",
      "Incorreta: Mantém o prazo sem levar em conta pessoas e jornada.",
      "Correta: O esforço total é 12×6×15=1.080 servidor-horas. Com 10 servidores durante 9 horas por dia: 1.080/(10×9)=12 dias."
    ],
    "explanation": "O esforço total é 12×6×15=1.080 servidor-horas. Com 10 servidores durante 9 horas por dia: 1.080/(10×9)=12 dias.",
    "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
    "trap": "Número de servidores e horas por dia afetam conjuntamente o prazo.",
    "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
    "newExample": "Se dez servidores concluem uma tarefa em 6 dias, quinze servidores igualmente produtivos concluem em 10×6/15=4 dias.",
    "challenge": "Se dez servidores fazem a tarefa em 6 dias, quantos dias levarão cinco com igual rendimento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-002-04",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-002",
    "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. Dobrando máquinas idênticas, o tempo de um mesmo lote cai à metade. II. Dobrando a quantidade do lote e mantendo máquinas, o tempo cai à metade. III. Se a produtividade das máquinas for diferente, não se pode aplicar a proporcionalidade inversa sem ajuste. Assinale a alternativa correta.",
    "options": [
      "I, II e III",
      "Somente I e III",
      "Somente I e II",
      "Somente II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Inclui II, que é falsa.",
      "Correta: I é verdadeira sob rendimento constante; II é falsa, pois trabalho dobrado exige tempo dobrado; III é verdadeira porque o modelo requer rendimentos iguais.",
      "Incorreta: Inclui II, que inverte incorretamente trabalho e prazo.",
      "Incorreta: Exclui I, verdadeira, e mantém II, falsa."
    ],
    "explanation": "I é verdadeira sob rendimento constante; II é falsa, pois trabalho dobrado exige tempo dobrado; III é verdadeira porque o modelo requer rendimentos iguais.",
    "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
    "trap": "Fixar claramente qual grandeza — trabalho, pessoas, máquinas ou tempo — se mantém constante.",
    "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
    "newExample": "Oito torneiras enchem um tanque em 9 horas; seis torneiras de igual vazão levam 8×9/6=12 horas.",
    "challenge": "Se oito torneiras enchem em 9 horas, quantas horas levarão 12 torneiras iguais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-003-01",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-003",
    "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quatro máquinas idênticas fabricam 200 peças em 5 horas. Nas mesmas condições, oito máquinas fabricarão 400 peças no mesmo prazo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto. A produção é diretamente proporcional ao número de máquinas e ao tempo. Dobrar máquinas mantendo 5 horas dobra as 200 peças para 400.",
      "Incorreto. A produção é diretamente proporcional ao número de máquinas e ao tempo. Dobrar máquinas mantendo 5 horas dobra as 200 peças para 400."
    ],
    "explanation": "A produção é diretamente proporcional ao número de máquinas e ao tempo. Dobrar máquinas mantendo 5 horas dobra as 200 peças para 400.",
    "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
    "trap": "Confundir o efeito de dobrar máquinas com o de dobrar tempo.",
    "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
    "newExample": "Se 6 trabalhadores preparam 240 kits em 5 horas, quanto tempo 8 trabalhadores precisam para 384 kits? t=5×(384/240)×(6/8)=6 horas.",
    "challenge": "Quantas peças farão oito máquinas em 10 horas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-003-02",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-003",
    "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Três equipes idênticas processam 120 documentos em 4 horas. Quantos documentos serão processados por cinco equipes, em 6 horas, com igual rendimento?",
    "options": [
      "200 documentos",
      "360 documentos",
      "300 documentos",
      "240 documentos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Considera só o aumento do número de equipes.",
      "Incorreta: Exagera um dos fatores de escala.",
      "Correta: Multiplique a produção pelos fatores relativos: 120×(5/3)×(6/4)=300 documentos.",
      "Incorreta: Considera só o aumento de horas e ignora parte da equipe."
    ],
    "explanation": "Multiplique a produção pelos fatores relativos: 120×(5/3)×(6/4)=300 documentos.",
    "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
    "trap": "Na regra composta, todas as variáveis pertinentes devem entrar na equação.",
    "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
    "newExample": "Três máquinas fazem 180 peças em 4 horas; cinco máquinas fazem 180×5/3×6/4=450 peças em 6 horas.",
    "challenge": "Se cinco máquinas fazem 450 peças em 6 horas, quanto fazem dez máquinas em 3 horas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-003-03",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-003",
    "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Seis impressoras iguais imprimem 720 páginas em 3 horas. Quantas horas quatro dessas impressoras precisam para imprimir 960 páginas?",
    "options": [
      "6 horas",
      "4 horas",
      "8 horas",
      "9 horas"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Para mais páginas, o prazo cresce na razão 960/720=4/3. Para menos impressoras, cresce por 6/4=3/2: t=3×(4/3)×(3/2)=6 horas.",
      "Incorreta: Desconsidera a redução da quantidade de impressoras.",
      "Incorreta: Superestima o efeito da redução de impressoras.",
      "Incorreta: Aplica relações diretas em todas as colunas."
    ],
    "explanation": "Para mais páginas, o prazo cresce na razão 960/720=4/3. Para menos impressoras, cresce por 6/4=3/2: t=3×(4/3)×(3/2)=6 horas.",
    "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
    "trap": "Para a incógnita tempo, quantidade de páginas é direta; número de impressoras é inversa.",
    "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
    "newExample": "Quatro pessoas montam 96 kits em 3 dias; seis pessoas montam 96×6/4×5/3=240 kits em 5 dias.",
    "challenge": "Se seis pessoas montam 240 kits em 5 dias, quantos kits montam três pessoas em 5 dias?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-003-04",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-003",
    "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Considere rendimento constante. I. Dobrar trabalhadores dobra a produção no mesmo tempo. II. Dobrar o serviço e os trabalhadores simultaneamente mantém o prazo. III. Dobrar o tempo com a mesma equipe mantém a quantidade produzida. Indique a sequência V/F.",
    "options": [
      "F, V, F",
      "V, V, V",
      "V, V, F",
      "V, F, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira: dobrar trabalhadores dobra produção.",
      "Incorreta: III é falsa: tempo e produção são diretamente proporcionais.",
      "Correta: I e II são verdadeiras, pois produção = taxa×trabalhadores×tempo; III é falsa: com trabalho contínuo e taxa constante, dobrar o tempo dobra a produção.",
      "Incorreta: II é verdadeira e III é falsa."
    ],
    "explanation": "I e II são verdadeiras, pois produção = taxa×trabalhadores×tempo; III é falsa: com trabalho contínuo e taxa constante, dobrar o tempo dobra a produção.",
    "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
    "trap": "Identificar se a produção é a incógnita ou se o serviço fixo é a condição.",
    "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
    "newExample": "Duas impressoras produzem 600 folhas em 5 horas; três impressoras produzem 600×3/2×4/5=720 folhas em 4 horas.",
    "challenge": "Quanto tempo quatro impressoras iguais levarão para produzir 720 folhas à mesma taxa do exemplo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-004-01",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-004",
    "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em mapa de escala 1:100.000, um segmento de 2 cm representa 200 km na realidade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto. 2 cm×100.000=200.000 cm; como 100.000 cm=1 km, a distância real é 2 km.",
      "Correto. 2 cm×100.000=200.000 cm; como 100.000 cm=1 km, a distância real é 2 km."
    ],
    "explanation": "2 cm×100.000=200.000 cm; como 100.000 cm=1 km, a distância real é 2 km.",
    "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
    "trap": "Esquecer que o denominador da escala representa a mesma unidade do desenho.",
    "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
    "newExample": "Em uma planta 1:125, uma sala mede 6,4 cm de comprimento: 6,4×125=800 cm=8 m reais. Se a medida real é 5 m, no papel são 500÷125=4 cm.",
    "challenge": "Qual a distância real de 3,5 cm nessa escala?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-004-02",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-004",
    "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma planta está na escala 1:75. Quanto representa, na realidade, um segmento de 12 cm?",
    "options": [
      "0,9 metro",
      "90 metros",
      "16 metros",
      "9 metros"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Divide por 1.000 em vez de 100 na conversão.",
      "Incorreta: Converte centímetros para metros com fator incorreto.",
      "Incorreta: Aplica a razão 12/75 em vez de multiplicar.",
      "Correta: 12×75=900 cm=9 m. É necessário converter centímetros para metros dividindo por 100."
    ],
    "explanation": "12×75=900 cm=9 m. É necessário converter centímetros para metros dividindo por 100.",
    "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
    "trap": "Escala é relação entre comprimentos na mesma unidade.",
    "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
    "newExample": "Na escala 1:100, 3,5 cm na planta equivalem a 350 cm, isto é, 3,5 m reais.",
    "challenge": "Na escala 1:100, quantos centímetros mede uma parede de 8 m na planta?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-004-03",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-004",
    "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma sala retangular aparece em planta de escala 1:250 como um retângulo de 4 cm por 6 cm. Qual é a área real da sala, em metros quadrados?",
    "options": [
      "24 m²",
      "150 m²",
      "60 m²",
      "1.500 m²"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Usa diretamente a área 4×6 do desenho, ignorando a escala.",
      "Correta: Cada centímetro representa 2,5 metros. As medidas reais são 10 m e 15 m, portanto área=10×15=150 m².",
      "Incorreta: Aplica incorretamente a escala apenas a um dos lados.",
      "Incorreta: Introduz fator de dez indevido na área."
    ],
    "explanation": "Cada centímetro representa 2,5 metros. As medidas reais são 10 m e 15 m, portanto área=10×15=150 m².",
    "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
    "trap": "A escala é linear; áreas exigem converter ambas as dimensões.",
    "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
    "newExample": "Na escala 1:2000, uma distância real de 100 m (10.000 cm) aparece com 10.000/2000=5 cm no mapa.",
    "challenge": "Na escala 1:2000, quantos metros reais representam 2 cm no mapa?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-004-04",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-004",
    "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as situações a seus comprimentos reais: 1. 2 cm em 1:50; 2. 3 cm em 1:200; 3. 5 cm em 1:10.000. Coluna de resultados: (a) 500 m; (b) 1 m; (c) 6 m. Qual associação é correta?",
    "options": [
      "1-a, 2-b, 3-c",
      "1-c, 2-a, 3-b",
      "1-b, 2-a, 3-c",
      "1-b, 2-c, 3-a"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Confunde grandezas de escalas muito diferentes.",
      "Incorreta: Atribui 6 m ao primeiro mapa, embora 2×50=100 cm.",
      "Incorreta: Inverte as correspondências 2 e 3.",
      "Correta: 1: 2×50=100 cm=1m (b). 2: 3×200=600 cm=6m (c). 3: 5×10.000=50.000 cm=500m (a)."
    ],
    "explanation": "1: 2×50=100 cm=1m (b). 2: 3×200=600 cm=6m (c). 3: 5×10.000=50.000 cm=500m (a).",
    "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
    "trap": "Sempre converter para centímetros antes de associar.",
    "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
    "newExample": "Um muro real mede 24 m; na escala 1:400 seu desenho mede 2400/400=6 cm.",
    "challenge": "Na escala 1:400, quantos centímetros no desenho representam 12 m reais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-005-01",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-005",
    "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um veículo percorre 150 km em 2 horas e 30 minutos. Sua velocidade média é 60 km/h.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto. Duas horas e meia são 2,5 h. Portanto 150÷2,5=60 km/h, usando distância total e tempo total.",
      "Incorreto. Duas horas e meia são 2,5 h. Portanto 150÷2,5=60 km/h, usando distância total e tempo total."
    ],
    "explanation": "Duas horas e meia são 2,5 h. Portanto 150÷2,5=60 km/h, usando distância total e tempo total.",
    "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
    "trap": "Interpretar 2h30 como 2,30 horas.",
    "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
    "newExample": "Um ônibus percorre 80 km em 1 hora e mais 120 km em 2 horas. Distância total 200 km, tempo total 3 horas: velocidade média=200/3≈66,67 km/h, não 70 km/h por média simples das velocidades.",
    "challenge": "Qual distância seria percorrida em 45 minutos a 60 km/h?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-005-02",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-005",
    "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma equipe registra 900 protocolos em 6 horas, com ritmo médio constante. Sua produtividade é de ____ protocolos por hora; em 2 horas registrará ____.",
    "options": [
      "150 e 300",
      "180 e 360",
      "150 e 450",
      "135 e 270"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A taxa é 900/6=150 protocolos/hora; em duas horas, 150×2=300 protocolos.",
      "Incorreta: Divide por 5 horas, embora o enunciado informe 6.",
      "Incorreta: Mantém a taxa correta, mas multiplica por 3 horas.",
      "Incorreta: Subestima a produção/hora ao dividir inadequadamente."
    ],
    "explanation": "A taxa é 900/6=150 protocolos/hora; em duas horas, 150×2=300 protocolos.",
    "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
    "trap": "Uma taxa por hora deve ser multiplicada pelo número correto de horas.",
    "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
    "newExample": "Um carro percorre 150 km em 2,5 horas; velocidade média=150/2,5=60 km/h.",
    "challenge": "Mantendo a média de 60 km/h, quanto tempo são necessários para percorrer 210 km?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-005-03",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-005",
    "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um motorista faz a ida de 120 km a 60 km/h e retorna pelo mesmo trajeto de 120 km a 40 km/h. Qual é a velocidade média do percurso completo, sem paradas?",
    "options": [
      "52 km/h",
      "60 km/h",
      "48 km/h",
      "50 km/h"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Utiliza ponderação incorreta dos tempos.",
      "Incorreta: Considera apenas a velocidade de ida.",
      "Correta: Ida: 120/60=2 h. Volta: 120/40=3 h. Total: 240 km/5 h=48 km/h.",
      "Incorreta: Calcula média simples das velocidades 60 e 40, inválida para tempos distintos."
    ],
    "explanation": "Ida: 120/60=2 h. Volta: 120/40=3 h. Total: 240 km/5 h=48 km/h.",
    "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
    "trap": "Velocidade média é distância total dividida por tempo total.",
    "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
    "newExample": "Quatro trabalhadores produzem juntos 120 peças em 3 horas; taxa da equipe=120/3=40 peças/h.",
    "challenge": "Se a equipe produz 40 peças/h, quantas peças fará em 5 horas na mesma taxa?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-07-005-04",
    "moduleId": "MAT-07",
    "subtopicId": "MAT-07-005",
    "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um automóvel consome 8 litros de combustível a cada 100 km. Partindo com 35 litros no tanque, quanto restará após percorrer 375 km com o mesmo consumo médio?",
    "options": [
      "5 litros",
      "3 litros",
      "8 litros",
      "10 litros"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O consumo total é 8×(375/100)=30 L. Restam 35−30=5 L.",
      "Incorreta: Superestima o consumo total em 2 L.",
      "Incorreta: Subestima a distância percorrida na conversão por 100 km.",
      "Incorreta: Calcula o gasto de 25 L, quando o correto é 30 L."
    ],
    "explanation": "O consumo total é 8×(375/100)=30 L. Restam 35−30=5 L. A regra utilizada é: Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
    "trap": "Consumo L/100 km é distinto de autonomia em km/L.",
    "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
    "newExample": "Um aparelho consome 12 kWh em 4 horas; consumo médio por hora=12/4=3 kWh/h, sem inferir potência instantânea.",
    "challenge": "Se um aparelho consome 3 kWh por hora, qual consumo estimado em 6 horas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-001-01",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-001",
    "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
    "type": "ce",
    "difficulty": "media",
    "stem": "A porcentagem 12,5% é equivalente à fração 1/8.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto. 12,5%=12,5/100=0,125; por outro lado 1/8=0,125. Portanto são equivalentes.",
      "Incorreto. 12,5%=12,5/100=0,125; por outro lado 1/8=0,125. Portanto são equivalentes."
    ],
    "explanation": "12,5%=12,5/100=0,125; por outro lado 1/8=0,125. Portanto são equivalentes.",
    "concept": "p% = p/100; parte percentual = taxa decimal × base.",
    "trap": "Ler 12,5% como 12,5 unidades em vez de 12,5 centésimos.",
    "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
    "newExample": "Se 18% dos 250 formulários precisam de conferência, 0,18×250=45 formulários. O restante é 82% de 250=205.",
    "challenge": "Qual fração irredutível corresponde a 37,5%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-001-02",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-001",
    "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o valor de 7,5% de 320?",
    "options": [
      "240",
      "24",
      "32",
      "2,4"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Toma 75% de 320 em vez de 7,5%.",
      "Correta: 7,5/100=0,075. Multiplique 320×0,075=24.",
      "Incorreta: Calcula 10%, e não 7,5%.",
      "Incorreta: Erra uma casa decimal ao converter o percentual."
    ],
    "explanation": "7,5/100=0,075. Multiplique 320×0,075=24. A regra utilizada é: p% = p/100; parte percentual = taxa decimal × base. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "p% = p/100; parte percentual = taxa decimal × base.",
    "trap": "Converter 7,5% corretamente: 0,075, e não 0,75.",
    "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
    "newExample": "7% equivale a 0,07 e 7/100; 7% de 300 são 21 unidades.",
    "challenge": "Qual porcentagem corresponde à razão 7/20?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-001-03",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-001",
    "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 0,4 equivale a 40%. II. 120% de 50 é igual a 60. III. 30% de 80 é igual a 30. Qual a sequência V/F?",
    "options": [
      "V, F, V",
      "F, V, V",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II é verdadeira e III é falsa.",
      "Incorreta: I é verdadeira, portanto não começa por F.",
      "Incorreta: III é falsa: 30% de 80 são 24.",
      "Correta: I: 0,4×100=40%; II: 1,2×50=60; III: 0,3×80=24, e não 30."
    ],
    "explanation": "I: 0,4×100=40%; II: 1,2×50=60; III: 0,3×80=24, e não 30. A regra utilizada é: p% = p/100; parte percentual = taxa decimal × base. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "p% = p/100; parte percentual = taxa decimal × base.",
    "trap": "Usar 30 como resultado porque a taxa é 30%.",
    "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
    "newExample": "125% de 80 corresponde a 1,25×80=100, mais do que o total inicial.",
    "challenge": "Quanto vale 125% de 40?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-001-04",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-001",
    "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "A taxa de aprovação de um setor passou de 40% para 50%. Qual foi o crescimento RELATIVO da taxa, tomando como base o percentual inicial?",
    "options": [
      "50%",
      "25%",
      "10%",
      "20%"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Toma o percentual final como aumento.",
      "Correta: A variação em pontos percentuais é 50−40=10 p.p. O crescimento relativo é 10/40=0,25=25%.",
      "Incorreta: Corresponde aos pontos percentuais, não à variação relativa.",
      "Incorreta: Divide a diferença por 50, base final indevida."
    ],
    "explanation": "A variação em pontos percentuais é 50−40=10 p.p. O crescimento relativo é 10/40=0,25=25%.",
    "concept": "p% = p/100; parte percentual = taxa decimal × base.",
    "trap": "Distinguir aumento de pontos percentuais de crescimento percentual da taxa inicial.",
    "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
    "newExample": "0,6 representa 60%; assim, 60% de 45 são 27.",
    "challenge": "Que fração centesimal equivale a 0,6?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-002-01",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-002",
    "topic": "MAT-08-002 — Se 36 representa 12% de um total, como descobrir esse total?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se 45 documentos correspondem a 15% do total, então existem apenas 150 documentos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto. 15% de 300 é 0,15×300=45. De forma inversa, 45/0,15=300.",
      "Correto. 15% de 300 é 0,15×300=45. De forma inversa, 45/0,15=300."
    ],
    "explanation": "15% de 300 é 0,15×300=45. De forma inversa, 45/0,15=300. A regra utilizada é: Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos.",
    "trap": "Ao encontrar o todo, dividir pela taxa e não multiplicar novamente por ela.",
    "examTip": "Para descobrir o preço original, divida pelo fator remanescente, não acrescente ao preço final a mesma porcentagem.",
    "newExample": "Depois de um desconto de 25%, um item custa R$ 90. O preço final corresponde a 75% do original; T=90/0,75=R$ 120.",
    "challenge": "Quantos documentos seriam 60% desse total?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-002-02",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-002",
    "topic": "MAT-08-002 — Se 36 representa 12% de um total, como descobrir esse total?",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Em um órgão, 24 pessoas representam 8% do quadro. O quadro total é de ____ pessoas, e 30% desse quadro corresponde a ____ pessoas.",
    "options": [
      "300 e 30",
      "320 e 96",
      "300 e 90",
      "192 e 58"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Recupera o total, mas confunde 30% com 30 pessoas.",
      "Incorreta: Atribui erroneamente a 24 uma porcentagem de 7,5%.",
      "Correta: Quadro total: 24/0,08=300. Trinta por cento: 0,30×300=90.",
      "Incorreta: Multiplica 24 por 8, em vez de dividir pela taxa decimal."
    ],
    "explanation": "Quadro total: 24/0,08=300. Trinta por cento: 0,30×300=90. A regra utilizada é: Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos.",
    "trap": "O total é a base de 100% e não o grupo de 24 pessoas.",
    "examTip": "Para descobrir o preço original, divida pelo fator remanescente, não acrescente ao preço final a mesma porcentagem.",
    "newExample": "Se 45 documentos correspondem a 15% do total, o total é 45/0,15=300.",
    "challenge": "Se 30 registros são 15% do total, quantos registros existem?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-002-03",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-002",
    "topic": "MAT-08-002 — Se 36 representa 12% de um total, como descobrir esse total?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em um arquivo, 72 formulários com erros correspondem a 18% do total. Dos formulários sem erro, 25% serão conferidos novamente. Quantos formulários SEM ERRO passarão por essa segunda conferência?",
    "options": [
      "82 formulários",
      "100 formulários",
      "18 formulários",
      "72 formulários"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O total é 72/0,18=400. Sem erro há 400−72=328. Vinte e cinco por cento de 328 é 82.",
      "Incorreta: Calcula 25% de todos os 400, ignorando a base restrita aos sem erro.",
      "Incorreta: Confunde os 18% do total com número de formulários.",
      "Incorreta: Repete a quantidade com erros sem calcular a segunda conferência."
    ],
    "explanation": "O total é 72/0,18=400. Sem erro há 400−72=328. Vinte e cinco por cento de 328 é 82.",
    "concept": "Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos.",
    "trap": "O segundo percentual incide sobre o subconjunto sem erro, não sobre o total.",
    "examTip": "Para descobrir o preço original, divida pelo fator remanescente, não acrescente ao preço final a mesma porcentagem.",
    "newExample": "Se 72 alunos são 40% de uma turma ampliada, a população total é 72/0,4=180.",
    "challenge": "Se 18 pessoas representam 40% de um grupo, qual é seu tamanho?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-002-04",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-002",
    "topic": "MAT-08-002 — Se 36 representa 12% de um total, como descobrir esse total?",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. 60 corresponde a 25% de 240. II. 75 corresponde a 30% de 250. III. Se 90 é 45% de um total, o total é 150. Assinale a alternativa correta.",
    "options": [
      "Somente II e III",
      "I, II e III",
      "Somente I e II",
      "Somente I e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é falsa e I é verdadeira.",
      "Incorreta: Inclui III, que é falsa.",
      "Correta: I: 60/240=25%, verdadeira; II: 75/250=30%, verdadeira; III: 90/0,45=200, não 150.",
      "Incorreta: III é falsa e II é verdadeira."
    ],
    "explanation": "I: 60/240=25%, verdadeira; II: 75/250=30%, verdadeira; III: 90/0,45=200, não 150.",
    "concept": "Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos.",
    "trap": "Para encontrar o total, divida a parte pela porcentagem decimal.",
    "examTip": "Para descobrir o preço original, divida pelo fator remanescente, não acrescente ao preço final a mesma porcentagem.",
    "newExample": "Depois de retirar 30% de um estoque restaram 140 itens; o estoque original era 140/0,70=200.",
    "challenge": "Se permanecem 105 itens após retirar 30%, quantos existiam antes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-003-01",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-003",
    "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Após um desconto de 20% sobre R$ 150, o preço será de R$ 120.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto. O desconto vale 0,20×150=R$ 30; o preço final é 150−30=R$ 120, ou 150×0,80.",
      "Incorreto. O desconto vale 0,20×150=R$ 30; o preço final é 150−30=R$ 120, ou 150×0,80."
    ],
    "explanation": "O desconto vale 0,20×150=R$ 30; o preço final é 150−30=R$ 120, ou 150×0,80.",
    "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
    "trap": "Confundir o valor do desconto com o preço final.",
    "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
    "newExample": "Uma compra de R$ 480 recebe abatimento de 15%. Valor do abatimento=480×0,15=R$ 72; a pagar=480−72=R$ 408 (fator 0,85).",
    "challenge": "Quanto seria o preço após desconto de 15% sobre R$ 150?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-003-02",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-003",
    "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um serviço de R$ 280 sofre reajuste único de 15% para cima. Qual é o novo preço?",
    "options": [
      "R$ 295,00",
      "R$ 238,00",
      "R$ 325,00",
      "R$ 322,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Soma 15 reais em lugar de 15% do valor.",
      "Incorreta: Aplica desconto de 15% em lugar de aumento.",
      "Incorreta: Arredonda o acréscimo erroneamente.",
      "Correta: O acréscimo é 280×0,15=R$ 42. Valor final=280+42=R$ 322."
    ],
    "explanation": "O acréscimo é 280×0,15=R$ 42. Valor final=280+42=R$ 322. A regra utilizada é: Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
    "trap": "15% de R$ 280 é R$ 42, não R$ 15.",
    "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
    "newExample": "Aumento de 12% usa fator 1,12: R$ 250 tornam-se R$ 280.",
    "challenge": "Após aumento de 12%, quanto passa a custar um item de R$ 150?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-003-03",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-003",
    "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma cadeira de escritório é vendida por R$ 360 APÓS desconto único de 20% sobre seu preço original. Qual era o preço antes do desconto?",
    "options": [
      "R$ 288,00",
      "R$ 450,00",
      "R$ 432,00",
      "R$ 400,00"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Aplica novo desconto de 20% sobre o preço já descontado.",
      "Correta: O valor final representa 80% do original: 0,80×P=360, logo P=360/0,80=R$ 450.",
      "Incorreta: Aumenta o preço final em 20%, mas usa base errada.",
      "Incorreta: Acrescenta uma quantia insuficiente, sem dividir pelo fator."
    ],
    "explanation": "O valor final representa 80% do original: 0,80×P=360, logo P=360/0,80=R$ 450.",
    "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
    "trap": "Para reverter desconto, divida pelo fator 0,80, não aumente 20% o valor final.",
    "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
    "newExample": "Desconto de 35% usa fator 0,65: R$ 200 tornam-se R$ 130.",
    "challenge": "Com desconto de 35%, quanto se paga por um item de R$ 80?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-003-04",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-003",
    "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe o reajuste ao fator multiplicativo: 1. Aumento de 25%; 2. Desconto de 15%; 3. Aumento de 40%. Fatores: (a) 1,40; (b) 0,85; (c) 1,25. Qual associação é correta?",
    "options": [
      "1-a, 2-c, 3-b",
      "1-b, 2-a, 3-c",
      "1-c, 2-a, 3-b",
      "1-c, 2-b, 3-a"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Inverte fatores de aumento e desconto.",
      "Incorreta: Associa um desconto a um fator maior que 1.",
      "Incorreta: Troca o desconto de 15% com o aumento de 40%.",
      "Correta: Aumento soma à unidade: 25%→1,25 e 40%→1,40; desconto subtrai: 15%→0,85."
    ],
    "explanation": "Aumento soma à unidade: 25%→1,25 e 40%→1,40; desconto subtrai: 15%→0,85.",
    "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
    "trap": "Desconto gera fator menor que 1; aumento gera fator maior que 1.",
    "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
    "newExample": "Um preço de R$ 80 recebe dois descontos sucessivos de 10% e 5%: 80×0,90×0,95=R$ 68,40.",
    "challenge": "Dois descontos de 10% e 5% equivalem a qual redução percentual única?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-004-01",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-004",
    "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um preço que aumenta 10% e, depois, diminui 10% retorna exatamente ao valor original.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto. Os fatores sucessivos são 1,10 e 0,90. O produto é 0,99, ou seja, 99% da base inicial, 1% abaixo dela.",
      "Correto. Os fatores sucessivos são 1,10 e 0,90. O produto é 0,99, ou seja, 99% da base inicial, 1% abaixo dela."
    ],
    "explanation": "Os fatores sucessivos são 1,10 e 0,90. O produto é 0,99, ou seja, 99% da base inicial, 1% abaixo dela.",
    "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
    "trap": "Somar 10% e −10% como se tivessem a mesma base.",
    "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
    "newExample": "Uma mensalidade de R$ 1.000 aumenta 5% e depois 8%: 1.000×1,05×1,08=R$ 1.134. A variação total é 13,4%.",
    "challenge": "Calcule o resultado partindo de R$ 500.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-004-02",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-004",
    "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma compra de R$ 200 sofre aumento de 20% seguido de desconto de 10% sobre o preço reajustado. Qual o valor final?",
    "options": [
      "R$ 216,00",
      "R$ 220,00",
      "R$ 200,00",
      "R$ 180,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Multiplique os fatores: 200×1,20×0,90=R$ 216,00.",
      "Incorreta: Soma as taxas de forma indevida (aumento líquido de 10%).",
      "Incorreta: Presume que as taxas se anulam.",
      "Incorreta: Aplica desconto líquido de 10% à base original."
    ],
    "explanation": "Multiplique os fatores: 200×1,20×0,90=R$ 216,00. A regra utilizada é: Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
    "trap": "O desconto incide sobre R$ 240, não sobre R$ 200.",
    "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
    "newExample": "Dois aumentos de 10% dão fator 1,1²=1,21, equivalente a 21%, não 20%.",
    "challenge": "Duas elevações seguidas de 20% produzem qual variação percentual acumulada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-004-03",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-004",
    "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. Dois descontos sucessivos de 20% equivalem a desconto único de 36%. II. Aumento de 15% e desconto de 15% cancelam-se exatamente. III. Aumentos sucessivos de 20% e 10% equivalem a aumento de 32%. Indique a sequência.",
    "options": [
      "F, F, V",
      "V, F, F",
      "V, F, V",
      "V, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira: 0,8²=0,64.",
      "Incorreta: III é verdadeira: 1,20×1,10=1,32.",
      "Correta: I: 0,8²=0,64, logo 36% de desconto. II: 1,15×0,85=0,9775, queda de 2,25%. III: 1,2×1,1=1,32, aumento de 32%.",
      "Incorreta: II é falsa e III verdadeira."
    ],
    "explanation": "I: 0,8²=0,64, logo 36% de desconto. II: 1,15×0,85=0,9775, queda de 2,25%. III: 1,2×1,1=1,32, aumento de 32%.",
    "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
    "trap": "Taxas sucessivas são compostas, não simplesmente somadas.",
    "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
    "newExample": "Um desconto de 50% seguido de aumento de 50% dá fator 0,5×1,5=0,75: perda final de 25%.",
    "challenge": "Qual aumento percentual recupera exatamente um preço depois de desconto de 50%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-004-04",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-004",
    "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "O preço de um item era R$ 500. Sofreu dois aumentos sucessivos de 10% e depois desconto de 20% sobre o preço obtido. Qual é o preço final?",
    "options": [
      "R$ 484,00",
      "R$ 480,00",
      "R$ 500,00",
      "R$ 520,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Preço final=500×1,10×1,10×0,80=R$ 484. A variação acumulada é −3,2%.",
      "Incorreta: Soma os aumentos para obter R$ 600, depois desconta 20% desse valor (R$ 480), ignorando a composição correta.",
      "Incorreta: Supõe que os percentuais se cancelam.",
      "Incorreta: Considera aumento líquido, embora o fator acumulado seja 0,968."
    ],
    "explanation": "Preço final=500×1,10×1,10×0,80=R$ 484. A variação acumulada é −3,2%.",
    "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
    "trap": "Dois aumentos de 10% geram 21% e não 20% de aumento total.",
    "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
    "newExample": "Um índice passa de 120 a 132 e então a 126; a variação acumulada é 126/120−1=5%.",
    "challenge": "Se o índice passar de 120 a 126, de quanto foi a variação percentual total?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-005-01",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-005",
    "topic": "MAT-08-005 — Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um produto comprado por R$ 80 e vendido por R$ 100 tem margem de lucro de 20% sobre a venda.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto. Lucro=100−80=R$ 20; margem sobre a venda=20/100=20%. Já o acréscimo sobre o custo é 20/80=25%.",
      "Incorreto. Lucro=100−80=R$ 20; margem sobre a venda=20/100=20%. Já o acréscimo sobre o custo é 20/80=25%."
    ],
    "explanation": "Lucro=100−80=R$ 20; margem sobre a venda=20/100=20%. Já o acréscimo sobre o custo é 20/80=25%.",
    "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
    "trap": "Trocar a base da margem (venda) pela base do markup (custo).",
    "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
    "newExample": "Um produto vendido por R$ 240 com margem de lucro de 25% sobre a venda tem lucro de 0,25×240=R$ 60 e custo de R$ 180; o markup sobre o custo é 60/180=33 1/3%.",
    "challenge": "Qual o percentual de acréscimo sobre custo nesse exemplo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-005-02",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-005",
    "topic": "MAT-08-005 — Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um item custa R$ 150 para a empresa e é vendido por R$ 180, sem outras despesas. Qual o percentual de acréscimo sobre o custo?",
    "options": [
      "25%",
      "20%",
      "16,67%",
      "30%"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Usa uma base inadequada para o markup.",
      "Correta: Lucro=180−150=R$ 30. Acréscimo sobre custo=30/150=0,20=20%.",
      "Incorreta: É a margem sobre preço de venda, calculada com denominador 180.",
      "Incorreta: Confunde R$ 30 de lucro com 30%."
    ],
    "explanation": "Lucro=180−150=R$ 30. Acréscimo sobre custo=30/150=0,20=20%. A regra utilizada é: Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
    "trap": "Acréscimo sobre custo e margem sobre venda usam denominadores diferentes.",
    "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
    "newExample": "Custo R$ 60 e venda R$ 90 geram lucro R$ 30: markup=50% do custo; margem=33,33% da venda.",
    "challenge": "Com custo de R$ 60 e venda de R$ 90, qual é o lucro em reais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-005-03",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-005",
    "topic": "MAT-08-005 — Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma loja vende um produto por R$ 240 e declara margem de lucro de 25% calculada SOBRE O PREÇO DE VENDA. Sem outros custos, qual foi o custo da mercadoria?",
    "options": [
      "R$ 192,00",
      "R$ 200,00",
      "R$ 160,00",
      "R$ 180,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Divide pela taxa incorreta como se 25% fosse markup sobre custo.",
      "Incorreta: Subestima o lucro ao tratar 25% como valor absoluto baixo.",
      "Incorreta: Superestima o lucro e reduz o custo em excesso.",
      "Correta: A margem corresponde a 25% de 240=R$ 60 de lucro. Assim, custo=240−60=R$ 180."
    ],
    "explanation": "A margem corresponde a 25% de 240=R$ 60 de lucro. Assim, custo=240−60=R$ 180.",
    "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
    "trap": "A margem é sobre R$ 240 de venda, não sobre o custo procurado.",
    "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
    "newExample": "Venda por R$ 200 com margem de 15% gera lucro de R$ 30 e custo R$ 170.",
    "challenge": "Se a venda é R$ 300 e a margem é de 15%, qual é o custo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-08-005-04",
    "moduleId": "MAT-08",
    "subtopicId": "MAT-08-005",
    "topic": "MAT-08-005 — Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Considere três situações: 1. Custo R$ 120 e venda R$ 150: acréscimo sobre o custo. 2. Mesmos valores: margem sobre a venda. 3. Custo R$ 200 e venda R$ 170: prejuízo percentual sobre custo. Resultados: (a) 20%; (b) 15%; (c) 25%. Assinale a associação correta.",
    "options": [
      "1-b, 2-a, 3-c",
      "1-c, 2-a, 3-b",
      "1-a, 2-b, 3-c",
      "1-c, 2-b, 3-a"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Inverte markup e perda relativa ao custo.",
      "Correta: 1: lucro 30/120=25% (c); 2: lucro 30/150=20% (a); 3: prejuízo 30/200=15% (b).",
      "Incorreta: Confunde as bases e classifica prejuízo como 25%.",
      "Incorreta: Inverte margem e prejuízo."
    ],
    "explanation": "1: lucro 30/120=25% (c); 2: lucro 30/150=20% (a); 3: prejuízo 30/200=15% (b).",
    "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
    "trap": "Cada taxa tem um denominador de referência; identifique-o antes de associar.",
    "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
    "newExample": "Custo de R$ 75 com acréscimo de 20% resulta em preço de R$ 90 e margem de 15/90≈16,67%.",
    "challenge": "No produto de R$ 75 vendido por R$ 90, qual é a porcentagem de lucro sobre o custo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,

  {
    "id": "Q-MAT-09-001-01",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-001",
    "topic": "Juros simples e descontos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma operação de juros simples, o montante corresponde à soma do capital inicial e dos juros acumulados.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: Por definição, montante M=C+J. No regime simples, J=C×i×n, usando taxa e prazo em unidades compatíveis.",
      "Incorreto: Por definição, montante M=C+J. No regime simples, J=C×i×n, usando taxa e prazo em unidades compatíveis."
    ],
    "explanation": "Por definição, montante M=C+J. No regime simples, J=C×i×n, usando taxa e prazo em unidades compatíveis.",
    "concept": "Capital C é o principal inicial; taxa i é o percentual por período; n é o número de períodos; juros simples J=C×i×n; montante M=C+J.",
    "trap": "Confundir juros totais, que são somente o acréscimo, com montante final.",
    "examTip": "Antes da conta, escreva C, i e n com as respectivas unidades; marque se a pergunta pede J ou M.",
    "newExample": "Um capital de R$ 2.400 rende 1,5% ao mês por 6 meses: i=0,015, J=2.400×0,015×6=R$ 216 e M=2.400+216=R$ 2.616.",
    "challenge": "Para C=R$ 500 e J=R$ 40, determine M.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-001-02",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-001",
    "topic": "Juros simples e descontos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um capital de R$ 2.000 é remunerado a juros simples de 1,5% ao mês durante quatro meses. Qual é o montante?",
    "options": [
      "R$ 2.120,00",
      "R$ 2.030,00",
      "R$ 2.122,73",
      "R$ 2.400,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os juros são 2.000×0,015×4=R$ 120. O montante é o capital acrescido desses juros: R$ 2.120.",
      "Incorreta: Calcula somente os juros de um mês, ignorando os quatro meses.",
      "Incorreta: Aplica capitalização composta em vez do regime simples informado.",
      "Incorreta: Usa uma taxa total de 20%, não a taxa de 1,5% por quatro meses."
    ],
    "explanation": "Os juros são 2.000×0,015×4=R$ 120. O montante é o capital acrescido desses juros: R$ 2.120.",
    "concept": "Capital C é o principal inicial; taxa i é o percentual por período; n é o número de períodos; juros simples J=C×i×n; montante M=C+J.",
    "trap": "No regime simples, não eleve 1,015 à quarta potência.",
    "examTip": "Antes da conta, escreva C, i e n com as respectivas unidades; marque se a pergunta pede J ou M.",
    "newExample": "Capital de R$ 1.000 a 3% ao mês por 4 meses: juros simples=1000×0,03×4=R$ 120.",
    "challenge": "Quanto renderia, em juros simples, R$ 1.000 a 3% por seis meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-001-03",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-001",
    "topic": "Juros simples e descontos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Um capital de R$ 3.000 é aplicado a juros simples de 2% ao mês durante cinco meses. Analise: I. Os juros totais são R$ 300. II. O montante é R$ 3.300. III. Os juros gerados apenas no quinto mês são R$ 66. Assinale a correta.",
    "options": [
      "Somente I e III",
      "Somente II e III",
      "I, II e III",
      "Somente I e II"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III é falsa, pois o juro mensal não muda ao longo da aplicação simples.",
      "Incorreta: I é verdadeira e III é falsa; o valor de R$ 66 pressupõe outra base.",
      "Incorreta: III é falsa, pois não existe capitalização mensal dos juros simples.",
      "Correta: I: J=3.000×0,02×5=300; II: M=3.000+300=3.300. III é falsa: em juros simples, cada mês rende R$ 60, inclusive o quinto."
    ],
    "explanation": "I: J=3.000×0,02×5=300; II: M=3.000+300=3.300. III é falsa: em juros simples, cada mês rende R$ 60, inclusive o quinto.",
    "concept": "Capital C é o principal inicial; taxa i é o percentual por período; n é o número de períodos; juros simples J=C×i×n; montante M=C+J.",
    "trap": "Juros simples de cada mês recaem sobre o capital inicial, não sobre o saldo acumulado.",
    "examTip": "Antes da conta, escreva C, i e n com as respectivas unidades; marque se a pergunta pede J ou M.",
    "newExample": "A R$ 500 aplicados a 2% mensais por 5 meses, montante simples=500×(1+0,02×5)=R$ 550.",
    "challenge": "Qual o capital inicial se o montante simples foi R$ 550, a taxa 2% ao mês e o prazo cinco meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-001-04",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-001",
    "topic": "Juros simples e descontos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma organização toma emprestados R$ 4.800 em uma operação a juros simples de 2,5% ao mês por três meses. No vencimento paga R$ 5.000 de um total devido. Quanto ainda falta pagar, desconsiderando outros encargos?",
    "options": [
      "R$ 200,00",
      "R$ 120,00",
      "R$ 160,00",
      "R$ 360,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Confunde diferença entre pagamento e capital com o saldo remanescente.",
      "Incorreta: Calcula um único mês de juros sem considerar o montante total.",
      "Correta: Os juros são 4.800×0,025×3=R$ 360 e o total devido é R$ 5.160. Após pagar R$ 5.000, resta R$ 160.",
      "Incorreta: É a quantia total de juros, desconsiderando a parte amortizada no pagamento."
    ],
    "explanation": "Os juros são 4.800×0,025×3=R$ 360 e o total devido é R$ 5.160. Após pagar R$ 5.000, resta R$ 160.",
    "concept": "Capital C é o principal inicial; taxa i é o percentual por período; n é o número de períodos; juros simples J=C×i×n; montante M=C+J.",
    "trap": "Calcule primeiro o montante, depois subtraia o valor efetivamente pago.",
    "examTip": "Antes da conta, escreva C, i e n com as respectivas unidades; marque se a pergunta pede J ou M.",
    "newExample": "Em juros simples, R$ 800 a 1% por 10 meses rende sempre R$ 8 por mês e totaliza R$ 80.",
    "challenge": "Se R$ 800 rendem R$ 8 mensais, quanto renderão em 7 meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-002-01",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-002",
    "topic": "Juros simples e descontos",
    "type": "ce",
    "difficulty": "media",
    "stem": "No regime de juros simples com taxa constante de 5% por período, o juro de cada período aumenta porque os juros anteriores são incorporados ao capital.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: Em juros simples, cada período rende exatamente 5% do capital inicial, sem incorporar juros acumulados à base. O juro mensal não aumenta.",
      "Correto: Em juros simples, cada período rende exatamente 5% do capital inicial, sem incorporar juros acumulados à base. O juro mensal não aumenta."
    ],
    "explanation": "Em juros simples, cada período rende exatamente 5% do capital inicial, sem incorporar juros acumulados à base. O juro mensal não aumenta.",
    "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
    "trap": "Acreditar que a taxa acumulada é (1,05)³−1 no regime simples.",
    "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
    "newExample": "Uma operação de C=R$ 4.000 gerou J=R$ 480 a 2% ao mês. O prazo é n=480/(4.000×0,02)=6 meses.",
    "challenge": "Quanto rende R$ 1.800 nesses três períodos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-002-02",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-002",
    "topic": "Juros simples e descontos",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Julgue as proposições sobre juros simples de taxa constante: I. Dobrar o prazo dobra os juros, mantendo capital e taxa. II. O juro de cada mês aumenta porque é incorporado ao capital para o mês seguinte. III. Dobrar o capital dobra os juros, mantendo taxa e prazo. Qual a sequência?",
    "options": [
      "V, F, F",
      "V, F, V",
      "V, V, F",
      "F, F, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III é verdadeira: J é proporcional a C.",
      "Correta: I e III decorrem da proporcionalidade de J=C×i×n. II descreve juros compostos, não simples.",
      "Incorreta: II é falsa e III verdadeira; juros simples não geram juro sobre juro.",
      "Incorreta: I é verdadeira: J é proporcional a n."
    ],
    "explanation": "I e III decorrem da proporcionalidade de J=C×i×n. II descreve juros compostos, não simples.",
    "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
    "trap": "Distinguir linearidade de capitalização periódica.",
    "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
    "newExample": "Juros de R$ 150 sobre R$ 1.000 por 5 meses implicam taxa simples de 150/(1000×5)=3% ao mês.",
    "challenge": "Se juros são R$ 150, capital R$ 1.000 e prazo cinco meses, qual taxa mensal?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-002-03",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-002",
    "topic": "Juros simples e descontos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Em juros simples, um capital de R$ 2.500 gerou R$ 450 de juros a 3% ao mês. Qual foi o prazo da operação?",
    "options": [
      "6 meses",
      "5 meses",
      "9 meses",
      "12 meses"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Isolando o prazo em J=C×i×n: n=450/(2.500×0,03)=450/75=6 meses.",
      "Incorreta: Cinco meses renderiam R$ 375, abaixo dos juros informados.",
      "Incorreta: Nove meses produziriam R$ 675, acima do valor do enunciado.",
      "Incorreta: Doze meses renderiam R$ 900, o dobro dos juros efetivos."
    ],
    "explanation": "Isolando o prazo em J=C×i×n: n=450/(2.500×0,03)=450/75=6 meses.",
    "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
    "trap": "A incógnita é o prazo, e não o montante: divida J por C×i.",
    "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
    "newExample": "Um capital de R$ 600 gera R$ 72 de juros a 2% ao mês; o prazo é 72/(600×0,02)=6 meses.",
    "challenge": "Mantendo capital de R$ 600 e taxa de 2%, quanto rende em três meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-002-04",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-002",
    "topic": "Juros simples e descontos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma operação hipotética rendeu R$ 720 de juros simples em nove meses, à taxa de 2% ao mês. Determine o capital inicialmente aplicado.",
    "options": [
      "R$ 3.600,00",
      "R$ 4.320,00",
      "R$ 8.000,00",
      "R$ 4.000,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: É uma tentativa de dividir por 20%, mas a taxa acumulada correta é 18%.",
      "Incorreta: Confunde capital com um múltiplo do montante ou do juro.",
      "Incorreta: Duplica o principal calculado corretamente.",
      "Correta: C=J/(i×n)=720/(0,02×9)=720/0,18=R$ 4.000. O montante seria R$ 4.720."
    ],
    "explanation": "C=J/(i×n)=720/(0,02×9)=720/0,18=R$ 4.000. O montante seria R$ 4.720.",
    "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
    "trap": "Use o juro total e a taxa acumulada de 18%, não a taxa de um único mês.",
    "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
    "newExample": "Se R$ 2.000 rendem R$ 240 a 4% por período, são necessários 240/(2000×0,04)=3 períodos.",
    "challenge": "Com taxa simples de 4% por período e três períodos, quanto rendem R$ 500?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-003-01",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-003",
    "topic": "Juros simples e descontos",
    "type": "ce",
    "difficulty": "media",
    "stem": "No regime de juros simples e adotando doze meses por ano, a taxa proporcional de 24% ao ano corresponde a 2% ao mês.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: Divida a taxa anual por doze: 24%/12=2% ao mês. A equivalência é proporcional e própria do regime simples.",
      "Incorreto: Divida a taxa anual por doze: 24%/12=2% ao mês. A equivalência é proporcional e própria do regime simples."
    ],
    "explanation": "Divida a taxa anual por doze: 24%/12=2% ao mês. A equivalência é proporcional e própria do regime simples.",
    "concept": "Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i.",
    "trap": "Aplicar raiz de fator composto a um exercício que especifica juros simples.",
    "examTip": "Cheque se o período da taxa coincide com o período n; documente convenções de dias quando houver.",
    "newExample": "R$ 6.000 a 24% ao ano por 3 meses: i_mensal=24%/12=2%; J=6.000×0,02×3=R$ 360.",
    "challenge": "Qual a taxa simples proporcional por trimestre?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-003-02",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-003",
    "topic": "Juros simples e descontos",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma operação a juros simples usa taxa de 1,5% ao mês durante oito meses. A taxa total sobre o capital é de ____; se o capital for R$ 2.000, os juros serão de ____.",
    "options": [
      "1,5% e R$ 240",
      "15% e R$ 300",
      "12% e R$ 240",
      "12% e R$ 24"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Esquece de acumular a taxa proporcional pelos oito meses.",
      "Incorreta: Soma percentuais ou interpreta errado a quantidade de meses.",
      "Correta: A taxa total é 1,5%×8=12% e os juros são 2.000×0,12=R$ 240.",
      "Incorreta: Converte 12% em 1,2% ou erra uma casa decimal no valor de juros."
    ],
    "explanation": "A taxa total é 1,5%×8=12% e os juros são 2.000×0,12=R$ 240. A regra utilizada é: Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i.",
    "trap": "Não confundir 1,5% ao mês com 15% nem esquecer a multiplicação pelo prazo.",
    "examTip": "Cheque se o período da taxa coincide com o período n; documente convenções de dias quando houver.",
    "newExample": "Em juros simples, 18% ao ano correspondem proporcionalmente a 1,5% ao mês quando 12 meses formam o ano.",
    "challenge": "Se a taxa simples anual é 18%, qual taxa proporcional por trimestre?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-003-03",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-003",
    "topic": "Juros simples e descontos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um capital de R$ 5.000 fica sujeito a juros simples de 3% ao bimestre durante um ano completo de doze meses. Qual o valor total dos juros?",
    "options": [
      "R$ 1.800,00",
      "R$ 900,00",
      "R$ 150,00",
      "R$ 600,00"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Conta doze períodos bimestrais no lugar de seis.",
      "Correta: Doze meses são seis bimestres. Juros simples: J=5.000×0,03×6=R$ 900.",
      "Incorreta: Aplica a taxa de apenas um bimestre.",
      "Incorreta: Confunde seis bimestres com quatro trimestres."
    ],
    "explanation": "Doze meses são seis bimestres. Juros simples: J=5.000×0,03×6=R$ 900.",
    "concept": "Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i.",
    "trap": "É necessário transformar o prazo para bimestres, unidade da taxa.",
    "examTip": "Cheque se o período da taxa coincide com o período n; documente convenções de dias quando houver.",
    "newExample": "Uma taxa simples de 0,5% ao mês durante 8 meses equivale a 4% no período.",
    "challenge": "Em juros simples, qual a taxa acumulada em 10 meses a 0,5% por mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-003-04",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-003",
    "topic": "Juros simples e descontos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre taxas e prazos em juros simples: I. Uma taxa de 2% ao mês equivale, proporcionalmente, a 6% ao trimestre. II. Com taxa de 18% ao ano e prazo de dois meses, deve-se multiplicar 18% diretamente por 2. III. Uma taxa de 0,5% ao mês equivale a 6% ao ano. Assinale a opção correta.",
    "options": [
      "Somente I e III",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira: três meses×2%=6%. II é falsa: taxa e prazo estão em unidades diferentes. III é verdadeira: 12×0,5%=6%.",
      "Incorreta: II é falsa porque o prazo deve estar em anos ou a taxa em meses.",
      "Incorreta: II é falsa e I verdadeira; dividir taxa anual por doze antes de usar dois meses.",
      "Incorreta: II é falsa: taxa anual não é diretamente multiplicada por número de meses."
    ],
    "explanation": "I é verdadeira: três meses×2%=6%. II é falsa: taxa e prazo estão em unidades diferentes. III é verdadeira: 12×0,5%=6%.",
    "concept": "Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i.",
    "trap": "A expressão i×n só é válida com unidades temporais compatíveis.",
    "examTip": "Cheque se o período da taxa coincide com o período n; documente convenções de dias quando houver.",
    "newExample": "R$ 1.200 a 12% simples ao ano por 6 meses rende 1200×0,12×0,5=R$ 72.",
    "challenge": "Mantendo capital R$ 1.200 e taxa de 12% ao ano, quanto rende em nove meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-004-01",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-004",
    "topic": "Juros simples e descontos",
    "type": "ce",
    "difficulty": "media",
    "stem": "No desconto comercial simples (por fora), a taxa incide sobre o valor atual do título, e não sobre seu valor nominal.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: No desconto comercial simples, D_c=N×i×n e o valor atual comercial é A_c=N−D_c. A base é o valor nominal N.",
      "Correto: No desconto comercial simples, D_c=N×i×n e o valor atual comercial é A_c=N−D_c. A base é o valor nominal N."
    ],
    "explanation": "No desconto comercial simples, D_c=N×i×n e o valor atual comercial é A_c=N−D_c. A base é o valor nominal N.",
    "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
    "trap": "Confundir desconto comercial com desconto racional simples, que calcula A a partir de N/(1+in).",
    "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
    "newExample": "Um título de R$ 2.500 antecipado dois meses a 4% ao mês (comercial simples): D_c=2.500×0,04×2=R$ 200; recebido A_c=R$ 2.300.",
    "challenge": "Calcule D_c de um título de R$ 500 com taxa de 4% por período durante dois períodos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-004-02",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-004",
    "topic": "Juros simples e descontos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um título de valor nominal R$ 2.000 é antecipado em dois meses sob desconto comercial simples de 3% ao mês, sem tarifas. Qual valor é recebido?",
    "options": [
      "R$ 1.886,79",
      "R$ 1.940,00",
      "R$ 2.120,00",
      "R$ 1.880,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Emprega uma fórmula de desconto racional não pedida no enunciado.",
      "Incorreta: Desconta apenas um mês (R$ 60).",
      "Incorreta: Acrescenta os juros em vez de descontá-los do nominal.",
      "Correta: O desconto comercial simples é D=2.000×0,03×2=R$ 120; valor atual=2.000−120=R$ 1.880."
    ],
    "explanation": "O desconto comercial simples é D=2.000×0,03×2=R$ 120; valor atual=2.000−120=R$ 1.880.",
    "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
    "trap": "Valor recebido é valor nominal menos desconto, não valor nominal mais desconto.",
    "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
    "newExample": "Desconto comercial simples: título de R$ 1.000, 2 meses antes, a 3% ao mês: desconto=R$ 60, valor líquido=R$ 940.",
    "challenge": "No desconto comercial de R$ 1.000 a 3% por dois meses, quanto seria recebido se faltasse apenas um mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-004-03",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-004",
    "topic": "Juros simples e descontos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um título de valor nominal R$ 5.000 é antecipado três meses pelo desconto comercial simples de 2% ao mês. Além do desconto, há tarifa fixa de R$ 40 deduzida no ato. Quanto o titular recebe?",
    "options": [
      "R$ 4.900,00",
      "R$ 4.600,00",
      "R$ 4.660,00",
      "R$ 4.700,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Aplica um desconto de apenas 2% e desconsidera prazo e tarifa.",
      "Incorreta: Superestima a dedução além do desconto de R$ 300 e da tarifa de R$ 40.",
      "Correta: O desconto é 5.000×0,02×3=R$ 300; valor após desconto, R$ 4.700. Deduzindo tarifa de R$ 40, recebe R$ 4.660.",
      "Incorreta: Ignora a tarifa adicional expressamente prevista."
    ],
    "explanation": "O desconto é 5.000×0,02×3=R$ 300; valor após desconto, R$ 4.700. Deduzindo tarifa de R$ 40, recebe R$ 4.660.",
    "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
    "trap": "Tarifa expressa é custo adicional ao desconto; não entra no cálculo percentual do título.",
    "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
    "newExample": "Desconto racional simples de R$ 1.100 por 1 período a 10%: valor atual=1100/1,10=R$ 1.000.",
    "challenge": "No desconto racional de R$ 1.100 a 10% por período, qual é a diferença entre valor nominal e atual?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-004-04",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-004",
    "topic": "Juros simples e descontos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Um título de R$ 1.100 é descontado por um período à taxa de 10%. Associe: 1. Desconto comercial simples; 2. Desconto racional simples; 3. Valor atual racional. Valores: (a) R$ 1.000; (b) R$ 110; (c) R$ 100. Qual associação está correta?",
    "options": [
      "1-a, 2-c, 3-b",
      "1-b, 2-c, 3-a",
      "1-c, 2-b, 3-a",
      "1-b, 2-a, 3-c"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Confunde o nominal ou valor atual com o desconto comercial.",
      "Correta: Comercial D_c=1.100×0,10=110 (b). Racional A_r=1.100/1,1=1.000 (a) e D_r=100 (c).",
      "Incorreta: Inverte os descontos: o racional é R$ 100 e o comercial R$ 110.",
      "Incorreta: Troca o valor atual racional com o desconto racional."
    ],
    "explanation": "Comercial D_c=1.100×0,10=110 (b). Racional A_r=1.100/1,1=1.000 (a) e D_r=100 (c).",
    "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
    "trap": "O valor atual racional é R$ 1.000, mas o nominal é R$ 1.100: não inverta os rótulos.",
    "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
    "newExample": "No exemplo racional, o desconto é R$ 100; não se calcula 10% diretamente sobre o nominal de R$ 1.100.",
    "challenge": "Por que aplicar diretamente 10% sobre o nominal de R$ 1.100 não fornece o desconto racional do exemplo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-005-01",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-005",
    "topic": "Juros simples e descontos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um produto vendido à vista por R$ 950 ou, alternativamente, por entrada de R$ 200 mais três parcelas de R$ 250 tem o mesmo total nominal nas duas condições.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: O total nominal parcelado é R$ 200+3×250=R$ 950, exatamente o preço à vista. As datas diferem, mas os totais nominais coincidem.",
      "Incorreto: O total nominal parcelado é R$ 200+3×250=R$ 950, exatamente o preço à vista. As datas diferem, mas os totais nominais coincidem."
    ],
    "explanation": "O total nominal parcelado é R$ 200+3×250=R$ 950, exatamente o preço à vista. As datas diferem, mas os totais nominais coincidem.",
    "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
    "trap": "Desconsiderar a entrada ou confundir total nominal com valor presente.",
    "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
    "newExample": "Preço à vista de R$ 900; a prazo: entrada de R$ 150 mais três parcelas de R$ 280. Total=150+840=R$ 990; diferença nominal=R$ 90=10% do preço à vista.",
    "challenge": "Se cada parcela fosse R$ 260, qual seria a diferença nominal?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-005-02",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-005",
    "topic": "Juros simples e descontos",
    "type": "caso",
    "difficulty": "media",
    "stem": "Uma compra custa R$ 1.200 à vista. Na condição parcelada, exige entrada de R$ 300 e quatro parcelas de R$ 250. Qual o acréscimo NOMINAL do total parcelado frente ao preço à vista?",
    "options": [
      "R$ 100,00",
      "R$ 1.300,00",
      "R$ 300,00",
      "R$ 50,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Total a prazo=300+4×250=R$ 1.300. Diferença nominal sobre R$ 1.200 à vista: R$ 100.",
      "Incorreta: É o total parcelado, e não a diferença nominal solicitada.",
      "Incorreta: É o valor da entrada, que já faz parte do total pago.",
      "Incorreta: Subestima a diferença entre os dois totais."
    ],
    "explanation": "Total a prazo=300+4×250=R$ 1.300. Diferença nominal sobre R$ 1.200 à vista: R$ 100.",
    "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
    "trap": "A pergunta solicita a diferença, não o total parcelado.",
    "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
    "newExample": "À vista R$ 400 ou quatro parcelas de R$ 110: pagamento nominal parcelado R$ 440, diferença R$ 40.",
    "challenge": "Quanto se pagaria ao todo se as quatro parcelas fossem R$ 115?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-005-03",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-005",
    "topic": "Juros simples e descontos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um capital de R$ 1.800 corresponde ao valor principal de uma operação a juros SIMPLES de 2% ao mês, com pagamento único em seis meses. Qual o valor nominal devido no vencimento?",
    "options": [
      "R$ 2.027,09",
      "R$ 2.160,00",
      "R$ 1.908,00",
      "R$ 2.016,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Usa capitalização composta, contrariando o regime especificado.",
      "Incorreta: Trata seis meses de 2% como um acréscimo total de 20%.",
      "Incorreta: Considera apenas três meses de juros.",
      "Correta: Juros simples J=1.800×0,02×6=R$ 216; total devido M=1.800+216=R$ 2.016."
    ],
    "explanation": "Juros simples J=1.800×0,02×6=R$ 216; total devido M=1.800+216=R$ 2.016.",
    "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
    "trap": "Se o problema diz juros simples, o fator é 1+i×n e não (1+i)^n.",
    "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
    "newExample": "Compra de R$ 600 com entrada de R$ 120 e duas parcelas de R$ 260 totaliza R$ 640; excede o preço à vista em R$ 40.",
    "challenge": "Se a entrada fosse R$ 120 e as duas parcelas R$ 240, haveria diferença nominal em relação aos R$ 600 à vista?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-09-005-04",
    "moduleId": "MAT-09",
    "subtopicId": "MAT-09-005",
    "topic": "Juros simples e descontos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Considere situações hipotéticas: I. À vista R$ 1.000, a prazo 10 parcelas de R$ 110: o acréscimo nominal é R$ 100. II. Desconto de 5% sobre R$ 1.000 resulta em R$ 950. III. Um aumento de 10%, seguido de desconto de 10%, devolve exatamente o preço original. Qual é a sequência?",
    "options": [
      "F, V, V",
      "V, V, V",
      "V, V, F",
      "V, F, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira, pois 1.100−1.000=100.",
      "Incorreta: III é falsa: a base do desconto é o preço já reajustado.",
      "Correta: I é verdadeira: 10×110=1.100. II é verdadeira: 1.000×0,95=950. III é falsa: 1,10×0,90=0,99, redução líquida de 1%.",
      "Incorreta: II é verdadeira, e III é falsa por mudança de base percentual."
    ],
    "explanation": "I é verdadeira: 10×110=1.100. II é verdadeira: 1.000×0,95=950. III é falsa: 1,10×0,90=0,99, redução líquida de 1%.",
    "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
    "trap": "Percentuais sucessivos não se somam por terem bases diferentes.",
    "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
    "newExample": "Parcelas de R$ 95 durante 5 meses somam R$ 475; isso não mede sozinho a taxa efetiva sem datas e valor à vista.",
    "challenge": "Se cinco parcelas somam R$ 475, qual informação adicional é necessária para apurar uma taxa efetiva?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-001-01",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-001",
    "topic": "Juros compostos e capitalização",
    "type": "ce",
    "difficulty": "media",
    "stem": "Com capital, taxa e convenções iguais, juros simples e compostos produzem o mesmo montante após um único período completo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: Para um período, 1+i×1=1+i e (1+i)^1=1+i. A diferença entre regimes surge quando há capitalização em períodos seguintes.",
      "Incorreto: Para um período, 1+i×1=1+i e (1+i)^1=1+i. A diferença entre regimes surge quando há capitalização em períodos seguintes."
    ],
    "explanation": "Para um período, 1+i×1=1+i e (1+i)^1=1+i. A diferença entre regimes surge quando há capitalização em períodos seguintes.",
    "concept": "Simples: M_s=C(1+i×n). Compostos: M_c=C(1+i)^n. No composto cada período remunera também juros anteriores.",
    "trap": "A diferença de regime não altera o montante do primeiro período idêntico.",
    "examTip": "Monte a tabela de evolução de um ou dois períodos; o crescimento do juro no composto aparece imediatamente.",
    "newExample": "Com R$ 2.000 a 5% ao ano por três anos: simples M=2.000×1,15=R$ 2.300; composto M=2.000×1,05³=R$ 2.315,25.",
    "challenge": "Se o capital é R$ 900 e a taxa 10%, quanto vale o montante após um período?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-001-02",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-001",
    "topic": "Juros compostos e capitalização",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um capital de R$ 1.000 rende 10% por período durante dois períodos. Qual é a diferença entre o montante COMPOSTO e o SIMPLES?",
    "options": [
      "R$ 110,00",
      "R$ 10,00",
      "R$ 100,00",
      "R$ 20,00"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: É o juro do segundo período composto, não a diferença total.",
      "Correta: Simples: M_s=1.000×(1+0,10×2)=1.200. Composto: M_c=1.000×1,10²=1.210. Diferença: R$ 10.",
      "Incorreta: É o juro de um período, não a diferença entre os regimes.",
      "Incorreta: Confunde a taxa total de 20% com diferença entre montantes."
    ],
    "explanation": "Simples: M_s=1.000×(1+0,10×2)=1.200. Composto: M_c=1.000×1,10²=1.210. Diferença: R$ 10.",
    "concept": "Simples: M_s=C(1+i×n). Compostos: M_c=C(1+i)^n. No composto cada período remunera também juros anteriores.",
    "trap": "Monte os dois valores completos antes de subtrair: a diferença não é o total de juros.",
    "examTip": "Monte a tabela de evolução de um ou dois períodos; o crescimento do juro no composto aparece imediatamente.",
    "newExample": "R$ 100 a 10% por dois períodos: simples R$ 120, composto R$ 121.",
    "challenge": "Em R$ 100 a 10% por três períodos, qual é o montante composto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-001-03",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-001",
    "topic": "Juros compostos e capitalização",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere C=R$ 1.000, taxa de 10% ao ano e três anos completos. I. No regime simples, os juros totais são R$ 300. II. No composto, o montante é R$ 1.331. III. No regime composto, os juros gerados somente no terceiro ano são R$ 100. Assinale a correta.",
    "options": [
      "Somente I e II",
      "Somente II e III",
      "Somente I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: 1.000×0,1×3=300. II: 1.000×1,1³=1.331. III é falsa: o terceiro ano remunera R$ 1.210 e gera R$ 121.",
      "Incorreta: III é falsa e I verdadeira; no terceiro ano os juros são R$ 121.",
      "Incorreta: III é falsa; o juro do último ano aumenta com a capitalização.",
      "Incorreta: III é falsa, pois o juro do terceiro ano não permanece R$ 100."
    ],
    "explanation": "I: 1.000×0,1×3=300. II: 1.000×1,1³=1.331. III é falsa: o terceiro ano remunera R$ 1.210 e gera R$ 121.",
    "concept": "Simples: M_s=C(1+i×n). Compostos: M_c=C(1+i)^n. No composto cada período remunera também juros anteriores.",
    "trap": "No composto, o juro do terceiro ano usa o saldo já capitalizado.",
    "examTip": "Monte a tabela de evolução de um ou dois períodos; o crescimento do juro no composto aparece imediatamente.",
    "newExample": "R$ 500 a 4% por três períodos: simples R$ 560; composto 500×1,04³≈R$ 562,43.",
    "challenge": "Em R$ 500 a 4% por três períodos, qual é o valor total em juros simples?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-001-04",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-001",
    "topic": "Juros compostos e capitalização",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma organização considera capital hipotético de R$ 2.000 a 5% ao ano durante três anos. Quanto o montante COMPOSTO supera o SIMPLES ao final do período?",
    "options": [
      "R$ 300,00",
      "R$ 10,00",
      "R$ 31,00",
      "R$ 15,25"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: É o valor total dos juros simples da operação, não a diferença entre os montantes.",
      "Incorreta: Usa diferença obtida para capital menor e prazo diferente.",
      "Incorreta: Usa a diferença de três anos para capital de R$ 1.000 a 10%, não para a operação proposta.",
      "Correta: Simples: 2.000×1,15=R$ 2.300. Composto: 2.000×1,05³=R$ 2.315,25. A diferença é R$ 15,25."
    ],
    "explanation": "Simples: 2.000×1,15=R$ 2.300. Composto: 2.000×1,05³=R$ 2.315,25. A diferença é R$ 15,25.",
    "concept": "Simples: M_s=C(1+i×n). Compostos: M_c=C(1+i)^n. No composto cada período remunera também juros anteriores.",
    "trap": "A comparação precisa manter o mesmo capital, taxa e prazo.",
    "examTip": "Monte a tabela de evolução de um ou dois períodos; o crescimento do juro no composto aparece imediatamente.",
    "newExample": "Em dois períodos de 20%, juros compostos sobre R$ 200 levam a 200×1,2²=R$ 288; simples levariam a R$ 280.",
    "challenge": "Qual seria o montante composto de R$ 200 a 20% por um único período?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-002-01",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-002",
    "topic": "Juros compostos e capitalização",
    "type": "ce",
    "difficulty": "media",
    "stem": "No regime composto, o valor presente de um pagamento futuro M é sempre M/(1+i×n), independentemente do número de períodos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: A fórmula de montante M=C×(1+i)^n pode ser isolada como C=M/(1+i)^n; ambos os lados usam mesma taxa e contagem de períodos.",
      "Correto: A fórmula de montante M=C×(1+i)^n pode ser isolada como C=M/(1+i)^n; ambos os lados usam mesma taxa e contagem de períodos."
    ],
    "explanation": "A fórmula de montante M=C×(1+i)^n pode ser isolada como C=M/(1+i)^n; ambos os lados usam mesma taxa e contagem de períodos.",
    "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
    "trap": "Não se deve simplesmente subtrair n×i do montante para achar o capital.",
    "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
    "newExample": "Valor presente de R$ 1.331 a receber em três períodos com 10% de taxa por período: C=1.331/(1,10³)=R$ 1.000.",
    "challenge": "Calcule o valor presente de R$ 1.210 em dois períodos a 10% por período.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-002-02",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-002",
    "topic": "Juros compostos e capitalização",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Um capital de R$ 1.500, em juros compostos de 10% ao ano por dois anos, gera montante de ____; o fator acumulado é ____.",
    "options": [
      "R$ 1.650 e 1,10",
      "R$ 1.815 e 1,20",
      "R$ 1.815 e 1,21",
      "R$ 1.800 e 1,20"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Calcula somente um período de juros, ignorando o segundo.",
      "Incorreta: Acerta montante, mas informa fator de juros simples incompatível.",
      "Correta: Fator composto (1+0,10)²=1,21. Multiplique 1.500×1,21=R$ 1.815.",
      "Incorreta: Usa o fator linear de juros simples, 1+2×10%=1,20."
    ],
    "explanation": "Fator composto (1+0,10)²=1,21. Multiplique 1.500×1,21=R$ 1.815.",
    "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
    "trap": "Em juros compostos, dois períodos de 10% acumulam 21%, não 20%.",
    "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
    "newExample": "Valor futuro de R$ 121 após dois períodos a 10% tem presente de 121/1,1²=R$ 100.",
    "challenge": "Qual é o valor presente de R$ 133,10 a receber em três períodos a 10%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-002-03",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-002",
    "topic": "Juros compostos e capitalização",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um pagamento único de R$ 2.420 vence em dois anos, com taxa hipotética composta de 10% ao ano. Qual é o valor presente desse pagamento?",
    "options": [
      "R$ 2.200,00",
      "R$ 2.000,00",
      "R$ 1.936,00",
      "R$ 2.178,00"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Obtém valor que não recompõe R$ 2.420 após dois períodos a 10%.",
      "Correta: O fator acumulado é 1,10²=1,21. O valor presente é 2.420/1,21=R$ 2.000.",
      "Incorreta: Desconta 20% diretamente do valor futuro em vez de dividir por 1,21.",
      "Incorreta: Desconta 10% somente uma vez do valor futuro."
    ],
    "explanation": "O fator acumulado é 1,10²=1,21. O valor presente é 2.420/1,21=R$ 2.000.",
    "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
    "trap": "Descapitalizar é dividir pelo fator acumulado, não descontar 20% do valor futuro.",
    "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
    "newExample": "Um recebimento futuro de R$ 1.728 após três anos, a 20% anuais, equivale hoje a 1728/1,2³=R$ 1.000.",
    "challenge": "Qual o valor futuro de R$ 1.000 a 20% durante três períodos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-002-04",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-002",
    "topic": "Juros compostos e capitalização",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um capital hipotético de R$ 1.200 rende juros compostos de 5% ao mês durante três meses, sem retiradas nem taxas adicionais. Qual o montante ao término?",
    "options": [
      "R$ 1.389,15",
      "R$ 1.380,00",
      "R$ 1.386,00",
      "R$ 1.400,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: M=1.200×1,05³. Como 1,05³=1,157625, o montante é 1.200×1,157625=R$ 1.389,15.",
      "Incorreta: Calcula juros simples de 15% sobre o capital inicial.",
      "Incorreta: Arredonda indevidamente o fator acumulado antes do fim.",
      "Incorreta: Usa acréscimo aproximado de 16,67% sem justificativa."
    ],
    "explanation": "M=1.200×1,05³. Como 1,05³=1,157625, o montante é 1.200×1,157625=R$ 1.389,15.",
    "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
    "trap": "Três meses de 5% geram 15,7625% em juros compostos, e não 15%.",
    "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
    "newExample": "R$ 400 hoje, capitalizados a 5% por um período, tornam-se R$ 420; dividir por 1,05 recupera os R$ 400.",
    "challenge": "Se R$ 400 viram R$ 420 em um período, qual fator de capitalização foi utilizado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-003-01",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-003",
    "topic": "Juros compostos e capitalização",
    "type": "ce",
    "difficulty": "media",
    "stem": "Com capitalização composta de 2% ao trimestre durante nove meses, o montante é calculado multiplicando o capital por 1,02⁹.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: Nove meses correspondem a apenas três trimestres; com taxa trimestral de 2%, M=C×(1,02)^3, nunca C×(1,02)^9.",
      "Correto: Nove meses correspondem a apenas três trimestres; com taxa trimestral de 2%, M=C×(1,02)^3, nunca C×(1,02)^9."
    ],
    "explanation": "Nove meses correspondem a apenas três trimestres; com taxa trimestral de 2%, M=C×(1,02)^3, nunca C×(1,02)^9.",
    "concept": "O expoente n é a quantidade de períodos de capitalização compatíveis com a taxa efetiva informada.",
    "trap": "Confundir juros compostos com o fator linear 1+0,02×3.",
    "examTip": "Escreva uma linha de tempo com os vencimentos da capitalização e conte os períodos antes de substituir na fórmula.",
    "newExample": "Quatro trimestres a 3% ao trimestre: C=R$ 1.000, M=1.000×1,03⁴≈R$ 1.125,51.",
    "challenge": "Calcule a taxa efetiva acumulada desse trimestre.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-003-02",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-003",
    "topic": "Juros compostos e capitalização",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Julgue: I. Uma taxa composta de 4% ao semestre aplicada por um ano envolve dois períodos. II. Uma taxa composta de 1% ao mês durante seis meses acumula exatamente 6%. III. Em juros compostos, taxas em períodos diferentes exigem fator equivalente. Qual é a sequência?",
    "options": [
      "V, V, F",
      "F, F, V",
      "V, F, F",
      "V, F, V"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II é falsa, pois há capitalização nos seis meses.",
      "Incorreta: I é verdadeira e não se pode usar um ano como um semestre.",
      "Incorreta: III é verdadeira: fatores equivalentes garantem o mesmo montante.",
      "Correta: I é verdadeira: um ano tem dois semestres. II é falsa: 1,01^6−1≈6,152% e não exatamente 6%. III é verdadeira."
    ],
    "explanation": "I é verdadeira: um ano tem dois semestres. II é falsa: 1,01^6−1≈6,152% e não exatamente 6%. III é verdadeira.",
    "concept": "O expoente n é a quantidade de períodos de capitalização compatíveis com a taxa efetiva informada.",
    "trap": "Taxa composta acumulada não é a simples soma das taxas periódicas.",
    "examTip": "Escreva uma linha de tempo com os vencimentos da capitalização e conte os períodos antes de substituir na fórmula.",
    "newExample": "R$ 1.000 rendendo 2% por 6 meses compostos chegam a 1000×1,02⁶≈R$ 1.126,16.",
    "challenge": "Quantos períodos mensais entram numa capitalização de 2 anos com taxa ao mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-003-03",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-003",
    "topic": "Juros compostos e capitalização",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um capital de R$ 1.600 rende juros compostos de 5% AO SEMESTRE durante dois anos completos. Qual é o montante, arredondado aos centavos?",
    "options": [
      "R$ 1.852,20",
      "R$ 2.144,15",
      "R$ 1.944,81",
      "R$ 1.760,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Considera três semestres, não os quatro de dois anos.",
      "Incorreta: Exagera o número de períodos, tratando mais de dois anos.",
      "Correta: Dois anos equivalem a quatro semestres. M=1.600×1,05⁴=1.600×1,21550625=R$ 1.944,81.",
      "Incorreta: Considera apenas dois períodos com taxa de 5% em juros simples."
    ],
    "explanation": "Dois anos equivalem a quatro semestres. M=1.600×1,05⁴=1.600×1,21550625=R$ 1.944,81.",
    "concept": "O expoente n é a quantidade de períodos de capitalização compatíveis com a taxa efetiva informada.",
    "trap": "Contar quatro semestres, em vez de usar dois anos como expoente com taxa semestral.",
    "examTip": "Escreva uma linha de tempo com os vencimentos da capitalização e conte os períodos antes de substituir na fórmula.",
    "newExample": "Uma taxa mensal de 1% durante 12 meses dá fator (1,01)¹²≈1,1268.",
    "challenge": "Qual fator de capitalização representa doze meses a 1% ao mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-003-04",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-003",
    "topic": "Juros compostos e capitalização",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um depósito hipotético de R$ 5.000 rende 2% AO TRIMESTRE em capitalização composta durante nove meses, sem aportes. Qual o total de juros ao término?",
    "options": [
      "R$ 612,08",
      "R$ 306,04",
      "R$ 300,00",
      "R$ 200,00"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Duplica os juros acumulados em três trimestres.",
      "Correta: Nove meses são três trimestres: juros=5.000×(1,02³−1)=5.000×0,061208=R$ 306,04.",
      "Incorreta: Usa taxa simples de 2% por três períodos: 6%.",
      "Incorreta: Conta somente dois trimestres ou usa taxa incorreta."
    ],
    "explanation": "Nove meses são três trimestres: juros=5.000×(1,02³−1)=5.000×0,061208=R$ 306,04.",
    "concept": "O expoente n é a quantidade de períodos de capitalização compatíveis com a taxa efetiva informada.",
    "trap": "O prazo trimestral é três períodos e a capitalização exige potência.",
    "examTip": "Escreva uma linha de tempo com os vencimentos da capitalização e conte os períodos antes de substituir na fórmula.",
    "newExample": "Se o período da taxa é trimestral, dois anos correspondem a oito capitalizações, não a duas.",
    "challenge": "Quantos períodos trimestrais existem em 18 meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-004-01",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-004",
    "topic": "Juros compostos e capitalização",
    "type": "ce",
    "difficulty": "media",
    "stem": "No regime composto, a taxa efetiva anual equivalente a 10% ao semestre, com dois semestres completos no ano, é de 21%.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: O fator anual é 1,10²=1,21, portanto a taxa efetiva anual é 1,21−1=21%, acima da soma simples de 20%.",
      "Incorreto: O fator anual é 1,10²=1,21, portanto a taxa efetiva anual é 1,21−1=21%, acima da soma simples de 20%."
    ],
    "explanation": "O fator anual é 1,10²=1,21, portanto a taxa efetiva anual é 1,21−1=21%, acima da soma simples de 20%.",
    "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
    "trap": "Soma de taxas é proporcional no simples, não equivale ao composto.",
    "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
    "newExample": "Taxa de 2% ao mês durante dois meses: fator 1,02²=1,0404; taxa bimestral equivalente 4,04%.",
    "challenge": "Qual seria a taxa anual equivalente a 5% ao semestre?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-004-02",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-004",
    "topic": "Juros compostos e capitalização",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma taxa efetiva composta de 5% ao mês corresponde, em dois meses completos, a qual taxa bimestral equivalente?",
    "options": [
      "10,25%",
      "10%",
      "5,25%",
      "11%"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O fator bimestral é 1,05²=1,1025; subtraia 1 e converta em porcentagem: 10,25%.",
      "Incorreta: Soma 5% duas vezes e ignora juros sobre juros.",
      "Incorreta: Acrescenta apenas 0,25 ponto percentual à taxa de um mês.",
      "Incorreta: Superestima o fator de dois períodos."
    ],
    "explanation": "O fator bimestral é 1,05²=1,1025; subtraia 1 e converta em porcentagem: 10,25%.",
    "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
    "trap": "O segundo mês incide também sobre os juros incorporados do primeiro.",
    "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
    "newExample": "Taxa composta de 10% por semestre gera taxa anual equivalente de 1,1²−1=21%.",
    "challenge": "Dois semestres consecutivos a 5% equivalem a qual taxa anual?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-004-03",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-004",
    "topic": "Juros compostos e capitalização",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe a taxa efetiva composta acumulada: 1. Dois meses de 1% ao mês; 2. Dois meses de 2% ao mês; 3. Dois semestres de 10% ao semestre. Valores: (a) 4,04%; (b) 21%; (c) 2,01%. Assinale a associação correta.",
    "options": [
      "1-a, 2-c, 3-b",
      "1-c, 2-b, 3-a",
      "1-b, 2-a, 3-c",
      "1-c, 2-a, 3-b"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Troca os rendimentos de 1% e 2% mensais.",
      "Incorreta: Atribui 21% a dois meses de 2%, o que não corresponde ao fator.",
      "Incorreta: Atribui 21% a dois meses de 1%, valor muito superior ao correto.",
      "Correta: 1: 1,01²−1=2,01% (c); 2: 1,02²−1=4,04% (a); 3: 1,10²−1=21% (b)."
    ],
    "explanation": "1: 1,01²−1=2,01% (c); 2: 1,02²−1=4,04% (a); 3: 1,10²−1=21% (b).",
    "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
    "trap": "Use a potência do fator, e não um valor decorado para qualquer período.",
    "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
    "newExample": "Uma taxa anual efetiva de 44% equivale a 20% por semestre, pois √1,44−1=0,20.",
    "challenge": "Qual taxa semestral equivale a uma taxa anual efetiva de 21%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-004-04",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-004",
    "topic": "Juros compostos e capitalização",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma operação hipotética tem taxa efetiva composta de 44% por ano. Qual é a taxa efetiva por semestre que produz exatamente o mesmo fator após dois semestres?",
    "options": [
      "44%",
      "18%",
      "20%",
      "22%"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Mantém a taxa anual sem converter a unidade temporal.",
      "Incorreta: Usa fator 1,18²=1,3924, que não equivale ao fator anual 1,44.",
      "Correta: Queremos (1+i_semestral)²=1,44. Raiz quadrada de 1,44 é 1,20, logo i=20% por semestre.",
      "Incorreta: Divide 44% por dois, o que é proporcional simples e não equivalente composto."
    ],
    "explanation": "Queremos (1+i_semestral)²=1,44. Raiz quadrada de 1,44 é 1,20, logo i=20% por semestre.",
    "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
    "trap": "Para reduzir período de taxa composta, extraia raiz do fator 1+i.",
    "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
    "newExample": "Duas taxas de 5% consecutivas geram 1,05²−1=10,25%, não uma soma de 10%.",
    "challenge": "Duas taxas sucessivas de 10% equivalem a qual aumento total?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-005-01",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-005",
    "topic": "Juros compostos e capitalização",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma compra hipotética com parcelas em datas distintas, a soma nominal das parcelas é sempre igual à soma de seus valores presentes, para qualquer taxa positiva.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: Para pagamentos em datas distintas, cada valor futuro é descontado pelo fator (1+i)^n correspondente à sua data; a soma nominal não faz esse ajuste.",
      "Correto: Para pagamentos em datas distintas, cada valor futuro é descontado pelo fator (1+i)^n correspondente à sua data; a soma nominal não faz esse ajuste."
    ],
    "explanation": "Para pagamentos em datas distintas, cada valor futuro é descontado pelo fator (1+i)^n correspondente à sua data; a soma nominal não faz esse ajuste.",
    "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
    "trap": "Misturar valores em datas diferentes como se todos estivessem na mesma data.",
    "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
    "newExample": "Uma dívida hipotética de R$ 1.000, com pagamento único em dois meses a 10% ao mês, teria montante composto M=1.000×1,10²=R$ 1.210.",
    "challenge": "Qual é o valor presente de R$ 121 a pagar em dois meses a 10% ao mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-005-02",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-005",
    "topic": "Juros compostos e capitalização",
    "type": "caso",
    "difficulty": "media",
    "stem": "Uma compra hipotética de R$ 2.000 é financiada para PAGAMENTO ÚNICO após dois meses, à taxa composta de 5% ao mês, sem tarifas. Qual o valor a pagar?",
    "options": [
      "R$ 2.315,25",
      "R$ 2.205,00",
      "R$ 2.200,00",
      "R$ 2.100,00"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Usa prazo maior que dois meses ou mistura taxas.",
      "Correta: M=2.000×1,05²=2.000×1,1025=R$ 2.205. Os juros acumulados são R$ 205.",
      "Incorreta: Aplica juros simples de 10% sobre o capital inicial.",
      "Incorreta: Conta somente um mês, à taxa de 5%."
    ],
    "explanation": "M=2.000×1,05²=2.000×1,1025=R$ 2.205. Os juros acumulados são R$ 205.",
    "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
    "trap": "Pagamento único no vencimento usa montante composto, não somatório de prestações mensais.",
    "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
    "newExample": "Dívida de R$ 800 com crescimento composto de 5% por dois períodos: valor de referência 800×1,05²=R$ 882.",
    "challenge": "Quanto seria o montante de R$ 800 a 5% em três períodos compostos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-005-03",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-005",
    "topic": "Juros compostos e capitalização",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma operação hipotética tem taxa composta de 10% por período. Analise: I. R$ 1.000 hoje equivalem a R$ 1.100 após um período. II. R$ 1.210 após dois períodos têm valor presente R$ 1.000. III. R$ 1.210 após dois períodos têm valor presente R$ 1.000 também a uma taxa de 5% por período. Assinale a alternativa correta.",
    "options": [
      "Somente I e II",
      "Somente II e III",
      "Somente I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: 1.000×1,10=1.100. II: 1.210/(1,10²)=1.000. III é falsa: com taxa de 5%, o valor presente seria 1.210/1,05²≈R$ 1.097,51.",
      "Incorreta: III é falsa porque a taxa usada na equivalência muda o fator de desconto.",
      "Incorreta: I é verdadeira e III é falsa; com 5% o valor presente não é R$ 1.000.",
      "Incorreta: III é falsa: R$ 1.000 a 5% por dois períodos chegaria a R$ 1.102,50."
    ],
    "explanation": "I: 1.000×1,10=1.100. II: 1.210/(1,10²)=1.000. III é falsa: com taxa de 5%, o valor presente seria 1.210/1,05²≈R$ 1.097,51.",
    "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
    "trap": "O valor presente depende da taxa: mudar de 10% para 5% muda a equivalência.",
    "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
    "newExample": "Em simulação de parcela única, R$ 1.000 descontados dois períodos a 10% têm VP≈R$ 826,45.",
    "challenge": "Por que não se pode dividir simplesmente R$ 1.000 por 1,20 para descontar dois períodos de 10%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-10-005-04",
    "moduleId": "MAT-10",
    "subtopicId": "MAT-10-005",
    "topic": "Juros compostos e capitalização",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um valor futuro único de R$ 2.662 vence em três meses. Considerando taxa composta hipotética de 10% AO MÊS, qual o valor presente matematicamente equivalente?",
    "options": [
      "R$ 2.100,00",
      "R$ 2.178,00",
      "R$ 2.420,00",
      "R$ 2.000,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O fator que levaria R$ 2.100 ao futuro seria diferente de 1,331.",
      "Incorreta: Desconta incorretamente uma porcentagem linear do futuro.",
      "Incorreta: Trata o pagamento como se estivesse apenas um mês à frente.",
      "Correta: C=2.662/(1,10³)=2.662/1,331=R$ 2.000. O valor presente é o capital que cresce até o futuro informado."
    ],
    "explanation": "C=2.662/(1,10³)=2.662/1,331=R$ 2.000. O valor presente é o capital que cresce até o futuro informado.",
    "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
    "trap": "Use exatamente três capitalizações mensais para voltar à data inicial.",
    "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
    "newExample": "Pagar R$ 300 hoje ou R$ 330 em um período a 10% tem o mesmo valor presente: 330/1,1=300.",
    "challenge": "Qual pagamento futuro em um período equivale a R$ 300 hoje, se a taxa for 20%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,

  {
    "id": "Q-MAT-11-001-01",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-001",
    "topic": "Valor presente e valor futuro",
    "type": "ce",
    "difficulty": "media",
    "stem": "No regime composto, o valor futuro de um capital C após n períodos de taxa i é C×(1+i)^n.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: A capitalização composta multiplica o capital inicial pelo fator (1+i) em cada período; após n períodos, o fator é (1+i)^n.",
      "Incorreto: A capitalização composta multiplica o capital inicial pelo fator (1+i) em cada período; após n períodos, o fator é (1+i)^n."
    ],
    "explanation": "A capitalização composta multiplica o capital inicial pelo fator (1+i) em cada período; após n períodos, o fator é (1+i)^n.",
    "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
    "trap": "Não confundir a expressão de juros simples C×(1+i×n) com o fator composto.",
    "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
    "newExample": "R$ 2.000 hoje, a uma taxa hipotética de 5% ao mês por dois meses, correspondem a VF=2.000×1,05²=R$ 2.205. De volta à data de hoje: VP=2.205/1,05²=R$ 2.000.",
    "challenge": "Qual é o VF de R$ 100 após dois períodos a 10% por período?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-001-02",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-001",
    "topic": "Valor presente e valor futuro",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma quantia de R$ 1.210 será recebida após dois meses. Com taxa composta de comparação de 10% ao mês, qual é seu valor presente?",
    "options": [
      "R$ 1.000,00",
      "R$ 968,00",
      "R$ 1.100,00",
      "R$ 1.331,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O valor presente é 1.210/(1,10²)=1.210/1,21=R$ 1.000. A data-base precede os dois períodos.",
      "Incorreta: Subtrai 20% do valor futuro, em vez de dividir pelo fator 1,21.",
      "Incorreta: Divide o valor futuro pelo fator de apenas um mês.",
      "Incorreta: Leva o pagamento para o futuro, multiplicando por 1,10."
    ],
    "explanation": "O valor presente é 1.210/(1,10²)=1.210/1,21=R$ 1.000. A data-base precede os dois períodos.",
    "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
    "trap": "Para voltar à data presente, divida pelo fator acumulado.",
    "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
    "newExample": "R$ 500 hoje a 2% por um mês equivalem a R$ 510 futuros; VP=510/1,02=500.",
    "challenge": "Se R$ 500 hoje geram R$ 510 em um mês, qual taxa foi aplicada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-001-03",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-001",
    "topic": "Valor presente e valor futuro",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: Para trazer R$ 2.420 de daqui a dois períodos para hoje, à taxa composta de 10% por período, usamos ____ e obtemos ____.",
    "options": [
      "divisão por 1,10; R$ 2.200",
      "divisão por 1,21; R$ 2.000",
      "multiplicação por 1,21; R$ 2.928,20",
      "subtração de 20%; R$ 1.936"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Conta somente um período quando são dois.",
      "Correta: O fator de dois períodos é 1,10²=1,21. Trazer ao presente exige dividir 2.420 por 1,21, resultando em R$ 2.000.",
      "Incorreta: Multiplica para a data futura, operação inversa à solicitada.",
      "Incorreta: Aplica redução percentual linear à quantia futura, não o desconto composto."
    ],
    "explanation": "O fator de dois períodos é 1,10²=1,21. Trazer ao presente exige dividir 2.420 por 1,21, resultando em R$ 2.000.",
    "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
    "trap": "Valor presente não é desconto percentual aplicado diretamente ao valor futuro.",
    "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
    "newExample": "R$ 729 em três períodos a 10% correspondem hoje a 729/1,1³≈R$ 547,71.",
    "challenge": "Qual o valor presente de R$ 1.331 em três períodos a 10%?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-001-04",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-001",
    "topic": "Valor presente e valor futuro",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma organização possui R$ 4.000 para um compromisso daqui a dois anos. A comparação matemática considera capitalização composta de 5% ao ano. Qual é o valor futuro equivalente, sem outros fluxos?",
    "options": [
      "R$ 4.200,00",
      "R$ 4.630,50",
      "R$ 4.410,00",
      "R$ 4.400,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Conta apenas o primeiro ano da equivalência.",
      "Incorreta: Aplica um terceiro período à taxa indicada.",
      "Correta: O fator composto é 1,05²=1,1025. Multiplicando 4.000×1,1025, obtemos R$ 4.410 de valor futuro.",
      "Incorreta: Usa juros simples de 10% em vez de capitalização composta."
    ],
    "explanation": "O fator composto é 1,05²=1,1025. Multiplicando 4.000×1,1025, obtemos R$ 4.410 de valor futuro.",
    "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
    "trap": "Fator composto de dois anos é 1,1025, não 1,10.",
    "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
    "newExample": "R$ 1.000 hoje a 10% por dois períodos resultam em R$ 1.210 futuros, pela capitalização composta.",
    "challenge": "Qual seria o valor futuro de R$ 1.000 a 10% em três períodos compostos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-002-01",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-002",
    "topic": "Fluxo de caixa: entradas, saídas e saldos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se entradas de caixa totalizam R$ 500, saídas R$ 650 e o saldo inicial é R$ 300, o saldo final será negativo em R$ 150.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: O fluxo líquido do período é 500−650=−150, mas o saldo final inclui 300 iniciais e será 300−150=R$ 150 positivo.",
      "Correto: O fluxo líquido do período é 500−650=−150, mas o saldo final inclui 300 iniciais e será 300−150=R$ 150 positivo."
    ],
    "explanation": "O fluxo líquido do período é 500−650=−150, mas o saldo final inclui 300 iniciais e será 300−150=R$ 150 positivo.",
    "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
    "trap": "Não confunda o fluxo líquido negativo com o saldo final de caixa.",
    "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
    "newExample": "Uma repartição inicia com R$ 1.200, recebe R$ 750 e paga R$ 430 e R$ 220. O fluxo líquido é 750−430−220=R$ 100; o saldo final é 1.200+100=R$ 1.300.",
    "challenge": "Qual seria o saldo final se o saldo inicial fosse zero?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-002-02",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-002",
    "topic": "Fluxo de caixa: entradas, saídas e saldos",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Julgue as afirmações: I. Uma saída de caixa reduz o saldo. II. Fluxo líquido de +R$ 200 significa necessariamente saldo final de R$ 200. III. Saldo final = saldo inicial + entradas − saídas. Qual a sequência?",
    "options": [
      "V, F, F",
      "V, F, V",
      "V, V, V",
      "F, F, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III é verdadeira e integra o saldo inicial à movimentação.",
      "Correta: I é verdadeira: pagamentos reduzem caixa. II é falsa: o saldo final depende do saldo inicial. III é a equação básica de apuração.",
      "Incorreta: A II é falsa porque ignora o saldo que já existia.",
      "Incorreta: I é verdadeira, pois uma saída tem sinal negativo."
    ],
    "explanation": "I é verdadeira: pagamentos reduzem caixa. II é falsa: o saldo final depende do saldo inicial. III é a equação básica de apuração.",
    "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
    "trap": "Fluxo do período e saldo acumulado são métricas diferentes.",
    "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
    "newExample": "Saldo inicial R$ 300, receitas R$ 900 e despesas R$ 650: saldo final=300+900−650=R$ 550.",
    "challenge": "No primeiro fluxo, se as despesas aumentarem em R$ 50, qual será o saldo final?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-002-03",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-002",
    "topic": "Fluxo de caixa: entradas, saídas e saldos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma conta inicia com R$ 1.000; registra entrada de R$ 350 e pagamentos de R$ 120 e R$ 280 no mesmo período. Qual é o saldo final?",
    "options": [
      "R$ 1.050,00",
      "R$ 1.750,00",
      "R$ 950,00",
      "R$ 50,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Inverte o sinal do fluxo líquido negativo.",
      "Incorreta: Soma os pagamentos como entradas.",
      "Correta: Fluxo líquido=350−120−280=−50. Saldo final=1.000−50=R$ 950.",
      "Incorreta: É o módulo do fluxo líquido; esquece os R$ 1.000 iniciais."
    ],
    "explanation": "Fluxo líquido=350−120−280=−50. Saldo final=1.000−50=R$ 950. A regra utilizada é: Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
    "trap": "Monte entradas e saídas com sinais antes de somar ao saldo inicial.",
    "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
    "newExample": "Entraram R$ 1.200 e saíram R$ 900 no mês; o fluxo líquido foi positivo em R$ 300.",
    "challenge": "Se o fluxo líquido de R$ 300 for seguido de saída de R$ 180, qual o novo fluxo acumulado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-002-04",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-002",
    "topic": "Fluxo de caixa: entradas, saídas e saldos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um caixa municipal inicia a semana com R$ 1.800, recebe R$ 1.200, paga R$ 650 e depois R$ 470. Quanto restará ao final da semana, sem outros lançamentos?",
    "options": [
      "R$ 80,00",
      "R$ 1.280,00",
      "R$ 2.920,00",
      "R$ 1.880,00"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: É apenas a movimentação líquida semanal, não o saldo acumulado.",
      "Incorreta: Subtrai indevidamente uma parte da entrada do período.",
      "Incorreta: Soma os pagamentos em vez de reduzi-los.",
      "Correta: O fluxo da semana é 1.200−650−470=+R$ 80. Somando o saldo inicial, 1.800+80=R$ 1.880."
    ],
    "explanation": "O fluxo da semana é 1.200−650−470=+R$ 80. Somando o saldo inicial, 1.800+80=R$ 1.880.",
    "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
    "trap": "Inclua o saldo inicial apenas uma vez na apuração final.",
    "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
    "newExample": "Um pagamento de R$ 180 e outro de R$ 120 representam juntos R$ 300 de saída, não duas entradas.",
    "challenge": "Se o saldo inicial for R$ 500 e saírem R$ 180 e R$ 120, qual será o saldo final sem novas receitas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-003-01",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-003",
    "topic": "Comparação de pagamentos à vista e parcelados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para comparar prestações vencendo em datas diferentes, a uma taxa de referência positiva, basta somar os valores nominais sem levar em conta as datas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: Pagamentos de datas distintas devem ser trazidos a uma data comum pela taxa e pelo regime fornecidos; a soma nominal pode distorcer a comparação.",
      "Correto: Pagamentos de datas distintas devem ser trazidos a uma data comum pela taxa e pelo regime fornecidos; a soma nominal pode distorcer a comparação."
    ],
    "explanation": "Pagamentos de datas distintas devem ser trazidos a uma data comum pela taxa e pelo regime fornecidos; a soma nominal pode distorcer a comparação.",
    "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
    "trap": "Não compare apenas soma nominal de parcelas com preço à vista.",
    "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
    "newExample": "Compare R$ 300 hoje com R$ 165 no fim de cada um dos próximos dois meses, a 10% ao mês: VP das parcelas=165/1,10+165/1,10²=150+136,36≈R$ 286,36.",
    "challenge": "A 10% ao mês, qual o valor presente de R$ 110 pagos ao fim de um mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-003-02",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-003",
    "topic": "Comparação de pagamentos à vista e parcelados",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um item custa R$ 200 à vista ou duas parcelas: R$ 110 no fim do primeiro mês e R$ 121 no fim do segundo. A taxa composta de comparação é 10% ao mês. Qual o VP do parcelamento?",
    "options": [
      "R$ 210,00",
      "R$ 190,00",
      "R$ 200,00",
      "R$ 231,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Desconta incorretamente somente uma das parcelas.",
      "Incorreta: Desconta com taxa ou número de períodos incompatíveis.",
      "Correta: VP=110/1,10+121/1,10²=100+100=R$ 200, exatamente igual ao preço à vista na taxa informada.",
      "Incorreta: É a soma nominal futura, não o valor presente."
    ],
    "explanation": "VP=110/1,10+121/1,10²=100+100=R$ 200, exatamente igual ao preço à vista na taxa informada.",
    "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
    "trap": "A segunda parcela exige dois períodos de desconto.",
    "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
    "newExample": "À vista R$ 500 ou R$ 550 em um mês: a 10% no período, 550/1,1=R$ 500, equivalência financeira.",
    "challenge": "Com taxa de 10%, qual o valor presente de R$ 660 a pagar em um mês?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-003-03",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-003",
    "topic": "Comparação de pagamentos à vista e parcelados",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Há três planos hipotéticos para o mesmo serviço, com taxa composta de 10% ao mês. I. R$ 110 após um mês equivalem a R$ 100 hoje. II. R$ 121 após dois meses equivalem a R$ 100 hoje. III. Duas parcelas nessas datas têm VP de R$ 231. Quais afirmações são verdadeiras?",
    "options": [
      "Somente I e III",
      "Somente II e III",
      "I, II e III",
      "Somente I e II"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III é falsa porque trata o total nominal como valor presente.",
      "Incorreta: I é verdadeira: 110/1,10=100, e III é falsa.",
      "Incorreta: III é falsa; a data-base exige dois fatores distintos.",
      "Correta: I e II são verdadeiras pelo desconto 110/1,1 e 121/1,1². III é falsa: R$ 231 é soma nominal, e VP das duas parcelas é R$ 200."
    ],
    "explanation": "I e II são verdadeiras pelo desconto 110/1,1 e 121/1,1². III é falsa: R$ 231 é soma nominal, e VP das duas parcelas é R$ 200.",
    "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
    "trap": "Não some valores de vencimentos distintos sem convertê-los para a mesma data.",
    "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
    "newExample": "Duas parcelas de R$ 121 no fim de meses sucessivos, a 10%, têm VP=121/1,1+121/1,1²=R$ 210.",
    "challenge": "Qual das duas parcelas de R$ 121 tem maior valor presente e por quê?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-003-04",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-003",
    "topic": "Comparação de pagamentos à vista e parcelados",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma compra hipotética custa R$ 300 à vista ou duas parcelas de R$ 165, vencendo ao fim do primeiro e do segundo mês. A taxa de comparação é 10% ao mês, composta. Qual o VP aproximado do parcelamento?",
    "options": [
      "R$ 286,36",
      "R$ 330,00",
      "R$ 300,00",
      "R$ 272,73"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A primeira parcela tem VP=165/1,10=150; a segunda, 165/1,21≈136,36. A soma é aproximadamente R$ 286,36.",
      "Incorreta: Soma nominal das parcelas, ignorando as datas.",
      "Incorreta: Confunde o valor à vista com o VP calculado do parcelamento.",
      "Incorreta: Desconta indevidamente as duas parcelas por dois períodos."
    ],
    "explanation": "A primeira parcela tem VP=165/1,10=150; a segunda, 165/1,21≈136,36. A soma é aproximadamente R$ 286,36.",
    "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
    "trap": "Parcelas iguais com vencimentos diferentes têm valores presentes diferentes.",
    "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
    "newExample": "Três parcelas de R$ 100 sem juros nominais somam R$ 300, mas seu valor presente a taxa positiva será menor que R$ 300.",
    "challenge": "A uma taxa positiva, o valor presente de três pagamentos futuros de R$ 100 é maior ou menor que R$ 300?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-004-01",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-004",
    "topic": "Taxa interna de retorno (TIR): interpretação básica",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um fluxo convencional de R$ 100 pagos hoje e R$ 110 recebidos após um período, a TIR do único período é 10%.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: A equação do VPL nulo é −100+110/(1+r)=0. Isso implica 1+r=1,10 e r=10% por período.",
      "Incorreto: A equação do VPL nulo é −100+110/(1+r)=0. Isso implica 1+r=1,10 e r=10% por período."
    ],
    "explanation": "A equação do VPL nulo é −100+110/(1+r)=0. Isso implica 1+r=1,10 e r=10% por período.",
    "concept": "TIR é a taxa r que satisfaz VPL(r)=0; para saída C hoje e entrada F em um período: −C+F/(1+r)=0.",
    "trap": "A taxa de 10% é por período; a TIR não informa diretamente o lucro monetário.",
    "examTip": "Para fluxo simples, escreva o VPL com os sinais e datas. Verifique qual período corresponde à TIR e se o fluxo é convencional.",
    "newExample": "Em um fluxo de −R$ 200 hoje e +R$ 242 após dois anos, resolva 200=242/(1+r)². Portanto (1+r)²=1,21 e, considerando taxa maior que −100%, r=10% ao ano.",
    "challenge": "Qual seria a TIR se o recebimento futuro fosse R$ 120?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-004-02",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-004",
    "topic": "Taxa interna de retorno (TIR): interpretação básica",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma taxa interna de retorno (TIR) é, por definição, a taxa que torna o ____ do fluxo igual a ____.",
    "options": [
      "fluxo nominal total; valor inicial",
      "saldo final de caixa; taxa de inflação",
      "lucro acumulado; valor futuro",
      "valor presente líquido (VPL); zero"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A soma nominal não considera a passagem do tempo nem as taxas.",
      "Incorreta: O saldo final nominal não é o critério matemático de TIR.",
      "Incorreta: Lucro e valor futuro não são objetos que a TIR iguala por definição.",
      "Correta: Por definição, calcula-se a taxa r que satisfaz VPL(r)=soma dos valores presentes das entradas e saídas=0."
    ],
    "explanation": "Por definição, calcula-se a taxa r que satisfaz VPL(r)=soma dos valores presentes das entradas e saídas=0.",
    "concept": "TIR é a taxa r que satisfaz VPL(r)=0; para saída C hoje e entrada F em um período: −C+F/(1+r)=0.",
    "trap": "TIR não é a taxa de inflação nem o resultado de somar fluxos.",
    "examTip": "Para fluxo simples, escreva o VPL com os sinais e datas. Verifique qual período corresponde à TIR e se o fluxo é convencional.",
    "newExample": "Investimento de R$ 100 hoje e recebimento único de R$ 110 em um ano: TIR=10%, pois 110/(1+0,10)=100.",
    "challenge": "Se o investimento inicial fosse R$ 200 e o retorno em um ano R$ 220, qual seria a TIR?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-004-03",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-004",
    "topic": "Taxa interna de retorno (TIR): interpretação básica",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um fluxo simples tem saída de R$ 500 hoje e uma única entrada de R$ 605 após dois períodos. Qual a TIR por período, considerando taxa maior que −100%?",
    "options": [
      "10%",
      "21%",
      "5%",
      "20%"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A equação −500+605/(1+r)²=0 implica (1+r)²=605/500=1,21; logo 1+r=1,10 e r=10%.",
      "Incorreta: É a taxa total acumulada de dois períodos, e não a TIR por período.",
      "Incorreta: Não recompõe o fator 1,21 em dois períodos.",
      "Incorreta: Uma taxa de 20% por período produziria fator 1,44, excessivo."
    ],
    "explanation": "A equação −500+605/(1+r)²=0 implica (1+r)²=605/500=1,21; logo 1+r=1,10 e r=10%.",
    "concept": "TIR é a taxa r que satisfaz VPL(r)=0; para saída C hoje e entrada F em um período: −C+F/(1+r)=0.",
    "trap": "Para dois períodos, tire a raiz quadrada do fator acumulado.",
    "examTip": "Para fluxo simples, escreva o VPL com os sinais e datas. Verifique qual período corresponde à TIR e se o fluxo é convencional.",
    "newExample": "Investimento de R$ 500 e retorno único de R$ 605 em dois anos: (1+r)²=605/500=1,21, logo r=10% ao ano.",
    "challenge": "Se o desembolso fosse R$ 1.000 e retorno R$ 1.210 em dois anos, qual seria a taxa anual equivalente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-004-04",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-004",
    "topic": "Taxa interna de retorno (TIR): interpretação básica",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. A TIR zera o VPL do fluxo. II. Em qualquer fluxo, a TIR é sempre única. III. Uma saída de R$ 400 hoje seguida de entrada de R$ 440 após um período tem TIR de 10%. Qual sequência?",
    "options": [
      "V, F, F",
      "V, F, V",
      "V, V, V",
      "F, F, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III é correta porque 440/400−1=10%.",
      "Correta: I é verdadeira pela definição. II é falsa: fluxos não convencionais podem ter múltiplas TIR. III é verdadeira: 440/400−1=0,10.",
      "Incorreta: A II é falsa: a TIR nem sempre é única em fluxos complexos.",
      "Incorreta: A definição I é correta, não falsa."
    ],
    "explanation": "I é verdadeira pela definição. II é falsa: fluxos não convencionais podem ter múltiplas TIR. III é verdadeira: 440/400−1=0,10.",
    "concept": "TIR é a taxa r que satisfaz VPL(r)=0; para saída C hoje e entrada F em um período: −C+F/(1+r)=0.",
    "trap": "A unicidade da TIR não vale para todo fluxo imaginável.",
    "examTip": "Para fluxo simples, escreva o VPL com os sinais e datas. Verifique qual período corresponde à TIR e se o fluxo é convencional.",
    "newExample": "Um fluxo de −R$ 200 agora e +R$ 180 após um ano tem TIR=−10%, não positiva, pois 180/200=0,9.",
    "challenge": "Se o retorno após um ano fosse R$ 190 para investimento de R$ 200, qual seria a TIR?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-005-01",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-005",
    "topic": "Custos e orçamento em problemas administrativos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Com custo fixo de R$ 500 e custo variável de R$ 8 por unidade, o custo total de 20 unidades é R$ 660.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: CT=CF+CVu×q=500+8×20=R$ 660. O custo fixo é somado apenas uma vez à parcela variável.",
      "Incorreto: CT=CF+CVu×q=500+8×20=R$ 660. O custo fixo é somado apenas uma vez à parcela variável."
    ],
    "explanation": "CT=CF+CVu×q=500+8×20=R$ 660. O custo fixo é somado apenas uma vez à parcela variável.",
    "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
    "trap": "Não multiplique também o custo fixo pelo número de unidades.",
    "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
    "newExample": "Um projeto prevê R$ 1.500 fixos, mais R$ 20 por pacote entregue. Para 30 pacotes, o custo é 1.500+20×30=R$ 2.100; se o teto é R$ 2.400, restam R$ 300.",
    "challenge": "Quanto custa acrescentar mais cinco unidades, mantendo a estrutura de custos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-005-02",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-005",
    "topic": "Custos e orçamento em problemas administrativos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um serviço tem custo fixo de R$ 600 e custo variável de R$ 15 por atendimento. Qual o custo total de 20 atendimentos?",
    "options": [
      "R$ 900,00",
      "R$ 300,00",
      "R$ 12.300,00",
      "R$ 620,00"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Custo variável total=15×20=R$ 300. Somando o custo fixo uma vez, CT=600+300=R$ 900.",
      "Incorreta: Esquece os R$ 600 fixos da operação.",
      "Incorreta: Multiplica indevidamente a soma dos dois custos pelo total de atendimentos.",
      "Incorreta: Adiciona apenas 20 ao fixo, ignorando o custo unitário."
    ],
    "explanation": "Custo variável total=15×20=R$ 300. Somando o custo fixo uma vez, CT=600+300=R$ 900.",
    "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
    "trap": "Custo unitário deve multiplicar a quantidade, mas custo fixo não.",
    "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
    "newExample": "Custo fixo R$ 900 e variável R$ 15 por item: produzir 20 itens custa 900+15×20=R$ 1.200.",
    "challenge": "Se o custo variável passar a R$ 20 por item, quanto custará produzir 20 itens com custo fixo R$ 900?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-005-03",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-005",
    "topic": "Custos e orçamento em problemas administrativos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. Custo fixo; 2. Custo variável total; 3. Saldo orçamentário. Valores: (a) Teto de despesas menos gastos previstos; (b) Gasto que se mantém no intervalo independentemente da quantidade; (c) Custo variável por unidade multiplicado pela quantidade. Qual associação?",
    "options": [
      "1-a, 2-c, 3-b",
      "1-b, 2-c, 3-a",
      "1-c, 2-b, 3-a",
      "1-b, 2-a, 3-c"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Trata saldo de orçamento como custo fixo.",
      "Correta: Custo fixo corresponde a b; custo variável total a c; saldo restante do orçamento a a.",
      "Incorreta: Troca as definições de custos fixos e variáveis.",
      "Incorreta: Troca a fórmula do saldo com a do custo variável."
    ],
    "explanation": "Custo fixo corresponde a b; custo variável total a c; saldo restante do orçamento a a.",
    "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
    "trap": "Não confundir custo total e saldo restante da verba.",
    "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
    "newExample": "Orçamento de R$ 2.500 com gastos previstos de R$ 1.700 e R$ 450 deixa reserva de R$ 350.",
    "challenge": "Se dos R$ 2.500 planejados surgir outra despesa de R$ 100, quanto restará de reserva?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-11-005-04",
    "moduleId": "MAT-11",
    "subtopicId": "MAT-11-005",
    "topic": "Custos e orçamento em problemas administrativos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um setor possui orçamento de R$ 2.400 para um serviço, com custo fixo de R$ 1.500 e custo variável de R$ 20 por pacote. Se produzir 30 pacotes, quanto do orçamento ficará disponível?",
    "options": [
      "R$ 900,00",
      "R$ 2.100,00",
      "R$ 300,00",
      "R$ 600,00"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Subtrai só o custo fixo, esquecendo os pacotes.",
      "Incorreta: É o custo total previsto, não o saldo do orçamento.",
      "Correta: CT=1.500+20×30=R$ 2.100. Saldo do orçamento=2.400−2.100=R$ 300.",
      "Incorreta: É apenas o custo variável total, não o saldo restante."
    ],
    "explanation": "CT=1.500+20×30=R$ 2.100. Saldo do orçamento=2.400−2.100=R$ 300.",
    "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
    "trap": "O problema pede saldo disponível, não despesa total.",
    "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
    "newExample": "Uma meta de 100 unidades a R$ 12 cada custa R$ 1.200; a verba de R$ 1.500 permite comprar até 125 unidades.",
    "challenge": "A R$ 12 por unidade, quantas unidades podem ser adquiridas com R$ 720?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-001-01",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão “o dobro de um número x, acrescido de cinco” pode ser escrita como 2x+5.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: Primeiro obtenha o dobro do número, 2x; em seguida acrescente cinco unidades, chegando a 2x+5.",
      "Incorreto: Primeiro obtenha o dobro do número, 2x; em seguida acrescente cinco unidades, chegando a 2x+5."
    ],
    "explanation": "Primeiro obtenha o dobro do número, 2x; em seguida acrescente cinco unidades, chegando a 2x+5.",
    "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
    "trap": "A expressão 2(x+5) significa dobrar também o acréscimo de cinco.",
    "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
    "newExample": "Se um almoxarifado possui 8 pacotes com x canetas cada e mais 6 canetas avulsas, a quantidade é 8x+6. Para x=12, o total é 102 canetas.",
    "challenge": "Qual é o valor de 2x+5 quando x=4?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-001-02",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma caixa contém x lápis. Há três caixas idênticas e mais 7 lápis avulsos. Qual expressão representa o total?",
    "options": [
      "3(x+7)",
      "x+21",
      "7x+3",
      "3x+7"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Multiplica também os sete lápis avulsos por três indevidamente.",
      "Incorreta: Confunde quantidade de caixas com valor a somar após x.",
      "Incorreta: Troca os papéis dos coeficientes e das parcelas.",
      "Correta: Três caixas com x lápis cada geram 3x unidades; os 7 avulsos entram como soma: 3x+7."
    ],
    "explanation": "Três caixas com x lápis cada geram 3x unidades; os 7 avulsos entram como soma: 3x+7.",
    "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
    "trap": "Identifique quais quantidades se repetem e quais são acrescentadas uma única vez.",
    "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
    "newExample": "Se x é o número de caixas, e cada caixa tem 6 livros, há 6x livros no total.",
    "challenge": "Se há x caixas com 6 livros cada e mais três livros avulsos, qual expressão representa o total?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-001-03",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Se x é o preço de um caderno, o custo de quatro cadernos e duas canetas de R$ 3 cada é ____. Para x=R$ 7, o valor total é ____.",
    "options": [
      "4x+6; R$ 34",
      "4(x+6); R$ 52",
      "x+12; R$ 19",
      "4x+3; R$ 31"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Quatro cadernos custam 4x; duas canetas custam 2×3=R$ 6. Logo 4x+6 e, para x=7, 28+6=R$ 34.",
      "Incorreta: Multiplica todo o gasto com canetas por quatro indevidamente.",
      "Incorreta: Não multiplica o preço do caderno pela quantidade de quatro.",
      "Incorreta: Conta apenas uma caneta, quando foram compradas duas."
    ],
    "explanation": "Quatro cadernos custam 4x; duas canetas custam 2×3=R$ 6. Logo 4x+6 e, para x=7, 28+6=R$ 34.",
    "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
    "trap": "A quantidade multiplica o preço correspondente, não o total de itens diferentes.",
    "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
    "newExample": "Se a idade atual é a, daqui a três anos será a+3; três anos atrás era a−3.",
    "challenge": "Se a pessoa tem a anos, qual será sua idade daqui a dez anos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-001-04",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um depósito guarda 5 caixas com a mesma quantidade x de envelopes e mais 12 envelopes soltos. Depois de distribuir 17 envelopes, quantos restam, em função de x?",
    "options": [
      "5(x−5)",
      "5x−5",
      "5x+29",
      "5x−17"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Multiplica por cinco a redução de cinco, distorcendo a quantidade inicial.",
      "Correta: Quantidade inicial=5x+12. Após distribuir 17, o restante é 5x+12−17=5x−5.",
      "Incorreta: Soma indevidamente os 17 envelopes distribuídos aos do depósito.",
      "Incorreta: Desconsidera os 12 envelopes soltos que existiam inicialmente."
    ],
    "explanation": "Quantidade inicial=5x+12. Após distribuir 17, o restante é 5x+12−17=5x−5.",
    "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
    "trap": "Some os envelopes soltos antes de subtrair o que foi distribuído.",
    "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
    "newExample": "Uma tarifa fixa de R$ 12 mais R$ 4 por uso gera a expressão C(n)=12+4n.",
    "challenge": "Na tarifa C(n)=12+4n, quanto se paga por 6 utilizações?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-002-01",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "ce",
    "difficulty": "media",
    "stem": "Os termos 3x e 4x são semelhantes e podem ser somados resultando em 7x.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correto: Ambos possuem a mesma parte literal x com expoente 1; os coeficientes 3 e 4 somam 7, resultando em 7x.",
      "Incorreto: Ambos possuem a mesma parte literal x com expoente 1; os coeficientes 3 e 4 somam 7, resultando em 7x."
    ],
    "explanation": "Ambos possuem a mesma parte literal x com expoente 1; os coeficientes 3 e 4 somam 7, resultando em 7x.",
    "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
    "trap": "A soma de coeficientes só funciona se as partes literais e os expoentes coincidirem.",
    "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
    "newExample": "Simplifique 8x−3+2x+7−5x: coeficientes 8+2−5=5 e constantes −3+7=4. Resultado: 5x+4.",
    "challenge": "Dê dois exemplos de termos semelhantes a −5x².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-002-02",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual a forma reduzida da expressão 8x−3+2x+7−5x?",
    "options": [
      "5x+4",
      "5x−10",
      "15x+4",
      "5x+10"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Agrupe coeficientes de x: 8+2−5=5. Agrupe constantes: −3+7=4. Resultado 5x+4.",
      "Incorreta: Subtrai constantes incorretamente ou troca seus sinais.",
      "Incorreta: Soma todos os coeficientes ignorando o termo −5x.",
      "Incorreta: Calcula constantes como se ambas fossem positivas."
    ],
    "explanation": "Agrupe coeficientes de x: 8+2−5=5. Agrupe constantes: −3+7=4. Resultado 5x+4.",
    "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
    "trap": "Conserve os sinais próprios de cada termo durante a redução.",
    "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
    "newExample": "Somando 7x−3x+5, obtemos 4x+5; a constante não é somada aos coeficientes de x.",
    "challenge": "Simplifique 6x−2x+9.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-002-03",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 2a+5a=7a. II. 4x²−x²=3x². III. 3x+2x²=5x³. Qual sequência?",
    "options": [
      "V, V, V",
      "V, V, F",
      "V, F, V",
      "F, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III é falsa: a soma não gera x³.",
      "Correta: I e II apenas somam coeficientes de termos semelhantes. III é falsa porque x e x² não são semelhantes e seus expoentes não se somam na adição.",
      "Incorreta: II é verdadeira e III é falsa; não há multiplicação.",
      "Incorreta: I é verdadeira, pois ambos os termos têm a mesma variável a."
    ],
    "explanation": "I e II apenas somam coeficientes de termos semelhantes. III é falsa porque x e x² não são semelhantes e seus expoentes não se somam na adição.",
    "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
    "trap": "Expoentes somam em multiplicação de potências de mesma base, não em soma de termos.",
    "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
    "newExample": "Em 2a+3b−a+4b, reduza somente semelhantes: a+7b.",
    "challenge": "Em 4a+5b−a−2b, qual resultado após reduzir termos semelhantes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-002-04",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma fórmula de estoque usa a expressão 3x²+5x−2x²+7−3x+1. Qual é sua forma reduzida?",
    "options": [
      "x²+2x+6",
      "5x²+8x+8",
      "x²+2x+8",
      "x²+8x+8"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Ignora uma unidade na soma das constantes.",
      "Incorreta: Ignora a subtração de 2x² no agrupamento.",
      "Correta: Termos quadráticos: 3x²−2x²=x²; lineares: 5x−3x=2x; constantes: 7+1=8.",
      "Incorreta: Soma coeficientes lineares sem considerar o sinal negativo."
    ],
    "explanation": "Termos quadráticos: 3x²−2x²=x²; lineares: 5x−3x=2x; constantes: 7+1=8.",
    "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
    "trap": "Trate x², x e constantes como três grupos distintos.",
    "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
    "newExample": "5x²+2x−3x²+7x=2x²+9x; x² e x não são semelhantes.",
    "challenge": "Simplifique 8x²−3x²+4x−x.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-003-01",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão −2(3x−4) é equivalente a −6x−8.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: A distributiva correta produz −2×3x=−6x e −2×(−4)=+8; portanto o resultado é −6x+8.",
      "Correto: A distributiva correta produz −2×3x=−6x e −2×(−4)=+8; portanto o resultado é −6x+8."
    ],
    "explanation": "A distributiva correta produz −2×3x=−6x e −2×(−4)=+8; portanto o resultado é −6x+8.",
    "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
    "trap": "Produto de dois fatores negativos é positivo; atenção ao segundo termo.",
    "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
    "newExample": "Fatore 15x²−10x: os coeficientes têm MDC 5 e ambos os termos têm x; logo 15x²−10x=5x(3x−2).",
    "challenge": "Expanda −3(2x−5).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-003-02",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual a forma expandida de −3(2x−4)+x?",
    "options": [
      "−6x+12",
      "−5x+12",
      "−7x−12",
      "−5x−12"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Esquece o +x após expandir o parêntese.",
      "Correta: Distribua −3: −6x+12; ao somar x, obtemos −5x+12.",
      "Incorreta: Erra o sinal da constante e subtrai x indevidamente.",
      "Incorreta: Acerta o coeficiente, mas erra o sinal do produto −3×−4."
    ],
    "explanation": "Distribua −3: −6x+12; ao somar x, obtemos −5x+12. A regra utilizada é: a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
    "trap": "Distribua o sinal negativo para todos os termos antes de reduzir.",
    "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
    "newExample": "Desenvolver 4(2x−3) resulta em 8x−12.",
    "challenge": "Desenvolva 6(3x+1) usando a distributiva.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-003-03",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe a expressão à forma equivalente: 1. 6x+9; 2. 8x²−12x; 3. 2(3x−5). Valores: (a) 6x−10; (b) 3(2x+3); (c) 4x(2x−3). Qual associação?",
    "options": [
      "1-b, 2-a, 3-c",
      "1-a, 2-c, 3-b",
      "1-b, 2-c, 3-a",
      "1-c, 2-b, 3-a"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Troca o resultado da distributiva com o fator comum da segunda expressão.",
      "Incorreta: A primeira expressão não é 6x−10 e a terceira não é 3(2x+3).",
      "Correta: 6x+9=3(2x+3); 8x²−12x=4x(2x−3); 2(3x−5)=6x−10, portanto 1-b,2-c,3-a.",
      "Incorreta: A fatoração de 6x+9 não contém o fator x de 8x²−12x."
    ],
    "explanation": "6x+9=3(2x+3); 8x²−12x=4x(2x−3); 2(3x−5)=6x−10, portanto 1-b,2-c,3-a.",
    "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
    "trap": "Expanda cada fatoração para confirmar a equivalência.",
    "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
    "newExample": "Em 12y+18, colocar 6 em evidência produz 6(2y+3).",
    "challenge": "Fatore 18a+12 colocando o maior fator numérico em evidência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-003-04",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete, evidenciando o maior fator comum inteiro e literal: 12x²−18x = ____; após expandir a fatoração, recupera-se ____.",
    "options": [
      "6(2x−3); 12x−18",
      "3x(4x−6); 12x²−18x",
      "6x(2x+3); 12x²+18x",
      "6x(2x−3); 12x²−18x"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Esquece o fator x comum aos dois termos.",
      "Incorreta: É uma fatoração válida, mas não evidencia o máximo fator comum solicitado pelo padrão do módulo.",
      "Incorreta: Troca o sinal da parcela negativa e produz polinômio diferente.",
      "Correta: O máximo fator comum é 6x, portanto 12x²−18x=6x(2x−3). A distributiva recupera os dois termos originais."
    ],
    "explanation": "O máximo fator comum é 6x, portanto 12x²−18x=6x(2x−3). A distributiva recupera os dois termos originais.",
    "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
    "trap": "Procure simultaneamente o MDC dos coeficientes e a menor potência comum da variável.",
    "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
    "newExample": "Fatore x²+5x: ambos os termos contêm x, logo x(x+5).",
    "challenge": "Qual é a fatoração de 4y²+8y com fator comum máximo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-004-01",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para qualquer número real x, a igualdade (x+4)²=x²+16 é verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: O quadrado de binômio possui termo misto 2×x×4=8x; a expansão correta é x²+8x+16.",
      "Correto: O quadrado de binômio possui termo misto 2×x×4=8x; a expansão correta é x²+8x+16."
    ],
    "explanation": "O quadrado de binômio possui termo misto 2×x×4=8x; a expansão correta é x²+8x+16.",
    "concept": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b².",
    "trap": "Omitir o termo central 2ab no quadrado da soma.",
    "examTip": "Bancas omitem o termo central ou trocam o sinal; verifique os três termos do quadrado antes de marcar.",
    "newExample": "Expanda (3x+2)²: (3x)²+2×3x×2+2²=9x²+12x+4. Confira com x=1: 25 dos dois lados.",
    "challenge": "Expanda (x−4)² e compare o sinal do termo central.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-004-02",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual a expansão correta de (2x−3)²?",
    "options": [
      "4x²+12x+9",
      "2x²−12x+9",
      "4x²−12x+9",
      "4x²−9"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O termo central deve ser negativo no quadrado da diferença.",
      "Incorreta: Eleva 2x ao quadrado incorretamente como 2x².",
      "Correta: Use (a−b)²=a²−2ab+b², com a=2x e b=3: 4x²−12x+9.",
      "Incorreta: Omite o termo central e troca a operação final."
    ],
    "explanation": "Use (a−b)²=a²−2ab+b², com a=2x e b=3: 4x²−12x+9. A regra utilizada é: (a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b². Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b².",
    "trap": "O quadrado de 2x é 4x², e o termo central vale −12x.",
    "examTip": "Bancas omitem o termo central ou trocam o sinal; verifique os três termos do quadrado antes de marcar.",
    "newExample": "(x+4)²=x²+8x+16, com termo misto 2×x×4.",
    "challenge": "Expanda (a+5)² e identifique o termo misto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-004-03",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. (a+b)(a−b)=a²−b². II. (x−5)²=x²−10x+25. III. (x+2)²=x²+4. Qual sequência?",
    "options": [
      "V, F, V",
      "F, V, F",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II é correta e III é falsa porque falta termo central.",
      "Incorreta: I é verdadeira, pois os termos mistos se cancelam nos conjugados.",
      "Incorreta: III é falsa: o termo 4x também aparece no quadrado da soma.",
      "Correta: I é o produto dos conjugados. II usa a²−2ab+b². III omite 4x, que é o termo central de (x+2)²."
    ],
    "explanation": "I é o produto dos conjugados. II usa a²−2ab+b². III omite 4x, que é o termo central de (x+2)².",
    "concept": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b².",
    "trap": "Diferencie conjugados de quadrados de binômios.",
    "examTip": "Bancas omitem o termo central ou trocam o sinal; verifique os três termos do quadrado antes de marcar.",
    "newExample": "(2a−3)²=4a²−12a+9; o termo do meio é negativo.",
    "challenge": "O desenvolvimento de (3x−2)² tem termo misto positivo ou negativo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-004-04",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um quadrado possui lado (x+3) metros. Qual expressão representa corretamente sua área?",
    "options": [
      "x²+6x+9",
      "x²+9",
      "2x+6",
      "x²+3x+9"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A área é o lado ao quadrado: (x+3)²=x²+2×x×3+9=x²+6x+9.",
      "Incorreta: Omite a área dos dois retângulos x×3 na decomposição.",
      "Incorreta: Calcula o perímetro de apenas dois lados, não a área.",
      "Incorreta: Conta um só termo misto, em vez dos dois que aparecem."
    ],
    "explanation": "A área é o lado ao quadrado: (x+3)²=x²+2×x×3+9=x²+6x+9. A regra utilizada é: (a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b². Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b².",
    "trap": "Área de quadrado requer potência 2 do lado inteiro, com termo central.",
    "examTip": "Bancas omitem o termo central ou trocam o sinal; verifique os três termos do quadrado antes de marcar.",
    "newExample": "(5y+2)(5y−2)=25y²−4, pela diferença de quadrados.",
    "challenge": "Desenvolva (4z+3)(4z−3) sem multiplicar cada parcela separadamente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-005-01",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "ce",
    "difficulty": "media",
    "stem": "A fração algébrica (x²−9)/(x−3) pode ser simplificada para x+3 para todo número real x, inclusive x=3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreto: Fatora-se x²−9=(x−3)(x+3), mas o cancelamento exige x−3≠0. Em x=3, o denominador original é zero; a fração não está definida.",
      "Correto: Fatora-se x²−9=(x−3)(x+3), mas o cancelamento exige x−3≠0. Em x=3, o denominador original é zero; a fração não está definida."
    ],
    "explanation": "Fatora-se x²−9=(x−3)(x+3), mas o cancelamento exige x−3≠0. Em x=3, o denominador original é zero; a fração não está definida.",
    "concept": "a²−b²=(a−b)(a+b); a²±2ab+b²=(a±b)². É permitido cancelar fatores não nulos, jamais termos isolados.",
    "trap": "A simplificação não apaga as restrições de domínio da expressão original.",
    "examTip": "Antes de cancelar, fatorize numerador e denominador; anote valores que tornam o denominador original zero.",
    "newExample": "Simplifique (x²−16)/(x−4): como x²−16=(x−4)(x+4), para x≠4 o valor é x+4. Em x=4, a expressão original permanece indefinida.",
    "challenge": "Qual o valor da expressão simplificada para x=5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-005-02",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "classica",
    "difficulty": "media",
    "stem": "Para x diferente de 4, qual a forma simplificada de (x²−16)/(x−4)?",
    "options": [
      "x−4",
      "x²+4",
      "1",
      "x+4"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Cancela o fator incorreto da decomposição de diferença de quadrados.",
      "Incorreta: Mistura termo quadrático com termo linear sem fatoração.",
      "Incorreta: Cancela indevidamente ambos os fatores do numerador.",
      "Correta: Fatore a diferença de quadrados: x²−16=(x−4)(x+4). Para x≠4, cancela-se x−4, sobrando x+4."
    ],
    "explanation": "Fatore a diferença de quadrados: x²−16=(x−4)(x+4). Para x≠4, cancela-se x−4, sobrando x+4.",
    "concept": "a²−b²=(a−b)(a+b); a²±2ab+b²=(a±b)². É permitido cancelar fatores não nulos, jamais termos isolados.",
    "trap": "Cancele fatores inteiros, jamais parcelas isoladas.",
    "examTip": "Antes de cancelar, fatorize numerador e denominador; anote valores que tornam o denominador original zero.",
    "newExample": "x²−25=(x−5)(x+5), diferença de dois quadrados.",
    "challenge": "Fatore a expressão x²−49 em dois binômios.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-005-03",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as fatorações: 1. x²−25; 2. x²+10x+25; 3. 6x²−9x. Formas: (a) 3x(2x−3); (b) (x+5)²; (c) (x−5)(x+5). Qual associação?",
    "options": [
      "1-c, 2-b, 3-a",
      "1-b, 2-c, 3-a",
      "1-c, 2-a, 3-b",
      "1-a, 2-b, 3-c"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Diferença de quadrados 1=(x−5)(x+5), trinômio quadrado perfeito 2=(x+5)², evidência 3=3x(2x−3).",
      "Incorreta: Troca a diferença de quadrados pelo trinômio quadrado perfeito.",
      "Incorreta: A expressão 2 tem termo central 10x, não é 3x(2x−3).",
      "Incorreta: A primeira não possui fator 3x e a terceira não é diferença de quadrados."
    ],
    "explanation": "Diferença de quadrados 1=(x−5)(x+5), trinômio quadrado perfeito 2=(x+5)², evidência 3=3x(2x−3).",
    "concept": "a²−b²=(a−b)(a+b); a²±2ab+b²=(a±b)². É permitido cancelar fatores não nulos, jamais termos isolados.",
    "trap": "Reconheça a estrutura antes de escolher uma fórmula de fatoração.",
    "examTip": "Antes de cancelar, fatorize numerador e denominador; anote valores que tornam o denominador original zero.",
    "newExample": "(x²+6x+9)=(x+3)²; confira a expansão do quadrado.",
    "challenge": "Que binômio ao quadrado corresponde a x²+10x+25?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-12-005-04",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma razão algébrica é definida por R=(x²−49)/(x−7). Para x=10, qual é o valor de R?",
    "options": [
      "0",
      "17",
      "3",
      "10"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Trata a diferença de quadrados como zero em x=10.",
      "Correta: Como x²−49=(x−7)(x+7), para x≠7 a expressão equivale a x+7. Com x=10, R=17. Conferência: (100−49)/(10−7)=51/3=17.",
      "Incorreta: Usa apenas o denominador 10−7 e ignora o numerador.",
      "Incorreta: Supõe que cancelar tudo deixa apenas o valor de x."
    ],
    "explanation": "Como x²−49=(x−7)(x+7), para x≠7 a expressão equivale a x+7. Com x=10, R=17. Conferência: (100−49)/(10−7)=51/3=17.",
    "concept": "a²−b²=(a−b)(a+b); a²±2ab+b²=(a±b)². É permitido cancelar fatores não nulos, jamais termos isolados.",
    "trap": "Não substitua x=7, mas x=10 é permitido; compare com substituição direta.",
    "examTip": "Antes de cancelar, fatorize numerador e denominador; anote valores que tornam o denominador original zero.",
    "newExample": "(x²−9)/(x+3)=x−3 para x≠−3; a expressão inicial não existe em x=−3.",
    "challenge": "Em (x²−16)/(x+4), para qual valor de x a expressão original não está definida?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }

,
  {
    "id": "Q-MAT-13-001-01",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-001",
    "topic": "Princípio da igualdade e operações equivalentes",
    "type": "ce",
    "difficulty": "media",
    "stem": "Adicionar o mesmo número aos dois membros de uma equação preserva suas soluções.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Somar a mesma quantidade aos dois lados mantém a equivalência. Se x=5, então x+3=8 tem exatamente a mesma solução.",
      "Incorreta: A operação preserva a igualdade; negar isso confunde transformações equivalentes."
    ],
    "explanation": "Somar a mesma quantidade aos dois lados mantém a equivalência. Se x=5, então x+3=8 tem exatamente a mesma solução.",
    "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
    "trap": "Tratar o procedimento como troca de sinal sem aplicar a operação aos dois lados.",
    "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
    "newExample": "De x−2=4, somar 2 a ambos os lados produz x=6.",
    "challenge": "Explique por que multiplicar ambos os lados por zero não é operação equivalente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-001-02",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-001",
    "topic": "Princípio da igualdade e operações equivalentes",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em 5x−7=18, qual é o valor de x?",
    "options": [
      "3",
      "5",
      "11/5",
      "25"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 3 surge ao dividir 18 por 6 sem considerar o termo independente.",
      "Correta: Somando 7 aos dois lados: 5x=25. Dividindo por 5, obtemos x=5 e verificamos 25−7=18.",
      "Incorreta: 11/5 surge da subtração errada 18−7.",
      "Incorreta: 25 é o valor de 5x, não de x."
    ],
    "explanation": "Somando 7 aos dois lados: 5x=25. Dividindo por 5, obtemos x=5 e verificamos 25−7=18.",
    "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
    "trap": "Confundir o valor de 5x com o valor de x.",
    "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
    "newExample": "Para 3x+4=16, x=4 após subtrair 4 e dividir por 3.",
    "challenge": "Encontre x em 7x+2=44 e confira substituindo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-001-03",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-001",
    "topic": "Princípio da igualdade e operações equivalentes",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue as afirmações sobre equações: (I) Somar 4 aos dois membros preserva soluções. (II) Multiplicar ambos os membros por zero mantém a equivalência. (III) Dividir ambos os membros por −2, quando possível, preserva as soluções. Qual é a sequência?",
    "options": [
      "V, V, V",
      "V, F, V",
      "F, F, V",
      "V, V, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é falsa: multiplicar por zero pode transformar qualquer equação em 0=0.",
      "Correta: I é verdadeira; II é falsa porque a equação pode virar 0=0 e perder restrições; III é verdadeira para divisor não nulo.",
      "Incorreta: I é verdadeira porque adição igual nos dois lados conserva a igualdade.",
      "Incorreta: II é falsa e III é verdadeira: dividir por número negativo não rompe uma igualdade."
    ],
    "explanation": "I é verdadeira; II é falsa porque a equação pode virar 0=0 e perder restrições; III é verdadeira para divisor não nulo.",
    "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
    "trap": "Confundir regra de desigualdades com preservação de igualdades ao dividir por negativo.",
    "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
    "newExample": "De −2x=6, dividir por −2 resulta x=−3, com equivalência preservada.",
    "challenge": "Compare as soluções de x=1 e 0×x=0.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-001-04",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-001",
    "topic": "Princípio da igualdade e operações equivalentes",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um candidato parte de x−4=9 e multiplica os dois membros por um mesmo número a, obtendo ax−4a=9a. Para que essa transformação seja reversível, qual condição é necessária?",
    "options": [
      "a=0",
      "a≠0",
      "a>1",
      "a<0"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: a=0 elimina a informação sobre x.",
      "Correta: Se a é não nulo, dividir depois por a recupera a equação original. Se a=0, a igualdade se reduz a 0=0 e deixa de determinar x.",
      "Incorreta: a>1 é uma restrição desnecessária: a=1 ou a=−1 também servem.",
      "Incorreta: a<0 não é obrigatório; qualquer a não nulo serve."
    ],
    "explanation": "Se a é não nulo, dividir depois por a recupera a equação original. Se a=0, a igualdade se reduz a 0=0 e deixa de determinar x.",
    "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
    "trap": "Assumir que o multiplicador deve ser positivo, como ocorre em algumas transformações de inequações.",
    "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
    "newExample": "Com a=−3, a equação −3x+12=−27 é equivalente a x−4=9.",
    "challenge": "Dê um exemplo em que multiplicar por zero introduza soluções falsas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-002-01",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-002",
    "topic": "Equações lineares e resolução passo a passo",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na equação 2(x+3)=2x+6, existe apenas a solução x=3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação não é correta: os dois membros são iguais para todos os valores de x.",
      "Correta: A igualdade é uma identidade: para qualquer x real, 2(x+3)=2x+6. Portanto não há solução única."
    ],
    "explanation": "A igualdade é uma identidade: para qualquer x real, 2(x+3)=2x+6. Portanto não há solução única.",
    "concept": "Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c).",
    "trap": "Forçar uma solução numérica quando os termos com a incógnita se cancelam.",
    "examTip": "Atenção ao sinal negativo antes dos parênteses e à diferença entre eliminar denominadores e cancelamentos indevidos.",
    "newExample": "x+5=x+5 é verdadeira para todos os números reais.",
    "challenge": "O que acontece ao reduzir 3(x−1)=3x−5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-002-02",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-002",
    "topic": "Equações lineares e resolução passo a passo",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Ao resolver 3(x−2)+4=2x+7, obtemos 3x−2=2x+7 e, portanto, x=____. Assinale o valor correto.",
    "options": [
      "5",
      "7",
      "9",
      "11"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 5 é resultado de mover constantes com sinal incorreto.",
      "Incorreta: 7 omite a constante −2 no lado esquerdo.",
      "Correta: Da igualdade 3x−2=2x+7, subtraia 2x e some 2: x=9.",
      "Incorreta: 11 aparece ao somar 2 duas vezes na etapa final."
    ],
    "explanation": "Da igualdade 3x−2=2x+7, subtraia 2x e some 2: x=9. A regra utilizada é: Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c).",
    "trap": "Esquecer que 3(x−2) é 3x−6, não 3x−2.",
    "examTip": "Atenção ao sinal negativo antes dos parênteses e à diferença entre eliminar denominadores e cancelamentos indevidos.",
    "newExample": "Em 4(x−1)+3=3x+5, temos 4x−1=3x+5 e x=6.",
    "challenge": "Resolva 5(x−1)+2=3x+11.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-002-03",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-002",
    "topic": "Equações lineares e resolução passo a passo",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. 4(x−1)=4x−4 possui infinitas soluções. II. 2x+5=2x+9 não possui solução. III. (x−1)/2=3 tem solução x=5. Quais estão corretas?",
    "options": [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é identidade; II exige a contradição 5=9; III é falsa porque x−1=6, então x=7.",
      "Incorreta: III é falsa: para (x−1)/2=3, a solução é 7, não 5.",
      "Incorreta: III é falsa e II é verdadeira, pois 5 não pode igualar 9.",
      "Incorreta: III é falsa; logo as três não podem estar corretas."
    ],
    "explanation": "I é identidade; II exige a contradição 5=9; III é falsa porque x−1=6, então x=7.",
    "concept": "Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c).",
    "trap": "Não reconhecer a diferença entre identidade, contradição e equação com solução única.",
    "examTip": "Atenção ao sinal negativo antes dos parênteses e à diferença entre eliminar denominadores e cancelamentos indevidos.",
    "newExample": "Em 5x−2=5x−2, todos os reais resolvem; em 5x−2=5x+1, nenhum.",
    "challenge": "Classifique 2(x+1)=2x+1 e 2(x+1)=2x+2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-002-04",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-002",
    "topic": "Equações lineares e resolução passo a passo",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Qual é a solução da equação (x−2)/3 + (x+1)/2 = 5?",
    "options": [
      "31/5",
      "29/5",
      "6",
      "33/5"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Multiplicando tudo por 6: 2(x−2)+3(x+1)=30 → 5x−1=30 → x=31/5.",
      "Incorreta: 29/5 decorre de trocar o sinal do termo constante.",
      "Incorreta: 6 não satisfaz: (6−2)/3+(6+1)/2=29/6, não 5.",
      "Incorreta: 33/5 aparece ao somar constantes com sinal errado."
    ],
    "explanation": "Multiplicando tudo por 6: 2(x−2)+3(x+1)=30 → 5x−1=30 → x=31/5.",
    "concept": "Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c).",
    "trap": "Eliminar denominadores sem multiplicar todos os termos ou errar a distributiva.",
    "examTip": "Atenção ao sinal negativo antes dos parênteses e à diferença entre eliminar denominadores e cancelamentos indevidos.",
    "newExample": "Para (x+1)/2=4, multiplique por 2 e obtenha x=7.",
    "challenge": "Encontre x em (x+2)/2+(x−1)/3=5.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-003-01",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-003",
    "topic": "Problemas de idades, preços e quantidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se a idade de Ana é x e Bruno tem cinco anos a mais, daqui a três anos Bruno terá x+8 anos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A idade atual de Bruno é x+5. Daqui a três anos, será x+5+3=x+8.",
      "Incorreta: A afirmação é correta; a diferença de cinco anos não se altera com o tempo."
    ],
    "explanation": "A idade atual de Bruno é x+5. Daqui a três anos, será x+5+3=x+8.",
    "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
    "trap": "Somar o intervalo de tempo à idade de apenas uma das pessoas.",
    "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
    "newExample": "Se Ana tem 12 anos, Bruno tem 17 e terá 20 em três anos.",
    "challenge": "Escreva as idades daqui a sete anos se hoje Ana tem y e Bruno tem y−2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-003-02",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-003",
    "topic": "Problemas de idades, preços e quantidades",
    "type": "caso",
    "difficulty": "media",
    "stem": "Uma pessoa compra um livro e um caderno. O livro custa R$ 12 a mais que o caderno; o total é R$ 48. Qual o preço do caderno?",
    "options": [
      "R$ 12",
      "R$ 18",
      "R$ 24",
      "R$ 30"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: R$ 12 é a diferença entre os produtos, não o preço do caderno.",
      "Correta: Se x é o preço do caderno, livro=x+12 e x+(x+12)=48. Logo 2x=36 e x=18 reais.",
      "Incorreta: R$ 24 divide o total por dois, ignorando a diferença.",
      "Incorreta: R$ 30 é o preço do livro, não do caderno."
    ],
    "explanation": "Se x é o preço do caderno, livro=x+12 e x+(x+12)=48. Logo 2x=36 e x=18 reais.",
    "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
    "trap": "Responder o preço do item mais caro quando se pede o mais barato.",
    "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
    "newExample": "Em soma de R$ 50 com diferença de R$ 10, o item mais barato custa R$ 20.",
    "challenge": "Se o total fosse R$ 68 e a diferença R$ 14, quanto custaria o item mais barato?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-003-03",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-003",
    "topic": "Problemas de idades, preços e quantidades",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as descrições às expressões: 1. O triplo da soma de x com 2; 2. A soma do triplo de x com 2; 3. A metade da diferença entre x e 2. A) 3x+2; B) (x−2)/2; C) 3(x+2). Qual associação está correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1-A distribui mal o triplo, pois faltaria multiplicar a constante por três.",
      "Correta: 1-C porque o triplo atua na soma; 2-A porque só x é triplicado; 3-B porque a diferença inteira é dividida por 2.",
      "Incorreta: 2-B confunde soma com metade de diferença.",
      "Incorreta: 1-B e 3-C trocam completamente as operações pedidas."
    ],
    "explanation": "1-C porque o triplo atua na soma; 2-A porque só x é triplicado; 3-B porque a diferença inteira é dividida por 2.",
    "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
    "trap": "Ignorar parênteses em expressões verbais com “da soma” e “da diferença”.",
    "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
    "newExample": "“Dobro de x menos 3” é 2x−3; “dobro de (x menos 3)” é 2(x−3).",
    "challenge": "Traduza “a terça parte da soma de n e 6”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-003-04",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-003",
    "topic": "Problemas de idades, preços e quantidades",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "A soma das idades atuais de dois irmãos é 38 anos, e o mais velho tem 8 anos a mais que o mais novo. Daqui a quatro anos, qual será a idade do mais velho?",
    "options": [
      "19 anos",
      "23 anos",
      "27 anos",
      "29 anos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 19 confunde metade da soma com a idade do mais velho.",
      "Incorreta: 23 é a idade atual do mais velho, sem o avanço de quatro anos.",
      "Correta: O mais novo tem x; o mais velho x+8. 2x+8=38 → x=15; o mais velho tem 23 hoje e terá 27 em quatro anos.",
      "Incorreta: 29 adiciona seis anos em vez de quatro."
    ],
    "explanation": "O mais novo tem x; o mais velho x+8. 2x+8=38 → x=15; o mais velho tem 23 hoje e terá 27 em quatro anos.",
    "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
    "trap": "Esquecer de avançar no tempo depois de encontrar as idades atuais.",
    "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
    "newExample": "Se a soma atual é 30 e a diferença é 6, as idades são 12 e 18.",
    "challenge": "Calcule as idades daqui a seis anos se hoje a soma for 42 e a diferença 10.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-004-01",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-004",
    "topic": "Inequações de primeiro grau",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao dividir os dois lados da inequação −3x>12 por −3, o resultado é x>−4.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O sentido deveria ser invertido: x<−4, e não x>−4.",
      "Correta: Dividir por número negativo inverte a desigualdade. Assim, −3x>12 equivale a x<−4."
    ],
    "explanation": "Dividir por número negativo inverte a desigualdade. Assim, −3x>12 equivale a x<−4.",
    "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
    "trap": "Aplicar a regra da igualdade e esquecer de inverter o comparador.",
    "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
    "newExample": "Em −2x≤6, a solução é x≥−3. O caso ilustra: Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
    "challenge": "Resolva −5x≥20 e diga se o extremo pertence à solução.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-004-02",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-004",
    "topic": "Inequações de primeiro grau",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o conjunto-solução de 2x+5≤17 nos reais?",
    "options": [
      "x≤6",
      "x≥6",
      "x<6",
      "x≤11"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Subtraindo 5: 2x≤12. Dividindo por 2 positivo, x≤6, incluindo o extremo.",
      "Incorreta: x≥6 inverte a desigualdade sem motivo.",
      "Incorreta: x<6 exclui indevidamente o extremo 6.",
      "Incorreta: x≤11 esquece de dividir pelo coeficiente 2."
    ],
    "explanation": "Subtraindo 5: 2x≤12. Dividindo por 2 positivo, x≤6, incluindo o extremo.",
    "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
    "trap": "Trocar ≤ por < e eliminar indevidamente o extremo.",
    "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
    "newExample": "Em 3x+2<11, obtemos x<3, com extremo excluído.",
    "challenge": "Qual o intervalo real que resolve 4x−1>7?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-004-03",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-004",
    "topic": "Inequações de primeiro grau",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. −2x≤8 implica x≥−4. II. 3x−6>0 implica x>2. III. x+5≥5 implica x≥5. Qual a sequência V/F?",
    "options": [
      "V, V, F",
      "F, V, V",
      "V, F, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira pela inversão ao dividir por −2; II equivale a x>2; III equivale a x≥0, não x≥5.",
      "Incorreta: I é verdadeira, pois o coeficiente negativo exige inversão.",
      "Incorreta: II é verdadeira: 3x>6 produz x>2.",
      "Incorreta: III é falsa: x+5≥5 significa x≥0."
    ],
    "explanation": "I é verdadeira pela inversão ao dividir por −2; II equivale a x>2; III equivale a x≥0, não x≥5.",
    "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
    "trap": "Não subtrair o termo constante antes de comparar a variável.",
    "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
    "newExample": "Em −x≥3, dividindo por −1, encontramos x≤−3.",
    "challenge": "Classifique 4−2x>10 e descreva a solução em intervalo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-004-04",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-004",
    "topic": "Inequações de primeiro grau",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um serviço exige no mínimo 70 pontos. Uma pessoa já possui 22 pontos e ganha 6 por tarefa inteira concluída. Qual é o menor número de tarefas para alcançar o mínimo?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 7 tarefas produzem apenas 64 pontos, abaixo de 70.",
      "Correta: Monte 22+6t≥70 → 6t≥48 → t≥8. Como t é inteiro não negativo, o menor valor é 8.",
      "Incorreta: 9 ultrapassa a meta, mas não é o mínimo solicitado.",
      "Incorreta: 10 também ultrapassa a meta, porém não minimiza a quantidade."
    ],
    "explanation": "Monte 22+6t≥70 → 6t≥48 → t≥8. Como t é inteiro não negativo, o menor valor é 8.",
    "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
    "trap": "Ignorar o significado de “no mínimo” ou não verificar o caráter inteiro da quantidade.",
    "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
    "newExample": "Com 15 pontos fixos e 5 por tarefa para chegar a pelo menos 40, bastam 5 tarefas.",
    "challenge": "Quantas tarefas de 4 pontos são necessárias para passar estritamente de 31, tendo 7 pontos iniciais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-005-01",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-005",
    "topic": "Verificação e interpretação das soluções",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma solução obtida por manipulação algébrica deve ser substituída na equação original para conferir a igualdade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A conferência por substituição revela erros de sinais e transformações e permite verificar as restrições da expressão original.",
      "Incorreta: Ignorar a substituição pode aceitar um valor que não satisfaz a igualdade original."
    ],
    "explanation": "A conferência por substituição revela erros de sinais e transformações e permite verificar as restrições da expressão original.",
    "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
    "trap": "Confundir solução candidata com solução validada.",
    "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
    "newExample": "Para 3x−1=11, x=4: 3×4−1=11. O caso ilustra: Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
    "challenge": "Dê um exemplo de valor encontrado por conta errada que falha na substituição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-005-02",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-005",
    "topic": "Verificação e interpretação das soluções",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Considere x=3 como candidato da equação 4x−2=10. I. A substituição produz 10=10. II. x é solução. III. A equação admite x=−3 como segunda solução. Quais afirmações estão corretas?",
    "options": [
      "Somente I",
      "Somente II e III",
      "Somente I e II",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é verdadeira, já que a conferência foi bem-sucedida.",
      "Incorreta: III é falsa: −3 não satisfaz a igualdade.",
      "Correta: 4×3−2=10; logo I e II são verdadeiras. Para x=−3, 4×(−3)−2=−14, não 10; III é falsa.",
      "Incorreta: III é falsa: equação linear com coeficiente de x não nulo tem uma única solução."
    ],
    "explanation": "4×3−2=10; logo I e II são verdadeiras. Para x=−3, 4×(−3)−2=−14, não 10; III é falsa.",
    "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
    "trap": "Confundir equações de primeiro grau com algumas equações de segundo grau que podem ter duas raízes.",
    "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
    "newExample": "Na equação 2x+1=9, x=4 satisfaz; x=−4 não.",
    "challenge": "Verifique se x=2 satisfaz 3(x+1)=10.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-005-03",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-005",
    "topic": "Verificação e interpretação das soluções",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "A expressão (x²−9)/(x−3), definida para x≠3, é igual a 6 para qual valor admissível de x?",
    "options": [
      "x=3",
      "x=−3",
      "x=6",
      "Não existe valor admissível"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: x=3 torna o denominador zero e não pertence ao domínio.",
      "Incorreta: x=−3 gera 0, e não 6, na expressão simplificada.",
      "Incorreta: x=6 gera 9, e não 6, na expressão simplificada.",
      "Correta: Para x≠3, (x²−9)/(x−3)=x+3. A igualdade x+3=6 daria x=3, mas esse valor anula o denominador original e é proibido."
    ],
    "explanation": "Para x≠3, (x²−9)/(x−3)=x+3. A igualdade x+3=6 daria x=3, mas esse valor anula o denominador original e é proibido.",
    "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
    "trap": "Cancelar um fator e esquecer a restrição original do denominador.",
    "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
    "newExample": "Em (x²−4)/(x−2)=4, a única solução algébrica seria x=2, que é proibida; não há solução.",
    "challenge": "Encontre o domínio e resolva (x²−16)/(x−4)=8.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-13-005-04",
    "moduleId": "MAT-13",
    "subtopicId": "MAT-13-005",
    "topic": "Verificação e interpretação das soluções",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma repartição deverá comprar caixas idênticas, cada uma contendo 6 pacotes. Se o total exigido é exatamente 41 pacotes e todas as caixas precisam ser compradas inteiras, qual conclusão é correta?",
    "options": [
      "Comprar 6 caixas resolve exatamente.",
      "Comprar 7 caixas resolve exatamente.",
      "Não existe quantidade inteira de caixas que produza exatamente 41 pacotes.",
      "Comprar 41 caixas resolve exatamente."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Seis caixas fornecem 36, não 41 pacotes.",
      "Incorreta: Sete caixas fornecem 42, não exatamente 41 pacotes.",
      "Correta: A equação 6x=41 dá x=41/6, que não é inteiro; nenhuma quantidade inteira de caixas produz exatamente 41 pacotes.",
      "Incorreta: Quarenta e uma caixas fornecem 246 pacotes, não 41."
    ],
    "explanation": "A equação 6x=41 dá x=41/6, que não é inteiro; nenhuma quantidade inteira de caixas produz exatamente 41 pacotes.",
    "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
    "trap": "Arredondar uma solução racional para cima sem considerar que a exigência diz “exatamente”.",
    "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
    "newExample": "Para 42 pacotes exatos em caixas de 6, x=7 é solução inteira.",
    "challenge": "Se a exigência fosse “pelo menos 41 pacotes”, quantas caixas seriam necessárias?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-001-01",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-001",
    "topic": "Modelagem de sistemas 2 × 2",
    "type": "ce",
    "difficulty": "media",
    "stem": "O par (2,3) é solução do sistema c+p=5 e 8c+2p=22.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Substituindo c=2 e p=3: 2+3=5 e 8×2+2×3=16+6=22. Ambas as igualdades são satisfeitas.",
      "Incorreta: O par satisfaz as duas equações; não existe incompatibilidade."
    ],
    "explanation": "Substituindo c=2 e p=3: 2+3=5 e 8×2+2×3=16+6=22. Ambas as igualdades são satisfeitas.",
    "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
    "trap": "Conferir somente uma das equações do sistema.",
    "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
    "newExample": "O par (1,4) satisfaz x+y=5, mas não 8x+2y=22.",
    "challenge": "Encontre outro par que satisfaça apenas a primeira equação e não a segunda.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-001-02",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-001",
    "topic": "Modelagem de sistemas 2 × 2",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Em um sistema de compras, associe: 1. x+y=10; 2. 3x+2y=26; 3. (x,y)=(6,4). A) Preço total de 3 unidades do primeiro item e 2 do segundo, se x e y forem preços; B) Par de valores candidatos para ambas as equações; C) Soma de duas quantidades vale dez. Qual a associação correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1-A não exprime o custo de quantidades ponderadas.",
      "Correta: A primeira igualdade representa soma, a segunda representa custo com coeficientes e a terceira é um par candidato.",
      "Incorreta: 1-B confunde equação com um par ordenado.",
      "Incorreta: 2-B confunde a expressão ponderada com os valores de duas incógnitas."
    ],
    "explanation": "A primeira igualdade representa soma, a segunda representa custo com coeficientes e a terceira é um par candidato.",
    "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
    "trap": "Confundir coeficientes das compras com os próprios valores unitários.",
    "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
    "newExample": "Se 2x+3y=19 e x,y são preços, há duas unidades do item x e três do item y.",
    "challenge": "Defina um par ordenado que satisfaz x+y=10 e x−y=2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-001-03",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-001",
    "topic": "Modelagem de sistemas 2 × 2",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma papelaria vende cadernos a R$ 8 e canetas a R$ 2. Um pedido contém cinco itens e custa R$ 22. Quantos cadernos foram comprados?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Um caderno e quatro canetas custam R$ 16, não R$ 22.",
      "Correta: c+p=5, 8c+2p=22. Substituindo p=5−c: 8c+10−2c=22 → 6c=12 → c=2.",
      "Incorreta: Três cadernos e duas canetas custam R$ 28.",
      "Incorreta: Quatro cadernos e uma caneta custam R$ 34."
    ],
    "explanation": "c+p=5, 8c+2p=22. Substituindo p=5−c: 8c+10−2c=22 → 6c=12 → c=2.",
    "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
    "trap": "Resolver só o total de itens, sem aplicar a equação de custo.",
    "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
    "newExample": "Com 4 itens custando R$ 20, seriam 2 cadernos e 2 canetas.",
    "challenge": "Quantos cadernos há em 6 itens que custam R$ 30?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-001-04",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-001",
    "topic": "Modelagem de sistemas 2 × 2",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Em uma compra, x é o preço da pasta e y o preço do lápis. Duas pastas e três lápis custam R$ 31; uma pasta e um lápis custam R$ 12. O sistema é ______; sua solução é ______.",
    "options": [
      "2x+3y=31 e x+y=12; x=5 e y=7",
      "2x+3y=31 e x+y=12; x=7 e y=5",
      "x+3y=31 e x+y=12; x=7 e y=5",
      "2x+3y=31 e x+y=12; x=8 e y=4"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Da segunda, x=12−y. Substituindo na primeira, 24−2y+3y=31 → y=7, x=5.",
      "Incorreta: x=7 e y=5 fornecem 2×7+3×5=29, não 31.",
      "Incorreta: Falta o coeficiente dois para a pasta na primeira compra.",
      "Incorreta: x=8 e y=4 produzem 2×8+3×4=28, não 31."
    ],
    "explanation": "Da segunda, x=12−y. Substituindo na primeira, 24−2y+3y=31 → y=7, x=5.",
    "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
    "trap": "Trocar os valores encontrados entre as incógnitas sem verificar os coeficientes.",
    "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
    "newExample": "Se x+y=10 e 2x+3y=25, então x=5, y=5.",
    "challenge": "Altere o total da primeira compra para 34 e resolva o novo sistema.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-002-01",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-002",
    "topic": "Método da substituição",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para o sistema x+y=11 e x−y=3, o par solução é (x,y)=(4,7).",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O candidato atende à primeira equação, mas falha na segunda; a afirmação é falsa.",
      "Correta: 4+7=11, mas 4−7=−3, diferente de 3. O par correto é (7,4)."
    ],
    "explanation": "4+7=11, mas 4−7=−3, diferente de 3. O par correto é (7,4). A regra utilizada é: Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
    "trap": "Inverter a posição de x e y no par ordenado.",
    "examTip": "Escolha para isolar a variável cujo coeficiente é ±1; isso reduz frações e erros.",
    "newExample": "Em x+y=10 e x−y=2, o par é (6,4).",
    "challenge": "Resolva x+y=17 e x−y=5 e confira os dois membros.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-002-02",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-002",
    "topic": "Método da substituição",
    "type": "classica",
    "difficulty": "media",
    "stem": "Resolva por substituição o sistema y=x+2 e 2x+y=14. Qual é o par (x,y)?",
    "options": [
      "(3,5)",
      "(4,6)",
      "(5,4)",
      "(6,4)"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: (3,5) dá 2×3+5=11, não 14.",
      "Correta: Substitua y=x+2 na outra: 2x+x+2=14 → 3x=12 → x=4; então y=6.",
      "Incorreta: (5,4) viola y=x+2 e produz 2×5+4=14 apenas na segunda.",
      "Incorreta: (6,4) não atende a y=x+2 e produz 16 na segunda."
    ],
    "explanation": "Substitua y=x+2 na outra: 2x+x+2=14 → 3x=12 → x=4; então y=6.",
    "concept": "Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
    "trap": "Parar após obter uma incógnita e inferir a outra pela equação errada.",
    "examTip": "Escolha para isolar a variável cujo coeficiente é ±1; isso reduz frações e erros.",
    "newExample": "Em y=x+1 e x+y=7, x=3 e y=4. O caso ilustra: Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
    "challenge": "Resolva y=2x−1 e x+y=14.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-002-03",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-002",
    "topic": "Método da substituição",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Sobre substituição, julgue: I. Isolar y=10−x em x+y=10 e inseri-lo na outra equação é válido. II. Se x=3 e y=2x+1, então y=7. III. Se as duas equações são a mesma relação, o sistema necessariamente tem uma única solução. Qual sequência está correta?",
    "options": [
      "V, V, V",
      "V, F, V",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é falsa: relações coincidentes não determinam um único par.",
      "Incorreta: II é verdadeira: 2×3+1=7.",
      "Correta: I preserva equivalência; II produz y=7; III é falsa porque equações coincidentes admitem infinitos pares reais.",
      "Incorreta: I é verdadeira, pois a isolação foi correta."
    ],
    "explanation": "I preserva equivalência; II produz y=7; III é falsa porque equações coincidentes admitem infinitos pares reais.",
    "concept": "Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
    "trap": "Confundir número de equações escritas com número de relações independentes.",
    "examTip": "Escolha para isolar a variável cujo coeficiente é ±1; isso reduz frações e erros.",
    "newExample": "Em x+y=5 e 2x+2y=10, qualquer par da reta x+y=5 resolve ambas.",
    "challenge": "Explique por que duas cópias da mesma equação não fixam dois valores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-002-04",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-002",
    "topic": "Método da substituição",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma equipe tem x analistas e y auxiliares, com x+y=12 e y=2x−3. Quantos auxiliares há?",
    "options": [
      "5",
      "6",
      "7",
      "9"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 5 é a quantidade de analistas, não de auxiliares.",
      "Incorreta: 6 satisfaz o total com x=6, mas viola y=2x−3.",
      "Correta: Substituindo y=2x−3: x+2x−3=12 → 3x=15 → x=5 e y=7.",
      "Incorreta: 9 exigiria x=3, e 2×3−3=3, não 9."
    ],
    "explanation": "Substituindo y=2x−3: x+2x−3=12 → 3x=15 → x=5 e y=7. A regra utilizada é: Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
    "trap": "Responder a quantidade de x quando a pergunta pede y.",
    "examTip": "Escolha para isolar a variável cujo coeficiente é ±1; isso reduz frações e erros.",
    "newExample": "Em x+y=9 e y=2x, temos x=3 e y=6.",
    "challenge": "Para x+y=18 e y=3x−2, quantos auxiliares há?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-003-01",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-003",
    "topic": "Método da adição ou eliminação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Somar as equações x+y=13 e x−y=5 elimina y e produz 2x=18.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Na soma membro a membro, y+(−y)=0 e 13+5=18. Resulta 2x=18 e x=9.",
      "Incorreta: A soma efetivamente cancela y; negar isso ignora os coeficientes opostos."
    ],
    "explanation": "Na soma membro a membro, y+(−y)=0 e 13+5=18. Resulta 2x=18 e x=9.",
    "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
    "trap": "Somar uma variável e esquecer de somar todos os termos dos dois lados.",
    "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
    "newExample": "Em 2x+y=10 e x−y=5, a soma produz 3x=15.",
    "challenge": "Em x+2y=10 e x−2y=4, encontre x pela adição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-003-02",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-003",
    "topic": "Método da adição ou eliminação",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "No sistema 2x+y=15 e x−y=3, ao somar as equações obtemos ____ e, portanto, x=____.",
    "options": [
      "3x=12; 4",
      "2x=18; 9",
      "3x=18; 6",
      "x=18; 18"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O lado direito é 18, não 12.",
      "Incorreta: Os coeficientes de x somam três, não dois.",
      "Correta: Somando os membros: 2x+x=3x, y−y=0, 15+3=18; logo x=6.",
      "Incorreta: Faltou considerar que o coeficiente de x é três."
    ],
    "explanation": "Somando os membros: 2x+x=3x, y−y=0, 15+3=18; logo x=6. A regra utilizada é: Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
    "trap": "Cancelar y corretamente mas não somar os coeficientes de x.",
    "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
    "newExample": "Se x+y=8 e x−y=2, a soma dá 2x=10, então x=5.",
    "challenge": "Resolva 3x+2y=22 e x−2y=2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-003-03",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-003",
    "topic": "Método da adição ou eliminação",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Qual par resolve o sistema 3x+2y=18 e x+y=7?",
    "options": [
      "(3,4)",
      "(4,3)",
      "(5,2)",
      "(2,5)"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: (3,4) fornece 3×3+2×4=17, não 18.",
      "Correta: Multiplique a segunda por −2: −2x−2y=−14; somando à primeira, x=4. Depois y=3.",
      "Incorreta: (5,2) fornece 3×5+2×2=19, não 18.",
      "Incorreta: (2,5) fornece 6+10=16, não 18."
    ],
    "explanation": "Multiplique a segunda por −2: −2x−2y=−14; somando à primeira, x=4. Depois y=3.",
    "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
    "trap": "Confundir o sinal do multiplicador usado para anular uma incógnita.",
    "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
    "newExample": "Em 2x+y=9 e x+y=5, subtraindo a segunda da primeira x=4 e y=1.",
    "challenge": "Use eliminação em 2x+3y=18 e x+y=7.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-003-04",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-003",
    "topic": "Método da adição ou eliminação",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os sistemas aos pares-solução: 1. x+y=9 e x−y=1; 2. x+y=8 e x−y=4; 3. x+y=10 e x−y=0. A) (5,5); B) (6,2); C) (5,4). Qual associação correta?",
    "options": [
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-A, 2-B, 3-C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 1 tem x=(9+1)/2=5, y=4; 2 dá x=6, y=2; 3 dá x=y=5.",
      "Incorreta: 1 não pode ter (6,2), cuja soma é 8.",
      "Incorreta: 2 não pode ter (5,5), cuja diferença é zero.",
      "Incorreta: 1 não pode ter (5,5), cuja diferença é zero e não um."
    ],
    "explanation": "1 tem x=(9+1)/2=5, y=4; 2 dá x=6, y=2; 3 dá x=y=5. A regra utilizada é: Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
    "trap": "Conferir a soma sem conferir a diferença requerida pela segunda equação.",
    "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
    "newExample": "Para x+y=14 e x−y=2, x=8 e y=6.",
    "challenge": "Determine o par do sistema x+y=16 e x−y=6.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-004-01",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-004",
    "topic": "Classificação e consistência de sistemas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se as duas equações de um sistema representam retas paralelas distintas, ele possui infinitas soluções.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Infinitas soluções ocorrem em retas coincidentes, não em paralelas distintas.",
      "Correta: Retas paralelas distintas nunca se cruzam; portanto, não há par que satisfaça ambas as equações (sistema impossível)."
    ],
    "explanation": "Retas paralelas distintas nunca se cruzam; portanto, não há par que satisfaça ambas as equações (sistema impossível).",
    "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
    "trap": "Confundir paralelismo com coincidência de retas.",
    "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
    "newExample": "As retas x+y=4 e x+y=5 são paralelas distintas e formam sistema impossível.",
    "challenge": "Classifique x−y=2 e 2x−2y=4.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-004-02",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-004",
    "topic": "Classificação e consistência de sistemas",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Considere: I. Um sistema possível determinado tem um único par solução. II. Um sistema impossível não possui par solução. III. Um sistema possível indeterminado tem exatamente dois pares solução. Quais afirmações estão corretas?",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é verdadeira: SI não tem solução.",
      "Correta: I e II são definições corretas. III é falsa: SPI possui infinitas soluções reais, não exatamente duas.",
      "Incorreta: III é falsa: SPI admite infinitos pares, não apenas dois.",
      "Incorreta: III é falsa porque sistema indeterminado não se limita a dois pontos."
    ],
    "explanation": "I e II são definições corretas. III é falsa: SPI possui infinitas soluções reais, não exatamente duas.",
    "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
    "trap": "Interpretar “indeterminado” como “dois resultados possíveis”.",
    "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
    "newExample": "Equações x+y=3 e 2x+2y=6 formam SPI.",
    "challenge": "Classifique x+y=4 e x−y=0 e justifique.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-004-03",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-004",
    "topic": "Classificação e consistência de sistemas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue as classificações: I. x+y=4 e 2x+2y=8 é SPI. II. x+y=4 e 2x+2y=10 é SI. III. x+y=4 e x−y=2 é SPD. Qual sequência V/F?",
    "options": [
      "V, V, V",
      "V, F, V",
      "F, V, V",
      "V, V, F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é SPI porque uma equação é o dobro da outra; II é SI porque 2(x+y) não pode ser 10 se x+y=4; III é SPD com solução (3,1).",
      "Incorreta: II é verdadeira: a segunda exige soma igual a 5, contradizendo soma 4.",
      "Incorreta: I é verdadeira: as duas equações são equivalentes.",
      "Incorreta: III é verdadeira: a solução única é x=3 e y=1."
    ],
    "explanation": "I é SPI porque uma equação é o dobro da outra; II é SI porque 2(x+y) não pode ser 10 se x+y=4; III é SPD com solução (3,1).",
    "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
    "trap": "Aplicar apenas proporcionalidade dos coeficientes e ignorar os termos independentes.",
    "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
    "newExample": "x+y=4 e x−y=0 tem solução única (2,2).",
    "challenge": "Classifique x+y=6 e 3x+3y=17.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-004-04",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-004",
    "topic": "Classificação e consistência de sistemas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em um sistema com parâmetro k, temos x+y=6 e 2x+2y=k. Para qual valor de k o sistema tem infinitas soluções?",
    "options": [
      "k=6",
      "k=10",
      "k=12",
      "k=18"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: k=6 exige soma 3 na segunda, incompatível com soma 6.",
      "Incorreta: k=10 exige soma 5 na segunda, incompatível com soma 6.",
      "Correta: Multiplicando a primeira igualdade por 2, obtemos 2x+2y=12. Só quando k=12 a segunda equação coincide com a primeira.",
      "Incorreta: k=18 exige soma 9 na segunda, incompatível com soma 6."
    ],
    "explanation": "Multiplicando a primeira igualdade por 2, obtemos 2x+2y=12. Só quando k=12 a segunda equação coincide com a primeira.",
    "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
    "trap": "Achar que qualquer termo independente gera a mesma reta se os coeficientes forem proporcionais.",
    "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
    "newExample": "x+y=5 e 3x+3y=15 formam SPI. O caso ilustra: SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
    "challenge": "Para x−y=4 e 5x−5y=t, determine t para haver infinitos pares.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-005-01",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-005",
    "topic": "Problemas de misturas, preços e quantidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Duas compras sempre determinam preços unitários únicos, mesmo quando as duas equações são equivalentes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação ignora que equações proporcionais representam uma única relação e podem admitir infinitos preços possíveis.",
      "Correta: Duas relações equivalentes representam apenas uma informação, sem determinar um par único de preços. É necessária independência para uma solução única."
    ],
    "explanation": "Duas relações equivalentes representam apenas uma informação, sem determinar um par único de preços. É necessária independência para uma solução única.",
    "concept": "Cada compra ou mistura produz uma equação linear do tipo ax+by=c; duas relações independentes podem determinar os valores unitários.",
    "trap": "Confundir quantidade de compras com existência de relações independentes.",
    "examTip": "Organize as duas compras em uma pequena tabela de quantidades; confira o preço final em ambas.",
    "newExample": "Uma compra de 2A+B por R$ 23 e outra de A+2B por R$ 19 determinam A=9 e B=5.",
    "challenge": "Explique o problema de conhecer apenas o total de uma compra para obter dois preços desconhecidos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-005-02",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-005",
    "topic": "Problemas de misturas, preços e quantidades",
    "type": "caso",
    "difficulty": "media",
    "stem": "Duas canetas e três lápis custam R$ 13. Uma caneta e dois lápis custam R$ 8. Qual o preço de uma caneta?",
    "options": [
      "R$ 2",
      "R$ 3",
      "R$ 4",
      "R$ 5"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 2c+3l=13 e c+2l=8. Da segunda c=8−2l. Substituindo, 16−4l+3l=13 → l=3 e c=2.",
      "Incorreta: R$ 3 é o preço do lápis, não da caneta.",
      "Incorreta: Se c=4, a segunda exige l=2, mas a primeira daria 14 reais.",
      "Incorreta: Se c=5, a segunda exige l=1,50 e a primeira não resulta em R$ 13."
    ],
    "explanation": "2c+3l=13 e c+2l=8. Da segunda c=8−2l. Substituindo, 16−4l+3l=13 → l=3 e c=2.",
    "concept": "Cada compra ou mistura produz uma equação linear do tipo ax+by=c; duas relações independentes podem determinar os valores unitários.",
    "trap": "Inverter as incógnitas após obter os valores no sistema.",
    "examTip": "Organize as duas compras em uma pequena tabela de quantidades; confira o preço final em ambas.",
    "newExample": "Se c=3 e l=2, 2 canetas e 3 lápis custam R$ 12.",
    "challenge": "Se dois itens A e um B custam R$ 19, e um A e dois B custam R$ 17, quanto custa A?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-005-03",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-005",
    "topic": "Problemas de misturas, preços e quantidades",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Três unidades do produto A e duas do produto B custam R$ 34. Duas unidades de A e uma de B custam R$ 21. Qual é o preço unitário de A?",
    "options": [
      "R$ 5",
      "R$ 7",
      "R$ 8",
      "R$ 9"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: R$ 5 é o preço de B, não o preço de A.",
      "Incorreta: Com a=7, da segunda b=7; a primeira soma 35 reais, não 34.",
      "Correta: 3a+2b=34 e 2a+b=21. Multiplicando a segunda por −2 e somando, −a=−8 → a=8; depois b=5.",
      "Incorreta: Com a=9, da segunda b=3; a primeira soma 33 reais, não 34."
    ],
    "explanation": "3a+2b=34 e 2a+b=21. Multiplicando a segunda por −2 e somando, −a=−8 → a=8; depois b=5.",
    "concept": "Cada compra ou mistura produz uma equação linear do tipo ax+by=c; duas relações independentes podem determinar os valores unitários.",
    "trap": "Aplicar eliminação com coeficientes errados ou trocar preço de A por B.",
    "examTip": "Organize as duas compras em uma pequena tabela de quantidades; confira o preço final em ambas.",
    "newExample": "Para 2a+b=19 e a+b=12, temos a=7 e b=5.",
    "challenge": "Quanto custará uma compra de 5A e 3B com os valores encontrados?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-14-005-04",
    "moduleId": "MAT-14",
    "subtopicId": "MAT-14-005",
    "topic": "Problemas de misturas, preços e quantidades",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Duas compras determinam preços: 2A+B=20 e A+2B=19. Associe: 1. Preço de A; 2. Preço de B; 3. Custo de A+B. A) R$ 6; B) R$ 13; C) R$ 7. Qual associação correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1-A inverte os preços: A vale 7, não 6.",
      "Correta: Multiplique a segunda por 2: 2A+4B=38; subtraia a primeira: 3B=18, B=6, A=7 e A+B=13.",
      "Incorreta: 2-B confunde o preço de B com a soma dos preços.",
      "Incorreta: 1-B confunde preço unitário de A com custo conjunto."
    ],
    "explanation": "Multiplique a segunda por 2: 2A+4B=38; subtraia a primeira: 3B=18, B=6, A=7 e A+B=13.",
    "concept": "Cada compra ou mistura produz uma equação linear do tipo ax+by=c; duas relações independentes podem determinar os valores unitários.",
    "trap": "Trocar os valores das incógnitas ou confundir preço unitário com soma dos preços.",
    "examTip": "Organize as duas compras em uma pequena tabela de quantidades; confira o preço final em ambas.",
    "newExample": "Em 2x+y=17 e x+2y=16, x=6 e y=5; x+y=11.",
    "challenge": "Calcule o custo de 3 unidades de A e 4 de B usando os valores obtidos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,
  {
    "id": "Q-MAT-15-001-01",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-001",
    "topic": "Equações completas e incompletas do segundo grau",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para ser uma equação do segundo grau, a expressão ax²+bx+c=0 precisa ter a diferente de zero.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Se a fosse zero, o termo x² desapareceria e não teríamos uma equação quadrática.",
      "Incorreta: Uma equação com a=0 é, no máximo, do primeiro grau, não quadrática."
    ],
    "explanation": "Se a fosse zero, o termo x² desapareceria e não teríamos uma equação quadrática.",
    "trap": "Supor que o termo quadrático pode ter coeficiente nulo.",
    "newExample": "x²+2x+1=0 tem a=1; 0x²+2x+1=0 não é quadrática.",
    "challenge": "Classifique a equação 5x²=0 e encontre suas raízes reais.",
    "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
    "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-001-02",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-001",
    "topic": "Equações completas e incompletas do segundo grau",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o conjunto das soluções reais de x²−7x=0?",
    "options": [
      "{0, 7}",
      "{7}",
      "{−7, 0}",
      "{−7, 7}"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Colocando x em evidência, x(x−7)=0. Pelo produto nulo, x=0 ou x=7.",
      "Incorreta: A raiz zero foi eliminada indevidamente pela divisão por x.",
      "Incorreta: A fatoração é x(x−7), e não x(x+7).",
      "Incorreta: A equação não envolve x²−49, logo não fornece ±7."
    ],
    "explanation": "Colocando x em evidência, x(x−7)=0. Pelo produto nulo, x=0 ou x=7.",
    "trap": "Dividir a expressão por x antes de procurar todas as raízes.",
    "newExample": "Para 3x²−12x=0, fatorando 3x(x−4)=0, raízes 0 e 4.",
    "challenge": "Resolva 2x²+8x=0 e verifique as duas soluções.",
    "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
    "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-001-03",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-001",
    "topic": "Equações completas e incompletas do segundo grau",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. x²−16=0 possui duas soluções reais. II. x²+16=0 não possui raízes reais. III. x(x+4)=0 tem apenas a raiz −4. Qual sequência V/F?",
    "options": [
      "V, V, V",
      "V, V, F",
      "F, V, F",
      "V, F, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III é falsa: o fator x também pode ser zero.",
      "Correta: I: raízes ±4. II: quadrado não pode ser −16 nos reais. III: raízes 0 e −4, portanto a afirmação é falsa.",
      "Incorreta: I é verdadeira: 4 e −4 anulam x²−16.",
      "Incorreta: II é verdadeira: não há quadrado real negativo."
    ],
    "explanation": "I: raízes ±4. II: quadrado não pode ser −16 nos reais. III: raízes 0 e −4, portanto a afirmação é falsa.",
    "trap": "Confundir inexistência de raízes com raízes negativas e omitir a raiz zero.",
    "newExample": "x²−25=0 tem raízes ±5, enquanto x²+25=0 não tem raiz real.",
    "challenge": "Quais raízes reais possui x(x−9)=0?",
    "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
    "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-001-04",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-001",
    "topic": "Equações completas e incompletas do segundo grau",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma placa quadrada tem área de 49 cm². Qual é a medida, em centímetros, de cada lado?",
    "options": [
      "−7",
      "7",
      "±7",
      "49"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Comprimentos físicos não são negativos.",
      "Correta: Se o lado mede x, x²=49 dá soluções algébricas ±7; comprimento deve ser positivo, logo x=7 cm.",
      "Incorreta: As duas raízes existem na equação, mas apenas a positiva é medida admissível.",
      "Incorreta: 49 é a área em cm², não a medida linear em cm."
    ],
    "explanation": "Se o lado mede x, x²=49 dá soluções algébricas ±7; comprimento deve ser positivo, logo x=7 cm.",
    "trap": "Aceitar ambas as raízes algébricas como comprimentos físicos.",
    "newExample": "Um quadrado de 81 m² possui lado 9 m, e não −9 m.",
    "challenge": "Uma sala quadrada tem área 64 m². Calcule seu perímetro.",
    "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
    "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-002-01",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-002",
    "topic": "Fatoração, raízes e discriminante",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma equação quadrática com Δ<0 possui duas raízes reais distintas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Duas raízes reais distintas correspondem a Δ>0, não a discriminante negativo.",
      "Correta: Se Δ<0, a fórmula exigiria raiz quadrada de número negativo, que não existe no conjunto dos reais."
    ],
    "explanation": "Se Δ<0, a fórmula exigiria raiz quadrada de número negativo, que não existe no conjunto dos reais.",
    "trap": "Trocar os casos Δ>0 e Δ<0 ao contar raízes reais.",
    "newExample": "x²+1=0 tem Δ=−4 e nenhuma solução real.",
    "challenge": "Determine o discriminante de x²−2x+5=0 e classifique suas raízes reais.",
    "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
    "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-002-02",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-002",
    "topic": "Fatoração, raízes e discriminante",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "O discriminante da equação x²−6x+9=0 é Δ=____.",
    "options": [
      "0",
      "9",
      "36",
      "72"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Δ=(−6)²−4×1×9=36−36=0; há uma raiz real dupla, x=3.",
      "Incorreta: 9 é o termo independente, não o discriminante.",
      "Incorreta: 36 corresponde somente a b², sem subtrair 4ac.",
      "Incorreta: 72 resulta de somar os valores absolutos em vez de subtrair 4ac."
    ],
    "explanation": "Δ=(−6)²−4×1×9=36−36=0; há uma raiz real dupla, x=3. A regra utilizada é: Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Calcular somente b² e ignorar o termo 4ac.",
    "newExample": "Na equação x²−4x+4=0, Δ=16−16=0 e a raiz é 2.",
    "challenge": "Calcule Δ de x²+4x+8=0 e conclua sobre raízes reais.",
    "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
    "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-002-03",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-002",
    "topic": "Fatoração, raízes e discriminante",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere I. x²−5x+6=(x−2)(x−3). II. x²−5x+6 possui discriminante 1. III. x²+4x+4 possui duas raízes reais distintas. Quais estão corretas?",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I está correta pela expansão; II: 25−24=1. III é falsa, pois Δ=16−16=0, raiz dupla −2.",
      "Incorreta: III é falsa; a última equação possui uma raiz dupla.",
      "Incorreta: II é verdadeira, pois 25−24=1.",
      "Incorreta: III é falsa porque discriminante nulo não fornece raízes distintas."
    ],
    "explanation": "I está correta pela expansão; II: 25−24=1. III é falsa, pois Δ=16−16=0, raiz dupla −2.",
    "trap": "Concluir duas raízes distintas quando o discriminante é zero.",
    "newExample": "x²−3x+2=(x−1)(x−2) e possui Δ=1>0.",
    "challenge": "Fatore x²−9x+20 e calcule seu discriminante.",
    "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
    "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-002-04",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-002",
    "topic": "Fatoração, raízes e discriminante",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Quais são as raízes reais de 2x²−7x+3=0?",
    "options": [
      "1 e 3",
      "−1/2 e 3",
      "1/2 e 3",
      "1/2 e −3"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A primeira raiz satisfaz 2x−1=0, logo é 1/2 e não 1.",
      "Incorreta: O fator 2x−1 dá raiz positiva, não −1/2.",
      "Correta: Fatorando: (2x−1)(x−3)=0. Assim, x=1/2 ou x=3; ambas anulam o polinômio.",
      "Incorreta: O fator x−3 dá x=3, não x=−3."
    ],
    "explanation": "Fatorando: (2x−1)(x−3)=0. Assim, x=1/2 ou x=3; ambas anulam o polinômio.",
    "trap": "Ignorar o coeficiente 2 no fator que determina a raiz fracionária.",
    "newExample": "Em 2x²−5x+2=(2x−1)(x−2), as raízes são 1/2 e 2.",
    "challenge": "Fatore 3x²−10x+3 para encontrar suas raízes reais.",
    "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
    "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-003-01",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-003",
    "topic": "Fórmula de resolução e verificação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na fórmula x=(−b±√Δ)/(2a), ambos os ramos devem usar todo o denominador 2a.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O numerador inteiro −b±√Δ é dividido por 2a; usar só uma parte do numerador sobre 2a muda as raízes.",
      "Incorreta: A divisão por 2a aplica-se ao numerador inteiro nos dois ramos."
    ],
    "explanation": "O numerador inteiro −b±√Δ é dividido por 2a; usar só uma parte do numerador sobre 2a muda as raízes.",
    "trap": "Tratar 2a como denominador apenas de √Δ ou ignorar parênteses.",
    "newExample": "Em 2x²−3x−2=0, os numeradores são 3±5 e o denominador é 4.",
    "challenge": "Aplique a fórmula para resolver x²−2x−3=0.",
    "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
    "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-003-02",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-003",
    "topic": "Fórmula de resolução e verificação",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual conjunto contém todas as raízes reais de x²−4x−5=0?",
    "options": [
      "{5, −1}",
      "{5, 1}",
      "{−5, 1}",
      "{4, −5}"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Δ=16+20=36. x=(4±6)/2, logo x=5 ou x=−1.",
      "Incorreta: O segundo ramo é (4−6)/2=−1, não 1.",
      "Incorreta: O primeiro ramo é 5, não −5.",
      "Incorreta: Os números 4 e −5 são coeficientes, não as duas raízes."
    ],
    "explanation": "Δ=16+20=36. x=(4±6)/2, logo x=5 ou x=−1. A regra utilizada é: Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Esquecer o sinal negativo de um ramo depois da subtração.",
    "newExample": "x²−3x−4=0 possui raízes 4 e −1.",
    "challenge": "Resolva x²−x−12=0 pela fórmula.",
    "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
    "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-003-03",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-003",
    "topic": "Fórmula de resolução e verificação",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. Em 2x²−3x−2=0, Δ=25. II. Suas raízes são 2 e −1/2. III. A escrita (−b+√Δ)/2×a sempre equivale a (−b+√Δ)/(2a). Qual a sequência?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: 9+16=25; II: (3±5)/4 produz 2 e −1/2; III: a escrita sem parênteses é ambígua e pode mudar a ordem das operações.",
      "Incorreta: II é verdadeira, pois (3−5)/4=−1/2.",
      "Incorreta: I é verdadeira, pois 9+16=25.",
      "Incorreta: III é falsa: deve-se usar o denominador (2a) para ambos os termos."
    ],
    "explanation": "I: 9+16=25; II: (3±5)/4 produz 2 e −1/2; III: a escrita sem parênteses é ambígua e pode mudar a ordem das operações.",
    "trap": "Transformar (−b±√Δ)/(2a) em uma operação de esquerda para direita.",
    "newExample": "Em 3x²−10x+3, Δ=100−36=64 e a fórmula divide por 6.",
    "challenge": "Calcule as raízes de 3x²−10x+3=0 sem perder os parênteses.",
    "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
    "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-003-04",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-003",
    "topic": "Fórmula de resolução e verificação",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Ao resolver 2x²−5x−3=0, um candidato encontra duas raízes. Qual é o conjunto correto?",
    "options": [
      "{3, 1/2}",
      "{−3, −1/2}",
      "{3, −1/2}",
      "{−3, 1/2}"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O ramo menor é −2/4=−1/2, não positivo.",
      "Incorreta: O ramo maior é 3, não −3.",
      "Correta: Δ=25+24=49. x=(5±7)/4 fornece 12/4=3 e −2/4=−1/2.",
      "Incorreta: Os sinais das duas raízes foram invertidos ao aplicar −b±√Δ."
    ],
    "explanation": "Δ=25+24=49. x=(5±7)/4 fornece 12/4=3 e −2/4=−1/2. A regra utilizada é: Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Perder o sinal do ramo que resulta em numerador negativo.",
    "newExample": "Para x²−5x−6=0, as raízes são 6 e −1, porque (x−6)(x+1)=0.",
    "challenge": "Resolva 2x²−x−6=0 e confira cada raiz.",
    "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
    "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-004-01",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-004",
    "topic": "Relação entre raízes e coeficientes",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em ax²+bx+c=0, a soma das raízes é b/a, sem necessidade de trocar o sinal.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A soma das raízes tem sinal oposto ao coeficiente b dividido por a.",
      "Correta: Pelas relações de Viète, a soma é −b/a, com sinal negativo; o produto é c/a."
    ],
    "explanation": "Pelas relações de Viète, a soma é −b/a, com sinal negativo; o produto é c/a.",
    "trap": "Esquecer o sinal negativo na soma das raízes.",
    "newExample": "Em x²−7x+10=0, a soma das raízes é 7, não −7.",
    "challenge": "Informe soma e produto das raízes de 2x²+6x+1=0.",
    "concept": "Em ax²+bx+c=0, a≠0, a soma das raízes é −b/a e o produto é c/a, contando multiplicidades.",
    "examTip": "Em “qual a soma das raízes?”, não é preciso gastar tempo com a fórmula quadrática se a equação já está na forma padrão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-004-02",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-004",
    "topic": "Relação entre raízes e coeficientes",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Para 3x²−12x+9=0, associe: 1. Soma das raízes; 2. Produto; 3. Número de raízes reais distintas. A) 3; B) 2; C) 4. Qual associação é correta?",
    "options": [
      "1-C, 2-A, 3-B",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Soma=12/3=4 (C), produto=9/3=3 (A) e Δ=144−108=36>0: duas raízes distintas (B).",
      "Incorreta: A soma vale 4, e não 3; os coeficientes precisam ser divididos por a.",
      "Incorreta: O número de raízes distintas é 2, não 4.",
      "Incorreta: O produto vale 3, e o número de raízes reais distintas é 2."
    ],
    "explanation": "Soma=12/3=4 (C), produto=9/3=3 (A) e Δ=144−108=36>0: duas raízes distintas (B).",
    "trap": "Confundir a quantidade de raízes distintas com o produto das raízes.",
    "newExample": "Em x²−5x+6=0, soma=5, produto=6 e há duas raízes reais distintas.",
    "challenge": "Associe soma, produto e quantidade de raízes reais de x²+4x+4=0.",
    "concept": "Em ax²+bx+c=0, a≠0, a soma das raízes é −b/a e o produto é c/a, contando multiplicidades.",
    "examTip": "Em “qual a soma das raízes?”, não é preciso gastar tempo com a fórmula quadrática se a equação já está na forma padrão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-004-03",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-004",
    "topic": "Relação entre raízes e coeficientes",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "A equação mônica cujas raízes são −2 e 5 é x²+____x+____=0.",
    "options": [
      "−3; −10",
      "3; −10",
      "−3; 10",
      "3; 10"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A soma é 3 e o produto é −10; a equação é x²−(soma)x+produto=0, isto é, x²−3x−10=0.",
      "Incorreta: O coeficiente de x é o oposto da soma, portanto −3.",
      "Incorreta: O produto das raízes é negativo, e não positivo.",
      "Incorreta: Tanto o sinal da soma quanto o do produto foram tratados incorretamente."
    ],
    "explanation": "A soma é 3 e o produto é −10; a equação é x²−(soma)x+produto=0, isto é, x²−3x−10=0.",
    "trap": "Trocar o sinal do termo linear ao reconstruir um polinômio.",
    "newExample": "Raízes −1 e 4 geram (x+1)(x−4)=x²−3x−4.",
    "challenge": "Construa a equação mônica cujas raízes são 2 e −5.",
    "concept": "Em ax²+bx+c=0, a≠0, a soma das raízes é −b/a e o produto é c/a, contando multiplicidades.",
    "examTip": "Em “qual a soma das raízes?”, não é preciso gastar tempo com a fórmula quadrática se a equação já está na forma padrão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-004-04",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-004",
    "topic": "Relação entre raízes e coeficientes",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Na equação 2x²−7x+3=0, examine: I. A soma das raízes é 7/2. II. O produto é 3/2. III. Ambas as raízes são negativas. Assinale o correto.",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I e II decorrem de Viète. III é falsa: as raízes são 3 e 1/2, ambas positivas.",
      "Incorreta: III é falsa, porque o produto positivo e a soma positiva correspondem a duas raízes positivas neste caso.",
      "Incorreta: II é verdadeira e III é falsa; o produto é 3/2.",
      "Incorreta: As raízes são positivas, então a afirmação III não é verdadeira."
    ],
    "explanation": "I e II decorrem de Viète. III é falsa: as raízes são 3 e 1/2, ambas positivas.",
    "trap": "Concluir que as duas raízes são negativas só porque b é negativo.",
    "newExample": "Em x²−5x+4=0, soma 5 e produto 4; raízes 1 e 4.",
    "challenge": "Determine o sinal das raízes reais de x²−9x+8=0.",
    "concept": "Em ax²+bx+c=0, a≠0, a soma das raízes é −b/a e o produto é c/a, contando multiplicidades.",
    "examTip": "Em “qual a soma das raízes?”, não é preciso gastar tempo com a fórmula quadrática se a equação já está na forma padrão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-005-01",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-005",
    "topic": "Problemas simples com máximos, mínimos e áreas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se a<0 em f(x)=ax²+bx+c, o vértice da parábola fornece um valor máximo de f nos reais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Com a<0, a parábola abre para baixo e a ordenada do vértice é o maior valor da função no domínio real.",
      "Incorreta: O vértice da parábola voltada para baixo é ponto de máximo, não de mínimo."
    ],
    "explanation": "Com a<0, a parábola abre para baixo e a ordenada do vértice é o maior valor da função no domínio real.",
    "trap": "Confundir o x do vértice com o valor máximo f(x).",
    "newExample": "f(x)=−(x−2)²+7 possui valor máximo 7, atingido em x=2.",
    "challenge": "Determine o máximo de g(x)=−x²+4x+1.",
    "concept": "Para f(x)=ax²+bx+c, a≠0, o vértice tem xᵥ=−b/(2a), yᵥ=f(xᵥ); se a<0 há máximo, se a>0 há mínimo.",
    "examTip": "Identifique se a questão pede o x do vértice ou o valor f(x) no vértice; confundir os dois é erro frequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-005-02",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-005",
    "topic": "Problemas simples com máximos, mínimos e áreas",
    "type": "caso",
    "difficulty": "media",
    "stem": "Os lados de um retângulo medem x e 12−x metros, com 0<x<12. Qual é a área máxima possível?",
    "options": [
      "24 m²",
      "30 m²",
      "36 m²",
      "72 m²"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 24 não corresponde à área no vértice x=6.",
      "Incorreta: 30 é uma área possível, mas inferior ao máximo 36.",
      "Correta: A(x)=−x²+12x. O vértice tem x=−12/(−2)=6; então A(6)=6×6=36 m².",
      "Incorreta: 72 ignora que a soma das dimensões está fixa em 12."
    ],
    "explanation": "A(x)=−x²+12x. O vértice tem x=−12/(−2)=6; então A(6)=6×6=36 m².",
    "trap": "Confundir o perímetro ou a soma dos lados com a área máxima.",
    "newExample": "Com lados x e 10−x, a área máxima é 25 m², em x=5.",
    "challenge": "Para lados x e 20−x, qual é a área máxima?",
    "concept": "Para f(x)=ax²+bx+c, a≠0, o vértice tem xᵥ=−b/(2a), yᵥ=f(xᵥ); se a<0 há máximo, se a>0 há mínimo.",
    "examTip": "Identifique se a questão pede o x do vértice ou o valor f(x) no vértice; confundir os dois é erro frequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-005-03",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-005",
    "topic": "Problemas simples com máximos, mínimos e áreas",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma função hipotética de receita é R(x)=−2x²+24x−40. Qual é o valor máximo de R(x), para x real?",
    "options": [
      "6",
      "24",
      "32",
      "40"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 6 é o ponto onde ocorre o máximo, não o valor máximo.",
      "Incorreta: 24 é o coeficiente de x, não o máximo calculado.",
      "Correta: O máximo ocorre em x=−24/(2×−2)=6. Então R(6)=−72+144−40=32.",
      "Incorreta: 40 é o módulo do termo constante, sem relação direta com o máximo."
    ],
    "explanation": "O máximo ocorre em x=−24/(2×−2)=6. Então R(6)=−72+144−40=32.",
    "trap": "Responder a abscissa do vértice quando a pergunta pede o valor da função.",
    "newExample": "Em −x²+10x, o máximo é 25 quando x=5.",
    "challenge": "Para R(x)=−x²+14x−20, encontre o valor máximo.",
    "concept": "Para f(x)=ax²+bx+c, a≠0, o vértice tem xᵥ=−b/(2a), yᵥ=f(xᵥ); se a<0 há máximo, se a>0 há mínimo.",
    "examTip": "Identifique se a questão pede o x do vértice ou o valor f(x) no vértice; confundir os dois é erro frequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-15-005-04",
    "moduleId": "MAT-15",
    "subtopicId": "MAT-15-005",
    "topic": "Problemas simples com máximos, mínimos e áreas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Para A(x)=x(12−x), com 0<x<12, examine: I. A(3)=A(9)=27. II. A função tem máximo 36. III. O vértice ocorre em x=12. Quais estão corretas?",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira pela simetria, II pelo máximo em x=6. III é falsa: a abscissa do vértice é 6.",
      "Incorreta: III é falsa: x=12 é extremo do domínio, com área nula, não vértice.",
      "Incorreta: I é verdadeira porque 3×9=9×3=27.",
      "Incorreta: III é falsa e, portanto, não são verdadeiras as três afirmações."
    ],
    "explanation": "I é verdadeira pela simetria, II pelo máximo em x=6. III é falsa: a abscissa do vértice é 6.",
    "trap": "Atribuir o máximo ao limite do intervalo em vez do ponto médio.",
    "newExample": "Para B(x)=x(10−x), B(2)=B(8)=16 e o vértice está em x=5.",
    "challenge": "Se um retângulo tem lados x e 16−x, onde se obtém a área máxima?",
    "concept": "Para f(x)=ax²+bx+c, a≠0, o vértice tem xᵥ=−b/(2a), yᵥ=f(xᵥ); se a<0 há máximo, se a>0 há mínimo.",
    "examTip": "Identifique se a questão pede o x do vértice ou o valor f(x) no vértice; confundir os dois é erro frequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-001-01",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-001",
    "topic": "Conceito de função, domínio e imagem",
    "type": "ce",
    "difficulty": "media",
    "stem": "A relação {(1,2),(1,3)} define uma função com domínio {1}, pois relaciona uma entrada a dois valores distintos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A mesma entrada não pode ter duas saídas distintas em uma função.",
      "Correta: Uma função precisa atribuir exatamente um valor a cada entrada. O elemento 1 está ligado a 2 e a 3, logo a relação não é função."
    ],
    "explanation": "Uma função precisa atribuir exatamente um valor a cada entrada. O elemento 1 está ligado a 2 e a 3, logo a relação não é função.",
    "trap": "Confundir duas entradas com a mesma saída e uma entrada com duas saídas.",
    "newExample": "A relação {(1,2),(2,2)} é função: entradas diferentes podem ter saída igual.",
    "challenge": "Explique por que {(0,1),(0,1)} não viola unicidade após retirar o par repetido.",
    "concept": "Função é uma correspondência que atribui a cada entrada do domínio exatamente uma saída no contradomínio; a imagem reúne as saídas efetivas.",
    "examTip": "Não confunda a imagem com todo o contradomínio; a função pode não atingir certos valores dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-001-02",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-001",
    "topic": "Conceito de função, domínio e imagem",
    "type": "classica",
    "difficulty": "media",
    "stem": "Para f(x)=x²+1 com domínio D={−1,0,2}, qual é o conjunto imagem?",
    "options": [
      "{−1, 0, 2}",
      "{1, 2, 5}",
      "{0, 1, 4}",
      "{−2, 1, 5}"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O conjunto apresentado é o domínio, não a imagem.",
      "Correta: f(−1)=2, f(0)=1 e f(2)=5; os valores distintos efetivamente obtidos formam {1,2,5}.",
      "Incorreta: Os resultados da função incluem o +1 que foi omitido.",
      "Incorreta: Quadrados não geram −2 nesta função; f(−1)=2."
    ],
    "explanation": "f(−1)=2, f(0)=1 e f(2)=5; os valores distintos efetivamente obtidos formam {1,2,5}.",
    "trap": "Misturar entradas do domínio com saídas ou esquecer o termo constante.",
    "newExample": "Para g(x)=2x com domínio {1,3}, a imagem é {2,6}.",
    "challenge": "Encontre a imagem de h(x)=x² no domínio {−2,−1,1}.",
    "concept": "Função é uma correspondência que atribui a cada entrada do domínio exatamente uma saída no contradomínio; a imagem reúne as saídas efetivas.",
    "examTip": "Não confunda a imagem com todo o contradomínio; a função pode não atingir certos valores dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-001-03",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-001",
    "topic": "Conceito de função, domínio e imagem",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. {(0,2),(1,3)}; 2. {(0,2),(0,3)}; 3. {(1,4),(2,4)}. A) Função com saídas iguais. B) Não é função. C) Função com saídas diferentes. Escolha.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1 tem saídas diferentes e 2 não é função.",
      "Correta: 1 é função com saídas distintas (C); 2 associa a entrada 0 a duas saídas (B); 3 é função com saída 4 compartilhada (A).",
      "Incorreta: 1 não viola unicidade: cada entrada tem apenas uma saída.",
      "Incorreta: 2 não é função, porque a entrada 0 aparece com duas saídas."
    ],
    "explanation": "1 é função com saídas distintas (C); 2 associa a entrada 0 a duas saídas (B); 3 é função com saída 4 compartilhada (A).",
    "trap": "Tomar repetição de saídas como impedimento de ser função.",
    "newExample": "A relação {(2,7),(3,7)} é função mesmo com imagem unitária {7}.",
    "challenge": "Classifique {(1,1),(2,2),(2,3)} no domínio {1,2}.",
    "concept": "Função é uma correspondência que atribui a cada entrada do domínio exatamente uma saída no contradomínio; a imagem reúne as saídas efetivas.",
    "examTip": "Não confunda a imagem com todo o contradomínio; a função pode não atingir certos valores dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-001-04",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-001",
    "topic": "Conceito de função, domínio e imagem",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um serviço cobra R$ 10 fixos mais R$ 5 por atendimento. Se n é inteiro não negativo, qual alternativa fornece uma entrada válida e seu custo?",
    "options": [
      "n=−1; R$ 5",
      "n=3; R$ 25",
      "n=3; R$ 15",
      "n=2,5; R$ 22,50"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: n=−1 não está no domínio porque quantidade de atendimentos não pode ser negativa.",
      "Correta: Pelo modelo C(n)=10+5n e domínio de quantidades inteiras não negativas, n=3 dá C(3)=25 reais.",
      "Incorreta: Para três atendimentos, além de 15 reais variáveis há 10 de custo fixo.",
      "Incorreta: n=2,5 não é número inteiro de atendimentos."
    ],
    "explanation": "Pelo modelo C(n)=10+5n e domínio de quantidades inteiras não negativas, n=3 dá C(3)=25 reais.",
    "trap": "Aplicar a fórmula sem verificar o domínio contextual da variável.",
    "newExample": "Para quatro atendimentos, C(4)=10+5×4=30 reais.",
    "challenge": "Qual seria o custo total de oito atendimentos nesse modelo?",
    "concept": "Função é uma correspondência que atribui a cada entrada do domínio exatamente uma saída no contradomínio; a imagem reúne as saídas efetivas.",
    "examTip": "Não confunda a imagem com todo o contradomínio; a função pode não atingir certos valores dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-002-01",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-002",
    "topic": "Função afim e coeficientes",
    "type": "ce",
    "difficulty": "media",
    "stem": "A função f(x)=−2x+6 é decrescente e tem zero em x=3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O coeficiente angular é −2<0, logo decresce. Resolvendo −2x+6=0, encontramos x=3.",
      "Incorreta: A inclinação é negativa e o zero de f é 3, de modo que a afirmação está correta."
    ],
    "explanation": "O coeficiente angular é −2<0, logo decresce. Resolvendo −2x+6=0, encontramos x=3.",
    "trap": "Confundir valor inicial b=6 com o zero da função.",
    "newExample": "f(x)=−3x+12 é decrescente e zera em x=4.",
    "challenge": "Para g(x)=−4x+20, encontre o zero e indique monotonicidade.",
    "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
    "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-002-02",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-002",
    "topic": "Função afim e coeficientes",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Em uma tarifa C(x)=4x+12, o custo fixo e a taxa por unidade são, respectivamente, ____ e ____.",
    "options": [
      "R$ 4; R$ 12",
      "R$ 12; R$ 4",
      "R$ 16; R$ 4",
      "R$ 12; R$ 16"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A primeira alternativa inverte coeficiente angular e termo constante.",
      "Correta: C(0)=12 é o custo fixo; cada unidade aumenta o custo em 4 reais, coeficiente angular da função.",
      "Incorreta: O valor 16 é C(1), não o custo fixo.",
      "Incorreta: 16 é o custo de uma unidade, não a taxa por unidade."
    ],
    "explanation": "C(0)=12 é o custo fixo; cada unidade aumenta o custo em 4 reais, coeficiente angular da função.",
    "trap": "Trocar b, custo fixo, por a, custo variável unitário.",
    "newExample": "Em C(x)=7x+9, o custo fixo é 9 e o custo variável unitário é 7.",
    "challenge": "Se C(x)=15+3x, quanto custam cinco unidades?",
    "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
    "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-002-03",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-002",
    "topic": "Função afim e coeficientes",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Para f(x)=−3x+9, julgue: I. A função é decrescente. II. Seu zero é x=3. III. f(−1)=6. Qual a sequência V/F?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Coeficiente −3 dá decrescimento; −3×3+9=0; mas f(−1)=3+9=12, não 6.",
      "Incorreta: O zero realmente é 3 porque −9+9=0.",
      "Incorreta: A função é decrescente, não crescente, pois a=−3.",
      "Incorreta: A terceira afirmação é falsa: f(−1)=12."
    ],
    "explanation": "Coeficiente −3 dá decrescimento; −3×3+9=0; mas f(−1)=3+9=12, não 6.",
    "trap": "Errar o produto de dois números negativos ao avaliar a função.",
    "newExample": "Para g(x)=−2x+8, g(−1)=10 e seu zero é 4.",
    "challenge": "Determine o sinal e o zero de h(x)=−5x+15.",
    "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
    "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-002-04",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-002",
    "topic": "Função afim e coeficientes",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "A reta de uma função afim passa pelos pontos (0,4) e (2,10). Qual é o valor de f(5)?",
    "options": [
      "15",
      "17",
      "19",
      "21"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 15 considera só a parte variável 3×5, sem somar 4.",
      "Incorreta: 17 resulta de taxa inferior à variação observada.",
      "Correta: A inclinação é (10−4)/(2−0)=3 e f(0)=4; logo f(x)=3x+4 e f(5)=19.",
      "Incorreta: 21 corresponde a uma taxa ou intercepto incompatível com os pontos dados."
    ],
    "explanation": "A inclinação é (10−4)/(2−0)=3 e f(0)=4; logo f(x)=3x+4 e f(5)=19.",
    "trap": "Ignorar a interceptação vertical obtida em x=0.",
    "newExample": "Para (0,2) e (3,11), temos f(x)=3x+2, logo f(4)=14.",
    "challenge": "Encontre f(6) para a reta que passa por (0,5) e (2,9).",
    "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
    "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-003-01",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-003",
    "topic": "Gráficos, zeros e taxa de variação",
    "type": "ce",
    "difficulty": "media",
    "stem": "A taxa de variação da reta que passa por (1,3) e (4,9) é (4−1)/(9−3)=1/2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A fórmula usada inverte numerador e denominador; o correto é Δy/Δx=2.",
      "Correta: A inclinação é a variação vertical dividida pela horizontal: (9−3)/(4−1)=6/3=2."
    ],
    "explanation": "A inclinação é a variação vertical dividida pela horizontal: (9−3)/(4−1)=6/3=2.",
    "trap": "Inverter a razão Δy/Δx ao calcular a taxa de variação.",
    "newExample": "Entre (2,5) e (6,13), a taxa é (13−5)/(6−2)=2.",
    "challenge": "Calcule a inclinação entre (−1,0) e (2,9).",
    "concept": "Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁.",
    "examTip": "Duas alturas visuais semelhantes no gráfico não dispensam ler a escala numérica dos eixos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-003-02",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-003",
    "topic": "Gráficos, zeros e taxa de variação",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em qual valor de x a reta y=2x−6 cruza o eixo horizontal?",
    "options": [
      "−3",
      "0",
      "3",
      "6"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: x=−3 produziria y=−12, não zero.",
      "Incorreta: x=0 corresponde ao intercepto vertical y=−6.",
      "Correta: No eixo horizontal, y=0: 2x−6=0 implica x=3.",
      "Incorreta: x=6 produz y=6, e não zero."
    ],
    "explanation": "No eixo horizontal, y=0: 2x−6=0 implica x=3. A regra utilizada é: Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Confundir o zero da função com a interceptação vertical.",
    "newExample": "A reta y=3x−12 cruza o eixo horizontal em x=4.",
    "challenge": "Calcule o ponto em que y=−4x+8 cruza o eixo horizontal.",
    "concept": "Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁.",
    "examTip": "Duas alturas visuais semelhantes no gráfico não dispensam ler a escala numérica dos eixos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-003-03",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-003",
    "topic": "Gráficos, zeros e taxa de variação",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em um gráfico linear, os pontos (2,8) e (5,2) pertencem à mesma reta. Em que x o valor y dessa reta será zero?",
    "options": [
      "4",
      "5",
      "6",
      "12"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Para x=4, o valor y é 4, não zero.",
      "Incorreta: Para x=5, o gráfico marca y=2, não zero.",
      "Correta: A taxa é (2−8)/(5−2)=−2; de 8=−2×2+b, b=12. Logo y=−2x+12 e zero em x=6.",
      "Incorreta: 12 é a interceptação vertical, não a abscissa do zero."
    ],
    "explanation": "A taxa é (2−8)/(5−2)=−2; de 8=−2×2+b, b=12. Logo y=−2x+12 e zero em x=6.",
    "trap": "Confundir a ordenada na origem com a abscissa da interseção horizontal.",
    "newExample": "Se uma reta é y=−3x+15, o zero é x=5.",
    "challenge": "Encontre o zero da reta pelos pontos (1,7) e (3,3).",
    "concept": "Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁.",
    "examTip": "Duas alturas visuais semelhantes no gráfico não dispensam ler a escala numérica dos eixos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-003-04",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-003",
    "topic": "Gráficos, zeros e taxa de variação",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Na função f(x)=3x−6, associe: 1. Taxa de variação; 2. Zero; 3. Intercepto vertical. A) −6; B) 3; C) 2. Qual associação é correta?",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A taxa é coeficiente angular 3 (B), o zero resolve 3x−6=0 e é 2 (C), e f(0)=−6 (A).",
      "Incorreta: A taxa é 3 e o zero é 2; a primeira alternativa os troca.",
      "Incorreta: O zero não é −6, que é a ordenada na origem.",
      "Incorreta: −6 não é taxa de variação, e sim intercepto vertical."
    ],
    "explanation": "A taxa é coeficiente angular 3 (B), o zero resolve 3x−6=0 e é 2 (C), e f(0)=−6 (A).",
    "trap": "Trocar coeficiente angular, intercepto vertical e zero da função.",
    "newExample": "Na função y=−2x+8, taxa=−2, zero=4 e intercepto vertical=8.",
    "challenge": "Identifique taxa, zero e intercepto da reta y=4x+8.",
    "concept": "Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁.",
    "examTip": "Duas alturas visuais semelhantes no gráfico não dispensam ler a escala numérica dos eixos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-004-01",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-004",
    "topic": "Introdução ao gráfico de função quadrática",
    "type": "ce",
    "difficulty": "media",
    "stem": "O gráfico de f(x)=ax²+bx+c, com a>0, tem concavidade voltada para cima.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O coeficiente principal positivo faz a parábola abrir para cima, tendo mínimo no vértice.",
      "Incorreta: Quando a>0, a abertura é para cima, não para baixo."
    ],
    "explanation": "O coeficiente principal positivo faz a parábola abrir para cima, tendo mínimo no vértice.",
    "trap": "Trocar o sinal de a pelo sinal de b ou de c.",
    "newExample": "A função x²−4x possui parábola voltada para cima porque a=1.",
    "challenge": "Qual é a concavidade da parábola y=−3x²+2x+1?",
    "concept": "O gráfico de f(x)=ax²+bx+c, a≠0, é uma parábola; o sinal de a define a concavidade, e o eixo de simetria é x=−b/(2a).",
    "examTip": "Não confunda o ponto (0,c), no eixo vertical, com os zeros da função, que ficam no eixo horizontal.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-004-02",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-004",
    "topic": "Introdução ao gráfico de função quadrática",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o vértice da parábola f(x)=x²−4x+3?",
    "options": [
      "(2, −1)",
      "(−2, −1)",
      "(2, 3)",
      "(1, 3)"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: xᵥ=−(−4)/(2×1)=2 e yᵥ=f(2)=4−8+3=−1.",
      "Incorreta: O sinal de −b foi esquecido ao encontrar a abscissa.",
      "Incorreta: 3 é a interceptação vertical f(0), não a ordenada do vértice.",
      "Incorreta: O ponto (1,3) nem pertence à parábola, pois f(1)=0."
    ],
    "explanation": "Para a função f(x)=x²−4x+3, os coeficientes são a=1 e b=−4. A abscissa do vértice é xᵥ=−b/(2a)=4/2=2. Substituindo na função, yᵥ=f(2)=4−8+3=−1. Assim, o vértice é o ponto (2, −1).",
    "trap": "Confundir o termo independente c com a ordenada do vértice.",
    "newExample": "Em x²−6x+8, xᵥ=3 e f(3)=−1; vértice (3,−1).",
    "challenge": "Determine o vértice da parábola y=x²−8x+12.",
    "concept": "O gráfico de f(x)=ax²+bx+c, a≠0, é uma parábola; o sinal de a define a concavidade, e o eixo de simetria é x=−b/(2a).",
    "examTip": "Não confunda o ponto (0,c), no eixo vertical, com os zeros da função, que ficam no eixo horizontal.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-004-03",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-004",
    "topic": "Introdução ao gráfico de função quadrática",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Para g(x)=−x²+6x−5, examine: I. O gráfico abre para baixo. II. O vértice é (3,4). III. A interseção com o eixo vertical é (0,5). Quais estão corretas?",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: a=−1<0. II: xᵥ=3 e g(3)=4. III é falsa: g(0)=−5, portanto o intercepto é (0,−5).",
      "Incorreta: III é falsa, pois o intercepto vertical é −5.",
      "Incorreta: II é verdadeira, mas III é falsa porque c=−5.",
      "Incorreta: III é falsa, então as três não podem estar corretas."
    ],
    "explanation": "I: a=−1<0. II: xᵥ=3 e g(3)=4. III é falsa: g(0)=−5, portanto o intercepto é (0,−5).",
    "trap": "Trocar o sinal do intercepto vertical da parábola.",
    "newExample": "Em h(x)=−x²+4x, o vértice é (2,4) e o intercepto vertical é zero.",
    "challenge": "Encontre vértice e intercepto vertical de −x²+8x−12.",
    "concept": "O gráfico de f(x)=ax²+bx+c, a≠0, é uma parábola; o sinal de a define a concavidade, e o eixo de simetria é x=−b/(2a).",
    "examTip": "Não confunda o ponto (0,c), no eixo vertical, com os zeros da função, que ficam no eixo horizontal.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-004-04",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-004",
    "topic": "Introdução ao gráfico de função quadrática",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Para f(x)=x²+2x+5, julgue: I. A função possui dois zeros reais. II. Seu vértice é (−1,4). III. A interseção vertical é (0,5). Qual sequência?",
    "options": [
      "F, V, V",
      "V, V, F",
      "F, F, V",
      "V, F, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Δ=4−20=−16, sem zeros reais; xᵥ=−2/2=−1 e f(−1)=4; f(0)=5.",
      "Incorreta: I é falsa porque o discriminante é negativo, e III é verdadeira.",
      "Incorreta: II é verdadeira: o vértice fica em (−1,4).",
      "Incorreta: I é falsa, pois não há interseção real com o eixo horizontal."
    ],
    "explanation": "Δ=4−20=−16, sem zeros reais; xᵥ=−2/2=−1 e f(−1)=4; f(0)=5. A regra utilizada é: O gráfico de f(x)=ax²+bx+c, a≠0, é uma parábola; o sinal de a define a concavidade, e o eixo de simetria é x=−b/(2a). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Achar que toda parábola necessariamente cruza o eixo x.",
    "newExample": "Na parábola x²+4x+8, Δ=16−32<0, e o vértice é (−2,4).",
    "challenge": "Verifique se x²+6x+12 cruza o eixo horizontal.",
    "concept": "O gráfico de f(x)=ax²+bx+c, a≠0, é uma parábola; o sinal de a define a concavidade, e o eixo de simetria é x=−b/(2a).",
    "examTip": "Não confunda o ponto (0,c), no eixo vertical, com os zeros da função, que ficam no eixo horizontal.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-005-01",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-005",
    "topic": "Interpretação de funções em tabelas e situações reais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Observar três pares de valores alinhados em uma tabela prova que uma relação será linear para todas as entradas possíveis.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Uma amostra finita não prova uma lei universal; o modelo exige hipótese adicional.",
      "Correta: Três observações podem ser compatíveis com uma função afim, mas não garantem que a regra se estenda indefinidamente a outros valores."
    ],
    "explanation": "Três observações podem ser compatíveis com uma função afim, mas não garantem que a regra se estenda indefinidamente a outros valores.",
    "trap": "Extrapolar valores tabelados sem justificar a hipótese do modelo.",
    "newExample": "Uma tabela 0→5, 1→7, 2→9 sugere y=2x+5, mas isso é hipótese de modelo.",
    "challenge": "Cite uma situação em que a variação deixa de ser constante depois de certo limite.",
    "concept": "Uma tabela pode sugerir relação afim quando as diferenças de saída são proporcionais às diferenças de entrada.",
    "examTip": "A expressão “se o padrão continuar” importa: valores extrapolados não são observações da tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-005-02",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-005",
    "topic": "Interpretação de funções em tabelas e situações reais",
    "type": "caso",
    "difficulty": "media",
    "stem": "Uma tabela de custo traz (0 itens, R$ 20), (2 itens, R$ 30) e (4 itens, R$ 40). Admitindo modelo afim, qual o custo de 7 itens?",
    "options": [
      "R$ 45",
      "R$ 50",
      "R$ 55",
      "R$ 60"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 45 resulta de considerar apenas cinco itens adicionais sem o total correto.",
      "Incorreta: 50 corresponde ao custo de seis itens, não sete.",
      "Correta: A taxa é 10/2=5 reais por item, com custo fixo 20. Portanto C(7)=20+5×7=55.",
      "Incorreta: 60 seria o custo de oito itens no mesmo modelo."
    ],
    "explanation": "A taxa é 10/2=5 reais por item, com custo fixo 20. Portanto C(7)=20+5×7=55.",
    "trap": "Extrapolar por diferença inadequada ou desconsiderar custo fixo.",
    "newExample": "Se C(x)=10+4x, o custo de 3 itens é 22 reais.",
    "challenge": "Com a mesma tabela, quanto custa produzir 9 itens no modelo afim?",
    "concept": "Uma tabela pode sugerir relação afim quando as diferenças de saída são proporcionais às diferenças de entrada.",
    "examTip": "A expressão “se o padrão continuar” importa: valores extrapolados não são observações da tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-005-03",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-005",
    "topic": "Interpretação de funções em tabelas e situações reais",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Uma relação afim passa pelos dados (1,8), (3,14), (5,20). A regra é f(x)=____x+____ e f(6)=____.",
    "options": [
      "3; 5; 23",
      "5; 3; 33",
      "3; 8; 26",
      "6; 2; 38"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A taxa é (14−8)/(3−1)=3; com (1,8), 8=3+b, b=5. Assim f(6)=3×6+5=23.",
      "Incorreta: A taxa é 3, não 5, porque o Δx é 2.",
      "Incorreta: O termo constante é 5, não a ordenada 8 em x=1.",
      "Incorreta: A variação por unidade não é 6; é a razão 6/2=3."
    ],
    "explanation": "A taxa é (14−8)/(3−1)=3; com (1,8), 8=3+b, b=5. Assim f(6)=3×6+5=23.",
    "trap": "Usar Δy sem dividir por Δx ou confundir valor tabelado com intercepto.",
    "newExample": "Pontos (1,5) e (3,9) geram taxa 2 e função f(x)=2x+3.",
    "challenge": "Construa uma função afim pelos pontos (2,7) e (4,13).",
    "concept": "Uma tabela pode sugerir relação afim quando as diferenças de saída são proporcionais às diferenças de entrada.",
    "examTip": "A expressão “se o padrão continuar” importa: valores extrapolados não são observações da tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-16-005-04",
    "moduleId": "MAT-16",
    "subtopicId": "MAT-16-005",
    "topic": "Interpretação de funções em tabelas e situações reais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma tarifa afim custa R$ 17 para 2 unidades e R$ 27 para 6 unidades. Mantida a regra, qual será o valor para 10 unidades?",
    "options": [
      "R$ 32",
      "R$ 35",
      "R$ 37",
      "R$ 42"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 32 ignora parte do custo fixo ao extrapolar.",
      "Incorreta: 35 aplica só o valor variável de modo inadequado.",
      "Correta: A variação é 10 reais para 4 unidades: taxa 2,50. Com 17=2,50×2+b, b=12. Então C(10)=12+25=37 reais.",
      "Incorreta: 42 adiciona 5 reais a mais, embora a taxa seja 2,50 por unidade."
    ],
    "explanation": "A variação é 10 reais para 4 unidades: taxa 2,50. Com 17=2,50×2+b, b=12. Então C(10)=12+25=37 reais.",
    "trap": "Confundir diferença total entre observações com taxa por unidade.",
    "newExample": "Se C(1)=15 e C(3)=21, a taxa é 3 e o custo fixo é 12.",
    "challenge": "No mesmo modelo, encontre C(0) e interprete o resultado.",
    "concept": "Uma tabela pode sugerir relação afim quando as diferenças de saída são proporcionais às diferenças de entrada.",
    "examTip": "A expressão “se o padrão continuar” importa: valores extrapolados não são observações da tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,
  {
    "id": "Q-MAT-17-001-01",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-001",
    "topic": "Padrões de sequências numéricas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na sequência 4, 7, 10, 13, ..., se a regra for acrescentar três unidades, o sexto termo será 19.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O quinto termo é 16 e o sexto é 19, pois cada passagem acrescenta 3.",
      "Incorreta: A diferença constante de 3 leva a 16 e 19, portanto a afirmação é verdadeira."
    ],
    "explanation": "O quinto termo é 16 e o sexto é 19, pois cada passagem acrescenta 3.",
    "trap": "Confundir a posição 6 com a realização de seis aumentos desde o primeiro termo.",
    "newExample": "Na sequência 2, 5, 8, 11, sob diferença fixa de 3, o quinto termo é 14.",
    "challenge": "Calcule o oitavo termo de 1, 4, 7, ... mantendo a regularidade.",
    "concept": "Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores).",
    "examTip": "Teste diferenças, razões e alternâncias; não confunda o número da posição com o valor do termo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-001-02",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-001",
    "topic": "Padrões de sequências numéricas",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Considere as regras propostas: I. Em 5, 9, 13, 17 a diferença é sempre 4. II. Em 2, 6, 18, 54 a razão multiplicativa é 3. III. Em 1, 4, 2, 5, 3, 6 aparecem duas subsequências intercaladas crescentes. Qual sequência V/F?",
    "options": [
      "V, F, V",
      "V, V, V",
      "F, V, V",
      "V, V, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda afirmação é verdadeira porque 6/2=18/6=54/18=3.",
      "Correta: I é verdadeira por diferenças 4; II, por quocientes 3; III, por subsequências 1,2,3 e 4,5,6.",
      "Incorreta: A primeira afirmação é verdadeira, pois 9−5=13−9=17−13=4.",
      "Incorreta: A terceira é verdadeira: os termos em posições ímpares e pares crescem de um em um."
    ],
    "explanation": "I é verdadeira por diferenças 4; II, por quocientes 3; III, por subsequências 1,2,3 e 4,5,6.",
    "trap": "Buscar uma única diferença entre todos os termos e ignorar possíveis alternâncias.",
    "newExample": "A sequência 2, 7, 3, 8, 4, 9 intercala 2,3,4 e 7,8,9.",
    "challenge": "Explique duas regularidades observáveis em 3, 9, 4, 10, 5, 11.",
    "concept": "Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores).",
    "examTip": "Teste diferenças, razões e alternâncias; não confunda o número da posição com o valor do termo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-001-03",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-001",
    "topic": "Padrões de sequências numéricas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um sistema distribui senhas segundo a regra 4, 9, 14, ...: cada senha aumenta cinco unidades. Qual será a 12ª senha?",
    "options": [
      "54",
      "64",
      "59",
      "49"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 54 corresponde à 11ª posição, pois 4+10×5=54.",
      "Incorreta: 64 aplica doze aumentos em vez de onze.",
      "Correta: Da primeira à 12ª posição há 11 aumentos: 4+11×5=59.",
      "Incorreta: 49 é o décimo termo, pois 4+9×5=49."
    ],
    "explanation": "Da primeira à 12ª posição há 11 aumentos: 4+11×5=59. A regra utilizada é: Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Usar n aumentos para calcular o n-ésimo termo, esquecendo n−1.",
    "newExample": "Começando em 7 e somando 4, a 6ª posição contém 7+5×4=27.",
    "challenge": "Se a primeira senha fosse 6 e o passo fosse 7, qual seria a oitava?",
    "concept": "Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores).",
    "examTip": "Teste diferenças, razões e alternâncias; não confunda o número da posição com o valor do termo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-001-04",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-001",
    "topic": "Padrões de sequências numéricas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Para os quatro termos 2, 5, 10, 17, considere a hipótese aₙ=n²+1. I. Essa fórmula reproduz os quatro valores. II. As diferenças observadas são 3, 5 e 7. III. Os quatro termos formam uma PA. Quais estão corretas?",
    "options": [
      "I e III, somente",
      "II e III, somente",
      "I, II e III",
      "I e II, somente"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III é falsa, pois uma PA exige diferenças constantes.",
      "Incorreta: I é verdadeira: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17.",
      "Incorreta: III é falsa, mesmo que uma lei explícita descreva todos os termos.",
      "Correta: Substituir n=1,2,3,4 produz 2,5,10,17; as diferenças 3,5,7 não são constantes, logo não é PA."
    ],
    "explanation": "Substituir n=1,2,3,4 produz 2,5,10,17; as diferenças 3,5,7 não são constantes, logo não é PA.",
    "trap": "Tomar toda sequência com fórmula conhecida como progressão aritmética.",
    "newExample": "A fórmula bₙ=n² gera 1, 4, 9, 16, cujas diferenças 3, 5, 7 também não são constantes.",
    "challenge": "Encontre, pela hipótese n²+1, o quinto termo e confirme a diferença para o quarto.",
    "concept": "Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores).",
    "examTip": "Teste diferenças, razões e alternâncias; não confunda o número da posição com o valor do termo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-002-01",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-002",
    "topic": "Progressão aritmética e termo geral",
    "type": "ce",
    "difficulty": "media",
    "stem": "Numa PA cujo primeiro termo é 12 e a razão é −3, o quinto termo é −3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: −3 seria o sexto termo, pois 12+5(−3)=−3.",
      "Correta: a₅=12+(5−1)(−3)=12−12=0, e não −3."
    ],
    "explanation": "Em uma progressão aritmética, aₙ = a₁ + (n−1)r. Substituindo a₁=12, r=−3 e n=5, temos a₅ = 12 + 4×(−3) = 12 − 12 = 0. Portanto, o quinto termo não é −3 e o julgamento correto é Errado.",
    "trap": "Contar cinco passos entre a primeira e a quinta posições.",
    "newExample": "Uma PA com a₁=15 e razão −2 tem a₄=15−6=9.",
    "challenge": "Encontre o sétimo termo da PA 10, 8, 6, ... .",
    "concept": "Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
    "examTip": "Em aₙ=a₁+(n−1)r, esquecer o −1 desloca o resultado por uma razão inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-002-02",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-002",
    "topic": "Progressão aritmética e termo geral",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o oitavo termo da PA com primeiro termo 6 e razão 4?",
    "options": [
      "34",
      "38",
      "30",
      "26"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: a₈=6+(8−1)×4=6+28=34.",
      "Incorreta: 38 usa oito passos de razão quatro, mas há apenas sete.",
      "Incorreta: 30 corresponde ao sétimo termo: 6+6×4.",
      "Incorreta: 26 corresponde ao sexto termo, não ao oitavo."
    ],
    "explanation": "O oitavo termo de uma PA está a sete intervalos de distância do primeiro. Assim, a₈ = a₁ + (8−1)r = 6 + 7×4 = 6 + 28 = 34. O fator é 7, e não 8, porque o primeiro termo corresponde a zero avanços.",
    "trap": "Esquecer a distinção entre número de termos e intervalos.",
    "newExample": "PA a₁=9, r=2 tem a₆=9+5×2=19. O caso ilustra: Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
    "challenge": "Calcule a₁₀ quando a₁=−3 e r=5.",
    "concept": "Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
    "examTip": "Em aₙ=a₁+(n−1)r, esquecer o −1 desloca o resultado por uma razão inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-002-03",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-002",
    "topic": "Progressão aritmética e termo geral",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Numa PA com a₁=7 e razão 3, associe: 1. Razão; 2. Quinto termo; 3. Décimo termo. A) 34; B) 3; C) 19. Qual a associação correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A razão não é 34, valor do décimo termo.",
      "Correta: A razão é 3 (B); a₅=7+4×3=19 (C); a₁₀=7+9×3=34 (A).",
      "Incorreta: A razão é 3 e o quinto termo é 19; a primeira associação os troca.",
      "Incorreta: O quinto termo é 19 e o décimo é 34, não o contrário."
    ],
    "explanation": "A razão é 3 (B); a₅=7+4×3=19 (C); a₁₀=7+9×3=34 (A). A regra utilizada é: Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Trocar razão, índice e valor dos termos na leitura da PA.",
    "newExample": "Com a₁=2 e r=5, temos a₃=12 e a₆=27.",
    "challenge": "Faça associação análoga para a₁=10 e r=−2.",
    "concept": "Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
    "examTip": "Em aₙ=a₁+(n−1)r, esquecer o −1 desloca o resultado por uma razão inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-002-04",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-002",
    "topic": "Progressão aritmética e termo geral",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Numa PA, a quarta parcela vale 17 e a nona vale 42. Mantida a razão, qual é o valor da 12ª parcela?",
    "options": [
      "52",
      "57",
      "62",
      "47"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 52 corresponde ao 11º termo, usando dois aumentos desde o nono.",
      "Correta: Entre o quarto e o nono termos há 5 intervalos, então r=(42−17)/5=5. Assim, a₁₂=42+3×5=57.",
      "Incorreta: 62 usa quatro passos depois da nona posição, chegando à 13ª.",
      "Incorreta: 47 usa apenas um passo, chegando à décima posição."
    ],
    "explanation": "Entre o quarto e o nono termos há 5 intervalos, então r=(42−17)/5=5. Assim, a₁₂=42+3×5=57.",
    "trap": "Esquecer que diferença de posições, e não de valores, determina o número de passos.",
    "newExample": "Se a₂=11 e a₆=27, r=4 e a₈=35.",
    "challenge": "Encontre a₁ quando a₄=17 e r=5.",
    "concept": "Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
    "examTip": "Em aₙ=a₁+(n−1)r, esquecer o −1 desloca o resultado por uma razão inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-003-01",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-003",
    "topic": "Soma de termos de uma PA",
    "type": "ce",
    "difficulty": "media",
    "stem": "A soma dos n primeiros termos de uma PA pode ser calculada por Sₙ=n(a₁+aₙ)/2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A média dos termos de uma PA é (a₁+aₙ)/2; a soma é n vezes essa média.",
      "Incorreta: A fórmula é válida para qualquer PA finita, inclusive com razão negativa."
    ],
    "explanation": "A média dos termos de uma PA é (a₁+aₙ)/2; a soma é n vezes essa média.",
    "trap": "Somar apenas primeiro e último sem multiplicar pelo número de termos.",
    "newExample": "A PA 4, 7, 10, 13 soma 4(4+13)/2=34.",
    "challenge": "Aplique a fórmula à PA 10, 8, 6, 4, 2.",
    "concept": "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2.",
    "examTip": "Nunca use n sem contar quantas parcelas existem; aₙ e Sₙ representam coisas diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-003-02",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-003",
    "topic": "Soma de termos de uma PA",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma PA tem 10 termos, primeiro termo 1 e último termo 19. A soma de todos os termos é ____.",
    "options": [
      "90",
      "95",
      "100",
      "190"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 90 resulta de somar nove vezes a média, mas existem dez termos.",
      "Incorreta: 95 não corresponde ao produto 10×10.",
      "Correta: S=10(1+19)/2=100, pois a média dos extremos vale 10.",
      "Incorreta: 190 resulta de não dividir por 2 o produto 10×20."
    ],
    "explanation": "S=10(1+19)/2=100, pois a média dos extremos vale 10. A regra utilizada é: A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Não dividir por dois ao aplicar a média dos extremos.",
    "newExample": "Na PA 3, 6, 9, 12, 15, a soma é 5(3+15)/2=45.",
    "challenge": "Some a PA de cinco termos 2, 5, 8, 11, 14.",
    "concept": "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2.",
    "examTip": "Nunca use n sem contar quantas parcelas existem; aₙ e Sₙ representam coisas diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-003-03",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-003",
    "topic": "Soma de termos de uma PA",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma PA inicia em 6, cresce de quatro em quatro e contém 12 termos. Quanto vale a soma desses 12 termos?",
    "options": [
      "312",
      "336",
      "360",
      "300"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 312 corresponderia a último termo 46, isto é, à posição anterior.",
      "Correta: O último termo é a₁₂=6+11×4=50. Soma S₁₂=12(6+50)/2=336.",
      "Incorreta: 360 surge ao usar 54 como último termo e acrescentar um passo indevido.",
      "Incorreta: 300 não corresponde à média (6+50)/2=28 multiplicada por 12."
    ],
    "explanation": "O último termo é a₁₂=6+11×4=50. Soma S₁₂=12(6+50)/2=336. A regra utilizada é: A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Confundir o termo final aₙ com o índice n ao montar a soma.",
    "newExample": "Para a₁=5, r=3 e n=6, a₆=20 e S₆=6(5+20)/2=75.",
    "challenge": "Some os oito primeiros termos da PA a₁=4, r=5.",
    "concept": "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2.",
    "examTip": "Nunca use n sem contar quantas parcelas existem; aₙ e Sₙ representam coisas diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-003-04",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-003",
    "topic": "Soma de termos de uma PA",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um auditório tem oito filas. A primeira possui 15 assentos e cada fila seguinte possui três assentos a mais. Quantos assentos existem no total?",
    "options": [
      "180",
      "192",
      "204",
      "216"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 180 resulta de trabalhar com média ou número de filas incorreto.",
      "Incorreta: 192 é inferior ao total de 8×25,5=204, calculado pela média correta.",
      "Correta: As filas formam PA: a₈=15+7×3=36 e S₈=8(15+36)/2=204 assentos.",
      "Incorreta: 216 resulta de atribuir média 27, maior do que a média dos extremos 25,5."
    ],
    "explanation": "As filas formam PA: a₈=15+7×3=36 e S₈=8(15+36)/2=204 assentos.",
    "trap": "Responder a quantidade da última fila em vez do total do auditório.",
    "newExample": "Se há 5 filas com 10, 12, 14, 16 e 18 cadeiras, o total é 70.",
    "challenge": "Se forem acrescentadas duas filas com o mesmo padrão, qual o novo total?",
    "concept": "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2.",
    "examTip": "Nunca use n sem contar quantas parcelas existem; aₙ e Sₙ representam coisas diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-004-01",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-004",
    "topic": "Progressão geométrica e termo geral",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na PG 3, 6, 12, 24, ..., cujo quociente entre termos é 2, o quinto termo vale 36.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 36 seria obtido adicionando 12, mas PG aplica multiplicação por 2.",
      "Correta: Cada termo é o dobro do anterior; depois de 24 vem 48, não 36."
    ],
    "explanation": "Cada termo é o dobro do anterior; depois de 24 vem 48, não 36.",
    "trap": "Confundir aumento por diferença com multiplicação por razão.",
    "newExample": "Na PG 4, 12, 36, ... o quarto termo é 108.",
    "challenge": "Calcule o sexto termo da PG 1, 3, 9, ... .",
    "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
    "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-004-02",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-004",
    "topic": "Progressão geométrica e termo geral",
    "type": "classica",
    "difficulty": "media",
    "stem": "Numa PG com primeiro termo 2 e razão 3, qual é o quinto termo?",
    "options": [
      "54",
      "81",
      "162",
      "486"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 54 é o quarto termo, pois 2×3³=54.",
      "Incorreta: 81 ignora o primeiro termo 2 e conserva só 3⁴.",
      "Correta: a₅=2×3^(5−1)=2×81=162.",
      "Incorreta: 486 aplica potência 3⁵, um passo a mais que o necessário."
    ],
    "explanation": "Em uma progressão geométrica, cada termo é o anterior multiplicado pela razão. Do primeiro ao quinto ocorrem quatro multiplicações por 3. Logo, a₅ = a₁×q⁴ = 2×3⁴ = 2×81 = 162.",
    "trap": "Elevar a razão a n em vez de n−1.",
    "newExample": "Se a₁=5 e q=2, o quinto termo é 5×16=80.",
    "challenge": "Calcule o quarto termo da PG com a₁=−3 e q=2.",
    "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
    "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-004-03",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-004",
    "topic": "Progressão geométrica e termo geral",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Para a PG de primeiro termo −2 e razão −3, julgue: I. O segundo termo é 6. II. O terceiro termo é 18. III. O quarto termo é 54. Qual sequência V/F?",
    "options": [
      "F, V, V",
      "V, V, F",
      "V, F, V",
      "F, F, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira, pois (−2)×(−3)=6.",
      "Incorreta: II é falsa porque 6×(−3)=−18.",
      "Correta: Os termos são −2, 6, −18, 54: I e III são verdadeiras e II é falsa por erro de sinal.",
      "Incorreta: I é verdadeira, já que o primeiro produto de dois negativos é positivo."
    ],
    "explanation": "Os termos são −2, 6, −18, 54: I e III são verdadeiras e II é falsa por erro de sinal.",
    "trap": "Ao elevar razão negativa, o sinal depende da paridade do expoente.",
    "newExample": "PG com a₁=3 e q=−2: 3, −6, 12, −24.",
    "challenge": "Encontre o quinto termo para a₁=−1 e q=−2.",
    "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
    "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-004-04",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-004",
    "topic": "Progressão geométrica e termo geral",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma equipe arquiva 64 documentos na primeira rodada, e em cada rodada seguinte arquiva metade da anterior. Quantos documentos arquivará na quarta rodada?",
    "options": [
      "16",
      "8",
      "4",
      "32"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 16 é a terceira rodada, não a quarta.",
      "Correta: A PG é 64, 32, 16, 8. Pelo termo geral, a₄=64(1/2)³=8.",
      "Incorreta: 4 seria o valor da quinta rodada.",
      "Incorreta: 32 é o total da segunda rodada."
    ],
    "explanation": "A PG é 64, 32, 16, 8. Pelo termo geral, a₄=64(1/2)³=8. A regra utilizada é: Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Confundir a quantidade da quarta rodada com o acumulado de todas as rodadas.",
    "newExample": "Uma PG 80, 40, 20, 10 tem quarto termo 10.",
    "challenge": "Qual é a soma de documentos das quatro primeiras rodadas do exemplo?",
    "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
    "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-005-01",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-005",
    "topic": "Somas e problemas contextualizados de progressões",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se uma PG possui razão q=1 e primeiro termo a₁, a soma dos n primeiros termos é n×a₁.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Com q=1, todos os termos são iguais a a₁; adicionar n parcelas produz n×a₁.",
      "Incorreta: Não se usa denominador q−1=0; nesse caso a soma é simplesmente n vezes o termo."
    ],
    "explanation": "Com q=1, todos os termos são iguais a a₁; adicionar n parcelas produz n×a₁.",
    "trap": "Aplicar fórmula de quociente com denominador zero quando q=1.",
    "newExample": "PG 7, 7, 7, 7 tem razão 1 e soma 28.",
    "challenge": "Calcule a soma dos primeiros oito termos de uma PG com a₁=5 e q=1.",
    "concept": "Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁.",
    "examTip": "Distinguir o valor do último período do valor acumulado e conferir a condição q≠1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-005-02",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-005",
    "topic": "Somas e problemas contextualizados de progressões",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Na PG 3, 6, 12, 24, a razão q e a soma dos quatro termos são, respectivamente, ____ e ____.",
    "options": [
      "3; 45",
      "2; 48",
      "2; 45",
      "3; 48"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A razão é 2, pois 6/3=2, e não 3.",
      "Incorreta: 48 corresponde ao dobro do último termo, não à soma.",
      "Correta: Cada termo é o dobro do anterior, q=2; a soma é 3+6+12+24=45.",
      "Incorreta: A razão não é 3 e a soma não é 48."
    ],
    "explanation": "Cada termo é o dobro do anterior, q=2; a soma é 3+6+12+24=45.",
    "trap": "Trocar razão multiplicativa com o primeiro termo ou a última parcela.",
    "newExample": "A PG 2,4,8,16 tem q=2 e soma 30.",
    "challenge": "Encontre q e S₄ para 5, 15, 45, 135.",
    "concept": "Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁.",
    "examTip": "Distinguir o valor do último período do valor acumulado e conferir a condição q≠1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-005-03",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-005",
    "topic": "Somas e problemas contextualizados de progressões",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma campanha distribui, ao longo de cinco dias, 5, 10, 20, 40 e 80 materiais por dia. Quantos materiais foram distribuídos no total?",
    "options": [
      "150",
      "160",
      "155",
      "80"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 150 omite parte do primeiro dia ou soma incorretamente a sequência.",
      "Incorreta: 160 é o dobro do último valor, não a soma dos cinco dias.",
      "Correta: Os valores formam PG de razão 2; S₅=5(2⁵−1)/(2−1)=5×31=155.",
      "Incorreta: 80 é somente a distribuição do último dia."
    ],
    "explanation": "Os valores formam PG de razão 2; S₅=5(2⁵−1)/(2−1)=5×31=155. A regra utilizada é: Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Responder o último termo da sequência em lugar do total acumulado.",
    "newExample": "A distribuição 2,4,8,16 totaliza 30 unidades em quatro períodos.",
    "challenge": "Se houver um sexto dia dobrando 80, qual será o total acumulado?",
    "concept": "Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁.",
    "examTip": "Distinguir o valor do último período do valor acumulado e conferir a condição q≠1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-17-005-04",
    "moduleId": "MAT-17",
    "subtopicId": "MAT-17-005",
    "topic": "Somas e problemas contextualizados de progressões",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. Soma de 3, 6, 9, 12 (PA); 2. Soma de 3, 6, 12, 24 (PG); 3. Quarto termo da PG 3, 6, 12, 24. A) 24; B) 30; C) 45. Qual associação correta?",
    "options": [
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A soma da PA é 30 e da PG é 45, não o inverso.",
      "Correta: Na PA, S₄=3+6+9+12=30 (B). Na PG, S₄=45 (C). O quarto termo da PG é 24 (A).",
      "Incorreta: 24 é o quarto termo da PG, não a soma da PA.",
      "Incorreta: 24 é a parcela final da PG, enquanto a soma de suas parcelas é 45."
    ],
    "explanation": "Na PA, S₄=3+6+9+12=30 (B). Na PG, S₄=45 (C). O quarto termo da PG é 24 (A).",
    "trap": "Confundir soma da sequência com um de seus termos.",
    "newExample": "Para PA 2,4,6 e PG 2,4,8, as somas são 12 e 14, respectivamente.",
    "challenge": "Compare as somas dos cinco primeiros termos de PA e PG iniciadas em 1 com razão 2.",
    "concept": "Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁.",
    "examTip": "Distinguir o valor do último período do valor acumulado e conferir a condição q≠1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-001-01",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma unidade de comprimento equivalente a 1 centímetro corresponde exatamente a 100 milímetros.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 100 milímetros correspondem a 10 centímetros, e não a 1 centímetro.",
      "Correta: Um centímetro equivale a 10 milímetros, pois 10⁻² m / 10⁻³ m = 10."
    ],
    "explanation": "Um centímetro equivale a 10 milímetros, pois 10⁻² m / 10⁻³ m = 10.",
    "trap": "Confundir diferença de um prefixo decimal com dois fatores de dez.",
    "newExample": "3 cm=30 mm e 80 mm=8 cm. O caso ilustra: No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "challenge": "Converta 4,5 cm em milímetros.",
    "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-001-02",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Quantos metros correspondem a 0,035 quilômetro?",
    "options": [
      "0,35 m",
      "3,5 m",
      "350 m",
      "35 m"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: 0,35 m seria mil vezes menor do que o valor real.",
      "Incorreta: 3,5 m usa fator 100, insuficiente para quilômetros.",
      "Incorreta: 350 m resultaria de multiplicar por 10.000.",
      "Correta: 0,035×1000=35; cada quilômetro contém mil metros."
    ],
    "explanation": "0,035×1000=35; cada quilômetro contém mil metros. A regra utilizada é: No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Mover a vírgula uma casa a mais ou a menos ao trocar km por m.",
    "newExample": "0,006 km=6 m, pois 0,006×1000=6.",
    "challenge": "Quantos centímetros há em 0,012 km?",
    "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-001-03",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 0,4 km equivale a 400 m. II. 2.800 mm equivalem a 2,8 m. III. 2,5 m equivalem a 2.500 cm. Qual sequência V/F?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: 0,4×1000=400; II: 2800÷1000=2,8; III é falsa, pois 2,5×100=250 cm.",
      "Incorreta: II é verdadeira porque 1 m=1000 mm; III é falsa.",
      "Incorreta: I é verdadeira, porque 0,4 km=400 m.",
      "Incorreta: III é falsa: 2.500 cm seriam 25 metros."
    ],
    "explanation": "I: 0,4×1000=400; II: 2800÷1000=2,8; III é falsa, pois 2,5×100=250 cm.",
    "trap": "Aplicar fator 1000 da conversão para milímetros também à conversão para centímetros.",
    "newExample": "0,75 m=75 cm=750 mm. O caso ilustra: No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "challenge": "Converta 0,08 km para centímetros.",
    "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-001-04",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três perfis metálicos medem 125 cm cada e serão alinhados sem sobreposição. Qual o comprimento total, em metros?",
    "options": [
      "37,5 m",
      "3,75 m",
      "0,375 m",
      "375 m"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 37,5 m surge ao dividir por apenas 10, como se 1 m=10 cm.",
      "Correta: 3×125=375 cm; dividindo por 100, obtemos 3,75 m.",
      "Incorreta: 0,375 m divide por 1000 indevidamente.",
      "Incorreta: 375 é o valor em centímetros, não em metros."
    ],
    "explanation": "3×125=375 cm; dividindo por 100, obtemos 3,75 m. A regra utilizada é: No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Somar valores em cm e apresentar o resultado como se estivesse em m.",
    "newExample": "Dois segmentos de 80 cm somam 160 cm=1,6 m.",
    "challenge": "Quantos segmentos de 75 cm cabem, sem cortes, em um total de 3 m?",
    "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-002-01",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um metro cúbico de capacidade corresponde a 1.000 litros, pois 1 m³ equivale a 1.000 dm³.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Como 1 m=10 dm, 1 m³=(10 dm)³=1000 dm³, e cada dm³ corresponde a 1 L.",
      "Incorreta: O fator cúbico 10³ produz 1000, portanto a conversão em litros está correta."
    ],
    "explanation": "Como 1 m=10 dm, 1 m³=(10 dm)³=1000 dm³, e cada dm³ corresponde a 1 L.",
    "trap": "Não elevar ao cubo o fator entre metro e decímetro.",
    "newExample": "0,02 m³ equivalem a 20 L. O caso ilustra: 1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
    "challenge": "Converta 1,25 m³ em litros.",
    "concept": "1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
    "examTip": "Não transforme quilograma em litro sem densidade; massa e capacidade são grandezas distintas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-002-02",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: 1. 1 kg; 2. 1 L; 3. 1 m³. A) 1000 litros; B) 1000 gramas; C) 1000 mililitros. Qual associação correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Quilograma é unidade de massa e equivale a 1000 gramas, não a 1000 litros.",
      "Incorreta: 1 L equivale a 1000 mL (C), enquanto 1 m³ equivale a 1000 litros (A).",
      "Incorreta: 1 kg corresponde a 1000 gramas (B) e 1 m³ corresponde a 1000 litros (A).",
      "Correta: 1 kg=1000 g (B); 1 L=1000 mL (C); 1 m³=1000 L (A)."
    ],
    "explanation": "1 kg=1000 g (B); 1 L=1000 mL (C); 1 m³=1000 L (A). A regra utilizada é: 1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Relacionar quilograma com litro sem informação de densidade.",
    "newExample": "2 dm³=2 L=2000 mL, ao passo que 2 kg=2000 g.",
    "challenge": "Converta 0,4 m³ em litros e mililitros.",
    "concept": "1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
    "examTip": "Não transforme quilograma em litro sem densidade; massa e capacidade são grandezas distintas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-002-03",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um tanque retangular mede 0,5 m de comprimento, 0,6 m de largura e 0,4 m de altura. Qual é seu volume, em litros?",
    "options": [
      "12 L",
      "120 L",
      "1.200 L",
      "0,12 L"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 12 L usa fator de conversão 100 em vez de 1000.",
      "Correta: V=0,5×0,6×0,4=0,12 m³. Como 1 m³=1000 L, o tanque comporta 120 L.",
      "Incorreta: 1.200 L aplica um zero excedente à conversão do volume.",
      "Incorreta: 0,12 é o valor em m³, não em litros."
    ],
    "explanation": "V=0,5×0,6×0,4=0,12 m³. Como 1 m³=1000 L, o tanque comporta 120 L.",
    "trap": "Deixar o produto de três dimensões em m³ sem convertê-lo a L.",
    "newExample": "Caixa de 1 m×0,2 m×0,3 m possui 0,06 m³, ou 60 L.",
    "challenge": "Calcule os litros em uma caixa 0,4 m×0,5 m×0,5 m.",
    "concept": "1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
    "examTip": "Não transforme quilograma em litro sem densidade; massa e capacidade são grandezas distintas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-002-04",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. 2,5 L são 2.500 mL. II. 3.500 cm³ são 3,5 L. III. Qualquer substância de 1 kg ocupa exatamente 1 L, independentemente de sua densidade. Quais são corretas?",
    "options": [
      "I e III, somente",
      "II e III, somente",
      "I e II, somente",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é falsa, pois materiais diferentes têm densidades distintas.",
      "Incorreta: I é verdadeira: 2,5×1000=2500 mL.",
      "Correta: I: multiplicar por 1000. II: 1000 cm³=1 L, logo 3500 cm³=3,5 L. III é falsa, pois a relação entre massa e volume depende da densidade.",
      "Incorreta: III é falsa, de modo que não se podem aceitar as três."
    ],
    "explanation": "I: multiplicar por 1000. II: 1000 cm³=1 L, logo 3500 cm³=3,5 L. III é falsa, pois a relação entre massa e volume depende da densidade.",
    "trap": "Confundir unidades de massa com capacidade e supor densidade universal.",
    "newExample": "A relação V=m/ρ permite calcular volume se massa e densidade forem conhecidas.",
    "challenge": "Converta 0,08 m³ em cm³ e em litros.",
    "concept": "1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
    "examTip": "Não transforme quilograma em litro sem densidade; massa e capacidade são grandezas distintas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-003-01",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma duração de 1 hora e 20 minutos pode ser representada exatamente por 1,20 hora decimal.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1,20 h representa 1 h e 0,20×60=12 minutos.",
      "Correta: 20 minutos equivalem a 20/60=1/3 h; a duração é 1⅓ h≈1,333 h, não 1,20 h."
    ],
    "explanation": "20 minutos equivalem a 20/60=1/3 h; a duração é 1⅓ h≈1,333 h, não 1,20 h.",
    "trap": "Tratar minutos como centésimos de hora em vez de sexagésimos.",
    "newExample": "1 h 15 min=1,25 h porque 15/60=0,25.",
    "challenge": "Quanto é 2 h 40 min em horas decimais?",
    "concept": "1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
    "examTip": "Nunca transforme 45 minutos em 0,45 h: 45 min=0,75 h.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-003-02",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma reunião dura 2 h 45 min. Qual é a duração em minutos?",
    "options": [
      "145 min",
      "165 min",
      "245 min",
      "175 min"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 145 usa 50 minutos por hora, e não 60.",
      "Correta: 2×60+45=165 minutos; duas horas correspondem a 120 minutos.",
      "Incorreta: 245 é apenas a concatenação dos números 2 e 45.",
      "Incorreta: 175 acrescenta dez minutos indevidos."
    ],
    "explanation": "2×60+45=165 minutos; duas horas correspondem a 120 minutos. A regra utilizada é: 1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Juntar os dígitos da hora e dos minutos em lugar de converter as unidades.",
    "newExample": "1 h 35 min=60+35=95 min. O caso ilustra: 1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
    "challenge": "Transforme 3 h 12 min em minutos.",
    "concept": "1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
    "examTip": "Nunca transforme 45 minutos em 0,45 h: 45 min=0,75 h.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-003-03",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um plantão começa às 23h20 e termina à 1h05 do dia seguinte, sem pausas. Qual é a duração?",
    "options": [
      "85 min",
      "105 min",
      "125 min",
      "145 min"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 85 min omite vinte minutos da duração atravessando a meia-noite.",
      "Correta: De 23h20 até 00h00 decorrem 40 minutos; depois mais 65 minutos até 1h05. Total 105 min = 1h45.",
      "Incorreta: 125 min excede em vinte minutos a duração correta.",
      "Incorreta: 145 min considera uma diferença de horas maior que a real."
    ],
    "explanation": "De 23h20 até 00h00 decorrem 40 minutos; depois mais 65 minutos até 1h05. Total 105 min = 1h45.",
    "trap": "Esquecer que o horário final pertence ao dia seguinte.",
    "newExample": "De 22h50 às 00h20 do dia seguinte decorrem 90 minutos.",
    "challenge": "Um evento começa às 21h35 e termina às 00h10; calcule sua duração.",
    "concept": "1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
    "examTip": "Nunca transforme 45 minutos em 0,45 h: 45 min=0,75 h.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-003-04",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 1,5 h equivale a 90 min. II. 75 min equivale a 1,25 h. III. 2 h 30 min equivale a 2,30 h na notação decimal. Qual sequência V/F?",
    "options": [
      "F, V, F",
      "V, V, F",
      "V, F, V",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: I é verdadeira porque uma hora e meia são 90 minutos.",
      "Correta: I: 1,5×60=90. II: 75/60=1,25. III é falsa: meia hora vale 0,5 h, logo 2h30=2,5 h.",
      "Incorreta: II é verdadeira porque 0,25×60=15 min.",
      "Incorreta: III é falsa: 30 minutos não são 0,30 hora decimal."
    ],
    "explanation": "I: 1,5×60=90. II: 75/60=1,25. III é falsa: meia hora vale 0,5 h, logo 2h30=2,5 h.",
    "trap": "Confundir separador decimal com o separador entre horas e minutos.",
    "newExample": "0,75 h=45 min; 1,75 h=1 h 45 min.",
    "challenge": "Converta 2 h 18 min para horas decimais.",
    "concept": "1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
    "examTip": "Nunca transforme 45 minutos em 0,45 h: 45 min=0,75 h.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-004-01",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma superfície de 1 m² corresponde exatamente a uma superfície de 10.000 cm².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O lado de um quadrado de 1 m tem 100 cm; sua área é 100×100=10.000 cm².",
      "Incorreta: O fator linear 100 deve ser elevado ao quadrado, por isso o valor está correto."
    ],
    "explanation": "O lado de um quadrado de 1 m tem 100 cm; sua área é 100×100=10.000 cm².",
    "trap": "Aplicar somente fator linear 100 em conversão de unidades quadradas.",
    "newExample": "0,1 m² equivale a 1.000 cm². O caso ilustra: Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
    "challenge": "Quantos cm² representam 3,2 m²?",
    "concept": "Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
    "examTip": "Na troca de m² por cm² use 10.000, não 100; área não é comprimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-004-02",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: 0,5 m² equivale a ____ cm²; 2 hectares equivalem a ____ m².",
    "options": [
      "500; 2.000",
      "5.000; 20.000",
      "50.000; 2.000",
      "5.000; 2.000"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Ambos os fatores estão reduzidos em dez vezes.",
      "Correta: 0,5×10.000=5.000 cm². Como 1 ha=10.000 m², dois hectares são 20.000 m².",
      "Incorreta: 0,5 m² não equivale a 50.000 cm², e 2 ha não são 2.000 m².",
      "Incorreta: Um hectare equivale a 10.000 m², e não a 1.000 m²."
    ],
    "explanation": "0,5×10.000=5.000 cm². Como 1 ha=10.000 m², dois hectares são 20.000 m².",
    "trap": "Confundir fatores de área com fatores de comprimento.",
    "newExample": "0,25 m²=2.500 cm²; 3 ha=30.000 m².",
    "challenge": "Converta 7.500 cm² em m².",
    "concept": "Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
    "examTip": "Na troca de m² por cm² use 10.000, não 100; área não é comprimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-004-03",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma sala retangular tem 3 m de largura e 250 cm de comprimento. Qual é a área, em m²?",
    "options": [
      "7,5 m²",
      "750 m²",
      "75 m²",
      "5,5 m²"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 250 cm=2,5 m. A área é 3×2,5=7,5 m².",
      "Incorreta: 750 é o produto 3×250 sem converter cm em m.",
      "Incorreta: 75 resulta de converter 250 cm em 25 m, e não 2,5 m.",
      "Incorreta: 5,5 é a soma dos lados em metros, não o produto para obter área."
    ],
    "explanation": "Antes de calcular a área, converta todas as medidas para a mesma unidade: 250 cm = 2,5 m. Como a sala é retangular, A = largura × comprimento = 3 m × 2,5 m = 7,5 m². O resultado deve estar em unidades quadradas.",
    "trap": "Multiplicar comprimentos em unidades incompatíveis e apresentar m².",
    "newExample": "Uma sala 4 m×150 cm tem área 4×1,5=6 m².",
    "challenge": "Calcule área de um piso 2,4 m por 180 cm.",
    "concept": "Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
    "examTip": "Na troca de m² por cm² use 10.000, não 100; área não é comprimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-004-04",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Duas áreas retangulares sem sobreposição medem 4 m×3 m e 2 m×1,5 m. Cada caixa de revestimento cobre exatamente 3 m², sem perdas. Quantas caixas são necessárias?",
    "options": [
      "4 caixas",
      "6 caixas",
      "5 caixas",
      "7 caixas"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Quatro caixas cobrem apenas 12 m², insuficientes para as duas áreas.",
      "Incorreta: Seis caixas cobririam 18 m², mais do que necessário sem perdas.",
      "Correta: As áreas são 12 m² e 3 m². Total=15 m²; cada caixa cobre 3 m², logo 15/3=5 caixas.",
      "Incorreta: Sete caixas cobririam 21 m², excedendo o total sem justificativa."
    ],
    "explanation": "As áreas são 12 m² e 3 m². Total=15 m²; cada caixa cobre 3 m², logo 15/3=5 caixas.",
    "trap": "Confundir perímetro com área e desconsiderar uma das superfícies.",
    "newExample": "Áreas 6 m² e 8 m² somam 14 m²; com caixas de 2 m² são necessárias 7 caixas.",
    "challenge": "Se uma das áreas aumentar para 4 m×4 m, quantas caixas de 3 m² serão necessárias ao todo?",
    "concept": "Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
    "examTip": "Na troca de m² por cm² use 10.000, não 100; área não é comprimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-005-01",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "ce",
    "difficulty": "media",
    "stem": "A velocidade escalar de 72 km/h equivale a 72 m/s, pois as duas unidades medem velocidade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Unidades diferentes medem a mesma grandeza, mas a conversão não preserva o valor numérico.",
      "Correta: Para converter km/h em m/s divide-se por 3,6: 72/3,6=20 m/s."
    ],
    "explanation": "Para converter km/h em m/s divide-se por 3,6: 72/3,6=20 m/s.",
    "trap": "Esquecer o fator 3,6 entre km/h e m/s.",
    "newExample": "36 km/h=10 m/s; 18 km/h=5 m/s.",
    "challenge": "Converta 90 km/h para m/s.",
    "concept": "Velocidade média escalar=distância percorrida/tempo gasto; 1 m/s=3,6 km/h.",
    "examTip": "Velocidade média usa distância e tempo totais; tempos de trechos precisam ser somados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-005-02",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um ônibus percorre 120 km em 2 h 30 min. Qual é sua velocidade média escalar, em km/h?",
    "options": [
      "40 km/h",
      "50 km/h",
      "48 km/h",
      "60 km/h"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 40 km/h seria o resultado de dividir a distância por 3 horas.",
      "Incorreta: 50 km/h não resulta do tempo total 2,5 h.",
      "Correta: 2 h 30 min=2,5 h. Assim, v=120/2,5=48 km/h.",
      "Incorreta: 60 km/h seria o resultado de usar só duas horas."
    ],
    "explanation": "2 h 30 min=2,5 h. Assim, v=120/2,5=48 km/h. A regra utilizada é: Velocidade média escalar=distância percorrida/tempo gasto; 1 m/s=3,6 km/h. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Tomar 2 h 30 min como 2,30 horas ou ignorar os trinta minutos.",
    "newExample": "Percorrer 90 km em 1,5 h produz velocidade média de 60 km/h.",
    "challenge": "Encontre a velocidade média de 135 km em 2 h 15 min.",
    "concept": "Velocidade média escalar=distância percorrida/tempo gasto; 1 m/s=3,6 km/h.",
    "examTip": "Velocidade média usa distância e tempo totais; tempos de trechos precisam ser somados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-005-03",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere I. 15 m/s correspondem a 54 km/h. II. 36 km/h equivalem a 10 m/s. III. Em dois trechos de mesma distância, um a 60 km/h e outro a 30 km/h, a velocidade média do percurso é 45 km/h. Quais estão corretas?",
    "options": [
      "Apenas II e III",
      "I, II e III",
      "Apenas I e III",
      "Apenas I e II"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III é falsa: média das velocidades não substitui distância total/tempo total.",
      "Incorreta: III é falsa: os tempos dos trechos são diferentes.",
      "Incorreta: II é verdadeira, pois 36/3,6=10, enquanto III é falsa.",
      "Correta: I: 15×3,6=54. II: 36/3,6=10. III é falsa: para 60 km em cada trecho, o tempo é 1 h+2 h, e a média é 120/3=40 km/h."
    ],
    "explanation": "I: 15×3,6=54. II: 36/3,6=10. III é falsa: para 60 km em cada trecho, o tempo é 1 h+2 h, e a média é 120/3=40 km/h.",
    "trap": "Usar média aritmética de velocidades em trechos de distâncias iguais e tempos diferentes.",
    "newExample": "Em trechos iguais de 40 km a 40 e 20 km/h, os tempos são 1 h e 2 h, média 80/3 km/h.",
    "challenge": "Calcule a média de dois trechos de 90 km, feitos a 90 e 45 km/h.",
    "concept": "Velocidade média escalar=distância percorrida/tempo gasto; 1 m/s=3,6 km/h.",
    "examTip": "Velocidade média usa distância e tempo totais; tempos de trechos precisam ser somados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-18-005-04",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma equipe percorre 60 km a 60 km/h e retorna pelos mesmos 60 km a 30 km/h. Qual é a velocidade média escalar de toda a viagem?",
    "options": [
      "45 km/h",
      "40 km/h",
      "50 km/h",
      "30 km/h"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 45 km/h é a média aritmética entre 60 e 30, inadequada porque os tempos diferem.",
      "Correta: Ida: 60/60=1 h. Volta: 60/30=2 h. Percurso total=120 km em 3 h, logo v=40 km/h.",
      "Incorreta: 50 km/h não decorre do total 120 km/3 h.",
      "Incorreta: 30 km/h é apenas a velocidade do retorno, não do percurso total."
    ],
    "explanation": "Ida: 60/60=1 h. Volta: 60/30=2 h. Percurso total=120 km em 3 h, logo v=40 km/h.",
    "trap": "Tirar a média simples de velocidades sem ponderar os tempos dos trechos.",
    "newExample": "Para 30 km a 30 km/h e mais 30 km a 60 km/h, a média é 60/(1+0,5)=40 km/h.",
    "challenge": "Se cada trecho medir 90 km, com as mesmas velocidades, qual será a média total?",
    "concept": "Velocidade média escalar=distância percorrida/tempo gasto; 1 m/s=3,6 km/h.",
    "examTip": "Velocidade média usa distância e tempo totais; tempos de trechos precisam ser somados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,
  {
    "id": "Q-MAT-19-001-01",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em duas retas paralelas cortadas por uma transversal, ângulos alternos internos são congruentes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O paralelismo garante a igualdade das medidas de ângulos alternos internos.",
      "Incorreta: A afirmação é verdadeira justamente por se tratar de retas paralelas."
    ],
    "explanation": "O paralelismo garante a igualdade das medidas de ângulos alternos internos.",
    "trap": "Usar a propriedade sem conferir se as retas são paralelas.",
    "newExample": "Se um alterno interno mede 48°, o outro também mede 48°.",
    "challenge": "Se um colateral interno mede 48°, encontre seu par.",
    "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
    "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-001-02",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Julgue: I. Dois ângulos complementares somam 90°. II. Dois suplementares somam 180°. III. Ângulos opostos pelo vértice têm mesma medida. Qual a sequência?",
    "options": [
      "V, V, F",
      "V, F, V",
      "V, V, V",
      "F, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é verdadeira: opostos pelo vértice são congruentes.",
      "Incorreta: II é verdadeira: suplementares somam 180°.",
      "Correta: As três propriedades são corretas: 90°, 180° e congruência dos opostos pelo vértice.",
      "Incorreta: I é verdadeira: complementares somam 90°."
    ],
    "explanation": "As três propriedades são corretas: 90°, 180° e congruência dos opostos pelo vértice.",
    "trap": "Confundir complementar (90°) com suplementar (180°).",
    "newExample": "Se o ângulo vale 35°, seu complemento é 55° e seu suplemento é 145°.",
    "challenge": "Explique por que um ângulo obtuso não pode ter complemento positivo.",
    "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
    "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-001-03",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Duas ruas paralelas são cruzadas por uma transversal. Dois ângulos colaterais internos medem (3x+10)° e (2x+20)°. Quanto vale x?",
    "options": [
      "26",
      "30",
      "28",
      "32"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: x=26 produz soma angular 160°, diferente de 180°.",
      "Correta: Colaterais internos em paralelas são suplementares: 3x+10+2x+20=180, 5x=150, x=30.",
      "Incorreta: x=28 gera soma angular 170°, diferente de 180°.",
      "Incorreta: x=32 gera soma angular 190°, não suplementar."
    ],
    "explanation": "Colaterais internos em paralelas são suplementares: 3x+10+2x+20=180, 5x=150, x=30.",
    "trap": "Tomar colaterais internos como ângulos iguais em vez de suplementares.",
    "newExample": "Se os dois ângulos são 4x e 2x+30, então 6x+30=180 e x=25.",
    "challenge": "Calcule as medidas dos dois ângulos para x=30.",
    "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
    "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-001-04",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Duas retas paralelas são cortadas por uma transversal. Um ângulo agudo mede 58°. I. O alterno interno correspondente mede 58°. II. O seu adjacente linear mede 122°. III. Seu complemento mede 32°. Assinale.",
    "options": [
      "Apenas I e II",
      "Apenas I e III",
      "I, II e III",
      "Apenas II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III também é verdadeira porque 58+32=90.",
      "Incorreta: II também é verdadeira porque 58+122=180.",
      "Correta: Alterno interno=58°, suplementar=180−58=122° e complemento=90−58=32°; as três proposições valem.",
      "Incorreta: I também é verdadeira por paralelismo."
    ],
    "explanation": "Alterno interno=58°, suplementar=180−58=122° e complemento=90−58=32°; as três proposições valem.",
    "trap": "Confundir pares geométricos com operações diferentes entre 90° e 180°.",
    "newExample": "Para ângulo de 40°, suplemento 140° e complemento 50°.",
    "challenge": "Que aconteceria com o complemento se o ângulo fosse obtuso?",
    "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
    "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-002-01",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Três segmentos com medidas 4 cm, 5 cm e 9 cm podem formar um triângulo não degenerado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A igualdade na soma dos menores com o maior impede um triângulo de área positiva.",
      "Correta: A desigualdade triangular é estrita: 4+5=9, logo os segmentos ficam alinhados e não formam triângulo."
    ],
    "explanation": "A desigualdade triangular é estrita: 4+5=9, logo os segmentos ficam alinhados e não formam triângulo.",
    "trap": "Aceitar igualdade em vez de exigir soma estritamente maior.",
    "newExample": "Lados 4, 5 e 8 formam triângulo porque 4+5>8.",
    "challenge": "Verifique se 7, 8 e 16 podem formar triângulo.",
    "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
    "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-002-02",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Dois ângulos internos de um triângulo medem 45° e 65°. Qual é o terceiro ângulo?",
    "options": [
      "60°",
      "65°",
      "70°",
      "80°"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 60° somado a 45° e 65° dá apenas 170°.",
      "Incorreta: 65° não completa a soma de 180°, mas gera 175°.",
      "Correta: A soma interna é 180°: 180−45−65=70°.",
      "Incorreta: 80° geraria total de 190°, acima de 180°."
    ],
    "explanation": "A soma dos três ângulos internos de qualquer triângulo plano é 180°. Subtraindo os dois conhecidos, o terceiro vale 180° − (45° + 65°) = 180° − 110° = 70°. Não se deve confundir a soma interna com a medida de um ângulo externo.",
    "trap": "Achar que a soma interna vale 360° como a de um quadrilátero.",
    "newExample": "Se dois ângulos medem 40° e 80°, o terceiro é 60°.",
    "challenge": "Classifique um triângulo cujos ângulos são 45°, 65° e 70°.",
    "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
    "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-002-03",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Um triângulo isósceles possui ângulo do vértice igual a 44°. Julgue: I. Cada ângulo da base vale 68°. II. É acutângulo. III. Seus três lados têm a mesma medida. Qual sequência V/F?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os ângulos da base são (180−44)/2=68°. Todos são agudos, mas isósceles não exige três lados iguais.",
      "Incorreta: II é verdadeira, pois 44° e 68° são agudos; III é falsa.",
      "Incorreta: I é verdadeira por simetria, e III é falsa.",
      "Incorreta: Três lados iguais definiriam equilátero de 60°, incompatível com 44°."
    ],
    "explanation": "Os ângulos da base são (180−44)/2=68°. Todos são agudos, mas isósceles não exige três lados iguais.",
    "trap": "Confundir triângulo isósceles com equilátero.",
    "newExample": "Se vértice mede 80°, a base possui ângulos de 50°.",
    "challenge": "O mesmo triângulo seria equilátero? Justifique.",
    "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
    "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-002-04",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma estrutura triangular tem ângulos internos x°, (2x+10)° e (3x−10)°. Qual o maior ângulo interno?",
    "options": [
      "80°",
      "90°",
      "70°",
      "100°"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A soma é x+2x+10+3x−10=6x=180, logo x=30; ângulos 30°,70°,80°.",
      "Incorreta: 90° surgiria de adotar um x maior que 30.",
      "Incorreta: 70° é o segundo ângulo, não o maior.",
      "Incorreta: 100° não resulta de x=30 na expressão 3x−10."
    ],
    "explanation": "A soma é x+2x+10+3x−10=6x=180, logo x=30; ângulos 30°,70°,80°.",
    "trap": "Resolver a equação mas não identificar qual expressão é a maior.",
    "newExample": "Se ângulos são x, x+20 e x+40, então x=40 e o maior vale 80°.",
    "challenge": "Classifique pelos ângulos o triângulo 30°,70°,80°.",
    "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
    "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-003-01",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Dois triângulos que possuem os três ângulos correspondentes iguais são necessariamente congruentes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Igualdade dos ângulos não assegura igualdade dos lados: um pode ser ampliação do outro.",
      "Correta: Três ângulos iguais garantem semelhança (AAA), mas os triângulos podem ter tamanhos diferentes."
    ],
    "explanation": "Três ângulos iguais garantem semelhança (AAA), mas os triângulos podem ter tamanhos diferentes.",
    "trap": "Tratar semelhança como se fosse congruência.",
    "newExample": "Triângulos de lados 3,4,5 e 6,8,10 têm os mesmos ângulos, mas não são congruentes.",
    "challenge": "Diga qual medida precisa coincidir para garantir a mesma escala.",
    "concept": "Triângulos semelhantes têm ângulos correspondentes iguais e lados correspondentes proporcionais; congruentes possuem lados correspondentes iguais.",
    "examTip": "Igualdade de ângulos caracteriza semelhança, não igualdade obrigatória de tamanhos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-003-02",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Triângulos semelhantes têm razão de comprimentos 2:3 (menor:maior). Se um lado do menor mede 8 cm, o correspondente no maior mede ____ cm.",
    "options": [
      "10",
      "12",
      "14",
      "16"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 10 não preserva a proporção 2:3 entre 8 e o correspondente.",
      "Correta: A razão 2:3 implica 8×3/2=12 cm no maior triângulo.",
      "Incorreta: 14 implica razão 4:7, diferente de 2:3.",
      "Incorreta: 16 corresponderia a razão 1:2, não 2:3."
    ],
    "explanation": "A razão 2:3 implica 8×3/2=12 cm no maior triângulo. A regra utilizada é: Triângulos semelhantes têm ângulos correspondentes iguais e lados correspondentes proporcionais; congruentes possuem lados correspondentes iguais. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Inverter a razão ou somar 3 em vez de multiplicar por 3/2.",
    "newExample": "Se lado menor vale 6 e a razão é 3:5, maior corresponde a 10.",
    "challenge": "Qual seria a medida menor correspondente a 24 no maior?",
    "concept": "Triângulos semelhantes têm ângulos correspondentes iguais e lados correspondentes proporcionais; congruentes possuem lados correspondentes iguais.",
    "examTip": "Igualdade de ângulos caracteriza semelhança, não igualdade obrigatória de tamanhos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-003-03",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Dois triângulos semelhantes têm lados correspondentes de 6 cm e 15 cm. Se a área do menor vale 24 cm², qual é a área do maior?",
    "options": [
      "60 cm²",
      "96 cm²",
      "150 cm²",
      "240 cm²"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 60 multiplica a área pela razão linear, erro clássico.",
      "Incorreta: 96 usa fator 4, mas a razão quadrática correta é 6,25.",
      "Correta: A razão linear é 15/6=2,5. Áreas variam com seu quadrado: 24×2,5²=24×6,25=150 cm².",
      "Incorreta: 240 aplica fator 10, que não corresponde ao quadrado da razão 2,5."
    ],
    "explanation": "A razão linear é 15/6=2,5. Áreas variam com seu quadrado: 24×2,5²=24×6,25=150 cm².",
    "trap": "Multiplicar área pelo fator linear e esquecer o quadrado.",
    "newExample": "Uma ampliação de 3 vezes o lado aumenta a área 9 vezes.",
    "challenge": "Qual a razão entre os perímetros desses triângulos?",
    "concept": "Triângulos semelhantes têm ângulos correspondentes iguais e lados correspondentes proporcionais; congruentes possuem lados correspondentes iguais.",
    "examTip": "Igualdade de ângulos caracteriza semelhança, não igualdade obrigatória de tamanhos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-003-04",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Um triângulo menor possui lado 4 cm, perímetro 14 cm e área 8 cm². Outro triângulo semelhante tem razão linear de ampliação 3. Associe: 1. Lado correspondente; 2. Perímetro; 3. Área. A) 72 cm²; B) 12 cm; C) 42 cm. Qual associação?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Lado é grandeza linear e não possui valor 72 cm².",
      "Correta: O lado é 4×3=12 cm (B); perímetro 14×3=42 cm (C); área 8×3²=72 cm² (A).",
      "Incorreta: Perímetro deveria valer 42 cm e lado 12 cm.",
      "Incorreta: Área deve medir 72 cm²; perímetro não mede 72 cm²."
    ],
    "explanation": "O lado é 4×3=12 cm (B); perímetro 14×3=42 cm (C); área 8×3²=72 cm² (A).",
    "trap": "Misturar grandezas lineares e quadráticas nas proporções geométricas.",
    "newExample": "Com fator linear 2, lado e perímetro duplicam, mas área quadruplica.",
    "challenge": "Qual seria a nova área se a razão linear fosse 4?",
    "concept": "Triângulos semelhantes têm ângulos correspondentes iguais e lados correspondentes proporcionais; congruentes possuem lados correspondentes iguais.",
    "examTip": "Igualdade de ângulos caracteriza semelhança, não igualdade obrigatória de tamanhos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-004-01",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um triângulo retângulo com catetos de 5 cm e 12 cm, a hipotenusa mede 17 cm.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Somar 5+12 ignora o cálculo dos quadrados e da raiz exigido por Pitágoras.",
      "Correta: Pitágoras: √(5²+12²)=√169=13 cm; 17 cm seria a soma aritmética dos catetos."
    ],
    "explanation": "Pitágoras: √(5²+12²)=√169=13 cm; 17 cm seria a soma aritmética dos catetos.",
    "trap": "Somar os catetos em vez de usar a raiz da soma dos quadrados.",
    "newExample": "Catetos 6 e 8 têm hipotenusa √(36+64)=10.",
    "challenge": "Calcule a hipotenusa quando os catetos medem 9 e 12.",
    "concept": "Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado.",
    "examTip": "Identifique primeiro o ângulo reto e o maior lado; nunca use Pitágoras indiscriminadamente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-004-02",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um triângulo retângulo possui hipotenusa 13 cm e um cateto 5 cm. Qual a medida do outro cateto?",
    "options": [
      "8 cm",
      "10 cm",
      "12 cm",
      "18 cm"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 8 é a diferença 13−5, sem elevar ao quadrado.",
      "Incorreta: 10 não satisfaz 5²+10²=13².",
      "Correta: O cateto vale √(13²−5²)=√(169−25)=√144=12 cm.",
      "Incorreta: 18 é soma de hipotenusa e cateto, incompatível com o maior lado."
    ],
    "explanation": "O cateto vale √(13²−5²)=√(169−25)=√144=12 cm. A regra utilizada é: Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Somar ou subtrair diretamente os comprimentos em Pitágoras.",
    "newExample": "Com hipotenusa 10 e cateto 6, o outro cateto é 8.",
    "challenge": "Qual seria a hipotenusa de um triângulo de catetos 12 e 16?",
    "concept": "Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado.",
    "examTip": "Identifique primeiro o ângulo reto e o maior lado; nunca use Pitágoras indiscriminadamente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-004-03",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma escada de 10 m encosta em parede vertical, com pé a 6 m da parede, em piso horizontal. A que altura chega a extremidade superior?",
    "options": [
      "6 m",
      "8 m",
      "10 m",
      "12 m"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 6 m é a distância horizontal fornecida, não a altura.",
      "Correta: A escada é hipotenusa: h²+6²=10²; h²=64 e h=8 m.",
      "Incorreta: 10 m é o comprimento inclinado da escada, não a altura vertical.",
      "Incorreta: 12 m excede a hipotenusa, que precisa ser o maior lado."
    ],
    "explanation": "A escada é hipotenusa: h²+6²=10²; h²=64 e h=8 m. A regra utilizada é: Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Tratar comprimento inclinado como altura vertical.",
    "newExample": "Escada de 13 m a 5 m da parede alcança 12 m de altura.",
    "challenge": "Se o pé afastar-se de 6 m para 8 m, com escada de 10 m, qual a nova altura?",
    "concept": "Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado.",
    "examTip": "Identifique primeiro o ângulo reto e o maior lado; nunca use Pitágoras indiscriminadamente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-004-04",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Considere um triângulo de lados 8, 15 e 17. I. É retângulo. II. O lado 17 é hipotenusa. III. Seu perímetro é 42. Julgue V/F.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 8²+15²=64+225=289=17²; hipotenusa 17; perímetro 8+15+17=40, não 42.",
      "Incorreta: O perímetro verdadeiro vale 40, de modo que III é falsa.",
      "Incorreta: O maior lado 17 é a hipotenusa, então II é verdadeira.",
      "Incorreta: III é falsa: soma dos lados vale 40 e não 42."
    ],
    "explanation": "8²+15²=64+225=289=17²; hipotenusa 17; perímetro 8+15+17=40, não 42.",
    "trap": "Confundir a condição pitagórica com o cálculo do perímetro.",
    "newExample": "Para lados 6,8,10, temos triângulo retângulo e perímetro 24.",
    "challenge": "Qual é a área do triângulo de lados 8,15,17?",
    "concept": "Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado.",
    "examTip": "Identifique primeiro o ângulo reto e o maior lado; nunca use Pitágoras indiscriminadamente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-005-01",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um retângulo de lados 7 cm e 4 cm possui perímetro de 22 cm.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: P=2(7+4)=22 cm; a medida corresponde ao comprimento do contorno.",
      "Incorreta: O valor 22 está correto pela soma 7+4+7+4."
    ],
    "explanation": "P=2(7+4)=22 cm; a medida corresponde ao comprimento do contorno.",
    "trap": "Confundir perímetro 2(a+b) com área a×b.",
    "newExample": "Um retângulo 9×2 tem perímetro 2(9+2)=22 unidades.",
    "challenge": "Qual seria o perímetro se um lado passasse de 4 para 6?",
    "concept": "Perímetro é a soma das medidas do contorno; diagonal de retângulo liga vértices opostos e vale √(a²+b²).",
    "examTip": "Perímetro soma o contorno. Diagonal não é aresta do contorno; para retângulo, usa Pitágoras.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-005-02",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Em um quadrado de lado 5 cm, associe: 1. Perímetro; 2. Área; 3. Diagonal. Valores: A) 25 cm²; B) 5√2 cm; C) 20 cm. Qual associação está correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O item 1 precisa ter unidade linear, não cm².",
      "Correta: Perímetro=4×5=20 cm (C); área=5²=25 cm² (A); diagonal=5√2 cm (B).",
      "Incorreta: O item 2 indica área e deve corresponder a cm².",
      "Incorreta: Diagonal não vale 20 cm; é 5√2 cm."
    ],
    "explanation": "Perímetro=4×5=20 cm (C); área=5²=25 cm² (A); diagonal=5√2 cm (B).",
    "trap": "Desconsiderar as unidades ao associar grandezas.",
    "newExample": "Para lado 4, o quadrado tem perímetro 16, área 16 e diagonal 4√2.",
    "challenge": "Faça a mesma associação para lado 6 cm.",
    "concept": "Perímetro é a soma das medidas do contorno; diagonal de retângulo liga vértices opostos e vale √(a²+b²).",
    "examTip": "Perímetro soma o contorno. Diagonal não é aresta do contorno; para retângulo, usa Pitágoras.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-005-03",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um retângulo possui perímetro de 46 cm. Seu comprimento é 5 cm maior que a largura. Qual é sua diagonal?",
    "options": [
      "√253 cm",
      "√269 cm",
      "√277 cm",
      "√289 cm"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: √253 não é a soma dos quadrados de 9 e 14.",
      "Incorreta: √269 não é igual a 81+196.",
      "Correta: 2(c+l)=46, então c+l=23 e c=l+5; l=9, c=14. Diagonal=√(9²+14²)=√277 cm.",
      "Incorreta: √289=17 supõe catetos 8 e 15, cujas dimensões não satisfazem c−l=5."
    ],
    "explanation": "2(c+l)=46, então c+l=23 e c=l+5; l=9, c=14. Diagonal=√(9²+14²)=√277 cm.",
    "trap": "Achar dimensões pelo semiperímetro mas não conferir a diferença de lados.",
    "newExample": "Se soma dos lados é 17 e diferença é 7, lados 5 e 12 dão diagonal 13.",
    "challenge": "Determine a área do retângulo de lados 9 e 14.",
    "concept": "Perímetro é a soma das medidas do contorno; diagonal de retângulo liga vértices opostos e vale √(a²+b²).",
    "examTip": "Perímetro soma o contorno. Diagonal não é aresta do contorno; para retângulo, usa Pitágoras.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-19-005-04",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma cerca deve contornar um terreno retangular de 18 m por 12 m, mas terá um portão de 3 m que dispensa cerca. Quantos metros de cerca serão necessários?",
    "options": [
      "60 m",
      "57 m",
      "54 m",
      "63 m"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 60 m é o contorno completo, antes de descontar o portão.",
      "Correta: Perímetro=2(18+12)=60 m; desconta-se a abertura do portão de 3 m: 60−3=57 m.",
      "Incorreta: 54 m desconta duas vezes a mesma abertura de 3 m.",
      "Incorreta: 63 m soma o portão ao perímetro, mas ele substitui trecho da cerca."
    ],
    "explanation": "Perímetro=2(18+12)=60 m; desconta-se a abertura do portão de 3 m: 60−3=57 m.",
    "trap": "Confundir a área em m² com o perímetro em metros.",
    "newExample": "Um terreno 10×8 com portão de 2 m exige 36−2=34 m de cerca.",
    "challenge": "Se o mesmo terreno tivesse dois portões de 2 m cada, quanto cercar?",
    "concept": "Perímetro é a soma das medidas do contorno; diagonal de retângulo liga vértices opostos e vale √(a²+b²).",
    "examTip": "Perímetro soma o contorno. Diagonal não é aresta do contorno; para retângulo, usa Pitágoras.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-001-01",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-001",
    "topic": "Quadriláteros e polígonos usuais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Todo losango é um quadrado, pois suas quatro medidas de lados são iguais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Quatro lados congruentes não tornam todos os ângulos necessariamente retos.",
      "Correta: O losango exige quatro lados iguais, mas seus ângulos podem não ser retos; o quadrado exige também quatro ângulos de 90°."
    ],
    "explanation": "O losango exige quatro lados iguais, mas seus ângulos podem não ser retos; o quadrado exige também quatro ângulos de 90°.",
    "trap": "Confundir condição suficiente de quadrado com condição de losango.",
    "newExample": "Um losango com ângulos de 60° e 120° não é quadrado.",
    "challenge": "Todo quadrado é losango? Justifique a relação entre as classes.",
    "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
    "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-001-02",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-001",
    "topic": "Quadriláteros e polígonos usuais",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Sobre polígonos convexos: I. Um pentágono tem soma interna de 540°. II. Um quadrilátero tem soma interna de 360°. III. Um hexágono tem soma interna de 900°. Quais afirmativas são corretas?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é correta porque (4−2)180°=360°.",
      "Correta: S=(n−2)180°: pentágono=540°, quadrilátero=360° e hexágono=720°, não 900°.",
      "Incorreta: III é incorreta porque (6−2)180°=720°.",
      "Incorreta: III não é verdadeira; 900° é soma interna de heptágono."
    ],
    "explanation": "S=(n−2)180°: pentágono=540°, quadrilátero=360° e hexágono=720°, não 900°.",
    "trap": "Usar n×180° em vez de (n−2)×180°.",
    "newExample": "Heptágono convexo tem (7−2)×180°=900°.",
    "challenge": "Qual a soma interna de um octógono convexo?",
    "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
    "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-001-03",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-001",
    "topic": "Quadriláteros e polígonos usuais",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe cada polígono convexo à soma dos ângulos internos: 1. Pentágono; 2. Hexágono; 3. Octógono. A) 1.080°; B) 540°; C) 720°. Qual associação correta?",
    "options": [
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Pentágono tem 540°, não 720°; hexágono tem 720°, não 540°.",
      "Correta: Pentágono (5−2)180=540° (B); hexágono=720° (C); octógono (8−2)180=1.080° (A).",
      "Incorreta: Octógono tem 1.080° e pentágono não corresponde a esse valor.",
      "Incorreta: Hexágono tem 720°, e não 1.080°."
    ],
    "explanation": "Pentágono (5−2)180=540° (B); hexágono=720° (C); octógono (8−2)180=1.080° (A).",
    "trap": "Confundir quantidade de vértices com quantidade de triângulos n−2.",
    "newExample": "Decágono convexo tem (10−2)180°=1.440°.",
    "challenge": "Encontre a soma interna de um eneágono.",
    "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
    "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-001-04",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-001",
    "topic": "Quadriláteros e polígonos usuais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma praça tem formato de polígono convexo com todos os seus nove lados. Qual é a soma de seus ângulos internos?",
    "options": [
      "1.080°",
      "1.260°",
      "1.440°",
      "1.620°"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1.080° corresponde a oito lados, pois (8−2)180=1.080°.",
      "Correta: Polígono de nove lados: S=(9−2)×180°=7×180°=1.260°.",
      "Incorreta: 1.440° corresponde a dez lados, e não nove.",
      "Incorreta: 1.620° corresponde a onze lados, não nove."
    ],
    "explanation": "Polígono de nove lados: S=(9−2)×180°=7×180°=1.260°. A regra utilizada é: A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Substituir n por n−1 ou n−3 na fórmula de soma.",
    "newExample": "Polígono de sete lados tem (7−2)×180°=900°.",
    "challenge": "Quantas diagonais partem de um único vértice desse eneágono?",
    "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
    "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-002-01",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-002",
    "topic": "Perímetros e áreas de retângulos e triângulos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um triângulo de base 12 cm e altura perpendicular 5 cm tem área de 30 cm².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A=base×altura/2=12×5/2=30 cm².",
      "Incorreta: Dividir o produto base×altura por dois produz 30 cm², portanto a afirmação é correta."
    ],
    "explanation": "A área de um triângulo é metade do produto da base pela altura perpendicular correspondente: A = (b×h)/2. Substituindo b=12 cm e h=5 cm, obtemos A = (12×5)/2 = 60/2 = 30 cm². A afirmação é correta.",
    "trap": "Deixar de dividir por dois no cálculo da área triangular.",
    "newExample": "Base 8 e altura 3 dão área 8×3/2=12 unidades quadradas.",
    "challenge": "Qual altura deve ter triângulo de área 36 cm² e base 12 cm?",
    "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
    "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-002-02",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-002",
    "topic": "Perímetros e áreas de retângulos e triângulos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um retângulo de comprimento 9 m e largura 4 m tem área igual a:",
    "options": [
      "13 m²",
      "26 m²",
      "36 m²",
      "72 m²"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 13 é a soma dos lados, mas área exige o produto.",
      "Incorreta: 26 corresponde ao perímetro 2(9+4), não à área.",
      "Correta: A=9×4=36 m²; comprimento e largura são perpendiculares.",
      "Incorreta: 72 é o dobro da área verdadeira."
    ],
    "explanation": "A=9×4=36 m²; comprimento e largura são perpendiculares. A regra utilizada é: Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Trocar área, perímetro ou o dobro da área.",
    "newExample": "Um retângulo 6×7 ocupa 42 m². O caso ilustra: Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
    "challenge": "Que perímetro tem o retângulo de 9 m por 4 m?",
    "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
    "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-002-03",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-002",
    "topic": "Perímetros e áreas de retângulos e triângulos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Um triângulo retângulo tem catetos de 9 e 12 cm. Julgue: I. Sua área é 54 cm². II. Sua hipotenusa mede 15 cm. III. Seu perímetro mede 36 cm. Qual sequência V/F?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, V, V"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III também é correta, pois 9+12+15=36.",
      "Incorreta: II é verdadeira pela tripla 9-12-15.",
      "Incorreta: I é verdadeira porque os catetos são perpendiculares.",
      "Correta: A=9×12/2=54 cm²; hipotenusa=√(81+144)=15 cm; perímetro=9+12+15=36 cm."
    ],
    "explanation": "A=9×12/2=54 cm²; hipotenusa=√(81+144)=15 cm; perímetro=9+12+15=36 cm.",
    "trap": "Confundir 9×12 (área do retângulo) com área do triângulo.",
    "newExample": "Catetos 3 e 4: área 6, hipotenusa 5 e perímetro 12.",
    "challenge": "Calcule os três valores para catetos 5 e 12.",
    "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
    "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-002-04",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-002",
    "topic": "Perímetros e áreas de retângulos e triângulos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um terreno retangular tem 12 m de comprimento e perímetro de 40 m. Qual é sua área?",
    "options": [
      "80 m²",
      "96 m²",
      "120 m²",
      "144 m²"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 80 corresponde a 10×8, com comprimento incorreto.",
      "Correta: 2(12+l)=40, logo l=8 m. Assim, A=12×8=96 m².",
      "Incorreta: 120 supõe largura 10, que daria perímetro 44.",
      "Incorreta: 144 usa largura 12, mas daria perímetro 48."
    ],
    "explanation": "2(12+l)=40, logo l=8 m. Assim, A=12×8=96 m². A regra utilizada é: Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Usar o perímetro diretamente como se fosse a área.",
    "newExample": "Retângulo com P=30 e lado 9 tem outro lado 6 e área 54.",
    "challenge": "Se o perímetro fosse 44 m, com comprimento 12, qual seria a nova área?",
    "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
    "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-003-01",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-003",
    "topic": "Áreas de paralelogramos e trapézios",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um paralelogramo de base 10 cm e altura perpendicular 6 cm tem área de 30 cm².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Divisão por dois não se aplica ao paralelogramo inteiro: o resultado correto é 60 cm².",
      "Correta: A área é base vezes altura: 10×6=60 cm²; dividir por dois seria fórmula de triângulo."
    ],
    "explanation": "A área é base vezes altura: 10×6=60 cm²; dividir por dois seria fórmula de triângulo.",
    "trap": "Aplicar indevidamente a divisão por dois na fórmula do paralelogramo.",
    "newExample": "Com base 8 e altura 5, a área do paralelogramo é 40 cm².",
    "challenge": "Que base tem paralelogramo de área 72 cm² e altura 9?",
    "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
    "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-003-02",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-003",
    "topic": "Áreas de paralelogramos e trapézios",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Um trapézio tem bases paralelas 14 cm e 8 cm e altura perpendicular 5 cm. Sua área é ____ cm².",
    "options": [
      "45",
      "55",
      "65",
      "110"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 45 resultaria de usar a soma das bases como 18 em vez de 22.",
      "Correta: A=(B+b)×h/2=(14+8)×5/2=22×2,5=55 cm².",
      "Incorreta: 65 seria área de trapézio com bases somando 26, não 22.",
      "Incorreta: 110 ignora a divisão por dois da média das bases."
    ],
    "explanation": "Para o trapézio, a área é a média das bases paralelas multiplicada pela altura perpendicular: A = (B+b)×h/2. Com B=14 cm, b=8 cm e h=5 cm, A=(14+8)×5/2=22×2,5=55 cm².",
    "trap": "Esquecer média das bases ou confundir altura com o lado oblíquo.",
    "newExample": "Com bases 10 e 6 e altura 3, A=(10+6)3/2=24.",
    "challenge": "Qual seria a área se a altura aumentasse de 5 para 8?",
    "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
    "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-003-03",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-003",
    "topic": "Áreas de paralelogramos e trapézios",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe cada figura à área: 1. Paralelogramo base 9 e altura 4; 2. Trapézio bases 10 e 6, altura 5; 3. Losango diagonais 12 e 8. A) 48; B) 36; C) 40. Qual associação?",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Paralelogramo não tem área 48, mas 36.",
      "Correta: Paralelogramo 9×4=36 (B); trapézio (10+6)×5/2=40 (C); losango 12×8/2=48 (A).",
      "Incorreta: Paralelogramo não vale 40; o trapézio vale 40.",
      "Incorreta: Trapézio não vale 48 e losango não vale 40."
    ],
    "explanation": "Paralelogramo 9×4=36 (B); trapézio (10+6)×5/2=40 (C); losango 12×8/2=48 (A).",
    "trap": "Usar a mesma fórmula de área para todas as figuras.",
    "newExample": "Losango de diagonais 10 e 6 tem área 30.",
    "challenge": "Verifique as áreas se todas as alturas fossem duplicadas.",
    "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
    "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-003-04",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-003",
    "topic": "Áreas de paralelogramos e trapézios",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um canteiro tem forma de trapézio cujas bases paralelas medem 18 m e 10 m. A altura perpendicular é de 6 m. Qual sua área?",
    "options": [
      "56 m²",
      "72 m²",
      "84 m²",
      "168 m²"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 56 corresponderia a usar altura 4, não 6.",
      "Incorreta: 72 não corresponde à média das bases, 14, multiplicada por 6.",
      "Correta: A=(18+10)×6/2=28×3=84 m².",
      "Incorreta: 168 é o dobro da área, pois ignora a divisão por 2."
    ],
    "explanation": "A área do trapézio é dada por A = (B+b)×h/2, em que B e b são as bases paralelas e h é a altura perpendicular. Substituindo B=18 m, b=10 m e h=6 m, obtemos A=(18+10)×6/2=84 m².",
    "trap": "Tratar trapézio como retângulo de base maior, ignorando a média das bases.",
    "newExample": "Bases 12 e 8, altura 5: A=(12+8)×5/2=50 m².",
    "challenge": "Se a altura passasse a 9 m, qual seria a área?",
    "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
    "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-004-01",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-004",
    "topic": "Circunferência, círculo e setor básico",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se o raio de um círculo dobra, sua área torna-se quatro vezes a original.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A=πr². Trocando r por 2r resulta π(2r)²=4πr², quatro vezes a área inicial.",
      "Incorreta: O expoente dois na fórmula confirma a quadruplicação da área."
    ],
    "explanation": "A=πr². Trocando r por 2r resulta π(2r)²=4πr², quatro vezes a área inicial.",
    "trap": "Confundir fator linear do comprimento com fator quadrático da área.",
    "newExample": "Raio de 3 para 6: área de 9π para 36π.",
    "challenge": "Se o raio triplicar, qual é o fator de aumento da área?",
    "concept": "C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo.",
    "examTip": "Círculo (região) versus circunferência (contorno): unidades, fórmulas e fatores de escala diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-004-02",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-004",
    "topic": "Circunferência, círculo e setor básico",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Um círculo tem raio 5 cm. Julgue: I. O comprimento da circunferência é 10π cm. II. A área do círculo é 25π cm². III. O diâmetro é 2,5 cm. Qual sequência V/F?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda afirmação é verdadeira: área de raio 5 é 25π.",
      "Correta: C=2π×5=10π cm, A=π×5²=25π cm², diâmetro=2×5=10 cm.",
      "Incorreta: A primeira afirmação é verdadeira: C=10π, não 5π.",
      "Incorreta: III é falsa porque o diâmetro é 10 cm."
    ],
    "explanation": "C=2π×5=10π cm, A=π×5²=25π cm², diâmetro=2×5=10 cm. A regra utilizada é: C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Trocar diâmetro com metade do raio.",
    "newExample": "Para raio 2, o comprimento é 4π e área 4π.",
    "challenge": "Com raio 7, determine C, A e diâmetro.",
    "concept": "C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo.",
    "examTip": "Círculo (região) versus circunferência (contorno): unidades, fórmulas e fatores de escala diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-004-03",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-004",
    "topic": "Circunferência, círculo e setor básico",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma região é um setor de 120° de círculo de raio 6 cm. Qual é sua área exata?",
    "options": [
      "6π cm²",
      "9π cm²",
      "12π cm²",
      "18π cm²"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 6π resulta de tomar setor de 60°, um sexto do círculo.",
      "Incorreta: 9π corresponde a setor de 90°, um quarto do círculo.",
      "Correta: A_setor=(120/360)π×6²=(1/3)×36π=12π cm².",
      "Incorreta: 18π corresponde a setor de 180°, meio círculo."
    ],
    "explanation": "A_setor=(120/360)π×6²=(1/3)×36π=12π cm². A regra utilizada é: C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Aplicar fração do ângulo ao raio, e não à área inteira.",
    "newExample": "Setor 90° em círculo de raio 4 tem área 4π.",
    "challenge": "Qual a área de um setor 30° com raio 6?",
    "concept": "C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo.",
    "examTip": "Círculo (região) versus circunferência (contorno): unidades, fórmulas e fatores de escala diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-004-04",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-004",
    "topic": "Circunferência, círculo e setor básico",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um jardim semicircular de raio 4 m precisa de cerca em todo o contorno, inclusive no lado reto do diâmetro. Qual comprimento de cerca?",
    "options": [
      "4π m",
      "8π m",
      "4π+8 m",
      "8π+8 m"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 4π cobre apenas o arco, mas esquece o diâmetro.",
      "Incorreta: 8π é a circunferência inteira, não o semicírculo com base.",
      "Correta: O arco do semicírculo mede metade de 2πr, ou πr=4π. O lado reto é diâmetro 8; total 4π+8 m.",
      "Incorreta: 8π+8 inclui uma circunferência completa e o diâmetro, superestimando."
    ],
    "explanation": "O arco do semicírculo mede metade de 2πr, ou πr=4π. O lado reto é diâmetro 8; total 4π+8 m.",
    "trap": "Esquecer que perímetro de semicírculo inclui seu diâmetro.",
    "newExample": "Semicírculo de raio 3: contorno 3π+6.",
    "challenge": "Qual a área do mesmo jardim semicircular de raio 4?",
    "concept": "C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo.",
    "examTip": "Círculo (região) versus circunferência (contorno): unidades, fórmulas e fatores de escala diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-005-01",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-005",
    "topic": "Figuras compostas e áreas sombreadas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma região de 12×8 m, da qual se retira um quadrado de 4×4 m sem sobreposição, fica com 80 m².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Retângulo 12×8=96 m²; quadrado 4²=16 m²; restante 96−16=80 m².",
      "Incorreta: A subtração correta das áreas dá 80 m², conforme a afirmação."
    ],
    "explanation": "Retângulo 12×8=96 m²; quadrado 4²=16 m²; restante 96−16=80 m².",
    "trap": "Somar a área retirada em vez de subtrair da região maior.",
    "newExample": "De retângulo 10×6 retirando quadrado 2×2, sobram 56 m².",
    "challenge": "Qual seria a área se o recorte fosse de 5×4?",
    "concept": "A região composta pode ser calculada pela soma de áreas não sobrepostas ou pela subtração da parte retirada de uma figura maior.",
    "examTip": "Evite somar sobreposições duas vezes. Sem desenho, descreva o recorte e a região restante com clareza.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-005-02",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-005",
    "topic": "Figuras compostas e áreas sombreadas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um pátio mede 15 m por 10 m e possui um jardim de 3 m por 4 m que não será pavimentado. Que área receberá piso?",
    "options": [
      "12 m²",
      "138 m²",
      "150 m²",
      "162 m²"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 12 m² representa somente o jardim, não a área pavimentada.",
      "Correta: Área do pátio=150 m²; jardim=12 m². Pavimentação=150−12=138 m².",
      "Incorreta: 150 m² ignora o jardim que deve ser excluído.",
      "Incorreta: 162 m² soma o jardim ao pátio, contando área indevida."
    ],
    "explanation": "Área do pátio=150 m²; jardim=12 m². Pavimentação=150−12=138 m².",
    "trap": "Não distinguir região total e região que deve ser retirada.",
    "newExample": "Pátio 8×7 com canteiro 2×3: piso 56−6=50 m².",
    "challenge": "Qual área de piso se o jardim aumentasse para 5×4?",
    "concept": "A região composta pode ser calculada pela soma de áreas não sobrepostas ou pela subtração da parte retirada de uma figura maior.",
    "examTip": "Evite somar sobreposições duas vezes. Sem desenho, descreva o recorte e a região restante com clareza.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-005-03",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-005",
    "topic": "Figuras compostas e áreas sombreadas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Um retângulo de 10×8 m contém dois canteiros NÃO sobrepostos, de áreas 12 m² e 18 m². I. A área livre é 50 m². II. A área ocupada por canteiros é 30 m². III. Se os canteiros fossem sobrepostos em 5 m², a união de suas áreas seria 35 m². Quais corretas?",
    "options": [
      "Apenas I",
      "Apenas II e III",
      "Apenas I e II",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II também é verdadeira, pois 12+18=30.",
      "Incorreta: III é falsa: a união seria 25, não 35.",
      "Correta: Área total 80, canteiros separados somam 30, livre 50. Se houvesse sobreposição 5, união=12+18−5=25, não 35.",
      "Incorreta: III é falsa; a sobreposição deve ser subtraída para evitar dupla contagem."
    ],
    "explanation": "Área total 80, canteiros separados somam 30, livre 50. Se houvesse sobreposição 5, união=12+18−5=25, não 35.",
    "trap": "Somar a interseção na fórmula da união, quando deve subtrair.",
    "newExample": "Duas áreas 20 e 15 com interseção 4 possuem união 31.",
    "challenge": "E se a sobreposição fosse de 8 m², qual a união?",
    "concept": "A região composta pode ser calculada pela soma de áreas não sobrepostas ou pela subtração da parte retirada de uma figura maior.",
    "examTip": "Evite somar sobreposições duas vezes. Sem desenho, descreva o recorte e a região restante com clareza.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-20-005-04",
    "moduleId": "MAT-20",
    "subtopicId": "MAT-20-005",
    "topic": "Figuras compostas e áreas sombreadas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma sala retangular mede 10 m por 8 m. No centro há uma ilha circular de raio 2 m que não receberá piso. Qual área será revestida (expressão exata)?",
    "options": [
      "80−2π m²",
      "80−4π m²",
      "80+4π m²",
      "20−4π m²"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 80−2π usa o raio sem elevá-lo ao quadrado.",
      "Correta: Retângulo: 10×8=80 m². Ilha circular: π×2²=4π m². Revestimento: 80−4π m².",
      "Incorreta: 80+4π soma a área excluída em vez de subtraí-la.",
      "Incorreta: 20−4π usa o perímetro parcial como se fosse área total."
    ],
    "explanation": "Retângulo: 10×8=80 m². Ilha circular: π×2²=4π m². Revestimento: 80−4π m².",
    "trap": "Calcular comprimento da circunferência em vez de área do círculo.",
    "newExample": "Sala 6×5 com disco de raio 1: área coberta 30−π.",
    "challenge": "Se o raio da ilha dobrasse para 4 m e coubesse na sala, qual área restaria?",
    "concept": "A região composta pode ser calculada pela soma de áreas não sobrepostas ou pela subtração da parte retirada de uma figura maior.",
    "examTip": "Evite somar sobreposições duas vezes. Sem desenho, descreva o recorte e a região restante com clareza.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,
  {
    "id": "Q-MAT-21-001-01",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-001",
    "topic": "Prismas e paralelepípedos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um prisma reto, o volume é igual à área da base multiplicada pela altura perpendicular à base.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A relação V=A_base×h vale para prismas e usa a altura perpendicular à base.",
      "Incorreta: A afirmação expressa a fórmula correta do volume do prisma reto."
    ],
    "explanation": "A relação V=A_base×h vale para prismas e usa a altura perpendicular à base.",
    "trap": "Confundir altura perpendicular com diagonal inclinada do prisma.",
    "newExample": "Base de 12 cm² e altura de 5 cm produzem volume de 60 cm³.",
    "challenge": "Se a altura duplicar mantendo a base, como muda o volume?",
    "concept": "Para um prisma reto, V=A_base×h; para paralelepípedo retângulo, V=comprimento×largura×altura.",
    "examTip": "Multiplicar as três dimensões funciona apenas para bases retangulares. Para outros prismas, calcule a área da base correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-001-02",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-001",
    "topic": "Prismas e paralelepípedos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um prisma reto de base triangular com área de 15 cm² e altura de 8 cm possui qual volume?",
    "options": [
      "23 cm³",
      "60 cm³",
      "120 cm³",
      "240 cm³"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 23 é soma de área da base com altura, operação inválida.",
      "Incorreta: 60 seria metade do volume correto, aplicando divisão desnecessária.",
      "Correta: Multiplica-se a área da base pela altura do sólido: 15×8=120 cm³.",
      "Incorreta: 240 seria o dobro do volume, sem justificativa geométrica."
    ],
    "explanation": "Multiplica-se a área da base pela altura do sólido: 15×8=120 cm³.",
    "trap": "Dividir por dois como se o sólido fosse um triângulo plano.",
    "newExample": "Se a base medir 9 cm² e a altura 4 cm, o volume vale 36 cm³.",
    "challenge": "Que altura teria prisma de base 15 cm² e volume 180 cm³?",
    "concept": "Para um prisma reto, V=A_base×h; para paralelepípedo retângulo, V=comprimento×largura×altura.",
    "examTip": "Multiplicar as três dimensões funciona apenas para bases retangulares. Para outros prismas, calcule a área da base correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-001-03",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-001",
    "topic": "Prismas e paralelepípedos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um compartimento retangular mede internamente 2 m de comprimento, 1,5 m de largura e 0,8 m de altura. Se for preenchido a 80%, qual será o volume ocupado, em litros?",
    "options": [
      "1.920 L",
      "2.400 L",
      "1.200 L",
      "1.600 L"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Volume total=2×1,5×0,8=2,4 m³=2.400 L. A ocupação é 80% de 2.400, isto é, 1.920 L.",
      "Incorreta: 2.400 L é a capacidade total, desconsiderando os 80%.",
      "Incorreta: 1.200 L corresponde à metade do total, não a 80%.",
      "Incorreta: 1.600 L resultaria de trocar a capacidade correta por 2.000 L."
    ],
    "explanation": "Volume total=2×1,5×0,8=2,4 m³=2.400 L. A ocupação é 80% de 2.400, isto é, 1.920 L.",
    "trap": "Aplicar o percentual antes de manter compatíveis as unidades e converter m³ em L.",
    "newExample": "Se o mesmo compartimento estivesse a 50%, conteria 1.200 L.",
    "challenge": "Quantos litros restariam livres após o preenchimento de 80%?",
    "concept": "Para um prisma reto, V=A_base×h; para paralelepípedo retângulo, V=comprimento×largura×altura.",
    "examTip": "Multiplicar as três dimensões funciona apenas para bases retangulares. Para outros prismas, calcule a área da base correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-001-04",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-001",
    "topic": "Prismas e paralelepípedos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Um prisma reto tem base de área 30 cm² e altura 6 cm. I. Seu volume é 180 cm³. II. Se só a altura duplicar, o volume será 360 cm³. III. Se só a área da base triplicar, o volume será 600 cm³. Quais estão corretas?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é verdadeira: duplicar a altura duplica o volume.",
      "Correta: V=30×6=180 cm³; altura dupla gera 360 cm³. Base três vezes maior gera 540 cm³, não 600.",
      "Incorreta: III é falsa, porque 90×6=540 cm³.",
      "Incorreta: III é falsa: o valor 600 não corresponde a 3×180."
    ],
    "explanation": "V=30×6=180 cm³; altura dupla gera 360 cm³. Base três vezes maior gera 540 cm³, não 600.",
    "trap": "Aplicar fator de escala incorreto a uma única dimensão.",
    "newExample": "Uma base de 12 cm² e altura 4 cm gera 48 cm³; triplicar apenas a base gera 144 cm³.",
    "challenge": "Qual seria o volume se altura e área da base duplicassem simultaneamente?",
    "concept": "Para um prisma reto, V=A_base×h; para paralelepípedo retângulo, V=comprimento×largura×altura.",
    "examTip": "Multiplicar as três dimensões funciona apenas para bases retangulares. Para outros prismas, calcule a área da base correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-002-01",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-002",
    "topic": "Cubo, cilindro e volume",
    "type": "ce",
    "difficulty": "media",
    "stem": "Mantida a altura de um cilindro, dobrar o raio de sua base faz o volume dobrar.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O volume depende do quadrado do raio, não de forma linear; dobrar raio não dobra volume.",
      "Correta: Como V=πr²h, dobrar r multiplica r² por quatro e, portanto, quadruplica o volume."
    ],
    "explanation": "Como V=πr²h, dobrar r multiplica r² por quatro e, portanto, quadruplica o volume.",
    "trap": "Tratar o raio como fator linear apesar de aparecer elevado ao quadrado.",
    "newExample": "De r=2 para r=4, mantendo h, a razão de volumes é 16/4=4.",
    "challenge": "Qual o fator de aumento do volume se o raio triplicar?",
    "concept": "V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio.",
    "examTip": "Se aparecer diâmetro, converta para raio antes de aplicar πr²h; dobrar raio quadruplica o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-002-02",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-002",
    "topic": "Cubo, cilindro e volume",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Julgue: I. Cubo com aresta 4 cm tem volume 64 cm³. II. Cilindro de raio 2 cm e altura 3 cm tem volume 12π cm³. III. Cilindro com diâmetro 6 cm e altura 3 cm tem volume 54π cm³. Qual a sequência V/F?",
    "options": [
      "V, V, V",
      "V, F, F",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é falsa porque o diâmetro 6 corresponde a raio 3.",
      "Incorreta: II é verdadeira: o raio 2 ao quadrado fornece 4.",
      "Correta: 4³=64; π×2²×3=12π; com diâmetro 6, r=3 e volume=π×9×3=27π, não 54π.",
      "Incorreta: I é verdadeira: o volume do cubo é 4³=64."
    ],
    "explanation": "4³=64; π×2²×3=12π; com diâmetro 6, r=3 e volume=π×9×3=27π, não 54π.",
    "trap": "Substituir diâmetro diretamente como se fosse raio.",
    "newExample": "Diâmetro de 8 e altura de 2 dão r=4 e volume 32π.",
    "challenge": "Calcule o volume de cilindro de diâmetro 10 e altura 2.",
    "concept": "V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio.",
    "examTip": "Se aparecer diâmetro, converta para raio antes de aplicar πr²h; dobrar raio quadruplica o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-002-03",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-002",
    "topic": "Cubo, cilindro e volume",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um cilindro circular reto possui diâmetro de 10 cm e altura de 8 cm. Qual é seu volume exato?",
    "options": [
      "800π cm³",
      "400π cm³",
      "200π cm³",
      "80π cm³"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 800π usa o diâmetro 10 no lugar do raio 5.",
      "Incorreta: 400π é o dobro do cálculo correto, sem motivo.",
      "Correta: Diâmetro 10 significa raio 5: V=π×5²×8=200π cm³.",
      "Incorreta: 80π não eleva o raio corretamente ao quadrado."
    ],
    "explanation": "Diâmetro 10 significa raio 5: V=π×5²×8=200π cm³. A regra utilizada é: V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Elevar o diâmetro ao quadrado no lugar do raio.",
    "newExample": "Com diâmetro 4 e altura 5, V=π×2²×5=20π cm³.",
    "challenge": "Se a altura desse cilindro passar para 12 cm, qual será o volume?",
    "concept": "V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio.",
    "examTip": "Se aparecer diâmetro, converta para raio antes de aplicar πr²h; dobrar raio quadruplica o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-002-04",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-002",
    "topic": "Cubo, cilindro e volume",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: aumentar a aresta de um cubo de 3 cm para 6 cm multiplica seu volume por __; triplicar o raio de um cilindro sem alterar a altura multiplica seu volume por __.",
    "options": [
      "4 e 3",
      "8 e 9",
      "6 e 27",
      "8 e 3"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: No cubo o fator correto é 2³=8; no cilindro, 3²=9.",
      "Correta: O cubo passa de 27 para 216 cm³: fator 8. O cilindro depende de r²: triplicar r gera fator 9.",
      "Incorreta: 6 e 27 não correspondem às potências das mudanças lineares propostas.",
      "Incorreta: O segundo fator é 9, não 3, pois o raio está ao quadrado."
    ],
    "explanation": "O cubo passa de 27 para 216 cm³: fator 8. O cilindro depende de r²: triplicar r gera fator 9.",
    "trap": "Misturar fator de comprimento com fator de volume.",
    "newExample": "Quadruplicar o raio de cilindro de altura fixa multiplica o volume por 16.",
    "challenge": "E se as três dimensões de uma caixa retangular aumentarem três vezes?",
    "concept": "V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio.",
    "examTip": "Se aparecer diâmetro, converta para raio antes de aplicar πr²h; dobrar raio quadruplica o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-003-01",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-003",
    "topic": "Pirâmide, cone e esfera: noções",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um cone e um cilindro de mesmo raio da base e mesma altura têm volumes na proporção de 1 para 3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O volume do cone é πr²h/3, exatamente um terço de πr²h, volume do cilindro correspondente.",
      "Incorreta: A razão 1:3 decorre diretamente do fator um terço na fórmula do cone."
    ],
    "explanation": "O volume do cone é πr²h/3, exatamente um terço de πr²h, volume do cilindro correspondente.",
    "trap": "Esquecer a divisão por três ao usar a fórmula do cone.",
    "newExample": "Para r=2 e h=3, o cilindro mede 12π cm³ e o cone mede 4π cm³.",
    "challenge": "Uma pirâmide e um prisma de mesma base e altura também seguem qual razão?",
    "concept": "Pirâmide V=A_base×h/3; cone V=πr²h/3; esfera V=4πr³/3.",
    "examTip": "O divisor 3 é obrigatório para pirâmide e cone; não o aplique à esfera. A altura é perpendicular à base.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-003-02",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-003",
    "topic": "Pirâmide, cone e esfera: noções",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Considere: I. Pirâmide de base 24 cm² e altura 9 cm tem volume 72 cm³. II. Cone de raio 2 cm e altura 3 cm tem volume 4π cm³. III. Esfera de raio 3 cm tem volume 27π cm³. Quais afirmações são verdadeiras?",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Pirâmide=24×9/3=72; cone=π×2²×3/3=4π; esfera=4π×3³/3=36π, não 27π.",
      "Incorreta: III é falsa porque esfera tem fator 4/3, resultando em 36π.",
      "Incorreta: II é verdadeira, mas III é falsa pela fórmula da esfera.",
      "Incorreta: III não é verdadeira; o valor correto é 36π."
    ],
    "explanation": "Pirâmide=24×9/3=72; cone=π×2²×3/3=4π; esfera=4π×3³/3=36π, não 27π.",
    "trap": "Usar πr³ em lugar de (4/3)πr³ para esfera.",
    "newExample": "Esfera de raio 2 tem volume 32π/3 cm³.",
    "challenge": "Qual a altura de pirâmide de base 15 cm² e volume 50 cm³?",
    "concept": "Pirâmide V=A_base×h/3; cone V=πr²h/3; esfera V=4πr³/3.",
    "examTip": "O divisor 3 é obrigatório para pirâmide e cone; não o aplique à esfera. A altura é perpendicular à base.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-003-03",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-003",
    "topic": "Pirâmide, cone e esfera: noções",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um recipiente em forma de cone reto tem raio da base de 3 cm e altura perpendicular de 8 cm. Qual é a sua capacidade geométrica exata, sem considerar a espessura?",
    "options": [
      "72π cm³",
      "24π cm³",
      "18π cm³",
      "8π cm³"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 72π é volume do cilindro de mesmas dimensões, sem dividir por três.",
      "Correta: V=πr²h/3=π×9×8/3=24π cm³. Não é o volume do cilindro correspondente.",
      "Incorreta: 18π corresponderia a um cone de altura 6 cm.",
      "Incorreta: 8π omite um fator de três ao avaliar π×9×8/3."
    ],
    "explanation": "V=πr²h/3=π×9×8/3=24π cm³. Não é o volume do cilindro correspondente.",
    "trap": "Utilizar a fórmula do cilindro em recipiente cônico.",
    "newExample": "Cone de r=2 e h=9 tem volume π×4×9/3=12π.",
    "challenge": "Com o mesmo raio, qual altura daria volume 30π?",
    "concept": "Pirâmide V=A_base×h/3; cone V=πr²h/3; esfera V=4πr³/3.",
    "examTip": "O divisor 3 é obrigatório para pirâmide e cone; não o aplique à esfera. A altura é perpendicular à base.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-003-04",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-003",
    "topic": "Pirâmide, cone e esfera: noções",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe sólidos a volumes: 1. Cilindro de raio 2 e altura 6; 2. Cone de raio 2 e altura 6; 3. Esfera de raio 3. A) 36π; B) 8π; C) 24π (todos em cm³). Qual associação correta?",
    "options": [
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A",
      "1-C, 2-A, 3-B",
      "1-B, 2-C, 3-A"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A esfera tem volume 36π e não 24π; já cilindro vale 24π.",
      "Correta: Cilindro=π×4×6=24π (C); cone=24π/3=8π (B); esfera=4π×27/3=36π (A).",
      "Incorreta: O cone mede 8π, não 36π, pela divisão por três.",
      "Incorreta: O cilindro mede 24π, não 8π."
    ],
    "explanation": "Cilindro=π×4×6=24π (C); cone=24π/3=8π (B); esfera=4π×27/3=36π (A).",
    "trap": "Trocar as fórmulas de volume de cone e cilindro.",
    "newExample": "Cilindro com r=3, h=3 possui 27π; cone correspondente, 9π.",
    "challenge": "Compare o volume da esfera com o do cilindro desse enunciado.",
    "concept": "Pirâmide V=A_base×h/3; cone V=πr²h/3; esfera V=4πr³/3.",
    "examTip": "O divisor 3 é obrigatório para pirâmide e cone; não o aplique à esfera. A altura é perpendicular à base.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-004-01",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-004",
    "topic": "Área superficial e planificações simples",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um cubo fechado com aresta de 3 cm possui área superficial total de 27 cm².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O número 27 mede o volume 3³, enquanto a área superficial é 54 cm².",
      "Correta: Área total=6×3²=54 cm²; 27 cm³ é o volume do cubo, não sua área superficial."
    ],
    "explanation": "Área total=6×3²=54 cm²; 27 cm³ é o volume do cubo, não sua área superficial.",
    "trap": "Confundir a³ (volume) com 6a² (área superficial).",
    "newExample": "Para cubo de aresta 2, área=24 cm² e volume=8 cm³.",
    "challenge": "Determine a área superficial de cubo com aresta 5 cm.",
    "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
    "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-004-02",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-004",
    "topic": "Área superficial e planificações simples",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe as superfícies externas: 1. Cubo fechado de aresta 2 cm; 2. Caixa fechada 2×3×4 cm; 3. Cilindro fechado de raio 1 cm e altura 3 cm. A) 52 cm²; B) 8π cm²; C) 24 cm². Qual associação correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-A",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A caixa não tem superfície igual a 24; esse valor é do cubo.",
      "Incorreta: Cilindro tem área em múltiplos de π; não é 52.",
      "Correta: Cubo=6×2²=24 (C); caixa=2(6+8+12)=52 (A); cilindro=2π×1×3+2π×1²=8π (B).",
      "Incorreta: Cubo não produz 8π, pois todas as suas faces são quadradas."
    ],
    "explanation": "Cubo=6×2²=24 (C); caixa=2(6+8+12)=52 (A); cilindro=2π×1×3+2π×1²=8π (B).",
    "trap": "Não distinguir a planificação de sólido com faces planas da superfície curva do cilindro.",
    "newExample": "Uma caixa 1×2×3 tem área total 2(2+3+6)=22 cm².",
    "challenge": "Qual é a área externa da mesma caixa sem a tampa superior de 2×3?",
    "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
    "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-004-03",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-004",
    "topic": "Área superficial e planificações simples",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Uma caixa retangular mede 5×4×3 cm. I. Fechada, a área superficial é 94 cm². II. Sem tampa de 5×4 cm, são 74 cm². III. Seu volume interno é 120 cm³. Assinale a sequência V/F.",
    "options": [
      "V, F, V",
      "V, V, F",
      "V, V, V",
      "F, V, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é verdadeira: uma única tampa de 20 cm² foi retirada.",
      "Correta: Fechada: 2(20+15+12)=94. Sem tampa: 94−20=74. Volume: 5×4×3=60 cm³, não 120.",
      "Incorreta: III é falsa: o volume é 60 cm³.",
      "Incorreta: I é verdadeira: a soma das seis faces vale 94 cm²."
    ],
    "explanation": "Fechada: 2(20+15+12)=94. Sem tampa: 94−20=74. Volume: 5×4×3=60 cm³, não 120.",
    "trap": "Confundir a quantidade de faces retiradas e área com volume.",
    "newExample": "Caixa 3×2×1 fechada: área=22 cm² e volume=6 cm³.",
    "challenge": "Qual seria a área sem fundo e sem tampa da caixa 5×4×3?",
    "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
    "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-004-04",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-004",
    "topic": "Área superficial e planificações simples",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um cilindro circular reto de raio 3 cm e altura 4 cm será revestido externamente na lateral e no fundo, mas ficará sem tampa. Qual é a área exata a revestir?",
    "options": [
      "24π cm²",
      "33π cm²",
      "42π cm²",
      "48π cm²"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 24π inclui apenas a lateral, deixando de fora o fundo.",
      "Correta: Área lateral=2π×3×4=24π; fundo=π×3²=9π; total sem tampa=33π cm².",
      "Incorreta: 42π adiciona as duas bases, mas o recipiente está sem tampa.",
      "Incorreta: 48π dobra indevidamente a área lateral."
    ],
    "explanation": "Área lateral=2π×3×4=24π; fundo=π×3²=9π; total sem tampa=33π cm².",
    "trap": "Somar duas bases mesmo com a tampa explicitamente ausente.",
    "newExample": "Com raio 2 e altura 3, lateral=12π, fundo=4π, total sem tampa=16π.",
    "challenge": "Como ficaria a área se também fosse retirada a base inferior?",
    "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
    "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-005-01",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-005",
    "topic": "Problemas com caixas, reservatórios e capacidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma capacidade de 1 m³ corresponde a 1.000 litros, desconsiderando a espessura das paredes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 1 m=10 dm; então 1 m³=1.000 dm³; como 1 dm³=1 L, o volume é de 1.000 litros.",
      "Incorreta: A equivalência 1 m³=1.000 L é a conversão padronizada de volume em capacidade."
    ],
    "explanation": "1 m=10 dm; então 1 m³=1.000 dm³; como 1 dm³=1 L, o volume é de 1.000 litros.",
    "trap": "Converter unidade cúbica com fator linear de dez ou cem.",
    "newExample": "0,25 m³ de água equivalem a 250 litros.",
    "challenge": "Converta 1.800 cm³ para litros.",
    "concept": "1 m³=1.000 litros; 1 dm³=1 litro; 1 cm³=1 mL. Volume útil depende do nível preenchido.",
    "examTip": "Converta m³ para litros multiplicando por mil; não multiplique medidas em metros por mil antes de calcular o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-005-02",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-005",
    "topic": "Problemas com caixas, reservatórios e capacidade",
    "type": "caso",
    "difficulty": "media",
    "stem": "Um reservatório interno tem 2 m de comprimento, 1 m de largura e 0,75 m de profundidade. Qual sua capacidade máxima?",
    "options": [
      "750 L",
      "1.000 L",
      "1.500 L",
      "2.000 L"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 750 L usa apenas metade do volume do reservatório.",
      "Incorreta: 1.000 L desconsidera a dimensão de comprimento igual a 2 m.",
      "Correta: V=2×1×0,75=1,5 m³. Convertendo m³ para litros, 1,5×1.000=1.500 L.",
      "Incorreta: 2.000 L equivale ao volume de 2 m³, como se a profundidade fosse 1 m."
    ],
    "explanation": "V=2×1×0,75=1,5 m³. Convertendo m³ para litros, 1,5×1.000=1.500 L.",
    "trap": "Deixar a profundidade em outra unidade ou converter m³ para litros incorretamente.",
    "newExample": "Reservatório 1×0,5×1 m possui 0,5 m³=500 L.",
    "challenge": "A 60% da capacidade, quantos litros haveria no reservatório original?",
    "concept": "1 m³=1.000 litros; 1 dm³=1 litro; 1 cm³=1 mL. Volume útil depende do nível preenchido.",
    "examTip": "Converta m³ para litros multiplicando por mil; não multiplique medidas em metros por mil antes de calcular o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-005-03",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-005",
    "topic": "Problemas com caixas, reservatórios e capacidade",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Um tanque de 1,2 m³ está 35% cheio. Complete: nele há __ de líquido e faltam __ para completar a capacidade.",
    "options": [
      "350 L e 850 L",
      "420 L e 780 L",
      "420 L e 1.200 L",
      "780 L e 420 L"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 350 L calcula percentual como se a capacidade fosse 1.000 L.",
      "Correta: 1,2 m³=1.200 L. Volume atual=0,35×1.200=420 L; restante=1.200−420=780 L.",
      "Incorreta: 1.200 L é a capacidade total, não o volume que falta.",
      "Incorreta: Os valores foram trocados: 35% é 420 L, não 780 L."
    ],
    "explanation": "1,2 m³=1.200 L. Volume atual=0,35×1.200=420 L; restante=1.200−420=780 L.",
    "trap": "Trocar parte ocupada por parte livre ou esquecer a conversão de m³ para L.",
    "newExample": "Em tanque de 800 L a 25%, há 200 L e faltam 600 L.",
    "challenge": "Quantos litros faltarão depois de acrescentar mais 180 L ao tanque descrito?",
    "concept": "1 m³=1.000 litros; 1 dm³=1 litro; 1 cm³=1 mL. Volume útil depende do nível preenchido.",
    "examTip": "Converta m³ para litros multiplicando por mil; não multiplique medidas em metros por mil antes de calcular o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-21-005-04",
    "moduleId": "MAT-21",
    "subtopicId": "MAT-21-005",
    "topic": "Problemas com caixas, reservatórios e capacidade",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Um tanque retangular de dimensões internas 2×1×0,5 m começa vazio e recebe 50 L/min. I. Sua capacidade é 1.000 L. II. Após 12 minutos conterá 600 L. III. Nesse instante faltam 300 L para completar. Quais proposições estão corretas?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é verdadeira porque 12×50=600 L.",
      "Correta: Volume=1 m³=1.000 L. Em 12 min entram 12×50=600 L. Faltam 400 L, não 300.",
      "Incorreta: I é verdadeira; III é falsa porque restam 400 L.",
      "Incorreta: III é falsa: 1.000−600=400 L, não 300."
    ],
    "explanation": "Volume=1 m³=1.000 L. Em 12 min entram 12×50=600 L. Faltam 400 L, não 300.",
    "trap": "Subtrair o volume já recebido de um total incorreto ou confundir minutos com litros.",
    "newExample": "A 25 L/min, preencher 500 L exige 20 minutos.",
    "challenge": "Quanto tempo adicional a 50 L/min será preciso para encher o tanque?",
    "concept": "1 m³=1.000 litros; 1 dm³=1 litro; 1 cm³=1 mL. Volume útil depende do nível preenchido.",
    "examTip": "Converta m³ para litros multiplicando por mil; não multiplique medidas em metros por mil antes de calcular o volume.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-001-01",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-001",
    "topic": "Tabelas de frequências e totais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma tabela com 24 ocorrências, uma categoria de frequência absoluta 6 representa frequência relativa de 6%.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O número 6 é contagem absoluta; dividido por 24 representa 25% do total.",
      "Correta: Frequência relativa=6/24=0,25=25%, não 6%. Frequência absoluta e relativa têm escalas diferentes."
    ],
    "explanation": "Frequência relativa=6/24=0,25=25%, não 6%. Frequência absoluta e relativa têm escalas diferentes.",
    "trap": "Ler a contagem como porcentagem sem dividir pelo total.",
    "newExample": "Em 40 atendimentos, 10 de uma categoria representam 25%.",
    "challenge": "Quantas ocorrências representariam 12,5% de um total de 80?",
    "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
    "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-001-02",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-001",
    "topic": "Tabelas de frequências e totais",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Uma tabela registra A=8, B=12, C=20 ocorrências, nessa ordem. I. Total=40. II. B representa 30% do total. III. A frequência acumulada até a categoria B é 30. Qual sequência V/F?",
    "options": [
      "V, F, V",
      "V, V, V",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é verdadeira porque 12/40=0,30.",
      "Incorreta: III é falsa: acumulada até B é apenas A+B=20.",
      "Correta: Total=8+12+20=40; B=12/40=30%; acumulada até B=8+12=20, não 30.",
      "Incorreta: I é verdadeira: os três valores somam 40."
    ],
    "explanation": "Total=8+12+20=40; B=12/40=30%; acumulada até B=8+12=20, não 30.",
    "trap": "Confundir frequência acumulada com total geral ou soma incluindo categorias posteriores.",
    "newExample": "Uma tabela de 3, 7 e 10 ocorrências tem acumuladas 3, 10, 20.",
    "challenge": "Se a ordem mudar para C, A, B, qual a frequência acumulada até A?",
    "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
    "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-001-03",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-001",
    "topic": "Tabelas de frequências e totais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "A unidade A registrou 18 solicitações, B registrou 30 e C registrou 12. Qual a participação conjunta de A e B no total?",
    "options": [
      "48%",
      "60%",
      "80%",
      "90%"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O valor 48 é a contagem absoluta de A+B; escrever 48% confunde ocorrências com participação relativa.",
      "Incorreta: 60 é o total absoluto e não a participação conjunta percentual.",
      "Correta: Total=18+30+12=60, e A+B=48. A participação é 48/60=0,80=80%.",
      "Incorreta: 90% pressupõe 54 ocorrências em A+B, mas foram 48."
    ],
    "explanation": "Total=18+30+12=60, e A+B=48. A participação é 48/60=0,80=80%.",
    "trap": "Dividir pelo subtotal em vez de pelo total das três unidades.",
    "newExample": "Se A=10 e B=20 em total de 50, representam juntos 60%.",
    "challenge": "Qual a participação isolada da unidade C no mesmo total?",
    "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
    "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-001-04",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-001",
    "topic": "Tabelas de frequências e totais",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Em uma tabela de 40 registros, A=12, B=18 e C=10. Qual é a diferença, em pontos percentuais, entre as frequências relativas de B e C?",
    "options": [
      "8 pontos percentuais",
      "15 pontos percentuais",
      "20 pontos percentuais",
      "45 pontos percentuais"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 8 é a diferença entre contagens absolutas, não percentuais.",
      "Incorreta: 15 não corresponde a (18−10)/40×100.",
      "Correta: B=18/40=45%; C=10/40=25%; diferença=45−25=20 pontos percentuais.",
      "Incorreta: 45% é a frequência de B, não a diferença entre B e C."
    ],
    "explanation": "B=18/40=45%; C=10/40=25%; diferença=45−25=20 pontos percentuais.",
    "trap": "Responder diferença de contagens como se fossem pontos percentuais.",
    "newExample": "Se X tem 50% e Y tem 30%, a diferença é 20 pontos percentuais.",
    "challenge": "Que percentual dos 40 registros corresponde a A?",
    "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
    "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-002-01",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-002",
    "topic": "Gráficos de barras, colunas e linhas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um gráfico de colunas com valores mensais de 15, 25 e 20 unidades, a segunda coluna representa o maior valor.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os três valores são 15, 25 e 20; o segundo é maior que os outros dois.",
      "Incorreta: 25 unidades, da segunda coluna, supera 15 e 20."
    ],
    "explanation": "Os três valores são 15, 25 e 20; o segundo é maior que os outros dois.",
    "trap": "Confundir valor mais alto com período mais recente.",
    "newExample": "Para 10, 12, 9, a segunda coluna também é máxima.",
    "challenge": "Qual foi a variação absoluta entre a segunda e terceira colunas do enunciado?",
    "concept": "Barras e colunas representam magnitudes por categoria; linha mostra variação ao longo de uma sequência, sobretudo temporal.",
    "examTip": "Diferenças absolutas e percentuais são distintas. Verifique se a escala do eixo começa em zero e se há mais de uma série.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-002-02",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-002",
    "topic": "Gráficos de barras, colunas e linhas",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Uma série temporal apresenta jan=12, fev=18, mar=15. Associe 1. Mês de maior valor; 2. Variação absoluta jan→mar; 3. Variação absoluta fev→mar. A) fevereiro; B) +3; C) −3. Assinale.",
    "options": [
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B",
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O mês de maior valor não é a variação +3.",
      "Incorreta: As variações são +3 e −3 nesta ordem, não o inverso.",
      "Correta: Maior valor=fevereiro (18), variação jan→mar=15−12=+3 e fev→mar=15−18=−3.",
      "Incorreta: Maior valor é fevereiro e não uma diferença negativa."
    ],
    "explanation": "Maior valor=fevereiro (18), variação jan→mar=15−12=+3 e fev→mar=15−18=−3.",
    "trap": "Usar o maior valor absoluto como se fosse a variação entre períodos.",
    "newExample": "Em 5, 9, 8 o pico é o segundo e a variação do primeiro ao terceiro vale +3.",
    "challenge": "Calcule a variação de janeiro a fevereiro dessa série.",
    "concept": "Barras e colunas representam magnitudes por categoria; linha mostra variação ao longo de uma sequência, sobretudo temporal.",
    "examTip": "Diferenças absolutas e percentuais são distintas. Verifique se a escala do eixo começa em zero e se há mais de uma série.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-002-03",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-002",
    "topic": "Gráficos de barras, colunas e linhas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Um gráfico de linha é representado pelos valores jan=100, fev=120, mar=108. I. De jan para fev, houve alta de 20%. II. De fev para mar, houve queda de 10%. III. De jan para mar, houve alta de 8%. Quais estão corretas?",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III",
      "Apenas I e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III também é verdadeira: 108 é 8% maior que 100.",
      "Incorreta: I também é verdadeira: de 100 para 120 são +20%.",
      "Correta: 20/100=20%, −12/120=−10% e 8/100=8%, logo as três afirmações procedem.",
      "Incorreta: II também é verdadeira: de 120 para 108 são −10%."
    ],
    "explanation": "20/100=20%, −12/120=−10% e 8/100=8%, logo as três afirmações procedem.",
    "trap": "Somar percentuais de bases diferentes como se fossem diretamente comparáveis.",
    "newExample": "Variações +20% e −10% produzem fator 1,2×0,9=1,08.",
    "challenge": "Calcule a variação absoluta entre o primeiro e o último mês.",
    "concept": "Barras e colunas representam magnitudes por categoria; linha mostra variação ao longo de uma sequência, sobretudo temporal.",
    "examTip": "Diferenças absolutas e percentuais são distintas. Verifique se a escala do eixo começa em zero e se há mais de uma série.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-002-04",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-002",
    "topic": "Gráficos de barras, colunas e linhas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Duas séries de um gráfico têm valores A=(20,25,30) e B=(30,30,25). Complete: o total da série B é __ e a diferença A−B no terceiro ponto é __.",
    "options": [
      "75 e 5",
      "85 e 5",
      "85 e 10",
      "80 e −5"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 75 é a soma de A, não de B.",
      "Correta: B soma 30+30+25=85. No terceiro ponto, A=30 e B=25, então A−B=5.",
      "Incorreta: No terceiro ponto a diferença é 30−25=5, não 10.",
      "Incorreta: O total de B é 85 e a diferença do terceiro ponto é positiva."
    ],
    "explanation": "B soma 30+30+25=85. No terceiro ponto, A=30 e B=25, então A−B=5.",
    "trap": "Misturar a soma temporal de uma série com a de outra por confusão de legenda.",
    "newExample": "Para C=(4,6,8) e D=(6,6,4), total D=16 e diferença final C−D=4.",
    "challenge": "Qual das duas séries possui maior soma nos três pontos?",
    "concept": "Barras e colunas representam magnitudes por categoria; linha mostra variação ao longo de uma sequência, sobretudo temporal.",
    "examTip": "Diferenças absolutas e percentuais são distintas. Verifique se a escala do eixo começa em zero e se há mais de uma série.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-003-01",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-003",
    "topic": "Gráficos de setores e percentuais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em gráfico de setores, um ângulo central de 90° representa 90% do total apresentado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Noventa graus correspondem a um quarto do círculo, não a noventa por cento.",
      "Correta: A proporção é 90°/360°=1/4, portanto 25%; graus não equivalem diretamente a percentuais."
    ],
    "explanation": "A proporção é 90°/360°=1/4, portanto 25%; graus não equivalem diretamente a percentuais.",
    "trap": "Confundir o número de graus com percentual de participação.",
    "newExample": "Setor de 180° corresponde a metade, isto é, 50% do todo.",
    "challenge": "Qual ângulo central representa 10% do total?",
    "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
    "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-003-02",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-003",
    "topic": "Gráficos de setores e percentuais",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Em gráfico de setores com 150 ocorrências, um setor de 144° representa __ do total e contém __ ocorrências.",
    "options": [
      "20% e 30",
      "40% e 60",
      "45% e 45",
      "60% e 90"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 144° não é um quinto do círculo: corresponde a 40%.",
      "Correta: 144/360=0,40=40%; 0,40×150=60 ocorrências.",
      "Incorreta: 45% não decorre da razão 144/360.",
      "Incorreta: 60% corresponderia a 216°, e não a 144°."
    ],
    "explanation": "144/360=0,40=40%; 0,40×150=60 ocorrências. A regra utilizada é: Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Dividir o ângulo por 100 em vez de por 360.",
    "newExample": "Setor de 72° num total de 200 representa 20% e contém 40 registros.",
    "challenge": "Qual ângulo representaria 60% do mesmo círculo?",
    "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
    "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-003-03",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-003",
    "topic": "Gráficos de setores e percentuais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um gráfico de setores descreve 240 pedidos: setor A=40%, B=35% e C corresponde ao restante. Quantos pedidos pertencem juntos a B e C?",
    "options": [
      "60",
      "84",
      "144",
      "156"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 60 representa apenas C, que contém 25% de 240.",
      "Incorreta: 84 representa apenas B, que contém 35% de 240.",
      "Correta: C=100−40−35=25%. Logo, B+C=60% do total e 0,60×240=144 pedidos.",
      "Incorreta: 156 seria 65% do total; não corresponde a B+C=60%."
    ],
    "explanation": "C=100−40−35=25%. Logo, B+C=60% do total e 0,60×240=144 pedidos.",
    "trap": "Não calcular o setor restante antes de juntar as categorias.",
    "newExample": "Se os setores somam 50% e 20%, o restante é 30%.",
    "challenge": "Quantos pedidos estão apenas no setor A?",
    "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
    "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-003-04",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-003",
    "topic": "Gráficos de setores e percentuais",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Em gráfico de setores com 500 casos, A tem ângulo de 72°, B de 108° e C de 180°. I. A reúne 100 casos. II. B reúne 150 casos. III. C reúne 200 casos. Assinale V/F.",
    "options": [
      "F, V, V",
      "V, F, V",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: I é verdadeira: 72° representa 20% dos 500 casos.",
      "Incorreta: II é verdadeira: 108° representa 30% dos casos.",
      "Incorreta: III é falsa: 180° corresponde à metade dos 500 casos, isto é, 250.",
      "Correta: A=72/360×500=100; B=108/360×500=150; C=180/360×500=250, não 200."
    ],
    "explanation": "A=72/360×500=100; B=108/360×500=150; C=180/360×500=250, não 200.",
    "trap": "Multiplicar graus pelo total sem normalizar por 360°.",
    "newExample": "Setor de 36° em 500 casos reúne 50 casos.",
    "challenge": "Quantos casos há juntos em A e C?",
    "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
    "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-004-01",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-004",
    "topic": "Taxas de crescimento e comparação temporal",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um indicador que passa de 100 para 125 apresenta crescimento percentual de 25% em relação ao valor inicial.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O acréscimo é 25 e a base inicial é 100: 25/100=25%.",
      "Incorreta: A variação percentual foi corretamente medida sobre a base inicial 100."
    ],
    "explanation": "O acréscimo é 25 e a base inicial é 100: 25/100=25%. A regra utilizada é: Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Usar como base o valor final em vez do inicial.",
    "newExample": "Passar de 80 para 100 é aumento de 20/80=25%.",
    "challenge": "De 125 para 100 a queda percentual seria também 25%?",
    "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
    "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-004-02",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-004",
    "topic": "Taxas de crescimento e comparação temporal",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um setor registrou 80 atendimentos em abril e 92 em maio. Qual foi o crescimento percentual sobre abril?",
    "options": [
      "12%",
      "15%",
      "20%",
      "25%"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 12 é a variação absoluta, não a porcentagem sobre a base 80.",
      "Correta: Aumento absoluto=92−80=12; relativo=12/80=0,15=15%.",
      "Incorreta: 20% de 80 seria acréscimo de 16 atendimentos.",
      "Incorreta: 25% de 80 seria acréscimo de 20 atendimentos."
    ],
    "explanation": "Aumento absoluto=92−80=12; relativo=12/80=0,15=15%. A regra utilizada é: Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Confundir diferença em unidades com taxa percentual.",
    "newExample": "De 60 para 72, crescimento=12/60=20%.",
    "challenge": "Quantos atendimentos equivalem a 10% de 80?",
    "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
    "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-004-03",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-004",
    "topic": "Taxas de crescimento e comparação temporal",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma série mensal apresenta 200, 250 e 225 registros. I. Do primeiro ao segundo mês, houve alta de 25%. II. Do segundo ao terceiro, queda de 10%. III. Do primeiro ao terceiro, aumento de 25%. Quais são verdadeiras?",
    "options": [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: (250−200)/200=25%; (225−250)/250=−10%; (225−200)/200=12,5%, não 25%.",
      "Incorreta: III é falsa: a variação total é 12,5%, mas II é verdadeira.",
      "Incorreta: I também é verdadeira, porque 50/200=25%.",
      "Incorreta: III é falsa: o indicador final é 225, não 250."
    ],
    "explanation": "(250−200)/200=25%; (225−250)/250=−10%; (225−200)/200=12,5%, não 25%.",
    "trap": "Usar o crescimento do primeiro salto como crescimento total de todo o período.",
    "newExample": "Fatores 1,25×0,9=1,125 representam alta líquida de 12,5%.",
    "challenge": "Qual a variação absoluta do primeiro ao terceiro mês?",
    "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
    "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-004-04",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-004",
    "topic": "Taxas de crescimento e comparação temporal",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Um indicador assume os valores 100, 120 e 108 nos períodos 1, 2 e 3. Associe 1. Variação absoluta 1→2; 2. Variação percentual 2→3; 3. Variação percentual 1→3. A) +20; B) +8%; C) −10%. Qual a associação correta?",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-C, 3-A",
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 1→2: 120−100=+20 (A). 2→3: −12/120=−10% (C). 1→3: +8/100=+8% (B).",
      "Incorreta: O primeiro item é diferença absoluta +20, não taxa de +8%.",
      "Incorreta: A passagem 2→3 é queda de 10%, não aumento de 8%.",
      "Incorreta: O primeiro item é +20 unidades, não −10%."
    ],
    "explanation": "1→2: 120−100=+20 (A). 2→3: −12/120=−10% (C). 1→3: +8/100=+8% (B).",
    "trap": "Misturar diferença absoluta, porcentagem e diferentes bases de comparação.",
    "newExample": "Para 50, 60, 54: diferença 1→2=+10, taxa 2→3=−10%, taxa 1→3=+8%.",
    "challenge": "Qual a variação percentual do período 1 ao período 2?",
    "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
    "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-005-01",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-005",
    "topic": "Questões com múltiplas fontes de dados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um setor inicia com 30 casos pendentes, recebe 80 novos e conclui 70. Seu saldo final de pendências é de 180 casos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A soma 30+80+70 mistura entradas com saídas, produzindo valor incorreto.",
      "Correta: Saldo final=30+80−70=40 casos; conclusões reduzem estoque, não são adicionadas."
    ],
    "explanation": "Saldo final=30+80−70=40 casos; conclusões reduzem estoque, não são adicionadas.",
    "trap": "Somar saídas como se fossem novas entradas.",
    "newExample": "Saldo inicial 10, entradas 20 e saídas 15 deixam saldo de 15.",
    "challenge": "Qual saldo resultaria se fossem concluídos apenas 60 dos 80 novos casos?",
    "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
    "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-005-02",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-005",
    "topic": "Questões com múltiplas fontes de dados",
    "type": "caso",
    "difficulty": "media",
    "stem": "Um protocolo começa o mês com 20 solicitações pendentes. Durante o mês, entram 60 e são concluídas 50. Quantas permanecem pendentes ao final?",
    "options": [
      "10",
      "20",
      "30",
      "80"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 10 desconsidera o estoque inicial de 20.",
      "Incorreta: 20 reproduz o saldo inicial, ignorando os movimentos.",
      "Correta: Saldo final=20 iniciais+60 entradas−50 concluídas=30 pendências.",
      "Incorreta: 80 contabiliza entradas mas não desconta as 50 conclusões."
    ],
    "explanation": "Saldo final=20 iniciais+60 entradas−50 concluídas=30 pendências.",
    "trap": "Misturar quantidade recebida no mês com saldo total disponível.",
    "newExample": "Com saldo inicial 5, entradas 10 e conclusões 12, saldo final=3.",
    "challenge": "Quantas conclusões seriam necessárias para encerrar o mês sem pendências?",
    "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
    "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-005-03",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-005",
    "topic": "Questões com múltiplas fontes de dados",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um relatório informa estoque inicial de 40 processos, 70 novos recebidos e 50 concluídos. A tabela das equipes informa 30 conclusões da equipe A e 20 da B, já incluídas nas 50 do relatório. Qual é o estoque final?",
    "options": [
      "10 processos",
      "40 processos",
      "60 processos",
      "110 processos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 10 resulta de descontar 50 duas vezes (40+70−50−50).",
      "Incorreta: 40 ignora a diferença entre entradas e conclusões.",
      "Correta: As 30+20 conclusões detalham o total 50, não são saídas adicionais. Saldo=40+70−50=60.",
      "Incorreta: 110 soma estoque inicial e entradas sem descontar as 50 saídas."
    ],
    "explanation": "As 30+20 conclusões detalham o total 50, não são saídas adicionais. Saldo=40+70−50=60.",
    "trap": "Dupla contagem dos mesmos registros porque aparecem em fontes diferentes.",
    "newExample": "Saldo inicial 20, entradas 40, conclusões 30 já desagregadas por equipes deixam 30.",
    "challenge": "Se o setor concluísse mais 10 processos após o relatório, qual seria o saldo?",
    "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
    "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-22-005-04",
    "moduleId": "MAT-22",
    "subtopicId": "MAT-22-005",
    "topic": "Questões com múltiplas fontes de dados",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Um setor tinha 15 processos pendentes, recebeu 85 novos e concluiu 60. A tabela de equipes detalha as 60 conclusões como 35 e 25. I. O saldo final é 40. II. As conclusões das equipes somam 60. III. O relatório e a tabela representam juntos 120 conclusões distintas. Qual sequência V/F?",
    "options": [
      "V, V, V",
      "V, F, F",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é falsa porque a tabela desagrega o total do relatório.",
      "Incorreta: II é verdadeira: 35+25=60.",
      "Correta: Saldo=15+85−60=40. As equipes têm 35+25=60, mas são as mesmas 60 do relatório, não outras 60.",
      "Incorreta: I é verdadeira: 15+85−60=40."
    ],
    "explanation": "Saldo=15+85−60=40. As equipes têm 35+25=60, mas são as mesmas 60 do relatório, não outras 60.",
    "trap": "Tratar subtotal detalhado em outra fonte como observação adicional.",
    "newExample": "Se 80 registros totais são divididos em grupos de 45 e 35, não existem 160 registros.",
    "challenge": "Se a entrada caísse para 65, mantendo as conclusões, qual seria o saldo final?",
    "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
    "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
,
  {
    "id": "Q-MAT-23-001-01",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-001",
    "topic": "População, amostra e variáveis",
    "type": "ce",
    "difficulty": "media",
    "stem": "Numa pesquisa cujo universo é de 1.200 servidores, a seleção de 120 respondentes constitui a população estatística da pesquisa.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação troca os conceitos: os 120 selecionados compõem a amostra e não o universo.",
      "Correta: A população é constituída pelos 1.200 servidores; os 120 respondentes formam a amostra."
    ],
    "explanation": "A população é constituída pelos 1.200 servidores; os 120 respondentes formam a amostra.",
    "trap": "Confundir número de pessoas entrevistadas com número total do universo de interesse.",
    "newExample": "Se há 500 processos e apenas 25 são analisados, 500 é população e 25 é amostra.",
    "challenge": "O que muda se todos os 1.200 servidores forem efetivamente pesquisados?",
    "concept": "População é o conjunto-alvo; amostra é parte dele; variável quantitativa representa número e qualitativa representa categoria.",
    "examTip": "Nas provas, identifique o universo definido antes de classificar população, amostra ou variável. Não confunda variável ordinal com quantitativa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-001-02",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-001",
    "topic": "População, amostra e variáveis",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Classifique as variáveis: 1. setor de lotação; 2. satisfação classificada em baixa, média ou alta; 3. número de atendimentos. Associe A) qualitativa nominal; B) qualitativa ordinal; C) quantitativa discreta.",
    "options": [
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B",
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Setor não possui ordem natural; satisfação é ordinal, não nominal.",
      "Incorreta: Número de atendimentos é discreto, não ordinal; satisfação tem categorias ordenadas.",
      "Correta: Setor é categoria sem ordem (A); satisfação tem ordem (B); número de atendimentos é contagem inteira (C).",
      "Incorreta: Setor não é contagem; número de atendimentos não é categoria nominal."
    ],
    "explanation": "Setor é categoria sem ordem (A); satisfação tem ordem (B); número de atendimentos é contagem inteira (C).",
    "trap": "Trocar a ordem de categorias por valores numéricos e confundir discretas com ordinais.",
    "newExample": "Estado civil é qualitativa nominal; classificação em ruim, regular e bom é ordinal.",
    "challenge": "Como você classificaria o tempo de atendimento medido em segundos?",
    "concept": "População é o conjunto-alvo; amostra é parte dele; variável quantitativa representa número e qualitativa representa categoria.",
    "examTip": "Nas provas, identifique o universo definido antes de classificar população, amostra ou variável. Não confunda variável ordinal com quantitativa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-001-03",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-001",
    "topic": "População, amostra e variáveis",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um órgão possui 2.000 atendimentos mensais. Um levantamento examina 180 atendimentos escolhidos apenas no turno da manhã. Qual conclusão estatística é mais defensável?",
    "options": [
      "A amostra corresponde a 9% da população, mas pode sofrer viés por excluir outros turnos.",
      "Os 180 atendimentos formam a população mensal completa.",
      "Uma amostra de 9% é necessariamente representativa de todos os turnos.",
      "O número de atendimentos de outros turnos não integra o universo definido."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 180/2.000=0,09=9%. A seleção somente matutina pode sub-representar diferenças entre turnos.",
      "Incorreta: Os 2.000 atendimentos são a população; 180 são observações amostrais.",
      "Incorreta: Percentual amostral não elimina viés de seleção por horário.",
      "Incorreta: Todos os turnos integram os 2.000 atendimentos mensais do universo."
    ],
    "explanation": "180/2.000=0,09=9%. A seleção somente matutina pode sub-representar diferenças entre turnos.",
    "trap": "Tomar proporção amostral como prova automática de representatividade.",
    "newExample": "Uma pesquisa com apenas atendimentos virtuais pode sub-representar usuários presenciais.",
    "challenge": "Que procedimento ajudaria a representar todos os turnos da instituição?",
    "concept": "População é o conjunto-alvo; amostra é parte dele; variável quantitativa representa número e qualitativa representa categoria.",
    "examTip": "Nas provas, identifique o universo definido antes de classificar população, amostra ou variável. Não confunda variável ordinal com quantitativa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-001-04",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-001",
    "topic": "População, amostra e variáveis",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma pesquisa selecionou 60 de 600 solicitações para estudar o tempo de conclusão. I. A população tem 600 solicitações. II. Tempo de conclusão pode ser variável quantitativa contínua. III. Multiplicar por dez cada observação elimina qualquer viés de seleção. Julgue.",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também está correta, pois o tempo admite medidas fracionárias.",
      "Correta: I e II são verdadeiras: universo de 600 e variável temporal mensurável. III é falsa: ponderação numérica não corrige seleção enviesada.",
      "Incorreta: III é falsa: multiplicar medidas não restaura unidades excluídas do levantamento.",
      "Incorreta: III é falsa; uma transformação de dados não garante representatividade."
    ],
    "explanation": "I e II são verdadeiras: universo de 600 e variável temporal mensurável. III é falsa: ponderação numérica não corrige seleção enviesada.",
    "trap": "Confundir escala das observações com qualidade da seleção amostral.",
    "newExample": "Escolher 30 pedidos só de um setor pode enviesar resultados mesmo se houver milhares de pedidos em outros setores.",
    "challenge": "Que diferença há entre ampliar o tamanho da amostra e diversificar os grupos amostrados?",
    "concept": "População é o conjunto-alvo; amostra é parte dele; variável quantitativa representa número e qualitativa representa categoria.",
    "examTip": "Nas provas, identifique o universo definido antes de classificar população, amostra ou variável. Não confunda variável ordinal com quantitativa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-002-01",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-002",
    "topic": "Média aritmética simples e ponderada",
    "type": "ce",
    "difficulty": "media",
    "stem": "A média aritmética simples dos valores 4, 6, 8 e 10 é igual a 7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A soma é 28; dividindo pelos quatro valores, 28/4=7.",
      "Incorreta: A média correta é 7; o cálculo consiste em somar os quatro valores e dividir por quatro."
    ],
    "explanation": "A soma é 28; dividindo pelos quatro valores, 28/4=7. A regra utilizada é: Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Dividir a soma pela maior observação em vez de pela quantidade de observações.",
    "newExample": "Para 2, 4 e 9, a média simples é 15/3=5.",
    "challenge": "Se acrescentarmos o valor 12 aos quatro valores, qual será a nova média?",
    "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
    "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-002-02",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-002",
    "topic": "Média aritmética simples e ponderada",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Duas avaliações receberam notas 6 e 9, com pesos 2 e 3, respectivamente. Complete: a média ponderada é __ e a soma dos pesos é __.",
    "options": [
      "7,5 e 2",
      "7,8 e 5",
      "8,0 e 5",
      "7,8 e 3"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 7,5 é média simples das duas notas e a soma dos pesos não é 2.",
      "Correta: Média=(6×2+9×3)/(2+3)=(12+27)/5=39/5=7,8; a soma dos pesos vale 5.",
      "Incorreta: 8,0 não corresponde a 39/5.",
      "Incorreta: A média está correta, mas a soma dos pesos é 5, não 3."
    ],
    "explanation": "Média=(6×2+9×3)/(2+3)=(12+27)/5=39/5=7,8; a soma dos pesos vale 5.",
    "trap": "Esquecer de multiplicar cada nota por seu peso ou dividir pela quantidade de notas.",
    "newExample": "Notas 4 e 10 com pesos 1 e 2 têm média ponderada 24/3=8.",
    "challenge": "Se o peso da nota 6 fosse 3 e o da nota 9 fosse 2, qual seria a média?",
    "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
    "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-002-03",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-002",
    "topic": "Média aritmética simples e ponderada",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um setor com 8 servidores produziu em média 12 relatórios por pessoa e outro com 12 servidores produziu em média 17. Qual a média conjunta por servidor?",
    "options": [
      "14 relatórios",
      "15 relatórios",
      "16 relatórios",
      "17 relatórios"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 14 decorre da média simples 12 e 17 arredondada inadequadamente.",
      "Correta: Produção total=8×12+12×17=96+204=300 relatórios para 20 servidores; média 300/20=15.",
      "Incorreta: 16 não corresponde a 300/20; eleva indevidamente o resultado.",
      "Incorreta: 17 é a média apenas do segundo setor, não a média conjunta."
    ],
    "explanation": "Produção total=8×12+12×17=96+204=300 relatórios para 20 servidores; média 300/20=15.",
    "trap": "Ignorar o tamanho diferente de cada grupo na média global.",
    "newExample": "Se 4 pessoas fazem 5 relatórios e 6 fazem 10, a média conjunta é (20+60)/10=8.",
    "challenge": "Se mais 5 servidores produzirem 20 relatórios cada, qual será a nova média conjunta?",
    "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
    "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-002-04",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-002",
    "topic": "Média aritmética simples e ponderada",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "A média de cinco números é 12. Quatro deles são 8, 9, 10 e 13. Qual é o quinto número?",
    "options": [
      "15",
      "18",
      "20",
      "22"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 15 produziria soma total 55 e média 11.",
      "Incorreta: 18 produziria soma 58 e média 11,6.",
      "Correta: Soma necessária=5×12=60. Soma conhecida=8+9+10+13=40. O quinto número deve ser 60−40=20.",
      "Incorreta: 22 produziria soma 62 e média 12,4."
    ],
    "explanation": "Soma necessária=5×12=60. Soma conhecida=8+9+10+13=40. O quinto número deve ser 60−40=20.",
    "trap": "Confundir média com total, sem reconstruir a soma dos valores.",
    "newExample": "Três valores com média 10 somam 30; se dois são 7 e 8, o terceiro é 15.",
    "challenge": "Se a média dos mesmos cinco valores fosse 13, qual deveria ser o quinto?",
    "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
    "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-003-01",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-003",
    "topic": "Mediana e moda",
    "type": "ce",
    "difficulty": "media",
    "stem": "A mediana dos valores ordenados 2, 3, 7 e 9 é igual a 7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 7 é somente um dos valores centrais; a mediana correta é 5.",
      "Correta: Com quatro observações, a mediana é a média dos dois termos centrais: (3+7)/2=5."
    ],
    "explanation": "Com quatro observações, a mediana é a média dos dois termos centrais: (3+7)/2=5.",
    "trap": "Escolher o terceiro valor sem fazer média dos dois centrais em série par.",
    "newExample": "Para 1, 2, 8, 10, mediana=(2+8)/2=5.",
    "challenge": "Qual seria a mediana se o 9 fosse substituído por 11, mantendo a ordem?",
    "concept": "Mediana é o centro da lista ordenada; com n par é a média dos dois centrais. Moda é o valor mais frequente.",
    "examTip": "Ordene os dados antes de calcular mediana; uma mediana de conjunto par pode não ser um dos valores observados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-003-02",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-003",
    "topic": "Mediana e moda",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Na lista ordenada 2, 4, 4, 6 e 10: I. A mediana é 4. II. A moda é 4. III. A média é 6. Indique a sequência V/F.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A mediana é o terceiro valor (4), e a moda é 4. A média vale 26/5=5,2, não 6.",
      "Incorreta: A moda também é 4, pois se repete.",
      "Incorreta: A mediana é 4, pois ocupa a posição central.",
      "Incorreta: A terceira afirmação é falsa; a soma é 26 e não 30."
    ],
    "explanation": "A mediana é o terceiro valor (4), e a moda é 4. A média vale 26/5=5,2, não 6.",
    "trap": "Usar o maior número como base da média ou ignorar a soma das cinco observações.",
    "newExample": "Na lista 1,3,3,8, mediana=(3+3)/2=3, e moda=3.",
    "challenge": "Se o último valor 10 virar 20, o que ocorre com mediana, moda e média?",
    "concept": "Mediana é o centro da lista ordenada; com n par é a média dos dois centrais. Moda é o valor mais frequente.",
    "examTip": "Ordene os dados antes de calcular mediana; uma mediana de conjunto par pode não ser um dos valores observados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-003-03",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-003",
    "topic": "Mediana e moda",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma série ordenada de tempos (em minutos) foi 3, 3, 5, 7, 9 e 50. Quais são, respectivamente, a mediana e a moda?",
    "options": [
      "5 e 3",
      "6 e 3",
      "7 e 3",
      "6 e 7"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 5 é só um dos dois valores centrais; a mediana é 6.",
      "Correta: A mediana resulta da média entre terceiro e quarto termos, (5+7)/2=6. A moda é 3, única observação repetida.",
      "Incorreta: 7 é o quarto termo; com seis valores a mediana é a média dos centrais.",
      "Incorreta: 7 não é moda, pois aparece somente uma vez."
    ],
    "explanation": "A mediana resulta da média entre terceiro e quarto termos, (5+7)/2=6. A moda é 3, única observação repetida.",
    "trap": "Confundir moda com valor central ou não calcular a mediana quando n é par.",
    "newExample": "Na lista 2,2,4,10, a mediana é 3, enquanto a moda é 2.",
    "challenge": "Se o tempo extremo 50 passar para 80, como mudam mediana e moda?",
    "concept": "Mediana é o centro da lista ordenada; com n par é a média dos dois centrais. Moda é o valor mais frequente.",
    "examTip": "Ordene os dados antes de calcular mediana; uma mediana de conjunto par pode não ser um dos valores observados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-003-04",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-003",
    "topic": "Mediana e moda",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere a lista ordenada 2, 4, 4, 6, 8 e 10. I. A mediana é 5. II. A moda é 4. III. A mediana necessariamente pertence à lista como observação. Julgue.",
    "options": [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Mediana=(4+6)/2=5, moda=4. O valor 5 não aparece na lista; logo III é falsa.",
      "Incorreta: III é falsa: mediana de conjunto par pode não ser dado observado.",
      "Incorreta: III é falsa, e a moda 4 é verdadeira, então não se pode excluir II.",
      "Incorreta: III é falsa porque 5 é resultado de média de centrais, não um elemento da lista."
    ],
    "explanation": "Mediana=(4+6)/2=5, moda=4. O valor 5 não aparece na lista; logo III é falsa.",
    "trap": "Achar que a mediana precisa coincidir com uma observação de uma série par.",
    "newExample": "Para 1,3,7,9 a mediana é 5, embora nenhum valor da lista seja 5.",
    "challenge": "Se o valor 10 for retirado, qual será a nova mediana?",
    "concept": "Mediana é o centro da lista ordenada; com n par é a média dos dois centrais. Moda é o valor mais frequente.",
    "examTip": "Ordene os dados antes de calcular mediana; uma mediana de conjunto par pode não ser um dos valores observados.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-004-01",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-004",
    "topic": "Amplitude e noções de dispersão",
    "type": "ce",
    "difficulty": "media",
    "stem": "A amplitude dos dados 4, 7, 9 e 15 é igual a 11.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A maior observação é 15 e a menor é 4; amplitude=15−4=11.",
      "Incorreta: A subtração máximo menos mínimo fornece 11, resultado informado."
    ],
    "explanation": "A maior observação é 15 e a menor é 4; amplitude=15−4=11. A regra utilizada é: Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Confundir amplitude com a soma de todas as diferenças consecutivas.",
    "newExample": "Em 8, 10, 22, a amplitude é 22−8=14.",
    "challenge": "Se o mínimo passar de 4 para 2, qual será a nova amplitude?",
    "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
    "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-004-02",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-004",
    "topic": "Amplitude e noções de dispersão",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma sequência contém os tempos 12, 12, 15, 25 e 30 minutos. Qual é a amplitude?",
    "options": [
      "12 minutos",
      "15 minutos",
      "18 minutos",
      "30 minutos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 12 é o menor tempo, não a amplitude.",
      "Incorreta: 15 é um valor observado, não a diferença entre máximo e mínimo.",
      "Correta: A amplitude é 30−12=18 minutos. Repetições não alteram mínimo e máximo.",
      "Incorreta: 30 é o maior tempo isolado, não a amplitude."
    ],
    "explanation": "A amplitude é 30−12=18 minutos. Repetições não alteram mínimo e máximo.",
    "trap": "Tomar o maior elemento ou a média como se fosse a amplitude.",
    "newExample": "Nos valores 6,9,15, a amplitude é 15−6=9.",
    "challenge": "Se o tempo máximo passasse a 36, quanto seria a amplitude?",
    "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
    "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-004-03",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-004",
    "topic": "Amplitude e noções de dispersão",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Considere A=(8,10,12) e B=(2,10,18). I. As médias são iguais a 10. II. A amplitude de B é 16 e é maior que a de A. III. A igualdade das médias implica mesma dispersão. Assinale a sequência V/F.",
    "options": [
      "V, F, F",
      "V, V, V",
      "F, V, F",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II é verdadeira: 18−2=16 contra 12−8=4.",
      "Incorreta: III é falsa: as amplitudes são diferentes.",
      "Incorreta: I é verdadeira: (8+10+12)/3=(2+10+18)/3=10.",
      "Correta: Ambas as médias são 10; amplitudes A=4 e B=16. A mesma média não implica dispersões iguais."
    ],
    "explanation": "Ambas as médias são 10; amplitudes A=4 e B=16. A mesma média não implica dispersões iguais.",
    "trap": "Supor que média igual determina toda a distribuição dos dados.",
    "newExample": "Séries 9,10,11 e 0,10,20 têm a mesma média e amplitudes 2 e 20.",
    "challenge": "Quais seriam as amplitudes se somássemos 5 a cada valor das duas séries?",
    "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
    "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-004-04",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-004",
    "topic": "Amplitude e noções de dispersão",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Para os três números 2, 4 e 6, considere a variância POPULACIONAL (divisor n=3). Qual é seu valor?",
    "options": [
      "2",
      "8/3",
      "4",
      "8"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 2 é a distância absoluta de cada extremo até a média, não a variância dos três valores.",
      "Correta: A média é 4. Desvios ao quadrado: (2−4)²=4, 0 e (6−4)²=4; variância populacional=(4+0+4)/3=8/3.",
      "Incorreta: 4 corresponde a um quadrado isolado do desvio, não à média dos quadrados.",
      "Incorreta: 8 é a soma dos desvios quadráticos, sem dividir por n=3."
    ],
    "explanation": "A média é 4. Desvios ao quadrado: (2−4)²=4, 0 e (6−4)²=4; variância populacional=(4+0+4)/3=8/3.",
    "trap": "Confundir soma de desvios quadráticos com variância e ignorar o divisor n.",
    "newExample": "Na população 1,1,1 a variância é zero, já que cada observação é igual à média.",
    "challenge": "Qual seria o desvio padrão populacional dos três números apresentados?",
    "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
    "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-005-01",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-005",
    "topic": "Leitura crítica de indicadores e médias",
    "type": "ce",
    "difficulty": "media",
    "stem": "A média conjunta de dois grupos é sempre a média aritmética simples de suas médias individuais, independentemente do tamanho dos grupos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A média simples das médias só coincide necessariamente com a média conjunta quando os grupos têm mesmo tamanho.",
      "Correta: Quando os grupos têm tamanhos diferentes, suas médias devem ser ponderadas pelas respectivas quantidades de observações."
    ],
    "explanation": "Quando os grupos têm tamanhos diferentes, suas médias devem ser ponderadas pelas respectivas quantidades de observações.",
    "trap": "Omitir frequências diferentes dos grupos ao combinar seus indicadores.",
    "newExample": "Grupos com 10 casos a média 4 e 30 casos a média 8 têm média conjunta 7, não 6.",
    "challenge": "Sob que condição o cálculo simples entre as duas médias seria adequado?",
    "concept": "Para combinar médias de grupos, use os tamanhos dos grupos como pesos; índices e percentuais exigem denominadores compatíveis.",
    "examTip": "Médias de médias exigem pesos. Pergunte sempre “quantas observações há em cada grupo?” antes de comparar indicadores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-005-02",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-005",
    "topic": "Leitura crítica de indicadores e médias",
    "type": "caso",
    "difficulty": "media",
    "stem": "Dez atendimentos tiveram tempo médio de 8 minutos e outros trinta tiveram tempo médio de 12 minutos. Qual o tempo médio dos 40 atendimentos?",
    "options": [
      "9 minutos",
      "10 minutos",
      "11 minutos",
      "12 minutos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 9 dá peso excessivo ao grupo menor; não corresponde à soma ponderada.",
      "Incorreta: 10 é a média simples de 8 e 12 e ignora tamanhos distintos.",
      "Correta: Tempo total=10×8+30×12=80+360=440 minutos. Média dos 40=440/40=11 minutos.",
      "Incorreta: 12 é a média apenas dos 30 últimos atendimentos."
    ],
    "explanation": "Tempo total=10×8+30×12=80+360=440 minutos. Média dos 40=440/40=11 minutos.",
    "trap": "Fazer média das médias ignorando tamanhos diferentes.",
    "newExample": "Para 5 observações com média 2 e 15 com média 6, a média global é (10+90)/20=5.",
    "challenge": "Se o grupo maior tivesse média 16, qual seria a nova média dos 40 atendimentos?",
    "concept": "Para combinar médias de grupos, use os tamanhos dos grupos como pesos; índices e percentuais exigem denominadores compatíveis.",
    "examTip": "Médias de médias exigem pesos. Pergunte sempre “quantas observações há em cada grupo?” antes de comparar indicadores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-005-03",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-005",
    "topic": "Leitura crítica de indicadores e médias",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Duas unidades têm resultados: A concluiu 9 de 10 processos; B concluiu 45 de 90. Associe: 1. Total de processos concluídos; 2. Taxa conjunta de conclusão; 3. Média simples das duas taxas individuais. A) 70%; B) 54 processos; C) 54%.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Concluídos=9+45=54; taxa conjunta=54/(10+90)=54%; média simples das taxas (90%+50%)/2=70%.",
      "Incorreta: 70% é uma média de percentuais, não uma contagem absoluta de conclusões.",
      "Incorreta: A taxa conjunta é 54%, e não a média simples 70%.",
      "Incorreta: 54 processos é contagem, e 54% é participação relativa sobre 100."
    ],
    "explanation": "Concluídos=9+45=54; taxa conjunta=54/(10+90)=54%; média simples das taxas (90%+50%)/2=70%.",
    "trap": "Misturar contagens e percentuais de denominadores diferentes.",
    "newExample": "Setores com 10/20 e 80/100 resolvidos têm taxa conjunta 90/120=75%, não 65%.",
    "challenge": "Quantas conclusões adicionais B precisaria para a taxa conjunta chegar a 60%?",
    "concept": "Para combinar médias de grupos, use os tamanhos dos grupos como pesos; índices e percentuais exigem denominadores compatíveis.",
    "examTip": "Médias de médias exigem pesos. Pergunte sempre “quantas observações há em cada grupo?” antes de comparar indicadores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-23-005-04",
    "moduleId": "MAT-23",
    "subtopicId": "MAT-23-005",
    "topic": "Leitura crítica de indicadores e médias",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "O setor A resolveu 30 dos 40 processos recebidos e o setor B resolveu 54 dos 60. Qual foi a taxa conjunta de conclusão nos 100 processos?",
    "options": [
      "75%",
      "82,5%",
      "84%",
      "90%"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 75% corresponde apenas à taxa do setor A (30/40).",
      "Incorreta: 82,5% é média simples indevida entre 75% e 90%.",
      "Correta: Foram resolvidos 30+54=84 processos dentre 40+60=100. A taxa conjunta é 84/100=84%.",
      "Incorreta: 90% corresponde apenas à taxa do setor B (54/60)."
    ],
    "explanation": "Foram resolvidos 30+54=84 processos dentre 40+60=100. A taxa conjunta é 84/100=84%.",
    "trap": "Tomar média simples de percentuais com denominadores diferentes.",
    "newExample": "Se A resolve 15/20 e B resolve 40/50, a taxa conjunta é 55/70≈78,57%.",
    "challenge": "Quantos processos adicionais precisariam ser concluídos para obter 90% no conjunto?",
    "concept": "Para combinar médias de grupos, use os tamanhos dos grupos como pesos; índices e percentuais exigem denominadores compatíveis.",
    "examTip": "Médias de médias exigem pesos. Pergunte sempre “quantas observações há em cada grupo?” antes de comparar indicadores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-001-01",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-001",
    "topic": "Princípios aditivo e multiplicativo de contagem",
    "type": "ce",
    "difficulty": "media",
    "stem": "Três modelos de camisa e quatro cores disponíveis para cada modelo permitem formar 12 pares diferentes de modelo e cor.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: São duas etapas de escolha: 3 modelos × 4 cores = 12 pares distintos.",
      "Incorreta: O princípio multiplicativo é aplicável porque cada modelo pode assumir qualquer uma das quatro cores."
    ],
    "explanation": "São duas etapas de escolha: 3 modelos × 4 cores = 12 pares distintos.",
    "trap": "Somar quantidades de opções quando se precisa combinar decisões sucessivas.",
    "newExample": "Duas massas e três molhos, podendo combinar qualquer par, dão 2×3=6 pratos.",
    "challenge": "Se apenas duas cores servirem para um dos modelos, como contar corretamente os pares?",
    "concept": "Alternativas mutuamente exclusivas: somar. Etapas sucessivas independentes da escolha: multiplicar as quantidades de opções.",
    "examTip": "Antes de multiplicar, confira se as escolhas são etapas da mesma configuração; antes de somar, confirme que os casos são disjuntos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-001-02",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-001",
    "topic": "Princípios aditivo e multiplicativo de contagem",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um protocolo pode ser enviado por um dos 5 canais físicos ou por um dos 3 canais digitais, todos distintos, escolhendo-se exatamente um canal. Quantas opções existem?",
    "options": [
      "8 opções",
      "15 opções",
      "5 opções",
      "3 opções"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: São alternativas exclusivas: 5 canais físicos OU 3 digitais; logo 5+3=8.",
      "Incorreta: 15 seria o produto de duas escolhas, mas o protocolo usa apenas um canal.",
      "Incorreta: 5 conta somente canais físicos e descarta os digitais.",
      "Incorreta: 3 conta somente canais digitais e descarta os físicos."
    ],
    "explanation": "São alternativas exclusivas: 5 canais físicos OU 3 digitais; logo 5+3=8.",
    "trap": "Multiplicar escolhas que são mutuamente exclusivas, não etapas sucessivas.",
    "newExample": "Escolher uma das 4 portas ou uma das 2 janelas como saída única dá 4+2=6 opções.",
    "challenge": "Se o usuário escolhesse um canal físico E um digital para etapas diferentes, quantos pares haveria?",
    "concept": "Alternativas mutuamente exclusivas: somar. Etapas sucessivas independentes da escolha: multiplicar as quantidades de opções.",
    "examTip": "Antes de multiplicar, confira se as escolhas são etapas da mesma configuração; antes de somar, confirme que os casos são disjuntos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-001-03",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-001",
    "topic": "Princípios aditivo e multiplicativo de contagem",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma identificação terá duas letras distintas escolhidas dentre A, B e C, nessa ordem, seguidas de um dígito entre 0 e 4. Quantas identificações diferentes são possíveis?",
    "options": [
      "15",
      "25",
      "30",
      "45"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 15 não considera corretamente as duas posições de letras distintas.",
      "Incorreta: 25 corresponderia a cinco opções em duas etapas, não às restrições dadas.",
      "Correta: Primeira letra: 3 opções; segunda distinta: 2; dígito de 0 a 4: 5. Total=3×2×5=30.",
      "Incorreta: 45 contaria três possibilidades para a segunda letra, permitindo repetição indevida."
    ],
    "explanation": "Primeira letra: 3 opções; segunda distinta: 2; dígito de 0 a 4: 5. Total=3×2×5=30.",
    "trap": "Não reduzir opções da segunda escolha após usar uma letra sem reposição.",
    "newExample": "Duas letras distintas dentre X,Y,Z com dois dígitos possíveis dão 3×2×2=12 identificações.",
    "challenge": "Se as duas letras pudessem se repetir, quantas identificações seriam possíveis?",
    "concept": "Alternativas mutuamente exclusivas: somar. Etapas sucessivas independentes da escolha: multiplicar as quantidades de opções.",
    "examTip": "Antes de multiplicar, confira se as escolhas são etapas da mesma configuração; antes de somar, confirme que os casos são disjuntos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-001-04",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-001",
    "topic": "Princípios aditivo e multiplicativo de contagem",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue I. Com quatro camisas e três calças, há 12 conjuntos possíveis. II. Duas posições preenchidas por algarismos distintos de 0 a 9 admitem 90 códigos. III. Escolher uma de três alternativas exclusivas com 2, 3 e 4 opções resulta em 24 escolhas. Indique V/F.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: 4×3=12. II: 10×9=90. III: alternativas exclusivas somam 2+3+4=9, não 24.",
      "Incorreta: II é verdadeira porque o segundo dígito tem apenas nove possibilidades.",
      "Incorreta: I é verdadeira porque duas escolhas sucessivas devem ser multiplicadas.",
      "Incorreta: III é falsa porque o enunciado fala em uma alternativa entre grupos exclusivos."
    ],
    "explanation": "I: 4×3=12. II: 10×9=90. III: alternativas exclusivas somam 2+3+4=9, não 24.",
    "trap": "Aplicar produto a alternativas de escolha única, em vez de usar soma.",
    "newExample": "Com 2 sabores, 3 tamanhos e 4 coberturas escolhidos simultaneamente, são 24 combinações de escolhas.",
    "challenge": "Se III fosse sobre uma escolha em cada um dos três grupos, qual seria a contagem?",
    "concept": "Alternativas mutuamente exclusivas: somar. Etapas sucessivas independentes da escolha: multiplicar as quantidades de opções.",
    "examTip": "Antes de multiplicar, confira se as escolhas são etapas da mesma configuração; antes de somar, confirme que os casos são disjuntos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-002-01",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-002",
    "topic": "Permutações, arranjos e combinações básicas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma comissão sem cargos, formada por duas pessoas escolhidas entre cinco, admite 20 comissões porque trocar a ordem dos escolhidos produz outra comissão.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Contar 20 corresponde a atribuir duas posições distintas, o que não existe na comissão descrita.",
      "Correta: A ordem não importa numa comissão sem cargos; existem C(5,2)=5×4/2=10 comissões."
    ],
    "explanation": "A ordem não importa numa comissão sem cargos; existem C(5,2)=5×4/2=10 comissões.",
    "trap": "Usar arranjo ordenado quando se pede grupo sem funções específicas.",
    "newExample": "Com 4 pessoas, as duplas sem cargos são C(4,2)=6, não 4×3=12.",
    "challenge": "Quantos pares seriam possíveis se cada dupla tivesse presidente e vice?",
    "concept": "Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!].",
    "examTip": "Pergunte: trocar a ordem dos selecionados cria resultado diferente? Se não, normalmente combinação; se sim, arranjo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-002-02",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-002",
    "topic": "Permutações, arranjos e combinações básicas",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Entre seis pessoas, a escolha de uma dupla sem cargos permite __ possibilidades; a atribuição de presidente e vice distintos permite __ possibilidades.",
    "options": [
      "15 e 30",
      "30 e 15",
      "12 e 36",
      "20 e 30"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Comissão: C(6,2)=6×5/2=15. Dois cargos diferentes: 6×5=30.",
      "Incorreta: Os números estão invertidos; atribuir cargos é mais restritivo quanto à ordem e conta 30 designações.",
      "Incorreta: 12 não corresponde a C(6,2) e 36 permitiria repetir a mesma pessoa nos dois cargos.",
      "Incorreta: 20 é C(6,3), não C(6,2)."
    ],
    "explanation": "Comissão: C(6,2)=6×5/2=15. Dois cargos diferentes: 6×5=30. A regra utilizada é: Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!]. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Confundir quantos escolhidos com quantas posições distintas existem.",
    "newExample": "Entre 4 candidatos, pares sem cargos=6; presidente e vice=12.",
    "challenge": "Quantas equipes de três pessoas, sem cargos, podem ser escolhidas entre seis?",
    "concept": "Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!].",
    "examTip": "Pergunte: trocar a ordem dos selecionados cria resultado diferente? Se não, normalmente combinação; se sim, arranjo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-002-03",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-002",
    "topic": "Permutações, arranjos e combinações básicas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma comissão deve ter exatamente três dos sete servidores disponíveis, sem cargos ou hierarquia. Quantas comissões diferentes podem ser formadas?",
    "options": [
      "21",
      "35",
      "105",
      "210"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 21 corresponde a C(7,2), não à escolha de três servidores.",
      "Correta: A ordem não importa: C(7,3)=7×6×5/(3×2×1)=35 comissões.",
      "Incorreta: 105 é três vezes a contagem correta, por divisão incompleta dos arranjos.",
      "Incorreta: 210 é o arranjo A(7,3), que distingue a ordem sem necessidade."
    ],
    "explanation": "A ordem não importa: C(7,3)=7×6×5/(3×2×1)=35 comissões. A regra utilizada é: Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!]. Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Contar cada permutação do mesmo grupo como se fosse comissão diferente.",
    "newExample": "Entre 5 pessoas, escolher três sem cargos gera C(5,3)=10 equipes.",
    "challenge": "Se houvesse três cargos distintos, quantas designações seriam possíveis?",
    "concept": "Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!].",
    "examTip": "Pergunte: trocar a ordem dos selecionados cria resultado diferente? Se não, normalmente combinação; se sim, arranjo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-002-04",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-002",
    "topic": "Permutações, arranjos e combinações básicas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. Ordenar quatro pessoas distintas em fila produz 4!=24 ordens. II. Atribuir presidente e secretário a duas pessoas distintas de um grupo de cinco produz 5×4=20 arranjos. III. Escolher três de cinco pessoas sem cargos produz 60 comissões. Julgue.",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é verdadeira, pois presidente e secretário são cargos diferentes.",
      "Correta: I e II estão corretas; III é falsa porque C(5,3)=5×4×3/(3×2×1)=10 comissões.",
      "Incorreta: III é falsa: 60 equivale a arranjo ordenado A(5,3), não a comissão.",
      "Incorreta: III é falsa: grupos de três sem cargos são contados por combinação."
    ],
    "explanation": "I e II estão corretas; III é falsa porque C(5,3)=5×4×3/(3×2×1)=10 comissões.",
    "trap": "Confundir permutar/atribuir cargos com escolher subconjunto sem ordem.",
    "newExample": "Uma fila com três pessoas tem 3!=6 ordenações, mas a comissão dessas três pessoas é uma só.",
    "challenge": "Que quantidade haveria se as cinco pessoas recebessem cinco cargos distintos?",
    "concept": "Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!].",
    "examTip": "Pergunte: trocar a ordem dos selecionados cria resultado diferente? Se não, normalmente combinação; se sim, arranjo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-003-01",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-003",
    "topic": "Espaço amostral e eventos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Todo evento de um experimento aleatório pode ser representado por um subconjunto de seu espaço amostral.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O evento reúne determinados resultados possíveis, ou seja, é subconjunto do espaço amostral.",
      "Incorreta: Um evento pode inclusive ser vazio ou igual ao espaço amostral, ambos são subconjuntos."
    ],
    "explanation": "O evento reúne determinados resultados possíveis, ou seja, é subconjunto do espaço amostral.",
    "trap": "Tratar um evento como resultado impossível de descrever por conjunto.",
    "newExample": "No dado, o evento obter resultado par é {2,4,6}, subconjunto de {1,2,3,4,5,6}.",
    "challenge": "Que evento corresponde a obter número maior que 6 em um dado comum?",
    "concept": "Espaço amostral S reúne resultados possíveis; evento E é qualquer subconjunto de S; evento impossível é vazio.",
    "examTip": "Em experimentos sucessivos, explicite os pares ordenados. Eventos podem se sobrepor e isso muda o cálculo da união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-003-02",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-003",
    "topic": "Espaço amostral e eventos",
    "type": "associacao",
    "difficulty": "media",
    "stem": "No dado comum: A={2,4,6} (pares) e B={5,6} (maiores que 4). Associe 1. A∩B; 2. A∪B; 3. complementar de A. a) {6}; b) {1,3,5}; c) {2,4,5,6}.",
    "options": [
      "1-a, 2-c, 3-b",
      "1-b, 2-c, 3-a",
      "1-a, 2-b, 3-c",
      "1-c, 2-a, 3-b"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Interseção={6}; união={2,4,5,6}; complemento dos pares={1,3,5}.",
      "Incorreta: A interseção contém apenas 6, não os três ímpares.",
      "Incorreta: A união contém todos os pares e o 5, não apenas os ímpares.",
      "Incorreta: A interseção não é a união completa; o complementar não é o conjunto dos pares."
    ],
    "explanation": "Interseção={6}; união={2,4,5,6}; complemento dos pares={1,3,5}.",
    "trap": "Trocar união por interseção ou esquecer o universo do complemento.",
    "newExample": "Com C={1,2} e D={2,3}, C∩D={2}, C∪D={1,2,3}.",
    "challenge": "Qual é o complementar de B no espaço amostral do dado?",
    "concept": "Espaço amostral S reúne resultados possíveis; evento E é qualquer subconjunto de S; evento impossível é vazio.",
    "examTip": "Em experimentos sucessivos, explicite os pares ordenados. Eventos podem se sobrepor e isso muda o cálculo da união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-003-03",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-003",
    "topic": "Espaço amostral e eventos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Duas moedas são lançadas em sequência, registrando a ordem dos resultados. Quantos elementos há no evento “exatamente uma cara”?",
    "options": [
      "1 resultado",
      "2 resultados",
      "3 resultados",
      "4 resultados"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 1 ignora que cara pode ocorrer na primeira ou segunda posição.",
      "Correta: O espaço amostral tem CC, CK, KC, KK, com C=cara e K=coroa. Exatamente uma cara: CK e KC, dois resultados.",
      "Incorreta: 3 inclui pelo menos um resultado com zero ou duas caras.",
      "Incorreta: 4 é o espaço amostral completo, não o evento de exatamente uma cara."
    ],
    "explanation": "O espaço amostral tem CC, CK, KC, KK, com C=cara e K=coroa. Exatamente uma cara: CK e KC, dois resultados.",
    "trap": "Desprezar a ordem em experimentos sucessivos com resultados registrados separadamente.",
    "newExample": "Com três lançamentos, exatamente uma cara admite CKK, KCK e KKC: três resultados ordenados.",
    "challenge": "Em dois lançamentos, quais resultados pertencem ao evento “pelo menos uma cara”?",
    "concept": "Espaço amostral S reúne resultados possíveis; evento E é qualquer subconjunto de S; evento impossível é vazio.",
    "examTip": "Em experimentos sucessivos, explicite os pares ordenados. Eventos podem se sobrepor e isso muda o cálculo da união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-003-04",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-003",
    "topic": "Espaço amostral e eventos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "No dado comum, A={1,2,3} e B={3,4}. I. A∩B={3}. II. A∪B={1,2,3,4}. III. O complementar de A é {5,6}. Marque V/F.",
    "options": [
      "V, V, V",
      "V, F, F",
      "F, V, F",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III é falsa: 4 também fica fora de A e integra seu complementar.",
      "Incorreta: II é verdadeira: a união reúne os elementos de ambos os conjuntos.",
      "Incorreta: I é verdadeira: 3 é o único elemento comum a A e B.",
      "Correta: I e II estão corretas. O complementar de A inclui 4, 5 e 6, não apenas 5 e 6."
    ],
    "explanation": "I e II estão corretas. O complementar de A inclui 4, 5 e 6, não apenas 5 e 6.",
    "trap": "Esquecer elementos de S que não pertencem a A na operação de complementar.",
    "newExample": "Com A={1,3}, seu complemento no dado é {2,4,5,6}.",
    "challenge": "Qual é a cardinalidade de A∪B e por que o elemento 3 não aparece duas vezes?",
    "concept": "Espaço amostral S reúne resultados possíveis; evento E é qualquer subconjunto de S; evento impossível é vazio.",
    "examTip": "Em experimentos sucessivos, explicite os pares ordenados. Eventos podem se sobrepor e isso muda o cálculo da união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-004-01",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-004",
    "topic": "Probabilidade clássica e evento complementar",
    "type": "ce",
    "difficulty": "media",
    "stem": "A probabilidade de um evento pode sempre ser calculada por número de resultados favoráveis dividido pelo número total de resultados, mesmo quando os resultados elementares não são equiprováveis.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Se os resultados têm probabilidades diferentes, a contagem simples pode dar resultado incorreto.",
      "Correta: A regra favoráveis/possíveis exige equiprobabilidade dos resultados elementares; sem isso, deve-se somar as probabilidades individuais."
    ],
    "explanation": "A regra favoráveis/possíveis exige equiprobabilidade dos resultados elementares; sem isso, deve-se somar as probabilidades individuais.",
    "trap": "Aplicar probabilidade clássica sem verificar a hipótese de equiprobabilidade.",
    "newExample": "Uma moeda viciada com P(cara)=0,7 não tem P(cara)=1/2 apesar de possuir dois resultados possíveis.",
    "challenge": "Em quais condições a razão favoráveis/possíveis é válida?",
    "concept": "Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E).",
    "examTip": "Antes de usar favoráveis/possíveis, certifique-se de que os casos elementares têm chances iguais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-004-02",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-004",
    "topic": "Probabilidade clássica e evento complementar",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma urna contém 3 fichas vermelhas e 7 azuis, indistinguíveis ao tato. Ao retirar uma aleatoriamente, qual é a chance de a ficha ser vermelha?",
    "options": [
      "3%",
      "30%",
      "70%",
      "75%"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 3% confunde quantidade favorável com percentual.",
      "Correta: Existem 3 fichas vermelhas em 10 totais: 3/10=0,30=30%.",
      "Incorreta: 70% é a chance complementar de a ficha ser azul.",
      "Incorreta: 75% usa base ou proporção incompatível com 3 de 10 fichas."
    ],
    "explanation": "Existem 3 fichas vermelhas em 10 totais: 3/10=0,30=30%. A regra utilizada é: Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E). Confira os dados do enunciado e a condição exigida antes de concluir.",
    "trap": "Dividir pelos casos de cor em vez de pelo total de fichas equiprováveis.",
    "newExample": "Quatro bolas brancas em oito totais correspondem a 4/8=50%.",
    "challenge": "Se uma ficha azul for retirada da urna sem reposição, qual será a chance de tirar vermelha em seguida?",
    "concept": "Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E).",
    "examTip": "Antes de usar favoráveis/possíveis, certifique-se de que os casos elementares têm chances iguais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-004-03",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-004",
    "topic": "Probabilidade clássica e evento complementar",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três moedas honestas são lançadas de maneira independente. Qual é a probabilidade de aparecer pelo menos uma cara?",
    "options": [
      "1/8",
      "3/8",
      "7/8",
      "1/2"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 1/8 é a chance de nenhuma cara, o complemento do evento pedido.",
      "Incorreta: 3/8 conta apenas resultados com exatamente uma cara, excluindo duas ou três caras.",
      "Correta: Use o complementar: nenhuma cara significa três coroas, chance (1/2)³=1/8. Pelo menos uma cara=1−1/8=7/8.",
      "Incorreta: 1/2 é a chance de cara em uma moeda, não de pelo menos uma em três."
    ],
    "explanation": "Use o complementar: nenhuma cara significa três coroas, chance (1/2)³=1/8. Pelo menos uma cara=1−1/8=7/8.",
    "trap": "Confundir “pelo menos uma” com “exatamente uma” e esquecer o evento complementar.",
    "newExample": "Em duas moedas honestas, P(pelo menos uma cara)=1−(1/2)²=3/4.",
    "challenge": "Qual é a chance de exatamente duas caras em três lançamentos?",
    "concept": "Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E).",
    "examTip": "Antes de usar favoráveis/possíveis, certifique-se de que os casos elementares têm chances iguais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-004-04",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-004",
    "topic": "Probabilidade clássica e evento complementar",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Num dado honesto de seis faces: I. P(número par)=1/2. II. P(valor maior que 4)=1/3. III. P(número par E maior que 4)=1/6. Quais são verdadeiras?",
    "options": [
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III",
      "Apenas I"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III também é verdadeira porque apenas 6 satisfaz ambas as condições.",
      "Incorreta: I também é verdadeira: três das seis faces são pares.",
      "Correta: P(par)=3/6; P(>4)=2/6; a interseção contém só a face 6, logo P=1/6.",
      "Incorreta: II também é verdadeira: valores 5 e 6 representam dois dos seis resultados."
    ],
    "explanation": "P(par)=3/6; P(>4)=2/6; a interseção contém só a face 6, logo P=1/6.",
    "trap": "Confundir a interseção de eventos com sua união.",
    "newExample": "No mesmo dado, P(ímpar E maior que 4)=1/6, evento representado pela face 5.",
    "challenge": "Qual seria P(par OU maior que 4)?",
    "concept": "Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E).",
    "examTip": "Antes de usar favoráveis/possíveis, certifique-se de que os casos elementares têm chances iguais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-005-01",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-005",
    "topic": "Probabilidade de eventos sucessivos simples",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em dois lançamentos independentes de uma moeda honesta, a chance de obter duas caras é igual a 1/4.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cada cara tem probabilidade 1/2 e os lançamentos são independentes: (1/2)×(1/2)=1/4.",
      "Incorreta: A probabilidade 1/4 decorre da multiplicação das chances dos dois eventos independentes."
    ],
    "explanation": "Cada cara tem probabilidade 1/2 e os lançamentos são independentes: (1/2)×(1/2)=1/4.",
    "trap": "Somar probabilidades de duas ocorrências sucessivas em vez de multiplicá-las.",
    "newExample": "Três caras em três lançamentos honestos têm probabilidade (1/2)³=1/8.",
    "challenge": "Qual seria a probabilidade de duas coroas nos mesmos lançamentos?",
    "concept": "P(A e B)=P(A)×P(B dado A); em eventos independentes, P(B dado A)=P(B).",
    "examTip": "Sem reposição, total e quantidade favorável podem mudar. Para “exatamente um”, some ordens possíveis sem duplicar casos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-005-02",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-005",
    "topic": "Probabilidade de eventos sucessivos simples",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma urna contém 3 bolas azuis e 2 vermelhas. Para duas retiradas, complete a probabilidade de obter duas azuis: sem reposição = __; com reposição = __.",
    "options": [
      "3/10 e 9/25",
      "9/25 e 3/10",
      "6/25 e 3/10",
      "3/5 e 3/5"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Sem reposição: 3/5×2/4=6/20=3/10. Com reposição: 3/5×3/5=9/25.",
      "Incorreta: Os valores estão invertidos: o reposicionamento mantém 3 de 5 na segunda retirada.",
      "Incorreta: 6/25 usa denominadores incompatíveis com a retirada sem reposição.",
      "Incorreta: 3/5 é só a probabilidade de uma primeira azul, não de duas sucessivas."
    ],
    "explanation": "Sem reposição: 3/5×2/4=6/20=3/10. Com reposição: 3/5×3/5=9/25.",
    "trap": "Reutilizar o denominador 5 na segunda retirada quando não há reposição.",
    "newExample": "Com 2 brancas em 4, duas brancas sem reposição têm chance 2/4×1/3=1/6.",
    "challenge": "Qual seria a chance de duas vermelhas com reposição na urna original?",
    "concept": "P(A e B)=P(A)×P(B dado A); em eventos independentes, P(B dado A)=P(B).",
    "examTip": "Sem reposição, total e quantidade favorável podem mudar. Para “exatamente um”, some ordens possíveis sem duplicar casos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-005-03",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-005",
    "topic": "Probabilidade de eventos sucessivos simples",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma urna com 4 bolas vermelhas e 2 azuis fornece duas bolas sucessivas, sem reposição. Qual a probabilidade de sair exatamente uma azul?",
    "options": [
      "4/15",
      "8/15",
      "2/3",
      "1/3"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 4/15 conta apenas uma das duas ordens possíveis, esquecendo a outra.",
      "Correta: Azul-vermelha: 2/6×4/5=4/15; vermelha-azul: 4/6×2/5=4/15. Os caminhos são exclusivos, somam 8/15.",
      "Incorreta: 2/3 é a chance de vermelha na primeira retirada, não de exatamente uma azul.",
      "Incorreta: 1/3 é a chance de azul na primeira retirada, não do evento de duas retiradas."
    ],
    "explanation": "Azul-vermelha: 2/6×4/5=4/15; vermelha-azul: 4/6×2/5=4/15. Os caminhos são exclusivos, somam 8/15.",
    "trap": "Esquecer a segunda ordem possível para o evento “exatamente uma”.",
    "newExample": "Com 3 pretas e 1 branca, P(exatamente uma branca em duas sem reposição)=1/4×3/3+3/4×1/3=1/2.",
    "challenge": "Qual seria a probabilidade de duas vermelhas sem reposição na urna original?",
    "concept": "P(A e B)=P(A)×P(B dado A); em eventos independentes, P(B dado A)=P(B).",
    "examTip": "Sem reposição, total e quantidade favorável podem mudar. Para “exatamente um”, some ordens possíveis sem duplicar casos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-MAT-24-005-04",
    "moduleId": "MAT-24",
    "subtopicId": "MAT-24-005",
    "topic": "Probabilidade de eventos sucessivos simples",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma urna contém 3 bolas verdes e 2 amarelas. Retiram-se duas sem reposição. I. P(verde, verde)=3/10. II. P(amarela, depois verde)=3/10. III. P(pelo menos uma verde)=3/5. Quais afirmações estão corretas?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é correta: o caminho amarela-verde tem probabilidade 3/10.",
      "Correta: I: 3/5×2/4=3/10. II: 2/5×3/4=3/10. III é falsa: P(pelo menos uma verde)=1−P(duas amarelas)=1−(2/5×1/4)=9/10.",
      "Incorreta: III é falsa: 3/5 é a probabilidade de verde na primeira retirada, não de pelo menos uma em duas.",
      "Incorreta: III é falsa: pelo menos uma verde tem probabilidade 9/10."
    ],
    "explanation": "I: 3/5×2/4=3/10. II: 2/5×3/4=3/10. III é falsa: P(pelo menos uma verde)=1−P(duas amarelas)=1−(2/5×1/4)=9/10.",
    "trap": "Confundir probabilidade de sucesso na primeira retirada com ocorrência em pelo menos uma de duas.",
    "newExample": "Com 4 azuis e 1 vermelha, duas sem reposição sempre contêm ao menos uma azul; a chance é 1.",
    "challenge": "Qual a probabilidade de duas amarelas na urna original sem reposição?",
    "concept": "P(A e B)=P(A)×P(B dado A); em eventos independentes, P(B dado A)=P(B).",
    "examTip": "Sem reposição, total e quantidade favorável podem mudar. Para “exatamente um”, some ordens possíveis sem duplicar casos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
