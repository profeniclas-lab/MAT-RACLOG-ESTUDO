/** Aulas MAT: texto autoral por subtópico. Lotes D01+D02. */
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
  },
  "MAT-03-001": {
    "objective": "Aplicar propriedades de potências com expoentes inteiros positivos, nulos e negativos.",
    "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
    "explanation": "Potência significa multiplicação repetida para expoente natural positivo. Ao multiplicar potências de MESMA base, somam-se expoentes; ao dividir, subtraem-se. Uma potência de potência multiplica expoentes: (2³)²=2⁶. Expoente negativo não torna o resultado negativo: 2⁻³=1/8. A base zero não admite expoente zero ou negativo nesta abordagem. Observe os parênteses: (−3)²=9, enquanto −3²=−9. Não aplique aᵐ+aⁿ=aᵐ⁺ⁿ: tal propriedade não existe para a soma.",
    "example": "Calcule (2³×2⁻¹)²: dentro dos parênteses 2³×2⁻¹=2²=4; elevando ao quadrado, 4²=16, ou 2⁴=16.",
    "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
    "summary": "Mesma base: produto soma expoentes, quociente subtrai; potência de potência multiplica; expoente negativo inverte.",
    "reviewQuestion": "Qual é o valor de (−2)³ + 2⁻²?",
    "reviewAnswer": "(−2)³=−8 e 2⁻²=1/4; logo o resultado é −8+1/4=−31/4."
  },
  "MAT-03-002": {
    "objective": "Calcular raízes quadradas e cúbicas, simplificar radicais e identificar restrições no conjunto dos reais.",
    "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
    "explanation": "Uma raiz quadrada exata é o número não negativo cujo quadrado produz o radicando: √64=8. Um número negativo não tem raiz quadrada real, mas tem raiz cúbica real: ∛(−8)=−2. Para simplificar √72, fatorize 72=36×2 e obtenha 6√2. Pode-se distribuir uma raiz quadrada sobre produto de fatores não negativos, mas NÃO sobre soma: √(9+16)=5, enquanto √9+√16=7. A regra √(a²)=|a| evita o erro de escrever √(−5)²=−5.",
    "example": "Simplifique √50+√8−√18: √50=5√2, √8=2√2 e √18=3√2; então (5+2−3)√2=4√2.",
    "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
    "summary": "Raiz quadrada principal é não negativa. √(a²)=|a|. Extraia fatores quadrados perfeitos de radicandos.",
    "reviewQuestion": "Por que √(16+9) é diferente de √16+√9?",
    "reviewAnswer": "√25=5, mas √16+√9=4+3=7. Não existe propriedade distributiva da raiz sobre adição."
  },
  "MAT-03-003": {
    "objective": "Converter números para notação científica e operar potências de dez corretamente.",
    "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
    "explanation": "Para representar 45.000, mova a vírgula quatro casas à esquerda: 4,5×10⁴. Para 0,00031, mova quatro casas à direita: 3,1×10⁻⁴. O coeficiente deve ter um único algarismo não nulo antes da vírgula. Compare grandezas pela potência de dez e, em caso de expoentes iguais, pelo coeficiente. Multiplicando, opere os coeficientes e some os expoentes: (2×10³)(3×10⁵)=6×10⁸. Se o coeficiente sair maior ou igual a dez, normalize novamente: 12×10⁶=1,2×10⁷. Na divisão, subtraia expoentes.",
    "example": "(7,5×10⁵)/(2,5×10²)=(7,5/2,5)×10^(5−2)=3×10³, isto é, 3.000.",
    "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
    "summary": "Forma a×10ⁿ com 1≤|a|<10; multiplicação soma expoentes; divisão subtrai; normalize o coeficiente final.",
    "reviewQuestion": "Quanto vale (4×10⁻³)×(5×10²), já na forma científica?",
    "reviewAnswer": "4×5=20 e −3+2=−1: 20×10⁻¹ = 2×10⁰ = 2."
  },
  "MAT-03-004": {
    "objective": "Resolver expressões com potências, raízes e operações combinadas sem alterar a precedência.",
    "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
    "explanation": "Expressões misturando radicais, potências e parênteses são resolvidas em etapas. Em 30−2³×√9, primeiro 2³=8 e √9=3, depois 8×3=24, por fim 30−24=6. Não troque (−2)² por −2². Potência de uma soma requer primeiro resolver o agrupamento: (2+3)²=25, mas 2²+3²=13. A raiz principal também não distribui sobre uma soma: √(16+9)=5, mas √16+√9=7. Anote cada linha da transformação para evitar que um sinal seja esquecido.",
    "example": "Calcule [√144+2⁴]÷7: √144=12 e 2⁴=16; dentro dos colchetes 12+16=28; 28÷7=4.",
    "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
    "summary": "Agrupamentos → potências/raízes → multiplicação/divisão → soma/subtração. Não há distributividade de potência ou raiz sobre adição.",
    "reviewQuestion": "Calcule 4²−√81÷3 e explique a ordem.",
    "reviewAnswer": "4²=16; √81=9; 9÷3=3; então 16−3=13."
  },
  "MAT-03-005": {
    "objective": "Comparar ordens de grandeza, estimar produtos e localizar raízes entre inteiros.",
    "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
    "explanation": "Para comparar 9×10⁵ e 1,1×10⁶, escreva ambos na mesma escala: 9×10⁵=0,9×10⁶, logo o segundo é maior. Uma aproximação de 2,4×10³×3,1×10¹ é 7,44×10⁴; um arredondamento para um algarismo significativo dá cerca de 7×10⁴. Para localizar √70, use 8²=64 e 9²=81; portanto 8<√70<9. “Ordem de grandeza” pode significar a potência de dez mais próxima em logaritmo: nesse critério, a fronteira entre 10ⁿ e 10ⁿ⁺¹ é √10×10ⁿ, não 5×10ⁿ. Em problemas de estimativa, explicite o grau de arredondamento pedido.",
    "example": "Estimando 98×203: 100×200=20.000. O cálculo exato, se necessário, é 98×(200+3)=19.600+294=19.894; a estimativa é coerente.",
    "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
    "summary": "Compare expoentes; use limites de quadrados para raízes; estime com números próximos e verifique o tamanho do erro.",
    "reviewQuestion": "Sem calcular a raiz decimalmente, entre quais inteiros está √90?",
    "reviewAnswer": "Entre 9 e 10, pois 9²=81<90<100=10²."
  },
  "MAT-04-001": {
    "objective": "Aplicar critérios de divisibilidade e justificar por que eles funcionam.",
    "concept": "Critérios: por 2 (último algarismo par), 3/9 (soma dos algarismos múltipla de 3/9), 4 (últimos dois algarismos), 5 (termina em 0 ou 5), 6 (por 2 e 3) e 10 (termina em 0).",
    "explanation": "Para dividir sem fazer uma conta extensa, observe os dígitos. Ex.: 3.564 é múltiplo de 2 (termina em 4), de 3 (3+5+6+4=18), de 4 (64 é múltiplo de 4), de 6 (por 2 e 3) e de 9 (soma 18), mas não de 5 ou 10 (não termina em 0 ou 5). Um número divisível por 9 sempre é por 3; a recíproca é falsa: 12 é divisível por 3 e não por 9. Divisibilidade por 6 exige AMBAS as condições de 2 e 3. Para 8, confira os três últimos algarismos. Teste cada critério separadamente antes de combinar condições.",
    "example": "Qual algarismo x torna 24x4 divisível simultaneamente por 9 e por 4? A soma é 10+x; para ser múltipla de 9, x=8. Os dois últimos algarismos tornam-se 84, múltiplo de 4. Número: 2484.",
    "examTip": "Uma banca pode exigir duas condições simultâneas e apresentar respostas que cumprem apenas uma delas; verifique ambas.",
    "summary": "2: par; 3/9: soma dos dígitos; 4: últimos dois; 5: final 0/5; 6: por 2 E 3; 10: final 0.",
    "reviewQuestion": "O número 7.326 é divisível por 6 e por 9? Justifique.",
    "reviewAnswer": "É par e a soma 7+3+2+6=18 é múltipla de 3 e 9: sim, é divisível por 6 e por 9."
  },
  "MAT-04-002": {
    "objective": "Reconhecer números primos, decompor inteiros positivos em fatores primos e contar divisores.",
    "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
    "explanation": "Para fatorar 180, divida sucessivamente por primos: 180=2×90=2²×45=2²×3²×5. Todo divisor positivo é formado escolhendo expoentes de 2 entre 0 e 2 (3 escolhas), de 3 entre 0 e 2 (3 escolhas) e de 5 entre 0 e 1 (2 escolhas). Portanto há 3×3×2=18 divisores positivos. Um número composto tem mais de dois divisores positivos. O número 2 é o único primo par. Para verificar se 97 é primo, basta testar primos até √97<10: 2, 3, 5 e 7, nenhum divide 97.",
    "example": "Fatore 360: 360=2³×3²×5. O total de divisores positivos é (3+1)(2+1)(1+1)=4×3×2=24.",
    "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
    "summary": "Primo: dois divisores positivos. Fatoração em primos é única. Nº de divisores de pᵃqᵇ… = (a+1)(b+1)…",
    "reviewQuestion": "Quantos divisores positivos tem 72=2³×3²?",
    "reviewAnswer": "(3+1)(2+1)=4×3=12 divisores positivos."
  },
  "MAT-04-003": {
    "objective": "Calcular mínimos múltiplos comuns e interpretar coincidência de ciclos periódicos.",
    "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
    "explanation": "Para MMC(12,18,30), decomponha: 12=2²×3, 18=2×3² e 30=2×3×5. Pegue 2², 3² e 5, obtendo 180. Em situações periódicas, 180 minutos significa que, após um encontro inicial, haverá nova coincidência 180 minutos depois. O MMC também serve para obter denominadores comuns na soma de frações. Não confunda com MDC: o MMC costuma crescer e deve ser múltiplo de TODOS os números envolvidos.",
    "example": "Dois avisos disparam a cada 16 e 24 minutos. MMC(16,24)=48. Se ocorrerem juntos às 9h10, voltarão a coincidir 48 minutos depois: 9h58.",
    "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
    "summary": "MMC: menores períodos comuns; fatoração usa maiores expoentes; confira se o resultado é divisível por todos os valores.",
    "reviewQuestion": "Qual é o menor múltiplo comum de 6, 10 e 15?",
    "reviewAnswer": "6=2×3, 10=2×5, 15=3×5; MMC=2×3×5=30."
  },
  "MAT-04-004": {
    "objective": "Calcular o máximo divisor comum e aplicá-lo a repartições e agrupamentos sem sobras.",
    "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
    "explanation": "Fatore 90=2×3²×5 e 126=2×3²×7. Os fatores comuns são 2×3²=18, então MDC=18. Se esses números representarem objetos a serem repartidos no maior número possível de kits idênticos, serão 18 kits, cada um com 90/18=5 itens do primeiro tipo e 126/18=7 do segundo. O algoritmo de Euclides também calcula MDC usando restos sucessivos: MDC(84,30)=MDC(30,24)=MDC(24,6)=6. O maior divisor comum nunca supera o menor número positivo de entrada.",
    "example": "Uma escola possui 48 lápis e 72 borrachas, e deseja o máximo de pacotes idênticos sem sobra. MDC(48,72)=24; cada pacote terá 2 lápis e 3 borrachas.",
    "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
    "summary": "MDC: maior divisor comum; fatoração usa os menores expoentes compartilhados. Depois divida cada quantidade pelo MDC.",
    "reviewQuestion": "Qual é o MDC(54,72) e o tamanho dos grupos de cada tipo?",
    "reviewAnswer": "54=2×3³ e 72=2³×3²; MDC=2×3²=18. Em 18 grupos, são 3 itens do primeiro tipo e 4 do segundo."
  },
  "MAT-04-005": {
    "objective": "Identificar a operação adequada (MMC ou MDC) em ciclos, embalagens e repartições contextualizadas.",
    "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
    "explanation": "Antes de fatorar, faça a pergunta: “quero um tempo/quantidade que seja múltiplo de tudo?” — MMC; ou “quero um número que divida todos os totais?” — MDC. Exemplo A: ônibus chegam a cada 20 e 30 minutos, juntos às 8h; MMC(20,30)=60, então juntos novamente às 9h. Exemplo B: 84 lápis e 126 canetas serão divididos em máximo de kits iguais: MDC=42; cada kit terá 84/42=2 lápis e 126/42=3 canetas. Também vale para dois inteiros positivos a e b a relação MMC(a,b)×MDC(a,b)=a×b. Compare a resposta com a realidade: o MDC precisa dividir ambas as quantidades; o MMC deve ser múltiplo de ambas.",
    "example": "Uma equipe revisa a cada 18 dias e outra a cada 24. A primeira revisão simultânea após hoje ocorrerá em MMC(18,24)=72 dias. Se, em vez disso, houver 72 pastas e 90 envelopes para kits iguais, o máximo será MDC(72,90)=18 kits.",
    "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
    "summary": "Ciclos/simultaneidade → MMC. Kits/grupos idênticos máximos sem sobras → MDC. Confira se o resultado tem a propriedade adequada.",
    "reviewQuestion": "Uma prova pede o maior comprimento de fita que pode dividir exatamente segmentos de 72 cm e 120 cm. Usa MMC ou MDC e qual o valor?",
    "reviewAnswer": "MDC, pois o comprimento deve dividir ambos os segmentos. MDC(72,120)=24 cm."
  }
});
