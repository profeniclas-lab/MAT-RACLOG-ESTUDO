/** Diagnóstico MAT: 1 cartão por subtópico. Lotes D01+D02. */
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
  ],
  "MAT-03": [
    {
      "subtopicId": "MAT-03-001",
      "front": "Como calcular 2³ × 2⁴ e 3⁻²? Qual a diferença entre (−2)⁴ e −2⁴?",
      "back": "Potências de mesma base multiplicadas somam os expoentes: 2³×2⁴=2⁷=128. Expoente negativo indica inverso: 3⁻²=1/9. (−2)⁴=16, mas −2⁴=−16, pois o sinal externo não foi elevado."
    },
    {
      "subtopicId": "MAT-03-002",
      "front": "Qual é a raiz quadrada principal de 81? E qual é a raiz cúbica real de −27? O que vale √(a²)?",
      "back": "√81=9 (a raiz quadrada principal é não negativa); ∛(−27)=−3. Para a real, √(a²)=|a|, pois a raiz quadrada principal nunca é negativa."
    },
    {
      "subtopicId": "MAT-03-003",
      "front": "Como escrever 0,00072 e 6.500.000 em notação científica? Qual é o intervalo do coeficiente?",
      "back": "0,00072=7,2×10⁻⁴ e 6.500.000=6,5×10⁶. Na forma científica normalizada, o módulo do coeficiente fica entre 1 (inclusive) e 10 (exclusive)."
    },
    {
      "subtopicId": "MAT-03-004",
      "front": "Qual a ordem de operações para calcular 2³+√49×2? Pode-se somar √9 e √16 dentro de uma raiz?",
      "back": "Calcule potências e raízes antes de produtos e somas: 2³+√49×2=8+7×2=22. Não: √9+√16=3+4=7, enquanto √25=5."
    },
    {
      "subtopicId": "MAT-03-005",
      "front": "Como comparar 6,2×10⁷ com 5,9×10⁸ e estimar √50 sem calculadora?",
      "back": "5,9×10⁸ é maior, pois o expoente 8 supera o 7. Como 7²=49 e 8²=64, √50 está entre 7 e 8 e pouco acima de 7."
    }
  ],
  "MAT-04": [
    {
      "subtopicId": "MAT-04-001",
      "front": "Como saber se 4.572 é divisível por 3, 4 e 9 sem efetuar a divisão?",
      "back": "A soma dos algarismos é 4+5+7+2=18, divisível por 3 e 9. Os dois últimos algarismos formam 72, divisível por 4. Portanto 4.572 é divisível pelos três números."
    },
    {
      "subtopicId": "MAT-04-002",
      "front": "O número 1 é primo? Como fatorar 84 em primos e contar divisores de 2²×3×7?",
      "back": "O número 1 não é primo nem composto. Como 84=2²×3×7, o número de divisores positivos é (2+1)(1+1)(1+1)=12."
    },
    {
      "subtopicId": "MAT-04-003",
      "front": "Quando calcular MMC em um problema? Qual é o MMC(12,18) e como encontrá-lo?",
      "back": "Use o MMC para descobrir a menor quantidade ou tempo que seja múltiplo de diferentes períodos. 12=2²×3 e 18=2×3²; MMC=2²×3²=36."
    },
    {
      "subtopicId": "MAT-04-004",
      "front": "Quando um problema pede MDC em vez de MMC? Qual o MDC(48,72)?",
      "back": "Use MDC para formar o maior número de grupos iguais sem sobras, ou achar o maior divisor comum. Como 48=2⁴×3 e 72=2³×3², MDC=2³×3=24."
    },
    {
      "subtopicId": "MAT-04-005",
      "front": "Como decidir entre MMC e MDC em problemas de alarmes e de distribuição de objetos?",
      "back": "Ciclos que voltam a coincidir usam MMC; maior número de grupos idênticos sem sobras usa MDC. Por exemplo, períodos 8 e 12 coincidem em 24 minutos; 24 e 36 itens geram até 12 kits idênticos."
    }
  ]
});
