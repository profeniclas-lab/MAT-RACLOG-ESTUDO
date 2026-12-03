/** Fase D01 — uma aula completa por subtópico liberado. */
export const MAT_LESSONS = Object.freeze({
  "MAT-01-001": {
    "objective": "Classificar números nos conjuntos N, Z, Q e R, distinguindo os irracionais.",
    "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
    "explanation": "Todo inteiro é racional porque n = n/1. Decimais finitos e dízimas periódicas são racionais; decimais infinitos não periódicos são irracionais. √9 = 3 é racional, mas √2 é irracional. Não confunda o símbolo de raiz com irracionalidade: avalie o número. A escrita 0,25 equivale a 1/4. Números como −3 são reais, embora não sejam naturais.",
    "example": "Classifique {−4, 0, 3/5, √16, √2}: −4 é inteiro/racional/real; 0 é natural/inteiro/racional/real; 3/5 é racional/real; √16 = 4 é natural; √2 é irracional/real.",
    "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
    "summary": "N: contagem e zero; Z: negativos, zero e positivos; Q: frações de inteiros; R = racionais ∪ irracionais.",
    "reviewQuestion": "Todo número racional é inteiro? Todo número inteiro é racional?",
    "reviewAnswer": "Nem todo racional é inteiro: 1/2 não é inteiro. Todo inteiro é racional porque pode ser escrito com denominador 1."
  },
  "MAT-01-002": {
    "objective": "Ordenar inteiros, frações e decimais usando a reta numérica e uma referência comum.",
    "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
    "explanation": "Números negativos aumentam quando se aproximam do zero. Para ordenar −0,4, −1/2 e 0,15, escreva −1/2 = −0,5; então −0,5 < −0,4 < 0,15. Não use o valor absoluto para decidir qual negativo é maior: |−8| > |−3|, mas −8 < −3. Compare frações de denominadores positivos usando denominadores comuns ou multiplicação cruzada.",
    "example": "Ordene −3/4, −0,6 e 1/2: −3/4 = −0,75; logo −0,75 < −0,6 < 0,5.",
    "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
    "summary": "À direita = maior. Entre negativos, menor módulo = maior valor. Padronize frações e decimais.",
    "reviewQuestion": "Qual número é maior, −0,8 ou −3/4, e por quê?",
    "reviewAnswer": "−3/4 = −0,75, que fica à direita de −0,8 na reta numérica."
  },
  "MAT-01-003": {
    "objective": "Resolver adição e subtração com inteiros, interpretando ganhos, perdas e saldos.",
    "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
    "explanation": "Adição com mesmo sinal: some módulos e conserve o sinal. Com sinais contrários: subtraia módulos e fique com o sinal do termo de maior módulo. Subtração: transforme em soma do oposto. Parênteses ajudam a distinguir operação de sinal: 4 − (−3) = 7, mas 4 + (−3) = 1. Um saldo negativo também é um número e não deve ser substituído por seu módulo.",
    "example": "Um saldo de −R$ 18 recebe um crédito de R$ 7 e depois uma cobrança de R$ 4: −18 + 7 − 4 = −15. O saldo final é −R$ 15.",
    "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
    "summary": "Subtrair = somar o oposto; sinais iguais na adição somam módulos; sinais diferentes subtraem módulos.",
    "reviewQuestion": "Calcule −8 − (−11) e justifique a transformação.",
    "reviewAnswer": "−8 − (−11) = −8 + 11 = 3; o oposto de −11 é +11."
  },
  "MAT-01-004": {
    "objective": "Aplicar regras de sinais em multiplicação e divisão e verificar a divisibilidade.",
    "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
    "explanation": "Conte os fatores negativos antes de multiplicar: número par dá positivo, número ímpar dá negativo. A regra não depende do valor absoluto dos fatores. A divisão também respeita o sinal: (−24) ÷ 6 = −4 e (−24) ÷ (−6) = 4. Multiplicação por zero produz zero. Nunca utilize 0 como divisor, mesmo que o dividendo também seja zero.",
    "example": "(−2) × (−3) × (−4) = 6 × (−4) = −24. Já (−36) ÷ (−9) = 4.",
    "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
    "summary": "Fatores negativos pares: positivo; ímpares: negativo. Divisão por zero não existe.",
    "reviewQuestion": "Qual é o sinal de (−2)×(−3)×(−4)×(−5)?",
    "reviewAnswer": "Positivo: há quatro fatores negativos. O produto é 120."
  },
  "MAT-01-005": {
    "objective": "Combinar operações corretamente em expressões e situações-problema.",
    "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
    "explanation": "Ao resolver uma expressão, destaque os agrupamentos, depois multiplique e divida no sentido em que aparecem; só então some e subtraia. Operações de mesma prioridade seguem da esquerda para a direita: 24÷6×2 = 8, não 2. Em problemas, transforme o enunciado em uma expressão com parênteses quando uma soma inteira for multiplicada. Faça uma estimativa para rejeitar respostas incompatíveis.",
    "example": "Uma compra de 3 cadernos a R$ 8 e 2 lápis a R$ 3, paga com R$ 50, gera troco de 50 − (3×8 + 2×3) = 20 reais.",
    "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
    "summary": "Primeiro agrupamentos; depois multiplicação e divisão; finalmente adição e subtração. Empates: esquerda para direita.",
    "reviewQuestion": "Calcule 40 − 12 ÷ 3 × 2 e explique a ordem.",
    "reviewAnswer": "12÷3×2 = 4×2 = 8; portanto 40−8 = 32."
  },
  "MAT-02-001": {
    "objective": "Reconhecer equivalências e simplificar frações por divisores comuns.",
    "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
    "explanation": "Duas frações com denominadores não nulos são equivalentes quando possuem o mesmo valor; também é possível testar por produtos cruzados: a/b = c/d se ad = bc. Para simplificar 18/24, divida ambos por 6 e obtenha 3/4. A fração 3/4 é irredutível porque 3 e 4 são coprimos. Nunca divida só o numerador ou só o denominador ao simplificar.",
    "example": "Verifique 15/20 = 9/12: 15×12 = 180 e 20×9 = 180; ambas simplificam para 3/4.",
    "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
    "summary": "Equivalência preserva valor; simplificação divide ambos os termos pelo mesmo divisor comum não nulo.",
    "reviewQuestion": "Simplifique 42/56 à forma irredutível.",
    "reviewAnswer": "MDC(42,56)=14; então 42/56 = 3/4."
  },
  "MAT-02-002": {
    "objective": "Operar frações e números mistos respeitando as regras próprias de cada operação.",
    "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
    "explanation": "O MMC facilita encontrar denominadores comuns: 2/3 + 5/6 = 4/6 + 5/6 = 9/6 = 3/2. Para multiplicar, 2/3 × 9/10 = 18/30 = 3/5; reduza cruzado quando for conveniente. Dividir 3/4 por 2/5 equivale a (3/4)×(5/2) = 15/8. Números mistos devem ser convertidos para frações impróprias: 1 1/2 = 3/2. Fração com denominador zero é inválida.",
    "example": "Calcule 1 1/2 − 2/3: 3/2 − 2/3 = 9/6 − 4/6 = 5/6.",
    "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
    "summary": "Somar e subtrair: denominador comum. Multiplicar: termo a termo. Dividir: inverter o divisor.",
    "reviewQuestion": "Calcule (3/4) ÷ (3/8) e explique a regra.",
    "reviewAnswer": "(3/4)×(8/3) = 24/12 = 2. Multiplicamos pelo inverso de 3/8."
  },
  "MAT-02-003": {
    "objective": "Interpretar casas decimais e realizar cálculos com números decimais finitos.",
    "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
    "explanation": "Compare 3,07 e 3,7 completando zeros: 3,07 < 3,70. O número 0,25 corresponde a 25/100 = 1/4. Em somas e subtrações, alinhe vírgulas; em multiplicações, conte casas decimais no produto, conferindo a ordem de grandeza. Zeros ao final da parte decimal não alteram o valor: 2,50 = 2,5. Zeros entre a vírgula e o primeiro algarismo não nulo mudam o valor: 0,05 ≠ 0,5.",
    "example": "Calcule 12,40 − 3,075 = 12,400 − 3,075 = 9,325; o alinhamento das casas evita erro.",
    "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
    "summary": "Décimos = 1/10; centésimos = 1/100; milésimos = 1/1000. Complete zeros para comparar decimais.",
    "reviewQuestion": "Qual número é maior, 0,7 ou 0,68? Explique.",
    "reviewAnswer": "0,7 = 0,70 > 0,68. Sete décimos são setenta centésimos."
  },
  "MAT-02-004": {
    "objective": "Converter frações em decimais e decimais finitos ou dízimas periódicas em frações.",
    "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
    "explanation": "Para transformar 0,375 em fração, escreva 375/1000 e reduza para 3/8. Para converter 5/8 em decimal, efetue 5÷8 = 0,625. Uma dízima simples como x = 0,272727... satisfaz 100x = 27,272727...; subtraindo x: 99x = 27, logo x = 27/99 = 3/11. Nem todo decimal infinito é irracional: os periódicos são racionais. O período é a parte que se repete indefinidamente.",
    "example": "Se x = 0,666..., então 10x = 6,666...; 9x = 6; x = 2/3.",
    "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
    "summary": "Decimal finito → potência de 10. Dízima periódica → fração geratriz por subtração. Decimal não periódico → irracional.",
    "reviewQuestion": "Qual fração gera a dízima 0,444...?",
    "reviewAnswer": "Se x = 0,444..., 10x−x = 4; portanto x = 4/9."
  },
  "MAT-02-005": {
    "objective": "Resolver partilhas e problemas com frações de quantidades, partes restantes e frações sucessivas.",
    "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
    "explanation": "Se 3/8 de 160 processos foram analisados, foram 60 processos e restaram 100. Quando o problema diz que 1/3 do restante é concluído, a segunda fração incide sobre o saldo restante, não sobre o total inicial. Faça um esquema: total → primeira retirada → restante → segunda retirada. Em partilhas, verifique se a soma das partes corresponde ao total. Não transforme “metade do restante” em “metade do total”.",
    "example": "De 120 vagas, 1/4 é reservada a um grupo (30); depois 1/3 das 90 restantes é destinada a outro (30). Sobram 60 vagas.",
    "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
    "summary": "Parte = fração×total. Novo restante = total−parte. Se o texto disser “do restante”, atualize a base.",
    "reviewQuestion": "De 90 fichas, 2/3 são usadas. Que fração e quantidade permanecem?",
    "reviewAnswer": "Resta 1−2/3 = 1/3, isto é, 30 fichas."
  }
});
