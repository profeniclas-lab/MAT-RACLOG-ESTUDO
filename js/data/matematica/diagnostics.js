/** Fase D01 — um flashcard por subtópico, respostas autorais. */
export const MAT_DIAGNOSTICS = Object.freeze({
  "MAT-01": [
    {
      "subtopicId": "MAT-01-001",
      "front": "Como distinguir números naturais, inteiros, racionais, irracionais e reais? O número −7 é racional?",
      "back": "Os naturais incluem 0, 1, 2, ...; os inteiros incluem também negativos. Racionais são frações a/b, com a e b inteiros e b ≠ 0. Irracionais não podem ser escritos assim; ambos formam os reais. −7 é racional, pois −7 = −7/1."
    },
    {
      "subtopicId": "MAT-01-002",
      "front": "Como comparar números positivos e negativos numa reta numérica? Entre −7 e −3, qual é maior?",
      "back": "Na reta numérica, valores à direita são maiores. Entre negativos, o mais próximo do zero é o maior: −3 > −7. Também se pode comparar frações convertendo-as ao mesmo denominador."
    },
    {
      "subtopicId": "MAT-01-003",
      "front": "Como calcular corretamente 8 − (−5) e −6 + (−4)?",
      "back": "Subtrair um número equivale a somar seu oposto: 8 − (−5) = 8 + 5 = 13. Somar dois negativos conserva o sinal e soma os módulos: −6 + (−4) = −10."
    },
    {
      "subtopicId": "MAT-01-004",
      "front": "Qual o sinal do produto de três números negativos? E de um quociente com sinais diferentes?",
      "back": "O produto de uma quantidade ímpar de fatores negativos é negativo; com quantidade par é positivo. Na divisão, sinais iguais dão resultado positivo e sinais diferentes, negativo, desde que o divisor não seja zero."
    },
    {
      "subtopicId": "MAT-01-005",
      "front": "Qual a ordem correta para calcular 18 − 2×(3+4) e por que não se resolve da esquerda para a direita?",
      "back": "Primeiro parênteses: 3+4 = 7. Depois multiplicação: 2×7 = 14. Por último subtração: 18−14 = 4. Agrupamentos e prioridades vêm antes da leitura linear."
    }
  ],
  "MAT-02": [
    {
      "subtopicId": "MAT-02-001",
      "front": "Por que 6/8 e 3/4 representam o mesmo número? Como reconhecer uma fração irredutível?",
      "back": "Multiplicar ou dividir numerador e denominador pelo mesmo número não nulo preserva o valor. Como 6/8 ÷ (2/2) = 3/4, as frações são equivalentes. A fração é irredutível quando o MDC do numerador e denominador é 1."
    },
    {
      "subtopicId": "MAT-02-002",
      "front": "Como somar 1/3 e 1/4? Como multiplicar ou dividir frações?",
      "back": "Para somar, use denominador comum: 1/3 + 1/4 = 4/12 + 3/12 = 7/12. Para multiplicar, multiplique numeradores e denominadores; para dividir por fração não nula, multiplique pelo inverso."
    },
    {
      "subtopicId": "MAT-02-003",
      "front": "O que representa o algarismo 7 no número 12,073? Qual a diferença entre 0,5 e 0,05?",
      "back": "Em 12,073, o 7 ocupa os centésimos e vale 0,07. O 0 na primeira casa decimal vale zero décimos, e o 3 representa três milésimos. Já 0,5 corresponde a cinco décimos e é dez vezes 0,05."
    },
    {
      "subtopicId": "MAT-02-004",
      "front": "Como transformar 0,75 em fração? E o que diferencia 0,333... de 0,1010010001...?",
      "back": "0,75 = 75/100 = 3/4. O decimal 0,333... é periódico e representa 1/3. Já 0,1010010001..., com blocos de zeros crescentes e sem período fixo, não é periódico e é irracional."
    },
    {
      "subtopicId": "MAT-02-005",
      "front": "Se uma equipe concluiu 2/5 de um serviço de 150 unidades, quantas unidades faltam?",
      "back": "Concluiu (2/5)×150 = 60 unidades. Restam 150−60 = 90, isto é, 3/5 do total. Primeiro identifique se o enunciado pede a parte realizada ou a parte restante."
    }
  ]
});
