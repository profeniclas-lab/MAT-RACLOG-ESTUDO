/** Conteúdo original MAT. Lotes D01 a D03; preservação dos IDs e gabaritos. */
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
  },
  "MAT-05-001": {
    "objective": "Aplicar a hierarquia de operações e os símbolos de agrupamento sem alterar resultados.",
    "concept": "Parênteses, colchetes e chaves determinam agrupamentos. Dentro de cada um, potências e raízes precedem multiplicação/divisão, que precedem adição/subtração.",
    "explanation": "Resolva primeiro o agrupamento mais interno, depois potências e raízes; multiplicações e divisões possuem a mesma prioridade e devem ser feitas na ordem em que aparecem, da esquerda para a direita. Adições e subtrações também compartilham prioridade. Por exemplo, 24÷6×2 = 8, não 2, porque a divisão vem antes na escrita. Em 20−2×(3+4), some o parêntese, multiplique por dois e só então subtraia. Não elimine parênteses antes de compreender se há um sinal negativo ou uma potência aplicada ao grupo.",
    "example": "Calcule 30−3×(4+2)²÷6: (4+2)=6, 6²=36, 3×36÷6=18, 30−18=12; cada passo respeita a prioridade.",
    "examTip": "Questões costumam explorar multiplicação e divisão no mesmo nível e a remoção prematura de parênteses.",
    "summary": "Agrupamentos → potências/raízes → multiplicação/divisão → adição/subtração, preservando a ordem em cada nível.",
    "reviewQuestion": "Qual é a diferença entre 18÷3×2 e 18÷(3×2)?",
    "reviewAnswer": "A primeira expressão vale 12, pois 18÷3×2=6×2; a segunda vale 3, pois 18÷6=3."
  },
  "MAT-05-002": {
    "objective": "Calcular módulos e expressões com sinais negativos, parênteses e subtração.",
    "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
    "explanation": "O módulo considera o resultado da expressão interna: |4−9|=|−5|=5. Se houver sinal negativo antes das barras, ele permanece: −|4−9|=−5. Ao subtrair um número negativo, transforme a subtração em adição do oposto: 7−(−2)=9. Ao remover parênteses precedidos por menos, inverta todos os sinais internos: 10−(3−5)=10−3+5=12. Confundir −5² com (−5)² também é frequente: −5²=−25 e (−5)²=25. A identificação dos sinais evita erros mesmo quando as contas são simples.",
    "example": "Calcule −|−8+3| + 2×|−4|: −8+3=−5, |−5|=5, |−4|=4, então −5+8=3.",
    "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
    "summary": "|a|≥0; o menos externo não desaparece. A subtração de negativo vira soma.",
    "reviewQuestion": "O que acontece com o valor de −|−6|+|2−7|?",
    "reviewAnswer": "O resultado é −6+5=−1: o menos externo preserva o sinal negativo do primeiro termo."
  },
  "MAT-05-003": {
    "objective": "Estimar resultados de operações para detectar erros de ordem de grandeza e de unidade.",
    "concept": "Estimar significa substituir valores por números próximos e convenientes, mantendo a escala. A resposta exata deve ser confirmada quando solicitada.",
    "explanation": "Em 198×51, arredondar para 200×50 produz cerca de 10.000; a conta exata é 10.098. Se uma divisão de 975 por 25 foi respondida como 390, uma checagem simples detecta o problema: 25×390=9.750, dez vezes mais que 975. Para frações e decimais, faça um teste de plausibilidade: multiplicar por 0,2 reduz uma quantidade positiva; dividir por 0,2 a aumenta. Uma estimativa útil preserva as unidades envolvidas e considera se o resultado deve ser maior ou menor que os números de partida.",
    "example": "Um orçamento de 49 itens a R$ 21 deve ficar perto de 50×20=R$ 1.000. O valor exato é 49×21=R$ 1.029.",
    "examTip": "Use limites para descartar alternativas distantes sem perder de vista os valores exatos e as unidades.",
    "summary": "Arredonde conscientemente, estime a escala, confira com operação inversa e compare com o resultado exato.",
    "reviewQuestion": "Uma compra de 51 itens a R$ 19 pode custar R$ 9.690? Justifique pela estimativa.",
    "reviewAnswer": "Não: 50×20≈1.000, portanto R$ 9.690 está quase dez vezes acima da ordem de grandeza esperada."
  },
  "MAT-05-004": {
    "objective": "Traduzir expressões verbais em operações e equações aritméticas simples.",
    "concept": "Expressões como dobro, metade, diferença e restante indicam operações; parênteses delimitam a parte do enunciado sobre a qual a operação age.",
    "explanation": "Leia o enunciado e identifique quantidade inicial, modificações e pedido final. “Três vezes um número mais quatro” pode ser ambíguo sem pontuação; prefira interpretar expressões com frases completas. “O triplo de um número, acrescido de quatro” indica 3n+4; “o triplo da soma do número com quatro” indica 3(n+4). “Metade do restante” exige calcular o restante antes de dividir. Um exercício de concurso pode exigir somente a expressão correta ou o resultado numérico. Teste a fórmula com um número simples para conferir se ela reproduz a narrativa.",
    "example": "Uma equipe tem n=19 itens, entrega 5 e divide o restante entre dois setores: (n−5)/2=(19−5)/2=7 itens por setor.",
    "examTip": "Sublinhe o alvo de “dobro”, “metade” e “restante” e use parênteses quando a operação envolve uma expressão inteira.",
    "summary": "Traduza cada ação em sua ordem; distinga 3n−5 de 3(n−5) e a metade do total da metade do restante.",
    "reviewQuestion": "Se n=10, quanto valem 3n−5 e 3(n−5)?",
    "reviewAnswer": "3n−5=30−5=25, mas 3(n−5)=3×5=15; as expressões não são equivalentes."
  },
  "MAT-05-005": {
    "objective": "Resolver problemas aritméticos de estoque, dinheiro e movimentação de quantidades.",
    "concept": "Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições.",
    "explanation": "Antes de calcular, organize as informações em uma pequena tabela com quantidade, unidade e sinal. Em inventário, recebimento aumenta o saldo e entrega o diminui; em custos, a ordem dos acontecimentos pode exigir multiplicar antes de somar. Por exemplo, 4 pacotes de 25 significam 4×25, não 4+25. Confira se o resultado é fisicamente possível: um saldo negativo de itens pode indicar falta de estoque ou dados de uma obrigação, mas não deve ser interpretado automaticamente como existência de objetos negativos. Ao dividir, interprete se uma sobra deve ser informada.",
    "example": "Um arquivo possui 180 pastas, recebe 4×25=100 e distribui 3×40=120. O saldo é 180+100−120=160 pastas.",
    "examTip": "A banca pode misturar unidades e movimentos; traduza cada verbo e teste a consistência do saldo final.",
    "summary": "Entradas somam; saídas subtraem; grupos iguais multiplicam; repartição divide. Confira unidades e saldo.",
    "reviewQuestion": "Se o estoque final é 160 e chegam mais 3 pacotes de 12, qual será o novo total?",
    "reviewAnswer": "160+3×12=160+36=196 pastas."
  },
  "MAT-06-001": {
    "objective": "Calcular razões, taxas e comparações entre quantidades com unidades iguais ou diferentes.",
    "concept": "Razão é quociente a/b com b≠0; taxa relaciona grandezas com unidades distintas, como km/h, R$/kg e páginas/minuto.",
    "explanation": "Escreva a razão seguindo a ordem pedida: 18 documentos para 3 setores significa 18/3=6 documentos por setor. Se as unidades forem iguais, a razão pode ser adimensional após a conversão; para grandezas diferentes, a unidade da taxa deve acompanhar o quociente. Uma velocidade de 90 km em 1,5 h é 60 km/h. Não divida 90 por 1,5 e diga apenas 60, pois a unidade é parte da informação. Para comparar 12 tarefas/30 minutos com 18 tarefas/hora, converta 12/30 para 24 tarefas/hora: a primeira equipe apresenta taxa maior, assumindo condições comparáveis.",
    "example": "Uma equipe analisa 84 documentos em 7 horas: a taxa média é 84÷7=12 documentos por hora. Em meia hora, à mesma taxa, seriam 6 documentos.",
    "examTip": "Confirme a unidade resultante da divisão e converta minutos em horas antes de comparar velocidades ou produtividades.",
    "summary": "Razão a/b depende da ordem; taxa média deve indicar unidade e período; comparações exigem unidades homogêneas.",
    "reviewQuestion": "Quem tem taxa maior: 15 páginas em 30 minutos ou 24 páginas por hora?",
    "reviewAnswer": "15 páginas/30 minutos equivalem a 30 páginas/hora; portanto é maior que 24 páginas/hora."
  },
  "MAT-06-002": {
    "objective": "Reconhecer razões equivalentes e resolver proporções usando a igualdade dos produtos cruzados.",
    "concept": "Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
    "explanation": "Uma proporção compara duas razões escritas na mesma ordem de grandezas. Para 4/6 e 10/15, compare 4×15=60 com 6×10=60: elas são equivalentes. Para achar x em 5/8=x/24, multiplique 5×24=8x e isole x=15. A multiplicação cruzada exige denominadores diferentes de zero; não autoriza combinar valores de grandezas diferentes sem alinhá-los. Outra estratégia é identificar o fator de escala: 8 virou 24 multiplicando por 3, então 5 vira 15. A verificação final substitui o valor na igualdade original.",
    "example": "Resolva 7/9=x/27: 7×27=9x, então x=21. Conferindo: 7/9=21/27, pois ambos simplificam para 7/9.",
    "examTip": "Em provas, uma proporção escrita com razões invertidas pode parecer semelhante: confira que cada linha compara as mesmas grandezas.",
    "summary": "Razões equivalentes formam proporção; produtos cruzados são iguais; verifique denominadores e ordem das grandezas.",
    "reviewQuestion": "Qual valor de x torna 6/11=x/33 uma proporção verdadeira?",
    "reviewAnswer": "x=18, porque 6×33=198 e 198÷11=18. Também se observa fator de escala três."
  },
  "MAT-06-003": {
    "objective": "Identificar proporcionalidade direta e determinar valores mantendo uma taxa constante.",
    "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
    "explanation": "Para decidir se existe proporcionalidade direta, verifique se o quociente das quantidades correspondentes se mantém constante. Se quatro cadernos custam 28 reais, cada caderno custa 7 reais; dez cadernos custariam 70, sem descontos ou taxas fixas. Dobrar a quantidade dobra o preço nesse modelo. Entretanto, uma tarifa formada por bandeirada fixa mais preço por quilômetro não é proporcional diretamente à distância, porque o total não é zero para distância zero. A condição de taxa constante é indispensável. Em uma tabela, compare y/x em todas as linhas antes de aplicar uma regra de três.",
    "example": "Uma impressora, com produtividade constante, faz 45 cópias em 3 minutos. A taxa é 15 cópias/minuto; em 8 minutos, seriam 8×15=120 cópias.",
    "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
    "summary": "Proporcionalidade direta: y/x constante; a variação relativa de uma grandeza é replicada na outra.",
    "reviewQuestion": "Se 6 caixas custam R$ 90, quanto custam 10 caixas ao mesmo preço unitário?",
    "reviewAnswer": "Cada caixa custa 90÷6=R$ 15. Dez caixas custam 10×15=R$ 150."
  },
  "MAT-06-004": {
    "objective": "Identificar relações inversamente proporcionais em tarefas de produção e prazos.",
    "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
    "explanation": "Proporcionalidade inversa significa que o produto das medidas correspondentes permanece constante. Quatro trabalhadores em 12 horas representam 48 trabalhador-horas; seis trabalhadores de mesma produtividade completariam o mesmo serviço em 48/6=8 horas. A hipótese “mesma produtividade” é importante: se o trabalho não puder ser dividido ou houver interferência entre pessoas, o modelo pode falhar. Em distâncias fixas, velocidade média e tempo de percurso também são inversamente proporcionais, desde que não haja interrupções: dobrar a velocidade reduz o tempo à metade. Não aplique a razão constante da proporção direta a esses problemas.",
    "example": "Uma máquina conclui um lote em 15 horas a 20 peças/hora. Com ritmo de 30 peças/hora, o lote de 300 peças leva 300÷30=10 horas.",
    "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
    "summary": "Inversa: x×y constante. Mais trabalhadores de igual produtividade → menos tempo para mesma tarefa.",
    "reviewQuestion": "Se 5 trabalhadores terminam em 18 dias, quanto tempo 9 trabalhadores levariam?",
    "reviewAnswer": "5×18=90 trabalhador-dias; 90÷9=10 dias, se a produtividade individual permanecer a mesma."
  },
  "MAT-06-005": {
    "objective": "Repartir uma quantidade em partes diretamente ou inversamente proporcionais a pesos dados.",
    "concept": "Divisão direta em pesos a,b,c: as partes são T·a/S, T·b/S, T·c/S, com S=a+b+c. Divisão inversa usa os recíprocos dos pesos.",
    "explanation": "Para dividir 1.200 em razão direta 2:3:5, some os pesos 10 e calcule 120 por parte de peso: o resultado é 240, 360 e 600. Confira somando todas as partes. Para divisão inversa a 2 e 4, forme pesos 1/2 e 1/4; multiplicando ambos por 4, a razão se torna 2:1. Com total 1.200, as partes serão 800 e 400. A pessoa com menor número de referência recebe mais na divisão inversa. Em concursos, expressões como “proporcional ao tempo trabalhado” indicam geralmente divisão direta; “inversamente proporcional ao tempo de execução” pede os pesos recíprocos. Observe se há hipótese adicional que altere os pesos.",
    "example": "Divida R$ 840 diretamente na razão 2:5: soma 7; cada quota vale 840÷7=120. As partes são 2×120=240 e 5×120=600.",
    "examTip": "Primeiro determine se o enunciado pede divisão direta ou inversa; faça sempre a conferência da soma dos valores.",
    "summary": "Direta usa os pesos dados; inversa usa recíprocos; confira que as partes somam exatamente o total.",
    "reviewQuestion": "Qual é a divisão de 900 diretamente proporcional a 1, 2 e 3?",
    "reviewAnswer": "A soma dos pesos é 6; cada unidade vale 150; as partes são 150, 300 e 450."
  },
  "MAT-07-001": {
    "objective": "Resolver regra de três simples direta a partir de grandezas com razão constante.",
    "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
    "explanation": "Duas grandezas são diretamente proporcionais quando multiplicar uma por um fator positivo multiplica a outra pelo mesmo fator, mantidas as condições do problema. Identifique a correspondência entre quantidades e valores: se 4 pastas custam R$ 30, o preço por pasta é 30/4=7,50 reais. Para 9 pastas, o preço será 9×7,50=R$ 67,50. Alternativamente, escreva 4/9=30/x, de onde 4x=270 e x=67,50. Antes de montar a proporção, confirme que o preço unitário é fixo, que não há desconto por volume e que as unidades de cada grandeza são comparáveis. A simples presença de duas grandezas crescentes não prova proporcionalidade: em uma tarifa com taxa fixa, o valor total pode crescer sem ser diretamente proporcional à quantidade.",
    "example": "Uma copiadora cobra R$ 18 por 60 impressões, sem taxa fixa. Para 150 impressões: x/18=150/60=2,5; x=R$ 45. Confira: 18/60=0,30 real por impressão e 150×0,30=45.",
    "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
    "summary": "Relação direta: quociente constante. Teste hipótese de taxa fixa e de unidades compatíveis.",
    "reviewQuestion": "Sete caixas de mesmo preço custam R$ 98. Quanto custam onze caixas?",
    "reviewAnswer": "Cada caixa custa 98÷7=R$ 14; onze custam 11×14=R$ 154."
  },
  "MAT-07-002": {
    "objective": "Reconhecer grandezas inversas e resolver situações de prazo e rendimento fixo.",
    "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
    "explanation": "Em uma tarefa de volume fixo, o tempo necessário diminui quando aumenta o número de trabalhadores de produtividade igual. Por exemplo, 6 trabalhadores levam 15 dias; com 10 trabalhadores, a produção total equivale a 6×15=90 trabalhador-dias, então o prazo será 90/10=9 dias. Aqui não se deve conservar a razão 6/10=15/t, porque a relação é inversa; o produto dos termos correspondentes é o mesmo. Também ocorre inversão entre velocidade média constante e tempo para uma distância fixa: dobrar a velocidade reduz o tempo à metade. O modelo pressupõe ausência de interferência entre trabalhadores, tarefas divisíveis, jornadas iguais e o mesmo trabalho total. Em concursos, as condições costumam estar implícitas em expressões como “mesma produtividade”.",
    "example": "Quatro máquinas idênticas completam um lote em 18 horas. Seis máquinas iguais completam o mesmo lote em t horas: 4×18=6t, portanto t=12 horas.",
    "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
    "summary": "Na inversa, produto constante; trabalhadores×tempo ou velocidade×tempo com serviço ou distância fixos.",
    "reviewQuestion": "Oito pessoas terminam um serviço em 15 dias. Quantos dias seriam necessários com 12 pessoas iguais?",
    "reviewAnswer": "O serviço corresponde a 8×15=120 pessoa-dias; 120/12=10 dias."
  },
  "MAT-07-003": {
    "objective": "Resolver regra de três composta, identificando o sentido de três ou mais grandezas.",
    "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
    "explanation": "Na regra de três composta, uma quantidade depende simultaneamente de outras. Se 5 máquinas fabricam 300 peças em 4 horas, 8 máquinas em 6 horas fabricam 300×(8/5)×(6/4)=720 peças, assumindo produtividade constante por máquina e por hora. Para calcular tempo, as relações se invertem: tempo é diretamente proporcional à quantidade produzida e inversamente proporcional ao número de máquinas. Construa uma tabela com as grandezas, fixe a grandeza incógnita e pergunte: se apenas esta coluna aumentasse, a incógnita aumentaria ou diminuiria? Evite multiplicar razões mecanicamente. Mantenha unidades padronizadas e nunca aplique uma proporcionalidade sem a hipótese de constância do rendimento.",
    "example": "Se 6 trabalhadores preparam 240 kits em 5 horas, quanto tempo 8 trabalhadores precisam para 384 kits? t=5×(384/240)×(6/8)=6 horas.",
    "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
    "summary": "Composta: multiplique fatores pertinentes, invertendo os fatores das grandezas inversamente relacionadas.",
    "reviewQuestion": "Três impressoras fazem 450 páginas em 5 min. Quanto produzem 5 impressoras em 8 min?",
    "reviewAnswer": "450×(5/3)×(8/5)=1.200 páginas."
  },
  "MAT-07-004": {
    "objective": "Interpretar escalas cartográficas e de plantas e converter medidas corretamente.",
    "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
    "explanation": "Uma escala de 1:20.000 informa que cada 1 cm no mapa representa 20.000 cm no terreno, equivalentes a 200 m. Assim, 3,5 cm correspondem a 70.000 cm=700 m. Em plantas de prédios, a escala pode ser 1:50 ou 1:100; atenção para não confundir centímetros com metros. Para encontrar a medida no desenho, divida a medida real pelo denominador da escala, após igualar unidades. A escala indica a relação entre comprimentos; para áreas, o fator de ampliação seria o quadrado da razão linear. Em mapas, o percurso real depende do traçado medido; distância em linha reta não equivale necessariamente ao caminho percorrido.",
    "example": "Em uma planta 1:125, uma sala mede 6,4 cm de comprimento: 6,4×125=800 cm=8 m reais. Se a medida real é 5 m, no papel são 500÷125=4 cm.",
    "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
    "summary": "Escala é razão entre comprimentos na mesma unidade. Multiplique para achar o real e divida para achar o desenho.",
    "reviewQuestion": "Uma estrada aparece com 4,5 cm em escala 1:100.000. Qual a distância representada?",
    "reviewAnswer": "4,5×100.000=450.000 cm=4.500 m=4,5 km."
  },
  "MAT-07-005": {
    "objective": "Aplicar razões a consumo, produção e velocidade média em situações de concursos.",
    "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
    "explanation": "Problemas administrativos frequentemente apresentam taxas como páginas por minuto, litros por quilômetro ou quilômetros por hora. A interpretação da unidade define o cálculo: uma máquina produz 420 etiquetas em 7 horas, logo sua produtividade média é 60 etiquetas/hora. Para produzir 600 etiquetas com o mesmo ritmo, precisará de 600/60=10 horas. Um veículo percorre 150 km em 2h30: 2h30=2,5 horas e v=150/2,5=60 km/h. No consumo, não confunda km/L com L/100 km: um carro que percorre 300 km com 25 L faz 12 km/L, mas consome aproximadamente 8,33 L a cada 100 km. Para encontrar médias em etapas distintas, use sempre totais, não a média aritmética simples das taxas, salvo quando os intervalos relevantes forem equivalentes.",
    "example": "Um ônibus percorre 80 km em 1 hora e mais 120 km em 2 horas. Distância total 200 km, tempo total 3 horas: velocidade média=200/3≈66,67 km/h, não 70 km/h por média simples das velocidades.",
    "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
    "summary": "Taxa = quantidade/tempo ou distância/tempo. Some totais antes de calcular a média global.",
    "reviewQuestion": "Uma equipe processou 540 solicitações em 9 horas. Mantido o ritmo, quantas em 11 horas?",
    "reviewAnswer": "540/9=60 por hora; 11×60=660 solicitações."
  },
  "MAT-08-001": {
    "objective": "Converter porcentagens em frações e decimais e calcular percentuais com clareza.",
    "concept": "p% = p/100; parte percentual = taxa decimal × base.",
    "explanation": "Porcentagem é uma razão expressa sobre cem. Por exemplo, 7,5%=7,5/100=0,075, que equivale a 3/40; 7,5% de 800 é 0,075×800=60. Para percentuais acima de 100%, o resultado pode superar o valor de referência: 125% de 80=100. A expressão “aumento de 15%” não significa que o novo valor seja 15% do antigo; significa que será 115% do original. É importante separar percentual de pontos percentuais: uma taxa que passa de 20% para 25% cresce cinco pontos percentuais, mas cresce 25% em termos relativos, pois 5/20=25%. O número usado como base precisa aparecer explicitamente na interpretação.",
    "example": "Se 18% dos 250 formulários precisam de conferência, 0,18×250=45 formulários. O restante é 82% de 250=205.",
    "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
    "summary": "Divida a taxa por 100; calcule parte = taxa×base. Ponto percentual não é variação relativa.",
    "reviewQuestion": "Quanto corresponde 2,5% de R$ 1.200?",
    "reviewAnswer": "2,5/100×1.200=0,025×1.200=R$ 30."
  },
  "MAT-08-002": {
    "objective": "Encontrar partes, taxas e totais a partir de informações percentuais.",
    "concept": "Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos.",
    "explanation": "Há três incógnitas usuais: parte (P), total (T) e taxa (r). Se 24 servidores correspondem a 15% da equipe, o total é T=24/0,15=160 servidores. Se 45 de 180 protocolos estão atrasados, a taxa é 45/180=0,25=25%. Se um total de 360 registros contém 12,5% com inconsistências, a parte é 0,125×360=45. A etapa decisiva é identificar qual grandeza representa 100%. Nas perguntas sobre “percentual de um grupo”, a base é o grupo mencionado, não necessariamente o conjunto maior. Ao recuperar um total por divisão, verifique substituindo o resultado: 15% de 160=24.",
    "example": "Depois de um desconto de 25%, um item custa R$ 90. O preço final corresponde a 75% do original; T=90/0,75=R$ 120.",
    "examTip": "Para descobrir o preço original, divida pelo fator remanescente, não acrescente ao preço final a mesma porcentagem.",
    "summary": "Parte = taxa×total; total = parte/taxa; taxa = parte/total. Defina antes a base de 100%.",
    "reviewQuestion": "Uma turma tem 18 participantes que representam 30% de todos os inscritos. Quantos inscritos há?",
    "reviewAnswer": "Divida a parte pela taxa decimal: T=18/0,30=60 inscritos."
  },
  "MAT-08-003": {
    "objective": "Calcular acréscimos e descontos percentuais por fatores multiplicativos.",
    "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
    "explanation": "Para reajustar preços, transforme a porcentagem em fator. Um serviço de R$ 250 com aumento de 12% passa a custar 250×1,12=R$ 280; com desconto de 12% passa a 250×0,88=R$ 220. Se o enunciado informa o preço final e a taxa, o valor inicial resulta de divisão pelo fator. Atenção: um aumento de 25% exige desconto de 20% para retornar ao valor inicial, porque 1,25×0,80=1. Um desconto de 25% exige aumento de 33 1/3% sobre o preço reduzido para retornar ao original. Não some nem subtraia percentuais de bases diferentes sem reconstruir a base da operação.",
    "example": "Uma compra de R$ 480 recebe abatimento de 15%. Valor do abatimento=480×0,15=R$ 72; a pagar=480−72=R$ 408 (fator 0,85).",
    "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
    "summary": "Use fatores 1+p/100 e 1−p/100. Para desfazer a alteração, divida pelo fator aplicado.",
    "reviewQuestion": "Um preço de R$ 180 sofre aumento de 10%. Qual o novo valor?",
    "reviewAnswer": "Aumento de 10% de R$ 180 equivale a R$ 18; preço final R$ 198."
  },
  "MAT-08-004": {
    "objective": "Combinar corretamente aumentos e descontos sucessivos, calculando a taxa acumulada.",
    "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
    "explanation": "Se um preço de R$ 400 sobe 20% e depois cai 10%, calcule os fatores em ordem: 400×1,20×0,90=R$ 432. A variação líquida é (432/400−1)×100%=8% de aumento, não 10%. A ordem das multiplicações não altera o produto quando são taxas percentuais sobre o valor vigente, mas o valor absoluto de cada alteração depende da base daquela etapa. Dois descontos consecutivos de 10% equivalem a fator 0,9²=0,81, ou desconto total de 19%. Dois aumentos sucessivos de 10% geram fator 1,1²=1,21, ou acréscimo total de 21%. Para comparar propostas, use sempre o fator acumulado e a base inicial.",
    "example": "Uma mensalidade de R$ 1.000 aumenta 5% e depois 8%: 1.000×1,05×1,08=R$ 1.134. A variação total é 13,4%.",
    "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
    "summary": "Fator acumulado=produto dos fatores; variação percentual=(fator−1)×100%.",
    "reviewQuestion": "Dois descontos de 20% equivalem a qual desconto único?",
    "reviewAnswer": "0,8×0,8=0,64 do valor inicial; desconto total de 36%."
  },
  "MAT-08-005": {
    "objective": "Diferenciar lucro, prejuízo, margem sobre venda e acréscimo sobre custo em comparações comerciais.",
    "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
    "explanation": "Se um material custa R$ 120 e é vendido por R$ 150, o lucro é R$ 30. O acréscimo sobre custo (markup) é 30/120=25%, mas a margem sobre a receita de venda é 30/150=20%. Trocar os denominadores produz respostas diferentes. Em caso de prejuízo, o preço de venda é menor que o custo: custou R$ 200 e foi vendido por R$ 170, prejuízo de R$ 30, ou 15% do custo. Promoções também exigem comparar a mesma unidade: uma embalagem de 750 g por R$ 15 custa R$ 20/kg, e outra de 1 kg por R$ 19 é mais barata por quilo. Em questões de concurso, verifique se “margem” é explicitamente definida sobre a venda e se não há despesas adicionais relevantes no custo.",
    "example": "Um produto vendido por R$ 240 com margem de lucro de 25% sobre a venda tem lucro de 0,25×240=R$ 60 e custo de R$ 180; o markup sobre o custo é 60/180=33 1/3%.",
    "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
    "summary": "Lucro=receita−custo; margem divide pela venda; markup divide pelo custo. Compare bens por mesma quantidade.",
    "reviewQuestion": "Um item custa R$ 90 e é vendido por R$ 120. Qual o markup e qual a margem?",
    "reviewAnswer": "Lucro=R$ 30. Markup=30/90=33 1/3%; margem=30/120=25%."
  },
  "MAT-09-001": {
    "objective": "Identificar cada variável de uma operação de juros simples e calcular juros e montante em prazos compatíveis.",
    "concept": "Capital C é o principal inicial; taxa i é o percentual por período; n é o número de períodos; juros simples J=C×i×n; montante M=C+J.",
    "explanation": "Leia o enunciado procurando primeiro a base do cálculo: capital ou principal inicial. A taxa é sempre acompanhada de unidade de tempo, como 2% ao mês, que se converte para 0,02 por mês. O número de períodos n deve ser expresso nessa mesma unidade. Em juros simples, o valor de cada parcela de juros é constante porque incide sempre sobre o capital inicial. Assim, para C=R$ 3.000, i=2% ao mês e n=5 meses, os juros totais são 3.000×0,02×5=R$ 300 e o montante é R$ 3.300. A taxa não é somada diretamente ao capital como se fosse um valor em reais. Identifique se o enunciado pede juros (apenas acréscimo) ou montante (capital acrescido de juros).",
    "example": "Um capital de R$ 2.400 rende 1,5% ao mês por 6 meses: i=0,015, J=2.400×0,015×6=R$ 216 e M=2.400+216=R$ 2.616.",
    "examTip": "Antes da conta, escreva C, i e n com as respectivas unidades; marque se a pergunta pede J ou M.",
    "summary": "J=C×i×n e M=C+J. Taxa percentual vira decimal; prazo e taxa usam o mesmo período.",
    "reviewQuestion": "Qual o montante de R$ 1.500 a juros simples de 2% ao mês durante quatro meses?",
    "reviewAnswer": "J=1.500×0,02×4=R$ 120; M=1.500+120=R$ 1.620."
  },
  "MAT-09-002": {
    "objective": "Aplicar o crescimento linear de juros simples e recuperar prazo, taxa ou capital de uma equação.",
    "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
    "explanation": "Juros simples não capitalizam juros já acumulados. Se R$ 2.000 são remunerados a 3% ao mês, o primeiro mês produz R$ 60, o segundo produz mais R$ 60 e assim sucessivamente. Em quatro meses, J=R$ 240; a sequência de montantes é 2.060, 2.120, 2.180, 2.240. Isso permite resolver incógnitas: para encontrar o prazo, n=J/(C×i); para encontrar a taxa, i=J/(C×n); e para o capital, C=J/(i×n). Todas as fórmulas pressupõem capital inicial fixo, ausência de amortizações no intervalo e taxas constantes. Cuidado: juros simples de 2% por dez meses totalizam 20% sobre o capital, e não um montante calculado por 1,02 elevado à décima potência.",
    "example": "Uma operação de C=R$ 4.000 gerou J=R$ 480 a 2% ao mês. O prazo é n=480/(4.000×0,02)=6 meses.",
    "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
    "summary": "Juros por período são constantes e iguais a C×i. Fórmulas inversas usam a mesma equação J=Cin.",
    "reviewQuestion": "R$ 2.500 geraram R$ 300 de juros simples em quatro meses. Qual foi a taxa mensal?",
    "reviewAnswer": "i=300/(2.500×4)=0,03, ou 3% ao mês."
  },
  "MAT-09-003": {
    "objective": "Compatibilizar taxas e prazos no regime simples sem misturar anos, meses e bimestres.",
    "concept": "Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i.",
    "explanation": "O fator i×n precisa ser adimensional. Se a taxa é de 18% ao ano e o prazo é quatro meses, é incorreto calcular 18%×4, porque mistura anos e meses. Converta o prazo para 4/12 de ano ou converta a taxa para 18%/12=1,5% ao mês; os dois caminhos geram 6% do capital. No regime simples, as taxas proporcionais são linearmente equivalentes sob a mesma convenção de contagem. Para bimestres, um ano tem seis bimestres. Questões podem distinguir ano comercial de 360 dias e ano civil de 365 dias; não adote uma dessas convenções se o enunciado não der condições para decidir. Taxas proporcionais do regime simples não são as mesmas taxas efetivas equivalentes de juros compostos.",
    "example": "R$ 6.000 a 24% ao ano por 3 meses: i_mensal=24%/12=2%; J=6.000×0,02×3=R$ 360.",
    "examTip": "Cheque se o período da taxa coincide com o período n; documente convenções de dias quando houver.",
    "summary": "Juros simples: taxas proporcionais. Um ano=12 meses=6 bimestres=4 trimestres, salvo convenção diferente.",
    "reviewQuestion": "Qual o juro de R$ 5.000 a 3% ao bimestre durante um ano?",
    "reviewAnswer": "Em um ano há seis bimestres: J=5.000×0,03×6=R$ 900."
  },
  "MAT-09-004": {
    "objective": "Distinguir valor nominal, desconto comercial simples e desconto racional simples.",
    "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
    "explanation": "Um título pode prometer um valor no vencimento (valor nominal N), mas ser recebido antes mediante desconto. No desconto comercial simples, também chamado de desconto por fora, a taxa incide sobre o nominal: N=R$ 1.000, i=2% ao mês, n=3 meses produzem D_c=R$ 60 e A_c=R$ 940. No desconto racional simples, chamado por dentro, o valor atual é o capital que, a juros simples, chegaria ao nominal: A_r=1.000/(1+0,02×3)=1.000/1,06≈R$ 943,40. O desconto racional correspondente é ≈R$ 56,60. São modelos distintos; não misture suas fórmulas. A operação também pode incluir tarifas explícitas, que precisam ser subtraídas separadamente. Para o desconto comercial, verifique que 1−i×n não se torna negativo em uma aplicação financeira usual.",
    "example": "Um título de R$ 2.500 antecipado dois meses a 4% ao mês (comercial simples): D_c=2.500×0,04×2=R$ 200; recebido A_c=R$ 2.300.",
    "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
    "summary": "Comercial: D=Nin; A=N−D. Racional: A=N/(1+in); D=N−A. Valores não são intercambiáveis.",
    "reviewQuestion": "Um título de R$ 1.100 tem desconto racional simples a 10% por um período. Qual seu valor atual?",
    "reviewAnswer": "A_r=1.100/1,10=R$ 1.000; desconto racional R$ 100."
  },
  "MAT-09-005": {
    "objective": "Comparar valores nominais de compras e pagamentos e reconhecer limites de taxas calculadas apenas pelo total.",
    "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
    "explanation": "Comece somando todos os desembolsos no cenário de parcelamento, inclusive a entrada: uma compra de R$ 1.500 à vista ou R$ 300 de entrada mais seis parcelas de R$ 220 custa nominalmente R$ 1.620 a prazo. O acréscimo é R$ 120, ou 120/1.500=8% do preço à vista. Esse percentual não é automaticamente a taxa mensal do parcelamento. Para obter uma taxa de financiamento, é necessário conhecer as datas de vencimento, o valor financiado e o regime adotado, e talvez resolver uma equação de valor presente. Se o problema pede apenas “diferença nominal”, a soma basta. Outra armadilha comum é calcular um desconto sobre uma base diferente da indicada no enunciado. Nas comparações para concursos, separe primeiro desconto percentual, acréscimo nominal e juros de uma operação explicitamente definida.",
    "example": "Preço à vista de R$ 900; a prazo: entrada de R$ 150 mais três parcelas de R$ 280. Total=150+840=R$ 990; diferença nominal=R$ 90=10% do preço à vista.",
    "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
    "summary": "Some entrada e parcelas; compare com o preço à vista, indicando claramente a base percentual e suas limitações.",
    "reviewQuestion": "Um produto custa R$ 1.200 à vista ou R$ 200 mais cinco parcelas de R$ 220. Qual o acréscimo nominal?",
    "reviewAnswer": "Total a prazo=200+5×220=R$ 1.300; acréscimo=R$ 100, aproximadamente 8,33% do valor à vista."
  },
  "MAT-10-001": {
    "objective": "Comparar crescimento linear e composto com mesma taxa e prazo e quantificar a diferença entre montantes.",
    "concept": "Simples: M_s=C(1+i×n). Compostos: M_c=C(1+i)^n. No composto cada período remunera também juros anteriores.",
    "explanation": "Em juros simples, a base é sempre o capital inicial; em juros compostos, a base se atualiza ao fim de cada período. Tome R$ 1.000 a 10% por período durante três períodos: simples gera R$ 100 em cada período e M_s=R$ 1.300; compostos geram R$ 100, depois R$ 110, depois R$ 121, chegando a M_c=R$ 1.331. A diferença R$ 31 resulta da capitalização dos juros. No primeiro período, os montantes coincidem se capital, taxa e convenções coincidirem. Para taxas positivas e mais de um período inteiro, o montante composto supera o simples sob essas hipóteses; para outros prazos ou taxas, a comparação requer cuidado. Em questões, não confunda a soma das taxas com o produto de fatores.",
    "example": "Com R$ 2.000 a 5% ao ano por três anos: simples M=2.000×1,15=R$ 2.300; composto M=2.000×1,05³=R$ 2.315,25.",
    "examTip": "Monte a tabela de evolução de um ou dois períodos; o crescimento do juro no composto aparece imediatamente.",
    "summary": "Simples cresce linearmente; composto multiplica o capital por (1+i)^n.",
    "reviewQuestion": "No regime composto, quanto vale R$ 1.000 após dois períodos de 20% cada?",
    "reviewAnswer": "M=1.000×1,2²=R$ 1.440, enquanto juros simples renderiam R$ 1.400."
  },
  "MAT-10-002": {
    "objective": "Calcular montante composto e isolar valor presente com arredondamentos monetários adequados.",
    "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
    "explanation": "O montante composto é o produto do capital inicial pelos fatores de crescimento de cada período. Para R$ 1.500 a 10% por período durante dois períodos, M=1.500×1,10²=R$ 1.815. Para encontrar o valor presente de um pagamento futuro, faça a operação inversa: se M=R$ 2.420, i=10% e n=2, C=2.420/1,21=R$ 2.000. Subtrair 20% do montante não inverte corretamente uma capitalização composta de dois períodos. Use parênteses ao elevar o fator, converta 10% em 0,10 e mantenha o número de períodos coerente com a taxa. Arredonde para centavos apenas ao final, salvo instrução explícita do problema. Esse cálculo descreve equivalência matemática sob taxa hipotética, não prevê resultados futuros.",
    "example": "Valor presente de R$ 1.331 a receber em três períodos com 10% de taxa por período: C=1.331/(1,10³)=R$ 1.000.",
    "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
    "summary": "M=C(1+i)^n e C=M/(1+i)^n. O fator acumulado é potência, não soma simples.",
    "reviewQuestion": "Que capital a 5% ao período por dois períodos resulta em R$ 2.205?",
    "reviewAnswer": "C=2.205/1,05²=2.205/1,1025=R$ 2.000."
  },
  "MAT-10-003": {
    "objective": "Unificar taxa e prazo para capitalização composta e calcular montantes em períodos regulares.",
    "concept": "O expoente n é a quantidade de períodos de capitalização compatíveis com a taxa efetiva informada.",
    "explanation": "Não se pode usar taxa ao trimestre e número de meses diretamente na expressão C(1+i)^n. Se o enunciado informa 5% ao trimestre durante um ano, existem quatro períodos trimestrais. Um capital de R$ 2.000 chega a 2.000×1,05⁴=R$ 2.431,0125, arredondando para R$ 2.431,01. Se o prazo for nove meses, são três trimestres; a 2% ao trimestre, R$ 5.000 acumulam juros de 5.000×(1,02³−1)=R$ 306,04. O mesmo problema poderia apresentar taxas mensais equivalentes, mas isso exigiria calcular fatores equivalentes, não dividir sempre a taxa trimestral por três. Em parcelas de período, as convenções de capitalização devem ser explicitadas; não suponha capitalização fracionária sem orientação.",
    "example": "Quatro trimestres a 3% ao trimestre: C=R$ 1.000, M=1.000×1,03⁴≈R$ 1.125,51.",
    "examTip": "Escreva uma linha de tempo com os vencimentos da capitalização e conte os períodos antes de substituir na fórmula.",
    "summary": "Use i trimestral com n em trimestres, i mensal com n em meses, e assim por diante.",
    "reviewQuestion": "Qual o montante de R$ 1.000 em três meses a 10% ao mês no regime composto?",
    "reviewAnswer": "M=1.000×1,10³=R$ 1.331 após os três períodos completos."
  },
  "MAT-10-004": {
    "objective": "Determinar taxas efetivas equivalentes por meio dos fatores compostos, evitando a soma de percentuais.",
    "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
    "explanation": "Taxas compostas equivalentes devem levar ao mesmo montante no mesmo intervalo. Se a taxa é 5% ao mês, dois meses geram fator 1,05²=1,1025, logo a taxa bimestral efetiva equivalente é 10,25%, e não 10%. De forma inversa, uma taxa anual efetiva de 44% corresponde a uma taxa semestral efetiva de 20%, porque (1,20)²=1,44. Ao passar de um período maior para um menor, extraia a raiz do fator e subtraia um; ao passar de menor para maior, eleve o fator à quantidade de períodos. O expoente depende de quantos períodos menores cabem no intervalo, não da quantidade de algarismos da taxa. Não aplique essa regra de capitalização às taxas proporcionais do regime simples sem justificar a mudança de regime.",
    "example": "Taxa de 2% ao mês durante dois meses: fator 1,02²=1,0404; taxa bimestral equivalente 4,04%.",
    "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
    "summary": "Taxas compostas equivalentes têm mesmo fator acumulado: (1+i)^n.",
    "reviewQuestion": "Qual a taxa anual equivalente a 10% por semestre, com dois semestres no ano?",
    "reviewAnswer": "(1,10)²−1=0,21, ou 21% efetivos ao ano."
  },
  "MAT-10-005": {
    "objective": "Aplicar valor presente e futuro a pagamentos hipotéticos, distinguindo fluxos de caixa e taxa contratual.",
    "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
    "explanation": "Para comparar pagamentos em datas diferentes, determine uma data de referência e leve os valores a ela com a taxa fornecida. Um pagamento único de R$ 2.662 após três meses, avaliado a 10% ao mês em regime composto, tem valor presente de 2.662/1,10³=R$ 2.000. Inversamente, R$ 2.000 hoje equivaleriam a R$ 2.205 em dois meses sob 5% ao mês. Para uma compra com várias parcelas, cada parcela tem sua própria data e, portanto, deve ser descontada separadamente; somar valores nominais pode responder a uma pergunta sobre desembolso total, mas não é equivalente a somar valores presentes. Impostos, tarifas, inflação e risco não são capturados automaticamente pela fórmula. Os exemplos são exercícios matemáticos e não recomendações sobre crédito ou investimentos.",
    "example": "Uma dívida hipotética de R$ 1.000, com pagamento único em dois meses a 10% ao mês, teria montante composto M=1.000×1,10²=R$ 1.210.",
    "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
    "summary": "Valor futuro multiplica por (1+i)^n; valor presente divide. Fluxos em datas distintas devem ser tratados separadamente.",
    "reviewQuestion": "Qual é o valor presente de um pagamento único de R$ 2.205 em dois períodos, a 5% por período?",
    "reviewAnswer": "C=2.205/(1,05²)=2.205/1,1025=R$ 2.000."
  },
  "MAT-11-001": {
    "objective": "Comparar fluxos isolados em datas diferentes usando valor presente e valor futuro no regime composto.",
    "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
    "explanation": "Valor presente (VP) é um valor trazido à data de referência; valor futuro (VF) é o valor transportado para uma data posterior mediante uma taxa e um regime declarados. Na capitalização composta, cada período multiplica o saldo pelo fator (1+i). Para deslocar o valor para o futuro, multiplique por (1+i)^n; para voltar n períodos, divida pelo mesmo fator. Se uma quantia de R$ 1.210 vencer em dois meses a 10% ao mês, seu VP é 1.210/1,10²=R$ 1.000. Esse procedimento não equivale a simplesmente subtrair 20% de R$ 1.210. A equivalência depende de taxa, data-base e regime; a mesma quantia nominal em datas diferentes não tem necessariamente o mesmo valor na comparação.",
    "example": "R$ 2.000 hoje, a uma taxa hipotética de 5% ao mês por dois meses, correspondem a VF=2.000×1,05²=R$ 2.205. De volta à data de hoje: VP=2.205/1,05²=R$ 2.000.",
    "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
    "summary": "VP traz para hoje; VF leva para o futuro. O fator composto é (1+i)^n e o prazo deve coincidir com a unidade da taxa.",
    "reviewQuestion": "Qual o VP de R$ 1.331 recebidos em três meses, a 10% ao mês no regime composto?",
    "reviewAnswer": "VP=1.331/1,10³=1.331/1,331=R$ 1.000."
  },
  "MAT-11-002": {
    "objective": "Ler um fluxo de caixa simples, identificar entradas e saídas e calcular saldo por período.",
    "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
    "explanation": "Fluxo de caixa registra movimentações de dinheiro em momentos definidos. Recebimentos, arrecadações e outros ingressos são entradas; pagamentos de materiais, serviços e salários são saídas. Em um período sem outras operações, o saldo final corresponde ao saldo inicial somado às entradas e reduzido das saídas. É importante distinguir fluxo líquido do período e saldo final: um caixa que iniciou com R$ 800 e teve entradas de R$ 300 e saídas de R$ 500 apresenta fluxo líquido de −R$ 200, mas saldo final de R$ 600. Para fluxos em várias datas, mantenha o sinal e a cronologia de cada lançamento. Valores futuros não devem ser trazidos ao presente sem a taxa e o objetivo da comparação; aqui a operação é uma apuração nominal do caixa.",
    "example": "Uma repartição inicia com R$ 1.200, recebe R$ 750 e paga R$ 430 e R$ 220. O fluxo líquido é 750−430−220=R$ 100; o saldo final é 1.200+100=R$ 1.300.",
    "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
    "summary": "Entrada (+), saída (−); fluxo líquido soma movimentações; saldo final adiciona o saldo inicial.",
    "reviewQuestion": "Um caixa começa com R$ 500, recebe R$ 280 e paga R$ 620. Qual é o fluxo líquido e o saldo final?",
    "reviewAnswer": "Fluxo líquido=280−620=−R$ 340; saldo final=500−340=R$ 160."
  },
  "MAT-11-003": {
    "objective": "Comparar alternativas à vista e parceladas trazendo todos os pagamentos à mesma data.",
    "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
    "explanation": "Comparar somente a soma nominal de pagamentos de datas diferentes é insuficiente quando há uma taxa de referência fornecida. Para tornar os planos comparáveis, escolha uma data-base (geralmente hoje), mantenha as entradas pagas hoje sem desconto e divida as parcelas futuras pelo fator correspondente ao vencimento. À taxa de 10% ao mês, duas parcelas de R$ 110 após um mês e R$ 121 após dois meses correspondem a R$ 100+R$ 100=R$ 200 hoje. Logo, esse parcelamento é equivalente a R$ 200 à vista na taxa informada. Em exercícios de concursos, as datas podem variar: duas prestações iguais não têm o mesmo valor presente quando vencem em meses distintos. O método é uma comparação matemática sob condições dadas, não uma recomendação de compra.",
    "example": "Compare R$ 300 hoje com R$ 165 no fim de cada um dos próximos dois meses, a 10% ao mês: VP das parcelas=165/1,10+165/1,10²=150+136,36≈R$ 286,36.",
    "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
    "summary": "Na comparação financeira, escolha a data-base e some os valores presentes, não apenas os valores nominais.",
    "reviewQuestion": "A 10% ao mês, qual é o VP de R$ 121 pagos somente ao fim do segundo mês?",
    "reviewAnswer": "VP=121/(1,10)²=121/1,21=R$ 100."
  },
  "MAT-11-004": {
    "objective": "Interpretar a TIR como taxa que zera o valor presente líquido de um fluxo simples convencional.",
    "concept": "TIR é a taxa r que satisfaz VPL(r)=0; para saída C hoje e entrada F em um período: −C+F/(1+r)=0.",
    "explanation": "A taxa interna de retorno (TIR) é definida como uma taxa de desconto que iguala a zero o valor presente líquido de um fluxo de caixa. Em um fluxo com uma saída inicial de R$ 500 hoje e uma única entrada de R$ 550 ao fim de um período, escreva −500+550/(1+r)=0; daí 1+r=550/500=1,10 e TIR=10% por período. A palavra “interna” significa que a taxa é calculada a partir dos próprios fluxos, sem fornecer previamente uma taxa de desconto. Em uma interpretação básica, comparar a TIR com uma taxa mínima informada pode ser útil para avaliar matematicamente um fluxo convencional. Entretanto, fluxos que alternam o sinal mais de uma vez podem produzir múltiplas TIR ou nenhuma; portanto, não trate a TIR como sinônimo de lucro monetário nem como indicador suficiente para todas as decisões.",
    "example": "Em um fluxo de −R$ 200 hoje e +R$ 242 após dois anos, resolva 200=242/(1+r)². Portanto (1+r)²=1,21 e, considerando taxa maior que −100%, r=10% ao ano.",
    "examTip": "Para fluxo simples, escreva o VPL com os sinais e datas. Verifique qual período corresponde à TIR e se o fluxo é convencional.",
    "summary": "TIR zera o VPL. Em uma saída hoje e entrada futura, iguale o VP da entrada ao desembolso inicial.",
    "reviewQuestion": "Qual é a TIR por período de saída de R$ 400 hoje e entrada de R$ 440 no fim de um período?",
    "reviewAnswer": "−400+440/(1+r)=0; 1+r=1,10 e r=10% no período."
  },
  "MAT-11-005": {
    "objective": "Organizar custos fixos, custos variáveis e saldos de orçamento em situações administrativas.",
    "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
    "explanation": "Um orçamento reúne valores previstos para realizar determinada atividade, enquanto o fluxo de caixa acompanha quando o dinheiro entra e sai. Custo fixo, no intervalo analisado, independe da quantidade produzida ou atendida; custo variável acompanha o número de unidades. Se um setor tem custo fixo de R$ 800 e gasta R$ 12 por atendimento, prestar 25 atendimentos custa CT=800+12×25=R$ 1.100. Se a dotação hipotética é R$ 1.300 para esse serviço, restam R$ 200. Em problemas de concursos, diferencie custo total, custo unitário médio, receita, despesa paga e limite orçamentário. Nem todo gasto previsto representa dinheiro já pago. Quando a questão não oferece juros ou datas de vencimento, uma conta nominal de soma e subtração é suficiente.",
    "example": "Um projeto prevê R$ 1.500 fixos, mais R$ 20 por pacote entregue. Para 30 pacotes, o custo é 1.500+20×30=R$ 2.100; se o teto é R$ 2.400, restam R$ 300.",
    "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
    "summary": "Custo fixo independe de q; variável é proporcional a q; saldo é teto menos gastos orçados.",
    "reviewQuestion": "Com custo fixo de R$ 600 e custo variável de R$ 8 por unidade, qual o custo de 50 unidades?",
    "reviewAnswer": "CT=600+8×50=600+400=R$ 1.000."
  },
  "MAT-12-001": {
    "objective": "Traduzir enunciados verbais em expressões com incógnitas e calcular valores por substituição.",
    "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
    "explanation": "Expressões algébricas representam relações com números e letras. Para traduzir um enunciado, escolha uma variável, defina o que ela representa e respeite a ordem das operações. O dobro de um número x, acrescido de sete, é 2x+7. Já o dobro da soma de um número com sete é 2(x+7), que difere da primeira expressão. Se x=5, as expressões resultam respectivamente em 17 e 24. Frases como “a diferença entre o triplo de x e quatro” tornam-se 3x−4. Uma expressão não é uma equação: somente a equação contém uma igualdade que pode ser resolvida para descobrir x. Na substituição, calcule primeiro o conteúdo de parênteses e depois produtos, potências e somas segundo a prioridade adequada.",
    "example": "Se um almoxarifado possui 8 pacotes com x canetas cada e mais 6 canetas avulsas, a quantidade é 8x+6. Para x=12, o total é 102 canetas.",
    "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
    "summary": "Defina x; traduza relações com parênteses; substitua o valor apenas depois de montar a expressão.",
    "reviewQuestion": "Escreva o quádruplo de um número diminuído de dois e avalie para x=3, interpretando como 4x−2.",
    "reviewAnswer": "A expressão é 4x−2. Para x=3: 4×3−2=10."
  },
  "MAT-12-002": {
    "objective": "Reduzir expressões algébricas somando coeficientes de termos semelhantes.",
    "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
    "explanation": "Na adição e subtração de expressões, agrupe termos semelhantes. Uma variável representa uma quantidade e o seu coeficiente indica quantas vezes a quantidade aparece. Assim, 7x−3x+2x=(7−3+2)x=6x. Termos constantes são agrupados entre si: 4+9−2=11. Logo, 7x−3x+2x+4+9−2=6x+11. Os termos 3x e 3x² são diferentes, pois os expoentes são 1 e 2; não se pode transformá-los em 6x². O sinal pertence a cada termo: em 5a−(2a−3), é preciso distribuir o sinal negativo antes de reduzir, obtendo 5a−2a+3=3a+3. Para conferir, substitua um valor simples na expressão original e na forma reduzida; ambas devem produzir o mesmo resultado.",
    "example": "Simplifique 8x−3+2x+7−5x: coeficientes 8+2−5=5 e constantes −3+7=4. Resultado: 5x+4.",
    "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
    "summary": "Combine coeficientes semelhantes e constantes separadamente; preserve os sinais das parcelas.",
    "reviewQuestion": "Qual a forma reduzida de 4x+7−3x+2?",
    "reviewAnswer": "4x−3x=x e 7+2=9; portanto, a forma reduzida é x+9."
  },
  "MAT-12-003": {
    "objective": "Aplicar a propriedade distributiva e evidenciar fatores comuns em expressões.",
    "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
    "explanation": "A propriedade distributiva multiplica o fator externo por cada termo dentro do parêntese. Por exemplo, 3(2x−5)=6x−15. Quando o fator é negativo, os sinais merecem atenção: −2(4x−7)=−8x+14. A fatoração por evidência trabalha na direção inversa: em 8x+12, o máximo fator comum inteiro é 4, então 8x+12=4(2x+3). Para verificar a fatoração, redistribua o 4. Em expressões como 6x²+9x, há também fator literal x comum aos dois termos, permitindo 3x(2x+3). Nem sempre é necessário fatorar pelo máximo fator comum, mas fazê-lo normalmente produz a forma mais simples. O cuidado central é procurar o fator comum a todos os termos, sem deixar algum termo de fora.",
    "example": "Fatore 15x²−10x: os coeficientes têm MDC 5 e ambos os termos têm x; logo 15x²−10x=5x(3x−2).",
    "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
    "summary": "Distributiva expande; fator comum coloca o fator multiplicando o parêntese. Conferir redistribuindo.",
    "reviewQuestion": "Simplifique a expressão algébrica −3(2x−1)+2x.",
    "reviewAnswer": "Distribuindo o fator, −6x+3+2x=−4x+3."
  },
  "MAT-12-004": {
    "objective": "Reconhecer e expandir quadrado da soma, quadrado da diferença e diferença de quadrados.",
    "concept": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b².",
    "explanation": "Produtos notáveis são identidades obtidas da distributiva e tornam cálculos algébricos mais rápidos. O quadrado da soma (x+3)² não é apenas x²+9: ao multiplicar (x+3)(x+3), aparecem dois termos 3x, logo x²+6x+9. De modo análogo, (2x−5)²=4x²−20x+25. O produto da soma pela diferença apresenta cancelamento dos termos cruzados: (x+4)(x−4)=x²−16. Essas fórmulas funcionam para valores reais e não exigem conhecer x. A interpretação cuidadosa dos parênteses evita confundir −x² com (−x)². Para reconhecer qual identidade usar, procure dois termos separados por sinal dentro de um quadrado ou dois fatores conjugados.",
    "example": "Expanda (3x+2)²: (3x)²+2×3x×2+2²=9x²+12x+4. Confira com x=1: 25 dos dois lados.",
    "examTip": "Bancas omitem o termo central ou trocam o sinal; verifique os três termos do quadrado antes de marcar.",
    "summary": "Quadrado da soma e diferença têm termo central ±2ab; conjugados geram a²−b².",
    "reviewQuestion": "Expanda a expressão (x−6)² pela identidade do quadrado da diferença.",
    "reviewAnswer": "(x−6)²=x²−12x+36, usando a fórmula do quadrado da diferença."
  },
  "MAT-12-005": {
    "objective": "Fatorar quadráticos simples e simplificar frações algébricas preservando restrições do domínio.",
    "concept": "a²−b²=(a−b)(a+b); a²±2ab+b²=(a±b)². É permitido cancelar fatores não nulos, jamais termos isolados.",
    "explanation": "Fatorar uma expressão é escrevê-la como produto de fatores. Em x²−25, reconhecemos diferença de quadrados: (x−5)(x+5). Já x²+10x+25=(x+5)² porque corresponde ao quadrado da soma. Para simplificar a fração (x²−25)/(x−5), fatoramos o numerador e cancelamos o fator x−5, obtendo x+5, mas somente para x≠5: em x=5, a fração original tem denominador zero. Não se pode cancelar apenas um termo de uma soma, como “cancelar x” em (x+3)/x; o cancelamento matemático exige fator comum multiplicativo. Outra forma útil é procurar o fator comum: 4x²−8x=4x(x−2). Sempre verifique o resultado expandindo ou substituindo algum valor permitido.",
    "example": "Simplifique (x²−16)/(x−4): como x²−16=(x−4)(x+4), para x≠4 o valor é x+4. Em x=4, a expressão original permanece indefinida.",
    "examTip": "Antes de cancelar, fatorize numerador e denominador; anote valores que tornam o denominador original zero.",
    "summary": "Diferença de quadrados vira produto de conjugados; trinômios quadrados perfeitos viram quadrados de binômio.",
    "reviewQuestion": "Fatore x²−49 e diga para quais valores de x é possível simplificar (x²−49)/(x−7).",
    "reviewAnswer": "x²−49=(x−7)(x+7). A fração simplifica para x+7 somente quando x≠7, pois o denominador inicial não pode ser zero."
  }
,
  "MAT-13-001": {
    "objective": "Aplicar propriedades de igualdade para isolar incógnitas sem modificar o conjunto-solução.",
    "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
    "explanation": "Resolver uma equação é encontrar valores que tornam a igualdade verdadeira. Se x+8=17, subtrair oito de ambos os lados produz x=9, sem alterar a solução. Para 5x=35, dividimos ambos os lados por cinco e obtemos x=7. Em 2x−3=13, somamos três aos dois membros e dividimos por dois: x=8. A ideia de “passar para o outro lado trocando o sinal” é um atalho para aplicar uma operação inversa nos dois lados, e não uma regra mágica. Multiplicar uma equação por zero apaga informações; dividir por zero é indefinido. Em equações com variável no denominador, é indispensável preservar as restrições do domínio.",
    "example": "Resolva 4x+7=31: subtraia 7 de ambos os membros, 4x=24; divida por 4 e obtenha x=6. Conferência: 4×6+7=31.",
    "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
    "summary": "Use operações inversas em ambos os membros; não divida por zero e confira por substituição.",
    "reviewQuestion": "Que valor de x satisfaz 7x−5=30?",
    "reviewAnswer": "7x=35, então x=5; conferindo, 7×5−5=30."
  },
  "MAT-13-002": {
    "objective": "Resolver equações lineares com parênteses, frações e incógnitas em ambos os membros.",
    "concept": "Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c).",
    "explanation": "A sequência mais segura é retirar parênteses pela distributiva, reduzir termos semelhantes, reunir os termos com x num membro e as constantes no outro e dividir pelo coeficiente não nulo. Em 3(x−2)+4=2x+7, distribua o três para obter 3x−6+4=2x+7; simplifique para 3x−2=2x+7; subtraia 2x e some 2, chegando a x=9. Quando aparecerem frações, multiplique os dois membros pelo MMC dos denominadores numéricos para limpar a escrita. Se os termos com x se cancelam, pode haver identidade verdadeira para todos os reais ou contradição sem solução. Substituir a resposta na equação original é a checagem final.",
    "example": "Resolva (x−1)/2+1=5: multiplique por 2, x−1+2=10; então x+1=10 e x=9. Confira: (9−1)/2+1=5.",
    "examTip": "Atenção ao sinal negativo antes dos parênteses e à diferença entre eliminar denominadores e cancelamentos indevidos.",
    "summary": "Distribua, reduza, isole x e confira. Se o coeficiente de x zerar, analise se há identidade ou contradição.",
    "reviewQuestion": "Resolva a equação 2(x+3)−x=11, explicitando a incógnita.",
    "reviewAnswer": "Distribuindo, 2x+6−x=11; então x+6=11 e x=5."
  },
  "MAT-13-003": {
    "objective": "Traduzir situações de preços, idades e quantidades em equações do primeiro grau.",
    "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
    "explanation": "Primeiro determine o que x representa, incluindo sua unidade. Se uma pessoa tem hoje x anos e outra é seis anos mais velha, as idades são x e x+6; daqui a cinco anos serão x+5 e x+11. Não some a diferença de idade novamente, porque ela permanece constante. Para preços, se um produto custa três reais a mais que outro, escreva x e x+3; se o total de dois produtos é 27, a equação é x+(x+3)=27. Em quantidades discretas, além de resolver a equação, confirme que o valor obtido é inteiro e não negativo quando essas forem condições naturais do problema. A tradução correta vale tanto quanto as contas.",
    "example": "Duas idades somam 34 anos e a mais velha excede a mais nova em 8. Defina x para a mais nova: x+(x+8)=34; 2x=26, x=13 e a outra idade é 21.",
    "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
    "summary": "Defina a incógnita, traduza relações em expressões, monte a igualdade e verifique unidade e plausibilidade.",
    "reviewQuestion": "Um ingresso inteiro custa o triplo da meia; os dois somam R$ 64. Quais são os preços?",
    "reviewAnswer": "x+3x=64 → x=16; meia R$ 16 e inteira R$ 48."
  },
  "MAT-13-004": {
    "objective": "Resolver inequações lineares e expressar corretamente seus intervalos-solução.",
    "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
    "explanation": "Uma inequação compara expressões por uma relação de ordem. Para x+4≤10, subtraia quatro e conclua x≤6. Para −3x+2≥11, subtraia 2, obtendo −3x≥9; ao dividir por −3, a relação se inverte e fica x≤−3. Essa inversão decorre do fato de que multiplicar números por negativo troca sua posição relativa na reta. Uma desigualdade estrita, como x<4, não inclui o extremo 4; já x≤4 inclui. Ao multiplicar por expressão que contém x e cujo sinal não é conhecido, não se pode aplicar a regra mecanicamente: primeiro seria necessário analisar o sinal. Confira a solução com um valor que satisfaz e outro que não satisfaz.",
    "example": "Resolva 5−2x<13: subtraia 5, −2x<8; dividindo por −2 e invertendo o sinal, x>−4. Por exemplo, x=0 satisfaz: 5<13.",
    "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
    "summary": "Isole x; inverta o sinal apenas quando multiplicar ou dividir a desigualdade por negativo.",
    "reviewQuestion": "Qual é o conjunto-solução de −4x+1≤9?",
    "reviewAnswer": "−4x≤8 → dividindo por −4, x≥−2."
  },
  "MAT-13-005": {
    "objective": "Conferir soluções e respeitar restrições como quantidades inteiras e denominadores não nulos.",
    "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
    "explanation": "Substituir um resultado na expressão inicial permite encontrar erros de distribuição, sinal e transposição. Se 2x+6=20, o candidato x=7 é válido porque 2×7+6=20. Entretanto, aplicações podem exigir outras condições: número de estudantes é inteiro não negativo, quantidade de caixas pode precisar ser natural e dimensões devem ser positivas. Se a equação oferece x=2,5 pessoas, não se pode arredondar automaticamente para três e afirmar que a igualdade continua verdadeira. Em equações fracionárias, denominadores não podem ser zero, mesmo que um cancelamento algébrico posterior esconda a restrição. Em inequações, teste um ponto interno e verifique se o extremo pertence ao conjunto-solução.",
    "example": "Um lote de cadernos é dividido igualmente em 4 turmas, e cada turma recebe x+2; há 40 cadernos. 4(x+2)=40 → x=8. Confira: 4×10=40; x=8 é inteiro não negativo.",
    "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
    "summary": "Uma conta correta deve também produzir solução que respeite unidade, restrições e contexto.",
    "reviewQuestion": "Uma equação fornece x=−3 para a quantidade de mesas compradas. Como interpretar?",
    "reviewAnswer": "Uma compra não pode ter −3 mesas; a equação ou as premissas não admitem solução válida nesse contexto."
  },
  "MAT-14-001": {
    "objective": "Transformar duas relações entre quantidades em um sistema linear com duas incógnitas.",
    "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
    "explanation": "Um problema de duas quantidades desconhecidas costuma oferecer duas informações independentes. Se foram comprados cinco itens entre cadernos e canetas, chame c a quantidade de cadernos e p a de canetas: c+p=5. Se cada caderno custa oito reais e cada caneta dois reais, e o total foi 22 reais, a segunda relação é 8c+2p=22. Resolver o sistema significa encontrar um par que cumpra as duas equações, e não uma resposta separada para cada uma. Por isso, os resultados devem ser substituídos nas duas condições. Para problemas de contagem, as incógnitas devem ser inteiras não negativas; para misturas, podem ser volumes contínuos não negativos. A escolha das unidades faz parte da modelagem.",
    "example": "Cinco objetos custam R$ 22: c+p=5 e 8c+2p=22. De p=5−c, substitua: 8c+2(5−c)=22 → 6c=12 → c=2 e p=3.",
    "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
    "summary": "Defina x e y; monte duas equações independentes, resolva e confira o par em ambas.",
    "reviewQuestion": "Quatro ingressos, entre inteiros e meias, custam R$ 70; inteiro R$ 20, meia R$ 15. Monte o sistema.",
    "reviewAnswer": "Se i e m são quantidades: i+m=4 e 20i+15m=70."
  },
  "MAT-14-002": {
    "objective": "Resolver sistemas 2 × 2 isolando uma incógnita e substituindo na outra equação.",
    "concept": "Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
    "explanation": "Escolha a equação em que uma incógnita tem coeficiente um ou menos um para simplificar as contas. Considere x+y=11 e x−y=3. Da primeira equação, x=11−y. Substitua na segunda: (11−y)−y=3 → 11−2y=3 → −2y=−8 → y=4. Retorne a x=11−y para obter x=7. Se houver parênteses, faça a distributiva com atenção, sobretudo ao substituir uma expressão negativa. A etapa de substituição não transforma a primeira igualdade em informação descartável: após encontrar o par, confira ambas. O método funciona também para sistemas com coeficientes fracionários, embora possa ser mais conveniente usar eliminação.",
    "example": "Resolva 2x+y=16 e y=x+1. Substitua: 2x+(x+1)=16 → 3x=15 → x=5, y=6; conferência: 2×5+6=16.",
    "examTip": "Escolha para isolar a variável cujo coeficiente é ±1; isso reduz frações e erros.",
    "summary": "Isole uma incógnita, substitua na outra equação, encontre uma e volte para determinar a segunda.",
    "reviewQuestion": "Qual par (x,y) resolve x+y=9 e y=2x?",
    "reviewAnswer": "Substituindo y=2x, vem 3x=9, logo x=3 e y=6."
  },
  "MAT-14-003": {
    "objective": "Resolver sistemas 2 × 2 combinando equações para eliminar uma incógnita.",
    "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
    "explanation": "No sistema x+y=13 e x−y=5, os coeficientes de y são opostos; somando membro a membro, obtemos 2x=18 e x=9. Substituindo, y=4. Se os coeficientes não são opostos, multiplique uma ou ambas as equações por fatores não nulos. Por exemplo, em 2x+3y=13 e x+y=5, multiplique a segunda por −2: −2x−2y=−10; somando à primeira, y=3 e depois x=2. Não some apenas os lados esquerdos deixando de somar os direitos; a equivalência depende da operação completa. Ao escolher os multiplicadores, procure o MMC dos módulos dos coeficientes e cuide dos sinais. Esse método pode ser mais eficiente que substituição quando ambos os coeficientes são grandes.",
    "example": "Resolva 3x+2y=18 e x+y=7. Multiplique a segunda por −2: −2x−2y=−14; some, x=4. Logo y=3.",
    "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
    "summary": "Ajuste coeficientes, some equações completas, encontre uma incógnita e substitua para obter a outra.",
    "reviewQuestion": "Resolva x+2y=11 e x−2y=3 por adição.",
    "reviewAnswer": "Somando, 2x=14 → x=7; substituindo, 2y=4 → y=2."
  },
  "MAT-14-004": {
    "objective": "Classificar sistemas lineares como possíveis determinados, possíveis indeterminados ou impossíveis.",
    "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
    "explanation": "Duas equações lineares com duas incógnitas representam retas no plano. Quando se cruzam em um ponto, existe solução única, e o sistema é possível determinado (SPD). Se representam a mesma reta, todas as soluções de uma são também soluções da outra: possível indeterminado (SPI). Se são paralelas distintas, não há par que satisfaça ambas: sistema impossível (SI). Compare x+y=4 com 2x+2y=8: a segunda é o dobro da primeira, então SPI. Mas x+y=4 e 2x+2y=10 exigiriam ao mesmo tempo x+y=4 e x+y=5, contradição, portanto SI. Em eliminação, 0=0 indica equações dependentes; 0=k com k não nulo denuncia incompatibilidade. Não conclua uma solução única sem verificar consistência.",
    "example": "Classifique x−y=2 e 2x−2y=4: as duas expressam a mesma reta, logo SPI. Se a segunda fosse 2x−2y=5, seria SI.",
    "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
    "summary": "Uma interseção: SPD. Mesma reta: SPI. Paralelas distintas: SI.",
    "reviewQuestion": "Qual a classificação de x+y=3 e 2x+2y=8?",
    "reviewAnswer": "SI, pois a segunda exige x+y=4, incompatível com x+y=3."
  },
  "MAT-14-005": {
    "objective": "Resolver problemas administrativos de preços, compras e misturas por sistemas lineares.",
    "concept": "Cada compra ou mistura produz uma equação linear do tipo ax+by=c; duas relações independentes podem determinar os valores unitários.",
    "explanation": "Em questões de compras, x e y podem representar preços unitários e os coeficientes representam quantidades adquiridas. Se duas unidades de A e uma de B custam 23 reais, escreva 2x+y=23. Se uma unidade de A e duas de B custam 19 reais, x+2y=19. Resolva, por exemplo, por substituição: y=23−2x; então x+2(23−2x)=19 → −3x=−27 → x=9 e y=5. A resposta precisa reproduzir os dois pagamentos. Para misturas, defina variáveis como volumes, mantendo mesma unidade; se aparecer concentração, a segunda relação soma quantidades da substância, não apenas volumes. Em problemas de contagem, confira se os resultados são inteiros e não negativos. Distinga sistema independente de duas equações apenas proporcionais.",
    "example": "Três blocos A e dois B custam R$ 34; dois A e um B custam R$ 21. Equações 3x+2y=34 e 2x+y=21. Da segunda, y=21−2x; substituindo, 3x+42−4x=34 → x=8, y=5.",
    "examTip": "Organize as duas compras em uma pequena tabela de quantidades; confira o preço final em ambas.",
    "summary": "Dê significado às incógnitas, construa duas equações e valide os preços e quantidades encontrados.",
    "reviewQuestion": "Duas canetas e três lápis custam R$ 13; uma caneta e dois lápis custam R$ 8. Quais os preços?",
    "reviewAnswer": "2c+3l=13 e c+2l=8. Da segunda c=8−2l; substituindo, 16−4l+3l=13 → l=3, c=2."
  }
,
  "MAT-15-001": {
    "objective": "Reconhecer a forma da equação quadrática e resolver corretamente casos incompletos nos reais.",
    "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
    "explanation": "Equações quadráticas surgem em áreas, dimensões e relações que envolvem produtos de incógnitas. Primeiro reduza os termos e escreva ax²+bx+c=0. Se a=0, a expressão não é do segundo grau. Em ax²+c=0, isole x² e analise o sinal do resultado: x²=k possui duas soluções reais se k>0, uma se k=0 e nenhuma se k<0. Em ax²+bx=0, coloque x em evidência: x(ax+b)=0 e aplique o produto nulo. Não descarte a raiz x=0. Já nas equações completas, com b e c diferentes de zero, podem ser úteis fatoração ou fórmula quadrática. Todas as soluções devem ser verificadas no enunciado original, sobretudo quando representam medidas, para as quais o domínio pode exigir valores positivos.",
    "example": "Em 2x²−18=0, divida por 2: x²−9=0. Portanto x=3 ou x=−3; ambas satisfazem a equação, pois 2×9−18=0.",
    "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
    "summary": "Coloque a equação em ax²+bx+c=0, verifique a≠0 e trate separadamente casos incompletos e restrições reais.",
    "reviewQuestion": "Resolva x²−5x=0 sem dividir a equação inteira por x.",
    "reviewAnswer": "Fatorando: x(x−5)=0. As soluções são x=0 e x=5; dividir por x faria perder a primeira."
  },
  "MAT-15-002": {
    "objective": "Relacionar fatoração, produto nulo e discriminante à quantidade de raízes reais.",
    "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
    "explanation": "Para fatorar x²−5x+6, procure dois números cuja soma seja −5 e cujo produto seja 6: −2 e −3. Assim, (x−2)(x−3)=0 implica x=2 ou x=3. Essa técnica é especialmente prática para coeficiente de x² igual a um e fatores inteiros. Caso a fatoração não seja evidente, calcule Δ=b²−4ac. O sinal de Δ determina a quantidade de raízes reais sem exigir cálculo delas: positivo significa duas distintas, nulo significa uma repetida, negativo significa nenhuma real. Atenção: Δ usa b ao quadrado, mesmo quando b é negativo, e a multiplicação 4ac conserva o sinal de a e c. O discriminante não informa sozinho se as raízes são positivas, negativas ou inteiras. Quando fatorar, expanda os fatores para conferir se reconstrói o polinômio original.",
    "example": "Em x²−7x+12=0, fatorando (x−3)(x−4)=0, as raízes são 3 e 4. Δ=(−7)²−4×1×12=1.",
    "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
    "summary": "Fatore quando possível; use Δ para classificar as raízes reais e confira a expansão.",
    "reviewQuestion": "Qual a classificação das raízes de x²+2x+1=0?",
    "reviewAnswer": "Δ=4−4=0: uma raiz real dupla, x=−1, e x²+2x+1=(x+1)²."
  },
  "MAT-15-003": {
    "objective": "Aplicar a fórmula quadrática identificando coeficientes e verificando as raízes obtidas.",
    "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
    "explanation": "Antes de aplicar a fórmula, reduza a equação para a forma padrão e registre a, b e c com seus sinais. Por exemplo, em 2x²−3x−2=0, a=2, b=−3, c=−2. Portanto Δ=(−3)²−4×2×(−2)=25 e as raízes são (3±5)/4, isto é, 2 e −1/2. O denominador da fórmula é 2a para os dois ramos, não apenas para a raiz quadrada. Não se deve esquecer o sinal “menos b”: se b é negativo, −b é positivo. Se Δ<0, não existem raízes reais. Depois de encontrar as soluções, substitua cada uma no polinômio original. Em questões contextualizadas, selecione as que fazem sentido para o domínio, como comprimentos positivos ou quantidades inteiras.",
    "example": "Resolva 2x²−3x−2=0: Δ=25, x=(3±5)/4, logo x=2 ou x=−1/2. Para x=2: 8−6−2=0; para x=−1/2: 1/2+3/2−2=0.",
    "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
    "summary": "Identifique sinais, calcule Δ, aplique ambos os ramos da fórmula e confirme as raízes.",
    "reviewQuestion": "Resolva x²−6x+8=0 pela fórmula.",
    "reviewAnswer": "Δ=36−32=4; x=(6±2)/2, então x=2 ou x=4."
  },
  "MAT-15-004": {
    "objective": "Usar soma e produto das raízes para interpretar e reconstruir equações quadráticas.",
    "concept": "Em ax²+bx+c=0, a≠0, a soma das raízes é −b/a e o produto é c/a, contando multiplicidades.",
    "explanation": "As relações entre raízes e coeficientes resultam de expandir a(x−r₁)(x−r₂)=ax²−a(r₁+r₂)x+ar₁r₂. Comparando os coeficientes, descobrimos r₁+r₂=−b/a e r₁r₂=c/a. Essa técnica permite descobrir soma ou produto sem calcular individualmente as raízes. Para x²−9x+20=0, a soma é 9 e o produto é 20, sugerindo raízes 4 e 5. Para coeficiente a diferente de um, não esqueça a divisão por a. A soma não é b/a: existe o sinal negativo. Se o discriminante for negativo, as fórmulas de Viète continuam sendo relações algébricas entre raízes complexas, mas não autorizam afirmar duas raízes reais. Em concurso de nível médio, geralmente usamos casos reais ou fatoráveis.",
    "example": "Em 3x²−12x+9=0, soma=12/3=4 e produto=9/3=3. De fato, a equação equivale a 3(x−1)(x−3)=0, raízes 1 e 3.",
    "examTip": "Em “qual a soma das raízes?”, não é preciso gastar tempo com a fórmula quadrática se a equação já está na forma padrão.",
    "summary": "Soma=−b/a, produto=c/a. Confira se a equação foi reduzida a zero antes da comparação.",
    "reviewQuestion": "Quais são a soma e o produto das raízes de x²+4x−12=0?",
    "reviewAnswer": "Soma=−4; produto=−12. As raízes 2 e −6 confirmam as relações."
  },
  "MAT-15-005": {
    "objective": "Aplicar o vértice da parábola a problemas de área e otimização simples.",
    "concept": "Para f(x)=ax²+bx+c, a≠0, o vértice tem xᵥ=−b/(2a), yᵥ=f(xᵥ); se a<0 há máximo, se a>0 há mínimo.",
    "explanation": "Problemas de otimização podem gerar uma função quadrática a partir de dimensões. Se os lados de um retângulo somam 12, chame-os x e 12−x. A área é A(x)=x(12−x)=−x²+12x. Como a=−1 é negativo, o gráfico abre para baixo e há um máximo no vértice. xᵥ=−12/(2×(−1))=6; a área máxima é 36, com lados 6 e 6. O domínio físico exige 0<x<12, pois lados não podem ser negativos nem nulos se houver retângulo de área positiva. A ordenada do vértice também pode ser obtida por −Δ/(4a). Para função com a>0, o vértice dá mínimo. Em enunciados de receita, lucro ou área, a resposta pode pedir a variável que otimiza ou o valor máximo, e esses são números diferentes.",
    "example": "Uma receita hipotética é R(x)=−2x²+40x. O máximo ocorre em x=−40/(−4)=10; receita máxima R(10)=200 unidades monetárias.",
    "examTip": "Identifique se a questão pede o x do vértice ou o valor f(x) no vértice; confundir os dois é erro frequente.",
    "summary": "O sinal de a determina máximo ou mínimo. Calcule xᵥ=−b/(2a), depois avalie f(xᵥ) e confira o domínio.",
    "reviewQuestion": "Qual o valor mínimo de f(x)=x²−8x+20?",
    "reviewAnswer": "O vértice ocorre em x=4; f(4)=16−32+20=4, mínimo porque a=1>0."
  },
  "MAT-16-001": {
    "objective": "Identificar função, domínio, contradomínio e conjunto imagem em relações e tabelas.",
    "concept": "Função é uma correspondência que atribui a cada entrada do domínio exatamente uma saída no contradomínio; a imagem reúne as saídas efetivas.",
    "explanation": "Para decidir se uma relação é função, olhe para cada entrada x: ela deve estar associada a exatamente um valor y. Entradas distintas podem ter a mesma saída, como f(−1)=1 e f(1)=1 em f(x)=x². Mas a relação {(1,2),(1,3)} não define função de domínio {1}, pois x=1 tem duas saídas diferentes. Domínio é o conjunto de entradas permitidas; contradomínio é o conjunto escolhido para os valores possíveis; imagem é formada somente pelos resultados que realmente aparecem. Em problemas reais, o domínio pode estar restrito a inteiros não negativos, como número de atendimentos. Gráficos de funções podem ser reconhecidos pelo teste da reta vertical: nenhuma vertical pode encontrar o gráfico em dois pontos distintos.",
    "example": "Se D={−1,0,2} e f(x)=x²+1, as saídas são f(−1)=2, f(0)=1, f(2)=5; a imagem é {1,2,5}.",
    "examTip": "Não confunda a imagem com todo o contradomínio; a função pode não atingir certos valores dele.",
    "summary": "Uma entrada possui uma só saída; imagem é o conjunto dos valores efetivamente assumidos.",
    "reviewQuestion": "A relação {(0,2),(1,2),(2,5)} define uma função? Qual sua imagem?",
    "reviewAnswer": "Sim, cada entrada tem exatamente uma saída; a imagem é {2,5}."
  },
  "MAT-16-002": {
    "objective": "Interpretar coeficiente angular, termo constante, zero e monotonicidade de funções afins.",
    "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
    "explanation": "Uma função afim representa uma relação de taxa constante. Em f(x)=3x+4, cada aumento de uma unidade na entrada eleva a saída em três: o coeficiente angular a=3 é positivo, e a reta cresce. O termo b=4 informa o ponto em que a reta encontra o eixo vertical. O zero da função é o valor x que torna f(x)=0; quando a≠0, x=−b/a. Em f(x)=−2x+6, a reta decresce e cruza o eixo horizontal em x=3. Se a=0, a função é constante e não há inclinação positiva nem negativa; caso b=0, todos os x são zeros, caso b≠0, nenhum é zero. No contexto de tarifas, b costuma representar custo fixo e a representa custo por unidade, mas é importante considerar as unidades.",
    "example": "Uma gráfica cobra R$ 15 fixos e R$ 2 por folha: C(x)=2x+15. A taxa de variação é R$ 2/folha e C(0)=15.",
    "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
    "summary": "Coeficiente a dá variação por unidade; b dá intercepto vertical; zero resolve f(x)=0.",
    "reviewQuestion": "A função g(x)=5−x é crescente ou decrescente? Em que x seu valor é zero?",
    "reviewAnswer": "É decrescente porque a=−1; 5−x=0 implica x=5."
  },
  "MAT-16-003": {
    "objective": "Extrair inclinação, interceptos e tendências de gráficos e de dois pontos distintos.",
    "concept": "Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁.",
    "explanation": "Ao comparar duas observações (x₁,y₁) e (x₂,y₂) de uma relação afim, a razão entre a variação da saída e a variação da entrada é constante. Por exemplo, de (1,3) até (4,9), Δy=6 e Δx=3; a taxa é 2 por unidade de x. Com isso, escreva y=2x+b e substitua um ponto para obter b=1. O zero ocorre quando y=0, isto é, 2x+1=0 e x=−1/2. O intercepto vertical ocorre em x=0. Não é correto calcular Δx/Δy como se fosse a inclinação. Se x₂=x₁ para dois valores y distintos, trata-se de linha vertical, que não é gráfico de função y=f(x). Gráficos de concursos podem usar escalas diferentes nos eixos; sempre leia as unidades antes de interpretar a taxa.",
    "example": "A reta pelos pontos (2,8) e (5,2) tem taxa (2−8)/(5−2)=−2. Como 8=−2×2+b, obtemos b=12; logo f(x)=−2x+12.",
    "examTip": "Duas alturas visuais semelhantes no gráfico não dispensam ler a escala numérica dos eixos.",
    "summary": "A variação por unidade é Δy/Δx; para descobrir b, substitua um ponto em y=ax+b.",
    "reviewQuestion": "Qual a função afim que passa por (0,−3) e (2,1)?",
    "reviewAnswer": "a=(1−(−3))/2=2 e b=−3; portanto f(x)=2x−3."
  },
  "MAT-16-004": {
    "objective": "Reconhecer concavidade, vértice, interceptos e simetria de parábolas.",
    "concept": "O gráfico de f(x)=ax²+bx+c, a≠0, é uma parábola; o sinal de a define a concavidade, e o eixo de simetria é x=−b/(2a).",
    "explanation": "Para esboçar uma parábola, identifique a, b e c. Se a>0, a concavidade é voltada para cima e o vértice é um ponto de mínimo; se a<0, há máximo. O ponto onde o gráfico cruza o eixo vertical é (0,c). As interseções com o eixo horizontal são raízes reais de ax²+bx+c=0: duas se Δ>0, uma tangência se Δ=0 e nenhuma se Δ<0. O eixo vertical de simetria passa por xᵥ=−b/(2a); pontos equidistantes desse eixo possuem a mesma ordenada. Em f(x)=x²−4x+3, o vértice está em (2,−1), os zeros são 1 e 3 e o intercepto vertical é 3. O esboço qualitativo pode ser feito sem gráfico eletrônico, desde que os pontos e a concavidade sejam determinados corretamente.",
    "example": "Para g(x)=−x²+6x−5, a<0, zeros 1 e 5, vértice em x=3 e g(3)=4. A parábola abre para baixo e tem máximo 4.",
    "examTip": "Não confunda o ponto (0,c), no eixo vertical, com os zeros da função, que ficam no eixo horizontal.",
    "summary": "Concavidade segue o sinal de a; eixo é xᵥ; vértice dá extremo; zeros resolvem f(x)=0.",
    "reviewQuestion": "Em h(x)=x²−6x+8, qual é o vértice?",
    "reviewAnswer": "xᵥ=6/2=3 e h(3)=9−18+8=−1; vértice V=(3,−1)."
  },
  "MAT-16-005": {
    "objective": "Inferir modelos afins simples a partir de tabelas e interpretar valores no contexto.",
    "concept": "Uma tabela pode sugerir relação afim quando as diferenças de saída são proporcionais às diferenças de entrada.",
    "explanation": "Em uma tabela de preços, despesas ou produção, associe cada entrada x a sua saída y e confira se a variação por unidade é constante. Se C(0)=20, C(2)=30 e C(4)=40, a taxa é (30−20)/(2−0)=5; portanto C(x)=5x+20, supondo que a relação é afim no intervalo relevante. Para sete itens, C(7)=55. O valor C(0)=20 representa custo fixo nesse modelo. Observe que apenas três observações não provam uma lei universal: interpolar ou extrapolar exige a hipótese de que o padrão continua válido. Em um modelo quadrático, diferenças de primeira ordem podem variar e as diferenças de segunda ordem, para incrementos uniformes, podem ser constantes. Também respeite o domínio: quantidade de bilhetes é inteira não negativa, enquanto temperatura pode ser contínua.",
    "example": "Um serviço custa R$ 12 fixos e R$ 3 por hora. A tabela h=0,1,2 e C=12,15,18 é compatível com C(h)=12+3h; para h=5, C=27.",
    "examTip": "A expressão “se o padrão continuar” importa: valores extrapolados não são observações da tabela.",
    "summary": "Leia os pares, calcule Δy/Δx, encontre o valor inicial e verifique se a hipótese é coerente.",
    "reviewQuestion": "Uma tabela apresenta (x,y)=(1,8),(3,14),(5,20). Encontre a regra afim.",
    "reviewAnswer": "A taxa é (14−8)/(3−1)=3. Como 8=3×1+b, b=5; logo f(x)=3x+5."
  }
,
  "MAT-17-001": {
    "objective": "Identificar padrões em sequências, separar hipótese de regra demonstrada e calcular termos posteriores.",
    "concept": "Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores).",
    "explanation": "Para reconhecer uma sequência, compare as diferenças entre termos vizinhos, as razões quando não há zeros, a alternância de sinais e possíveis ciclos. Em 4, 7, 10, 13, as diferenças são 3, sugerindo progressão aritmética. Já em 2, 4, 8, 16, as razões são 2, sugerindo progressão geométrica. Também existem sequências alternadas, como 1, 4, 2, 5, 3, 6, nas quais se observam duas subsequências intercaladas. Antes de extrapolar, procure instruções que garantam o padrão: quatro termos isolados admitem inúmeras fórmulas distintas com as mesmas observações iniciais. A posição é relevante: a₁ indica primeiro termo, a₀ somente quando o índice inicial for definido. Problemas de concurso costumam exigir identificar o tipo de regularidade e calcular uma posição, não apenas descobrir o próximo número.",
    "example": "No padrão de números ímpares 1, 3, 5, 7, ..., o termo na posição n é aₙ=2n−1. Assim, a₆=11. Em 5, 10, 20, 40, o próximo termo é 80, sob a regra de multiplicar por 2.",
    "examTip": "Teste diferenças, razões e alternâncias; não confunda o número da posição com o valor do termo.",
    "summary": "Busque a regularidade, identifique a posição inicial e enuncie a hipótese utilizada.",
    "reviewQuestion": "Supondo o padrão de somar 4 em 3, 7, 11, 15, ..., qual é o oitavo termo?",
    "reviewAnswer": "a₈=3+7×4=31: entre o primeiro e o oitavo há sete aumentos."
  },
  "MAT-17-002": {
    "objective": "Aplicar a razão e o termo geral de PA para calcular termos e recuperar dados ausentes.",
    "concept": "Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
    "explanation": "Em uma PA, cada passo acrescenta a mesma razão r. Para encontrar um termo sem listar todos, use aₙ=a₁+(n−1)r. O fator n−1 conta os saltos entre a posição 1 e a posição n. Razão positiva indica crescimento, negativa indica decréscimo e nula indica termos constantes. Se dois termos forem conhecidos, calcule r=(a_q−a_p)/(q−p), com q≠p. A fórmula também permite descobrir o índice de um termo, mas nesse caso verifique se n resulta em inteiro positivo. Por exemplo, numa PA de primeiro termo 5 e razão 3, o termo 32 aparece na posição 10, pois 5+(n−1)3=32 implica n=10. Distinga a diferença entre valores consecutivos da razão entre eles: esta segunda caracteriza PG, não PA.",
    "example": "Uma PA tem a₁=20 e r=−2. Seu sexto termo é a₆=20+5(−2)=10; a progressão é decrescente: 20,18,16,14,12,10.",
    "examTip": "Em aₙ=a₁+(n−1)r, esquecer o −1 desloca o resultado por uma razão inteira.",
    "summary": "PA possui diferenças constantes; termo geral: primeiro termo mais (n−1) vezes a razão.",
    "reviewQuestion": "Se a₄=14 e a₉=34 numa PA, qual é a razão?",
    "reviewAnswer": "Há cinco intervalos entre as posições 4 e 9; r=(34−14)/(9−4)=20/5=4."
  },
  "MAT-17-003": {
    "objective": "Calcular somas finitas de PA por pareamento e aplicar a fórmula em problemas.",
    "concept": "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2.",
    "explanation": "A fórmula da soma de uma PA decorre do pareamento: o primeiro e o último somam a₁+aₙ; o segundo e o penúltimo somam o mesmo valor. A média dos termos é (a₁+aₙ)/2, multiplicada pelo número n de termos. Antes de somar, descubra quantos termos entram no intervalo. Exemplo: na lista 5, 8, 11, ..., 32, a diferença é 3. Resolvendo 32=5+(n−1)3, obtemos n=10; portanto S=10(5+32)/2=185. A fórmula vale também para razões negativas e zero. Em problemas de assentos por fila, economia semanal ou tarefas acumuladas, identifique corretamente se a pergunta pede a quantidade na última etapa (aₙ) ou o total de todas as etapas (Sₙ). Quando o enunciado partir de a₀, reindexe a sequência antes de aplicar a fórmula tradicional.",
    "example": "Somar 3+6+9+12+15: a₁=3, a₅=15 e n=5; S₅=5(3+15)/2=45. Conferência direta: 3+6+9+12+15=45.",
    "examTip": "Nunca use n sem contar quantas parcelas existem; aₙ e Sₙ representam coisas diferentes.",
    "summary": "Para uma PA, some primeiro e último termo, multiplique pelo número de termos e divida por dois.",
    "reviewQuestion": "Calcule a soma dos 12 primeiros múltiplos positivos de 4.",
    "reviewAnswer": "PA: a₁=4, a₁₂=48. Soma=12(4+48)/2=312."
  },
  "MAT-17-004": {
    "objective": "Identificar progressões geométricas, calcular termos por potências e analisar sinais de razões.",
    "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
    "explanation": "Em uma PG de razão q, o fator multiplicativo é constante: 2, 6, 18, 54, ... tem q=3 e fórmula aₙ=2×3^(n−1). A razão pode ser fracionária, como 1/2 em 80, 40, 20, 10, ou negativa, como −2 em 3, −6, 12, −24. Com q<0, os sinais alternam quando o primeiro termo não é zero. Para achar q, divida um termo não nulo pelo anterior; para achar aₙ, eleve q à potência n−1 antes de multiplicar pelo primeiro termo. O índice inicial importa: do primeiro até o quinto termo há quatro multiplicações. Em problemas de crescimento percentual periódico, a razão multiplicativa é 1+i para aumento de taxa i por período, ou 1−d para desconto d por período; isso diferencia crescimento composto de acréscimos fixos. Não aplique fórmula de soma quando a pergunta pedir apenas um termo.",
    "example": "PG com a₁=64 e q=1/2: a₄=64(1/2)³=8; os termos são 64, 32, 16, 8.",
    "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
    "summary": "PG: aₙ=a₁×q^(n−1), respeitando sinais, parênteses e a posição do termo.",
    "reviewQuestion": "Numa PG de primeiro termo 5 e razão −2, determine o quarto termo.",
    "reviewAnswer": "O expoente é três: a₄=5×(−2)³=5×(−8)=−40."
  },
  "MAT-17-005": {
    "objective": "Resolver somas finitas de PG e escolher adequadamente entre modelo aritmético e geométrico.",
    "concept": "Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁.",
    "explanation": "A soma de PG aparece quando uma quantidade é multiplicada sucessivamente por fator constante. Para somar 2+6+18+54, note a₁=2, q=3 e n=4: S₄=2(3⁴−1)/(3−1)=2(81−1)/2=80. Uma forma equivalente é a₁(1−qⁿ)/(1−q), desde que q≠1. Quando q=1, todos os termos são iguais, logo a soma é n vezes o primeiro termo. Se 0<q<1, as parcelas diminuem e a soma finita permanece calculável pela mesma fórmula. Em situações financeiras, ciclos de reprodução ou tarefas repetidas, confira se o valor muda por diferença fixa (PA) ou por fator multiplicativo (PG). Para uma PA que inicia em 10 e cresce 4 por semana, os valores são 10, 14, 18; para uma PG que duplica, 10, 20, 40. Evite usar soma infinita sem indicação explícita; o conteúdo do módulo é soma finita aplicada.",
    "example": "Uma PG 5, 10, 20, 40, 80 soma S₅=5(2⁵−1)/(2−1)=5×31=155. Por soma direta: 5+10+20+40+80=155.",
    "examTip": "Distinguir o valor do último período do valor acumulado e conferir a condição q≠1.",
    "summary": "Determine primeiro a razão e a quantidade de termos; aplique a soma adequada à PA ou à PG.",
    "reviewQuestion": "Em uma PG de primeiro termo 3, razão 2 e cinco termos, qual é a soma?",
    "reviewAnswer": "São cinco parcelas; S₅=3(2⁵−1)/(2−1)=3×31=93."
  },
  "MAT-18-001": {
    "objective": "Interpretar prefixos do SI e converter medidas métricas sem confundir fatores de escala.",
    "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
    "explanation": "Uma conversão deve preservar a grandeza física: 1 km corresponde a 1000 m, 1 cm a 0,01 m e 1 mm a 0,001 m. Para converter de unidade maior para menor, multiplique pela potência de dez apropriada; no sentido inverso, divida. Assim, 0,75 km=750 m e 3.400 mm=3,4 m. Prefixos também aparecem em gramas e litros, mas as unidades de base do SI são próprias de cada dimensão: por exemplo, quilograma é a unidade básica de massa do SI, enquanto grama é unidade derivada decimal. Em exercícios, leia cuidadosamente a unidade de chegada e a posição da vírgula. Um quilômetro não equivale a cem metros, e um centímetro equivale a dez milímetros, não a cem. Um prefixo sozinho não diz se a medida é de área ou de volume; nessas grandezas, o fator precisa ser elevado ao quadrado ou ao cubo.",
    "example": "0,042 km=42 m, pois 0,042×1000=42. E 680 cm=6,8 m, pois 680÷100=6,8.",
    "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
    "summary": "Converta pelo fator de potência de dez e confira se o resultado cresce ao usar unidade menor.",
    "reviewQuestion": "Converta 3.600 milímetros para metros e centímetros.",
    "reviewAnswer": "Como 1 m=1000 mm, 3.600 mm=3,6 m; isso também representa 360 cm."
  },
  "MAT-18-002": {
    "objective": "Converter comprimento, massa, capacidade e volume observando o fator associado a cada grandeza.",
    "concept": "1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
    "explanation": "As conversões entre comprimento, massa, capacidade e volume usam fatores diferentes. Para comprimento, 1 m=100 cm e 1 km=1000 m. Para massa, 1 kg=1000 g e 1 tonelada métrica=1000 kg. Para capacidade, 1 L=1000 mL. O litro é medida de capacidade, relacionada diretamente ao volume: 1 L=1 dm³=1000 cm³ e 1 m³=1000 L. Assim, um recipiente de 2.500 cm³ comporta 2,5 L. Se o volume de um bloco retangular tiver dimensões em metros, calcule produto comprimento×largura×altura para obter m³, e só então converta para litros, se solicitado. Não multiplique por mil duas vezes. Também não se convertem diretamente unidades de massa em litros sem informação adicional sobre densidade: 1 kg é massa, 1 L é capacidade.",
    "example": "Uma caixa de 0,5 m×0,4 m×0,3 m tem volume 0,06 m³. Em litros, 0,06×1000=60 L.",
    "examTip": "Não transforme quilograma em litro sem densidade; massa e capacidade são grandezas distintas.",
    "summary": "Identifique a dimensão, calcule quando necessário e só depois converta para a unidade pedida.",
    "reviewQuestion": "Quantos mililitros cabem em um recipiente de 3,2 L?",
    "reviewAnswer": "Como 1 litro contém 1.000 mililitros, 3,2×1000=3200 mL."
  },
  "MAT-18-003": {
    "objective": "Converter unidades de tempo e calcular durações com horários e intervalos.",
    "concept": "1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
    "explanation": "Unidades de tempo diferem das conversões métricas decimais: uma hora possui 60 minutos, não 100. Para converter 1 h 45 min em minutos, faça 60+45=105; em horas decimais, 105/60=1,75 h. Para converter 2,5 h em horas e minutos, a parte decimal 0,5 h corresponde a 30 min, não 50 min. Em questões com horário de início e término, considere passagem de hora e, se necessário, da meia-noite. Por exemplo, de 22h40 até 00h15 do dia seguinte decorrem 1 h 35 min, ou 95 minutos. Para somar durações, transforme todas as parcelas em minutos e retorne à notação solicitada. Se houver pausas, diferencie o tempo decorrido total do tempo de atividade efetiva. A notação 2:30 (horas:minutos) não significa 2,30 horas decimais.",
    "example": "3 h 12 min são 3×60+12=192 min. Como horas decimais, são 192/60=3,2 h.",
    "examTip": "Nunca transforme 45 minutos em 0,45 h: 45 min=0,75 h.",
    "summary": "Converta horas em minutos por ×60, minutos em horas por ÷60, e observe mudanças de dia.",
    "reviewQuestion": "Um atendimento começa às 14h25 e termina às 16h10. Qual é a duração?",
    "reviewAnswer": "Das 14h25 às 15h25 decorre 1 hora; até 16h10 mais 45 min. Total: 1 h 45 min."
  },
  "MAT-18-004": {
    "objective": "Converter unidades de área e aplicar a conversão ao cálculo de superfícies.",
    "concept": "Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
    "explanation": "Área mede superfície e envolve duas dimensões. Quando uma unidade linear muda por um fator 100, a unidade de área muda por 100²=10.000. Portanto 3 m² equivalem a 30.000 cm²; para voltar a metros quadrados, divida por 10.000. Também 1 ha corresponde a 10.000 m², útil para terrenos e mapas. Calcule perímetro em unidades lineares e área em unidades quadradas: um retângulo de 4 m por 3 m tem perímetro 14 m e área 12 m², grandezas que não se confundem. Se os lados estiverem em unidades diferentes, converta-os para a mesma unidade antes de multiplicar. Em escalas de planta, dobrar a dimensão linear quadruplica a área, não a duplica. Unidades de volume exigem ainda outro fator, cúbico, que não deve ser aplicado a áreas.",
    "example": "Uma sala de 2,5 m por 4 m possui 10 m², equivalentes a 100.000 cm². Em sentido inverso, 50.000 cm²=5 m².",
    "examTip": "Na troca de m² por cm² use 10.000, não 100; área não é comprimento.",
    "summary": "Converta comprimentos à mesma unidade, calcule a área e use fatores elevados ao quadrado.",
    "reviewQuestion": "Converta 2,4 m² em centímetros quadrados.",
    "reviewAnswer": "O fator de área é 10.000; portanto 2,4×10.000=24.000 cm²."
  },
  "MAT-18-005": {
    "objective": "Calcular e converter velocidades médias e interpretar unidades compostas em situações cotidianas.",
    "concept": "Velocidade média escalar=distância percorrida/tempo gasto; 1 m/s=3,6 km/h.",
    "explanation": "Grandezas compostas combinam unidades, como km/h, m/s ou R$/kg. Para velocidade média, divida a distância total percorrida pelo tempo total, sem calcular a média aritmética simples de velocidades em trechos de durações diferentes. Por exemplo, 60 km percorridos em 1 hora, seguidos de 30 km em meia hora, totalizam 90 km em 1,5 h e resultam em 60 km/h. Ao converter km/h para m/s, multiplique por 1000/3600, isto é, divida por 3,6; no sentido inverso, multiplique por 3,6. Se a questão informa intervalos em minutos, transforme-os em horas antes de obter km/h. Em problemas de produtividade, o raciocínio de grandeza composta é análogo: 120 unidades em 4 h significam taxa média de 30 unidades/h. Não confunda velocidade média escalar com média das velocidades máximas e mínimas registradas no trajeto.",
    "example": "Um ciclista percorre 18 km em 45 min: 45 min=0,75 h, v=18/0,75=24 km/h, ou 24÷3,6≈6,67 m/s.",
    "examTip": "Velocidade média usa distância e tempo totais; tempos de trechos precisam ser somados.",
    "summary": "Converta distância e tempo antes de dividir; km/h ÷3,6 vira m/s.",
    "reviewQuestion": "Um ônibus percorre 150 km em 2 h 30 min. Qual a velocidade média?",
    "reviewAnswer": "2 h 30 min=2,5 h; v=150/2,5=60 km/h."
  }
,
  "MAT-19-001": {
    "objective": "Identificar ângulos opostos pelo vértice, complementares, suplementares e relações entre paralelas.",
    "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
    "explanation": "Um ângulo mede a abertura entre semirretas de mesma origem e costuma ser expresso em graus. Na interseção de retas, ângulos opostos pelo vértice são iguais; ângulos adjacentes sobre uma mesma linha reta somam 180°. Se retas paralelas são cortadas por uma transversal, ângulos correspondentes e alternos internos são congruentes, enquanto colaterais internos somam 180°. Essa propriedade depende do paralelismo: retas quaisquer não garantem tais igualdades. Para descobrir um ângulo desconhecido, identifique claramente a posição indicada no enunciado antes de calcular. Por exemplo, se um ângulo agudo mede 65°, seu adjacente suplementar mede 115°, e o oposto pelo vértice mede 65°. Em questões sem figura, o texto deve dizer a relação geométrica, não exigir uma imagem inexistente.",
    "example": "Duas paralelas são cortadas por transversal; um ângulo interno de um lado mede 72°. O alterno interno mede 72°; o colateral interno do mesmo lado mede 108°, pois 180−72=108.",
    "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
    "summary": "Complementares: 90°. Suplementares: 180°. Opostos pelo vértice: iguais. Paralelas: correspondentes e alternos internos iguais.",
    "reviewQuestion": "Uma transversal corta duas paralelas. Um ângulo mede 38°. Quanto mede seu colateral interno?",
    "reviewAnswer": "O colateral interno suplementar mede 180°−38°=142°."
  },
  "MAT-19-002": {
    "objective": "Classificar triângulos por lados e ângulos e verificar condições de existência e somas angulares.",
    "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
    "explanation": "Triângulos podem ser equiláteros (três lados iguais), isósceles (pelo menos dois lados iguais) ou escalenos (todos diferentes). Quanto aos ângulos, podem ser acutângulos, retângulos ou obtusângulos. Para existir um triângulo não degenerado com lados positivos a, b e c, o maior lado deve ser estritamente menor que a soma dos outros dois; por isso 4, 5 e 10 não formam triângulo. A soma dos ângulos internos é 180°: se dois medem 48° e 67°, o terceiro mede 65°. Num isósceles, os ângulos opostos aos lados iguais são iguais; num equilátero, todos os ângulos medem 60°. Um ângulo externo formado pelo prolongamento de um lado mede a soma dos dois internos não adjacentes. Diferencie a soma de ângulos da desigualdade triangular: são condições de natureza distinta.",
    "example": "Um triângulo possui lados 5, 5 e 6, e seu ângulo do vértice entre os lados iguais mede 80°. Cada ângulo da base mede (180−80)/2=50°.",
    "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
    "summary": "Triângulos: 180° nos ângulos internos, desigualdade triangular estrita e propriedades dos isósceles/equiláteros.",
    "reviewQuestion": "Um triângulo tem dois ângulos de 42° e 71°. Determine o terceiro e diga se pode ser retângulo.",
    "reviewAnswer": "O terceiro é 180−42−71=67°; nenhum ângulo é 90°, portanto não é retângulo."
  },
  "MAT-19-003": {
    "objective": "Diferenciar congruência de semelhança e usar razão de semelhança para obter comprimentos.",
    "concept": "Triângulos semelhantes têm ângulos correspondentes iguais e lados correspondentes proporcionais; congruentes possuem lados correspondentes iguais.",
    "explanation": "A semelhança preserva ângulos, mas permite que comprimentos sejam ampliados ou reduzidos. Se um triângulo com lados 3,4,5 é semelhante a outro com razão de ampliação 2, os lados são 6,8,10. Um critério de semelhança é AA: igualdade de dois ângulos correspondentes, pois o terceiro fica determinado. Para congruência, todos os lados correspondentes têm o mesmo comprimento, verificável por LLL, LAL (ângulo compreendido) ou ALA. Somente conhecer os três ângulos não fixa escala. Em problemas, liste os vértices correspondentes antes de formar proporções; lado maior corresponde ao lado maior quando os ângulos estão alinhados corretamente. Perímetros escalam pelo fator k; áreas, pelo fator k². Não confunda duplicar comprimento com duplicar área.",
    "example": "Triângulos semelhantes têm lados correspondentes 4 e 10, 6 e x. A razão é 10/4=2,5; logo x=6×2,5=15. A área do maior é 2,5²=6,25 vezes a do menor.",
    "examTip": "Igualdade de ângulos caracteriza semelhança, não igualdade obrigatória de tamanhos.",
    "summary": "Semelhança: mesma forma e razão k; congruência: mesma forma e medidas. Perímetro varia com k e área com k².",
    "reviewQuestion": "Se dois triângulos semelhantes têm razões dos lados de 3 para 5, qual é a razão de suas áreas?",
    "reviewAnswer": "A razão entre áreas é 3²:5²=9:25."
  },
  "MAT-19-004": {
    "objective": "Calcular lados de triângulos retângulos, diagonais e distâncias pelo teorema de Pitágoras.",
    "concept": "Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado.",
    "explanation": "Pitágoras relaciona os comprimentos apenas quando um ângulo mede 90°. Se os catetos valem 9 e 12, a hipotenusa mede √(81+144)=15. Para descobrir um cateto, subtraia quadrados: cateto=√(hipotenusa²−outro cateto²). É comum usar triplas pitagóricas 3-4-5, 5-12-13 e seus múltiplos. Em um retângulo, a diagonal forma triângulo retângulo com comprimento e largura. Exemplo: para lados 8 e 15, diagonal=√(64+225)=17. Não some diretamente 8+15 nem conclua que qualquer triângulo com três lados dados é retângulo. A recíproca permite verificar um triângulo: organize os lados do menor ao maior e compare a soma dos quadrados menores com o quadrado do maior.",
    "example": "Uma rampa sobe 5 m na vertical e avança 12 m na horizontal. Seu comprimento é √(5²+12²)=√169=13 m. A rampa é a hipotenusa.",
    "examTip": "Identifique primeiro o ângulo reto e o maior lado; nunca use Pitágoras indiscriminadamente.",
    "summary": "Hipotenusa ao quadrado = soma dos quadrados dos catetos. Diagonais de retângulos também usam essa relação.",
    "reviewQuestion": "Um retângulo tem lados 9 cm e 12 cm. Qual é a diagonal?",
    "reviewAnswer": "Pelo teorema de Pitágoras, d=√(9²+12²)=√225=15 cm; a diagonal é a hipotenusa."
  },
  "MAT-19-005": {
    "objective": "Resolver problemas de contorno, diagonais e percursos em figuras planas com unidades coerentes.",
    "concept": "Perímetro é a soma das medidas do contorno; diagonal de retângulo liga vértices opostos e vale √(a²+b²).",
    "explanation": "O perímetro representa comprimento, não superfície. Para retângulo com lados a e b, P=2(a+b); para quadrado de lado l, P=4l e a diagonal é l√2. Uma diagonal atravessa o interior da figura e não integra automaticamente o perímetro. Em uma cerca que circunda terreno de 12 m por 7 m, a metragem total é 2(12+7)=38 m; uma abertura para portão só é descontada se o enunciado a mencionar. Em polígonos compostos, é necessário somar apenas os segmentos externos, evitando somar divisórias internas. Se a questão fornecer medidas em centímetros e metros, converta previamente à mesma unidade. Por exemplo, 2 m e 150 cm correspondem a 2 m e 1,5 m, perímetro 7 m. Em trajetos que unem dois vértices opostos de retângulo, a distância em linha reta é a diagonal, calculada por Pitágoras.",
    "example": "Uma placa quadrada tem lado 6 cm. Seu perímetro é 4×6=24 cm; sua diagonal vale 6√2 cm, pois d²=6²+6²=72.",
    "examTip": "Perímetro soma o contorno. Diagonal não é aresta do contorno; para retângulo, usa Pitágoras.",
    "summary": "P retângulo=2(a+b); P quadrado=4l; diagonal do retângulo=√(a²+b²).",
    "reviewQuestion": "Uma placa retangular tem lados 5 m e 12 m. Qual é seu perímetro e sua diagonal?",
    "reviewAnswer": "O perímetro é 2(5+12)=34 m; a diagonal é √(25+144)=13 m."
  },
  "MAT-20-001": {
    "objective": "Classificar quadriláteros e calcular somas angulares de polígonos convexos.",
    "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
    "explanation": "Os polígonos são figuras planas delimitadas por segmentos. Para polígono convexo de n lados, traçando diagonais a partir de um vértice formam-se n−2 triângulos; por isso a soma interna vale (n−2)×180°. Assim, quadriláteros somam 360° e hexágonos somam 720°. Retângulos têm quatro ângulos retos e lados opostos iguais; quadrados são retângulos com os quatro lados iguais; losangos têm quatro lados iguais e não precisam ter ângulos retos. Paralelogramos têm dois pares de lados opostos paralelos. Em concursos, a classificação de trapézio pode variar por convenção inclusiva ou exclusiva; neste módulo, quando necessário, será explicitada a condição \"exatamente um par\" para evitar ambiguidade. Não generalize que todo losango é quadrado ou que todo retângulo é quadrado.",
    "example": "Um hexágono convexo tem soma interna (6−2)×180°=720°. Um quadrilátero com ângulos 70°, 110° e 95° possui quarto ângulo 360−275=85°.",
    "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
    "summary": "Polígono convexo: soma interna (n−2)180°. Quadrado é também retângulo e losango; o contrário nem sempre vale.",
    "reviewQuestion": "Qual é a soma dos ângulos internos de um heptágono convexo?",
    "reviewAnswer": "Um heptágono tem n=7 lados; portanto S=(7−2)×180°=5×180°=900°."
  },
  "MAT-20-002": {
    "objective": "Calcular perímetros e áreas de retângulos, quadrados e triângulos com unidades adequadas.",
    "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
    "explanation": "Área corresponde à medida da superfície, expressa em unidades quadradas; perímetro mede o contorno, em unidades lineares. Retângulo de base 10 m e altura 4 m tem área 40 m² e perímetro 28 m. A área de um triângulo é metade da área do paralelogramo ou do retângulo correspondente de mesma base e altura perpendicular: A=bh/2. A altura não precisa coincidir com um dos lados inclinados; em triângulos obtusângulos pode cair fora da figura. Para triângulo retângulo, os catetos podem funcionar como base e altura. Não confunda o resultado de 2(b+h), que mede perímetro do retângulo, com o produto bh. Sempre converta os comprimentos para uma única unidade antes de calcular e confira se a resposta pede m, m² ou outra grandeza.",
    "example": "Um triângulo retângulo possui catetos 6 cm e 8 cm. Sua área vale 6×8/2=24 cm²; sua hipotenusa mede 10 cm e seu perímetro 6+8+10=24 cm.",
    "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
    "summary": "Área: retângulo bh e triângulo bh/2; perímetro soma os lados; unidades quadradas versus lineares.",
    "reviewQuestion": "Um triângulo tem base 14 cm e altura perpendicular 5 cm. Qual sua área?",
    "reviewAnswer": "A área triangular corresponde à metade do produto base vezes altura: A=14×5/2=35 cm²."
  },
  "MAT-20-003": {
    "objective": "Aplicar as fórmulas de área de paralelogramo, losango e trapézio, distinguindo altura de lado inclinado.",
    "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
    "explanation": "O paralelogramo pode ser recortado e recomposto como retângulo de mesma base e altura perpendicular, de modo que sua área é bh. A medida do lado inclinado não é, em geral, a altura: é necessário usar a distância perpendicular entre bases. Num trapézio com bases paralelas B e b e altura h, a área é a média das bases multiplicada pela altura, A=(B+b)h/2. Por exemplo, bases 10 e 6, altura 3 produzem área 24. Para losango cujas diagonais se cruzam perpendicularmente, A=Dd/2, valendo para qualquer losango. O perímetro de um trapézio exige os quatro lados; conhecer só bases e altura geralmente não basta para calculá-lo. Questões costumam dar uma lateral oblíqua para induzir substituição indevida na fórmula de área. Escreva sempre a fórmula adequada à figura e identifique a altura geométrica.",
    "example": "Um trapézio tem bases de 14 e 8 m e altura de 5 m: A=(14+8)×5/2=55 m². Um losango de diagonais 12 e 6 cm tem A=12×6/2=36 cm².",
    "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
    "summary": "A paralelogramo=bh; A trapézio=(B+b)h/2; A losango=Dd/2.",
    "reviewQuestion": "Um trapézio tem bases 15 e 9 cm e altura 4 cm. Qual sua área?",
    "reviewAnswer": "A área do trapézio é a média das bases vezes a altura: A=(15+9)×4/2=48 cm²."
  },
  "MAT-20-004": {
    "objective": "Calcular comprimento de circunferência, área do círculo e setores proporcionais ao ângulo central.",
    "concept": "C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo.",
    "explanation": "O raio liga centro à circunferência, e o diâmetro mede duas vezes o raio. O comprimento da circunferência é C=2πr e mede unidade linear; a área do círculo é A=πr² e mede unidade quadrada. Se o raio dobra, o comprimento dobra e a área quadruplica. Para setores circulares, a fração da área corresponde à fração do ângulo central em relação a 360°: A_setor=(θ/360)πr². Um semicírculo tem metade da área do círculo, mas seu perímetro não é metade da circunferência: inclui o diâmetro de fechamento, valendo πr+2r. Nos problemas, preserve π nas respostas exatas; quando solicitado valor aproximado, use o valor de π fornecido (3,14 ou outro). Cuidado para não confundir o comprimento do arco com a área do setor, que envolvem dimensões diferentes.",
    "example": "Para raio 6 cm, comprimento C=12π cm e área A=36π cm². Um setor de 90° corresponde a 1/4 do círculo: área 9π cm².",
    "examTip": "Círculo (região) versus circunferência (contorno): unidades, fórmulas e fatores de escala diferentes.",
    "summary": "Circunferência: 2πr; círculo: πr²; setor: (θ/360)πr².",
    "reviewQuestion": "Um setor de 60° pertence a círculo de raio 6 cm. Qual a área exata?",
    "reviewAnswer": "O setor mede 60° de 360°, isto é, 1/6 do círculo: A=(60/360)×36π=6π cm²."
  },
  "MAT-20-005": {
    "objective": "Decompor figuras planas em formas simples, calcular áreas sombreadas e evitar dupla contagem.",
    "concept": "A região composta pode ser calculada pela soma de áreas não sobrepostas ou pela subtração da parte retirada de uma figura maior.",
    "explanation": "Ao resolver área de figura composta, comece delimitando a região pedida. Há dois caminhos: dividir em retângulos, triângulos ou setores sem sobreposição, somando suas áreas; ou partir de uma figura envolvente e subtrair os vazios. Para um pátio retangular 12×9 m com jardim de 4×3 m, área pavimentada=108−12=96 m². Se duas áreas se sobrepõem, a soma simples conta duas vezes a interseção; use A(union)=A1+A2−A(interseção). Em figuras com partes circulares, pode ser necessário manter π como símbolo. Em figuras sombreadas, a localização da sombra deve vir descrita no enunciado caso não exista imagem. Área não é perímetro: retirar uma peça interna altera a área, mas pode manter o contorno externo. Confira unidades, divisões dos lados e regiões realmente excluídas.",
    "example": "De uma placa quadrada de lado 10 cm retira-se um disco circular de raio 2 cm. Área restante=100−4π cm² (aproximadamente 87,44 cm² se π=3,14).",
    "examTip": "Evite somar sobreposições duas vezes. Sem desenho, descreva o recorte e a região restante com clareza.",
    "summary": "Área composta: decompor e somar áreas disjuntas, ou subtrair vazios de área maior; manter unidades ao quadrado.",
    "reviewQuestion": "Um piso de 15×10 m tem uma área interna de 5×4 m sem revestimento. Quantos m² serão revestidos?",
    "reviewAnswer": "Área total=150 m²; exclusão=20 m²; revestimento=130 m²."
  }
,
  "MAT-21-001": {
    "objective": "Reconhecer prismas retos, suas dimensões e calcular volumes a partir da área da base.",
    "concept": "Para um prisma reto, V=A_base×h; para paralelepípedo retângulo, V=comprimento×largura×altura.",
    "explanation": "Um prisma possui duas bases congruentes e paralelas; suas faces laterais são paralelogramos. No prisma reto, arestas laterais são perpendiculares às bases. O volume mede espaço ocupado: calcule primeiro a área da base (em m² ou cm²) e multiplique pela altura perpendicular (em m ou cm) para obter unidade cúbica. Um paralelepípedo retângulo tem base retangular e volume c×l×h. No cubo, todas as três dimensões são iguais, sendo um caso particular. Não confunda a altura do prisma com a altura do desenho ou com a diagonal espacial. Numa caixa com dimensões 5, 4 e 3 cm, o volume é 60 cm³; dobrar apenas o comprimento produz 120 cm³, não 480. Para bases triangulares, calcule a área do triângulo antes de multiplicar pela altura do sólido. Em concursos, identifique as unidades e verifique se há parte vazia ou preenchimento parcial.",
    "example": "Uma caixa de base 8 cm × 5 cm e altura 4 cm tem área da base de 40 cm² e volume de 40×4=160 cm³. Se estiver preenchida até metade da altura, o conteúdo ocupa 80 cm³.",
    "examTip": "Multiplicar as três dimensões funciona apenas para bases retangulares. Para outros prismas, calcule a área da base correta.",
    "summary": "Prisma reto: duas bases congruentes; volume = área da base × altura perpendicular. Unidade final cúbica.",
    "reviewQuestion": "Um prisma reto tem base triangular de área 18 cm² e altura 7 cm. Quanto mede seu volume?",
    "reviewAnswer": "V=18×7=126 cm³, porque se multiplica a área da base pela altura do prisma."
  },
  "MAT-21-002": {
    "objective": "Aplicar fórmulas de volume do cubo e cilindro e distinguir raio, diâmetro e altura.",
    "concept": "V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio.",
    "explanation": "O cubo é um prisma reto com todas as arestas iguais: seu volume é a³. O cilindro circular reto possui bases circulares congruentes e volume igual à área da base circular πr² multiplicada por sua altura. Quando o enunciado dá o diâmetro, divida-o por dois antes de elevar o raio ao quadrado. Para um cilindro de diâmetro 8 cm e altura 10 cm, r=4 e V=160π cm³. Se o raio dobra e a altura fica constante, o volume quadruplica; se só a altura dobra, o volume dobra. Não confunda volume com área lateral do cilindro, que é 2πrh. Resultados exatos podem ser mantidos com π, sem arredondamento. Para aproximar, use o π fornecido pela questão. Lembre-se de que cm³ é unidade cúbica, enquanto cm² mede superfície; um tanque com tampa exige cálculos de área diferentes dos de volume.",
    "example": "Cilindro com diâmetro de 6 cm e altura de 8 cm: r=3 cm, V=π×9×8=72π cm³. Cubo de aresta 5 cm: V=125 cm³.",
    "examTip": "Se aparecer diâmetro, converta para raio antes de aplicar πr²h; dobrar raio quadruplica o volume.",
    "summary": "Cubo a³; cilindro πr²h. Área circular πr², raio = diâmetro/2; volume usa unidade cúbica.",
    "reviewQuestion": "Um cilindro de raio 2 m e altura 7 m tem qual volume exato?",
    "reviewAnswer": "V=π×2²×7=28π m³; a potência recai sobre o raio, não sobre a altura."
  },
  "MAT-21-003": {
    "objective": "Reconhecer as fórmulas básicas de volume de pirâmide, cone e esfera e seus elementos.",
    "concept": "Pirâmide V=A_base×h/3; cone V=πr²h/3; esfera V=4πr³/3.",
    "explanation": "Pirâmides possuem base poligonal e faces laterais triangulares que chegam a um vértice; cones têm base circular e vértice. Para sólidos de mesma base e mesma altura perpendicular, a pirâmide tem um terço do volume do prisma correspondente, e o cone tem um terço do cilindro correspondente. A esfera é composta por pontos do espaço a uma distância até r de seu centro: seu volume é 4πr³/3, sem altura separada. Exemplo: cone com raio 3 e altura 6 tem volume π×9×6/3=18π. Uma esfera com raio 3 tem volume 4π×27/3=36π. Em problemas com pirâmides e cones, use sempre a altura perpendicular à base, não a geratriz ou uma aresta lateral inclinada. Se todas as dimensões de um sólido aumentam por fator 2, o volume aumenta por fator 8: o volume escala com o cubo do fator linear.",
    "example": "Pirâmide de base quadrada de lado 6 m e altura 9 m: área da base=36 m²; volume=36×9/3=108 m³. Um prisma de mesma base e altura teria 324 m³.",
    "examTip": "O divisor 3 é obrigatório para pirâmide e cone; não o aplique à esfera. A altura é perpendicular à base.",
    "summary": "Pirâmide A_base h/3; cone πr²h/3; esfera 4πr³/3. Volumes variam com o cubo da escala.",
    "reviewQuestion": "Qual é o volume exato de uma esfera com raio 3 cm?",
    "reviewAnswer": "V=(4/3)π×27=36π cm³; a esfera não possui base plana nem altura independente."
  },
  "MAT-21-004": {
    "objective": "Calcular superfícies externas de sólidos e diferenciar embalagem aberta, fechada e área lateral.",
    "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
    "explanation": "Área superficial mede material para revestir um sólido, não espaço interno. Um paralelepípedo retângulo fechado possui três pares de faces congruentes: ab, ac e bc, logo A_total=2(ab+ac+bc). Uma caixa sem tampa elimina a área da face superior, enquanto uma caixa sem fundo elimina a inferior; cuidado para não retirar duas faces por engano. A planificação permite visualizar cada retângulo que será cortado do papelão. O cubo de aresta a possui seis faces quadradas, totalizando 6a². O cilindro circular reto tem superfície lateral 2πrh e duas bases circulares de área πr² cada: fechado, A=2πrh+2πr²; sem tampa, A=2πrh+πr². Se o cilindro não tiver fundo, tampouco tampa, resta somente a lateral. Na prova, destaque palavras como aberta, fechada, sem tampa e sem fundo, além de manter todas as medidas na mesma unidade.",
    "example": "Caixa de 5×4×3 cm sem tampa: fundo 5×4=20 cm², duas faces 5×3=30 cm² e duas 4×3=24 cm². Total=74 cm², enquanto fechada seriam 94 cm².",
    "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
    "summary": "Planificação soma faces expostas; cubo 6a²; caixa fechada 2(ab+ac+bc); cilindro fechado 2πrh+2πr².",
    "reviewQuestion": "Um cubo fechado de aresta 3 cm precisa de quantos cm² de material para revestir todas as faces?",
    "reviewAnswer": "Área total=6×3²=54 cm². Seu volume, diferente da área, seria 3³=27 cm³."
  },
  "MAT-21-005": {
    "objective": "Resolver situações com capacidade, preenchimento, vazão e conversão de volumes para litros.",
    "concept": "1 m³=1.000 litros; 1 dm³=1 litro; 1 cm³=1 mL. Volume útil depende do nível preenchido.",
    "explanation": "Em caixas-d’água, reservatórios e embalagens, primeiro calcule o volume geométrico nas unidades pedidas e só depois converta para capacidade. Um metro cúbico contém mil decímetros cúbicos, logo equivale a mil litros. Um centímetro cúbico corresponde a 1 mL; portanto, 2.500 cm³ equivalem a 2,5 L. Um tanque retangular de 1,2 m por 0,5 m por 0,8 m tem capacidade 0,48 m³=480 L. Se for preenchido até 75%, o volume útil será 360 L. Para vazão constante, tempo=volume÷vazão, com unidades compatíveis: 600 L a 20 L/min exigem 30 minutos. Cuidado com medidas externas, espaço ocupado por objetos e diferença entre capacidade total e ocupação atual. Em questões sobre enchimento, verifique se há saída simultânea de água: a vazão efetiva é entrada menos saída quando ambas estão em funcionamento.",
    "example": "Reservatório de 2 m × 0,8 m × 0,5 m possui 0,8 m³=800 L. Preenchido em 3/4, contém 600 L; com entrada líquida de 25 L/min faltam 200 L e serão necessários 8 min.",
    "examTip": "Converta m³ para litros multiplicando por mil; não multiplique medidas em metros por mil antes de calcular o volume.",
    "summary": "1 m³=1.000 L; 1 dm³=1 L; 1 cm³=1 mL. Tempo de enchimento=volume restante/vazão líquida.",
    "reviewQuestion": "Um tanque comporta 1,5 m³ e está 40% cheio. Quantos litros faltam para completá-lo?",
    "reviewAnswer": "Capacidade total=1.500 L; faltam 60%=900 L. O volume que já existe no tanque é 600 L."
  },
  "MAT-22-001": {
    "objective": "Ler frequências absolutas, relativas e acumuladas, conferindo totais e categorias.",
    "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
    "explanation": "Tabelas de frequência organizam a quantidade de ocorrências por categoria ou classe. Frequência absoluta é a contagem direta; frequência relativa é essa contagem dividida pelo total, expressa como fração ou percentual. A frequência acumulada soma sucessivamente as contagens até uma classe ordenada; não faz sentido acumulá-la em ordem arbitrária sem significado. Considere uma tabela de protocolos recebidos: manhã 15, tarde 20, noite 5. O total é 40; as frequências relativas são 37,5%, 50% e 12,5%, somando 100%. Se as classes tiverem durações diferentes, contagens absolutas não devem ser confundidas com taxas por hora. Ao interpretar tabelas, observe unidade, período, subtotais e se alguma categoria foi omitida. Percentuais arredondados podem produzir soma próxima, mas não exatamente 100%; não corrija o total usando valores arredondados antes de conferir as contagens originais.",
    "example": "Registros por tipo: A=18, B=12 e C=10. Total=40. A corresponde a 45%, B a 30%, C a 25%. Frequência acumulada na ordem A,B,C: 18,30,40.",
    "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
    "summary": "Absoluta: contagem; relativa: contagem/total; acumulada: soma sucessiva em ordem definida.",
    "reviewQuestion": "Uma tabela traz frequências 9, 6 e 15. Qual a participação da última categoria?",
    "reviewAnswer": "O total é 9+6+15=30, e a categoria final representa 15/30=50% do total."
  },
  "MAT-22-002": {
    "objective": "Interpretar e comparar valores em gráficos de barras, colunas e linhas a partir de escalas e legendas.",
    "concept": "Barras e colunas representam magnitudes por categoria; linha mostra variação ao longo de uma sequência, sobretudo temporal.",
    "explanation": "Um gráfico de colunas pode comparar quantidade de atendimentos por setor; barras horizontais ajudam quando os nomes são longos. O gráfico de linhas destaca mudanças de uma variável ao longo do tempo. Antes de concluir, leia título, eixos, unidades e legenda. Se o eixo vertical começa em 90 em vez de zero, diferenças visuais podem parecer maiores; o cálculo absoluto continua usando os valores escritos. Dados de uma série mensal 100, 120 e 115 indicam aumento de 20 unidades no segundo mês e redução de 5 no terceiro; isso não significa que o terceiro esteja abaixo do primeiro. Em gráfico com duas séries, não misture a legenda de um setor com a de outro. Quando uma questão fornece a tabela equivalente aos pontos do gráfico, use os valores exatos, sem precisar estimar alturas de colunas desenhadas. Variação absoluta é valor final menos inicial; variação relativa exige dividir pela base inicial.",
    "example": "Uma série de chamados por mês apresenta jan=24, fev=30 e mar=21. O pico é fevereiro. De janeiro a março houve queda de 3 chamados, embora de janeiro a fevereiro tenha ocorrido aumento.",
    "examTip": "Diferenças absolutas e percentuais são distintas. Verifique se a escala do eixo começa em zero e se há mais de uma série.",
    "summary": "Colunas/barras comparam categorias; linhas mostram tendência. Leia eixos, unidade, legenda e pontos exatos.",
    "reviewQuestion": "Uma linha liga os valores 50, 70, 65. Qual o maior valor e qual a variação do segundo para o terceiro ponto?",
    "reviewAnswer": "Maior valor: 70. Variação do segundo ao terceiro: 65−70=−5 unidades."
  },
  "MAT-22-003": {
    "objective": "Converter participações percentuais em ângulos e quantidades e interpretar setores de um total.",
    "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
    "explanation": "Gráficos de setores dividem um todo em partes proporcionais, desde que as categorias sejam mutuamente exclusivas e cubram o universo descrito. A soma dos setores é 360°, correspondente a 100%. Se uma categoria reúne 15% dos 200 registros, tem 30 registros e ângulo de 54° (0,15×360). Um setor de 90° representa 25% do total, não 90%. Não transforme percentuais de bases diferentes em fatias de uma única pizza: o denominador deve ser o mesmo para todos os setores. Quando o total é conhecido, converta a fração angular em quantidade multiplicando pelo total; quando a quantidade de uma categoria é conhecida, pode-se recuperar o total dividindo por sua fração. Se um gráfico mostra 40%, 35% e um setor restante, este último é 25%. Percentuais arredondados devem ser tratados com cuidado; se o item pede valor exato, privilegie as frações fornecidas.",
    "example": "Num setor de 108° de um gráfico com 250 processos, a fração é 108/360=30%. Essa categoria possui 75 processos; os demais 175 pertencem a outros setores.",
    "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
    "summary": "Um círculo tem 360°=100%; ângulo do setor=360°×proporção; quantidade=setor×total.",
    "reviewQuestion": "Um setor de 45° em um gráfico de 480 respostas representa quantas respostas?",
    "reviewAnswer": "45/360=1/8=12,5%; 480/8=60 respostas."
  },
  "MAT-22-004": {
    "objective": "Calcular variações absolutas, relativas e acumuladas entre períodos, escolhendo a base correta.",
    "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
    "explanation": "Ao comparar períodos, a diferença absoluta informa quantas unidades foram ganhas ou perdidas; a variação percentual mostra essa diferença em relação ao valor inicial pertinente. Uma equipe produziu 50 relatórios em janeiro e 60 em fevereiro: aumento de 10 relatórios ou 20%. Se em março produziu 54, a queda sobre fevereiro é 6/60=10%, não 6/50=12%. Variações sucessivas usam bases sucessivas: aumentar 10% e depois reduzir 10% produz fator 1,10×0,90=0,99, ou queda líquida de 1%. Uma taxa de crescimento não pode ser calculada pelo método usual com base inicial zero; nesse caso, informe a variação absoluta e esclareça a impossibilidade de percentual convencional. Leia se a questão pede comparação período a período, valor acumulado ou comparação contra período-base. Índices com base 100 também podem aparecer, sem significar unidades físicas.",
    "example": "Uma secretaria registra 200 pedidos num mês, 240 no próximo e 216 no seguinte. A primeira variação é +20%; a segunda é −10%; do primeiro ao terceiro, (216−200)/200=+8%.",
    "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
    "summary": "Variação %=(final−inicial)/inicial. Para taxas sucessivas, multiplique os fatores (1+t).",
    "reviewQuestion": "Um indicador cai de 150 para 120. Qual a variação percentual em relação a 150?",
    "reviewAnswer": "A diferença é −30; percentual=−30/150=−20%, isto é, queda de 20%."
  },
  "MAT-22-005": {
    "objective": "Cruzar tabelas, séries e percentuais sem dupla contagem, mantendo o mesmo universo e período.",
    "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
    "explanation": "Problemas administrativos frequentemente apresentam dados de fontes diferentes: tabela de atendimentos por setor, gráfico de evolução mensal e percentual de processos concluídos. A combinação só é válida quando o universo, o período e a unidade são compatíveis. Suponha 30 processos pendentes no início do mês, 80 recebidos e 70 concluídos. Saldo pendente final=30+80−70=40. Se um gráfico informa 70 conclusões e uma tabela desagrega essas mesmas 70 por setor, não some o total do gráfico aos subtotais da tabela: são as mesmas ocorrências. Para encontrar um percentual, esclareça se a taxa de conclusão se refere aos recebidos no mês, ao estoque total em tratamento ou a outra base. Uma variação percentual calculada sobre 80 entradas não equivale a uma calculada sobre 110 processos disponíveis. Ao ler fontes combinadas, escreva quais grandezas representam estoque, fluxo, subconjunto e total; isso evita resultados numericamente plausíveis mas conceitualmente errados.",
    "example": "Um setor começa com 25 solicitações pendentes, recebe 50 e conclui 60. No fim, restam 25+50−60=15. Se duas equipes concluíram 35 e 25, não se somam novamente 60 de um gráfico que totaliza ambas.",
    "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
    "summary": "Cruzar fontes: compatibilizar período e universo. Saldo final = saldo inicial + entradas − saídas.",
    "reviewQuestion": "Saldo inicial 40, entradas 75 e saídas 90. Qual o saldo final e por que não somar saídas ao saldo?",
    "reviewAnswer": "O saldo final é 40+75−90=25. Saídas reduzem o estoque; não representam novas entradas."
  }
,
  "MAT-23-001": {
    "objective": "Distinguir população, amostra e tipos de variáveis, interpretando os limites de uma pesquisa.",
    "concept": "População é o conjunto-alvo; amostra é parte dele; variável quantitativa representa número e qualitativa representa categoria.",
    "explanation": "Uma pesquisa estatística precisa definir primeiro seu universo: todos os processos de um setor, todos os servidores de um órgão ou todos os atendimentos de um mês. A população abrange todas as unidades desse universo; a amostra é o conjunto efetivamente observado, que pode ou não representar bem a população. Se o universo possui 800 servidores e 100 respondem, não se deve tratar 100 como população. Setor de lotação é variável qualitativa nominal; nível de satisfação baixo, médio ou alto é qualitativa ordinal; número de filhos é quantitativa discreta; duração de atendimento medida em minutos pode ser quantitativa contínua. Uma amostra grande não corrige automaticamente o viés de seleção: entrevistar apenas quem compareceu de manhã pode distorcer resultados de um órgão com turnos diferentes. A representatividade depende da forma de seleção, não apenas da quantidade de pessoas.",
    "example": "Em um município com 2.000 funcionários, sorteiam-se 200 para registrar o tempo de deslocamento. População: 2.000; amostra: 200; tempo de deslocamento: variável quantitativa contínua.",
    "examTip": "Nas provas, identifique o universo definido antes de classificar população, amostra ou variável. Não confunda variável ordinal com quantitativa.",
    "summary": "População = universo; amostra = subconjunto observado. Variáveis: qualitativas (nominal/ordinal) ou quantitativas (discreta/contínua).",
    "reviewQuestion": "Se uma instituição seleciona 50 de 500 processos para medir seu tempo de tramitação, quais são população, amostra e tipo da variável?",
    "reviewAnswer": "População: 500 processos; amostra: 50 selecionados; tempo de tramitação é quantitativo contínuo quando medido com precisão temporal."
  },
  "MAT-23-002": {
    "objective": "Calcular médias simples e ponderadas, interpretando pesos, frequências e unidades.",
    "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
    "explanation": "A média resume o valor central por distribuição uniforme do total: se 4 setores realizaram 10, 15, 20 e 35 atendimentos, o total é 80 e a média simples é 20 atendimentos por setor. Quando as observações têm frequências ou pesos diferentes, cada valor deve ser multiplicado pelo peso respectivo e a soma dividida pelo total dos pesos. Por exemplo, notas 5 e 9 com pesos 2 e 3 geram (5×2+9×3)/5=37/5=7,4. Se duas unidades têm médias de 10 e 20, mas uma tem 10 funcionários e a outra 30, a média geral é (10×10+20×30)/40=17,5, e não a média simples 15. Não some percentuais calculados sobre bases diferentes nem arredonde resultados intermediários prematuramente. O peso pode representar número de pessoas, quantidade de registros ou importância definida no edital.",
    "example": "Três turmas registram 5, 7 e 9 pontos por avaliação, com frequências 2, 1 e 3. Média ponderada=(5×2+7×1+9×3)/(2+1+3)=44/6≈7,33.",
    "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
    "summary": "Média simples: Σx/n. Média ponderada: Σ(x×p)/Σp. Unifique unidades e confira o denominador.",
    "reviewQuestion": "Um setor teve médias de 8 ocorrências em 10 dias e 12 ocorrências em 20 dias. Qual a média diária conjunta?",
    "reviewAnswer": "(8×10+12×20)/30=320/30≈10,67 ocorrências por dia; não é simplesmente (8+12)/2."
  },
  "MAT-23-003": {
    "objective": "Encontrar mediana e moda em amostras pares ou ímpares e distinguir ambas da média.",
    "concept": "Mediana é o centro da lista ordenada; com n par é a média dos dois centrais. Moda é o valor mais frequente.",
    "explanation": "Para achar a mediana, ordene primeiro os dados. Com n ímpar, escolha a posição (n+1)/2; com n par, calcule a média aritmética dos valores nas posições n/2 e n/2+1. Na lista 1, 3, 7, 9, a mediana é (3+7)/2=5, mesmo que 5 não apareça na lista. A moda é o valor mais frequente; uma distribuição pode não ter moda ou ter mais de uma moda. Em 2, 2, 4, 4, 7 há duas modas: 2 e 4. Valores extremos podem alterar fortemente a média, mas a mediana é resistente a alterações de magnitude dos valores extremos quando a ordem não muda. Uma mediana igual a 10 não significa que todas as observações sejam menores ou iguais a 10; indica centro de uma ordenação. Leia se o item pede mediana de pessoas, salários, atendimentos ou tempo em minutos.",
    "example": "Na lista ordenada 2, 4, 6, 8, 100, 120, a mediana=(6+8)/2=7. As modas não existem, pois todos os valores ocorrem uma vez.",
    "examTip": "Ordene os dados antes de calcular mediana; uma mediana de conjunto par pode não ser um dos valores observados.",
    "summary": "Mediana: centro dos dados ordenados; moda: valor com maior frequência. Podem divergir da média.",
    "reviewQuestion": "Na lista 1, 2, 2, 4, 7, 9, qual é a mediana? Há moda?",
    "reviewAnswer": "Mediana=(2+4)/2=3, pois há seis valores. Moda=2, porque ocorre duas vezes e os demais aparecem uma vez."
  },
  "MAT-23-004": {
    "objective": "Comparar dispersão por amplitude, interpretar variância e desvio padrão qualitativamente.",
    "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
    "explanation": "Medidas de posição, como a média, não mostram sozinhas quanto os valores variam. A amplitude é a diferença entre máximo e mínimo, sendo fácil de calcular mas muito sensível a valores extremos. Considere A=(6,8,10), cuja média é 8 e amplitude 4, e B=(0,8,16), cuja média também é 8 e amplitude 16. A segunda série é mais dispersa. A variância considera os quadrados dos desvios em relação à média; o desvio padrão é a raiz quadrada dessa variância, voltando à unidade original do dado. Em prova de nível médio, observe se o enunciado adota divisão por n ou por n−1 ao tratar de variância populacional ou amostral: são convenções diferentes. Não é correto afirmar que uma amplitude baixa implica necessariamente desvio padrão nulo; desvio padrão zero só ocorre se todos os valores forem iguais. Também não existe amplitude negativa para dados reais.",
    "example": "Com valores 4, 4, 4, 4, a média é 4, amplitude=0 e desvio padrão=0. Se substituirmos o último por 12, a amplitude torna-se 8 e a dispersão aumenta.",
    "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
    "summary": "Amplitude=máximo−mínimo. Variância e desvio padrão levam em conta os desvios de todos os dados em relação à média.",
    "reviewQuestion": "As séries X=(3,5,7) e Y=(1,5,9) têm qual amplitude? Qual é mais dispersa segundo essa medida?",
    "reviewAnswer": "Amplitude de X=7−3=4; amplitude de Y=9−1=8. Y apresenta maior dispersão segundo a amplitude."
  },
  "MAT-23-005": {
    "objective": "Interpretar médias agrupadas, efeitos de valores extremos e conclusões estatísticas justificadas.",
    "concept": "Para combinar médias de grupos, use os tamanhos dos grupos como pesos; índices e percentuais exigem denominadores compatíveis.",
    "explanation": "Indicadores podem ser corretos isoladamente e enganosos se comparados sem contexto. Se o setor A atende 10 pessoas com duração média de 20 minutos e o setor B atende 90 com média de 10 minutos, a média geral é (10×20+90×10)/100=11 minutos, não 15. A média simples das duas médias só seria adequada se os grupos tivessem o mesmo tamanho. Valores extremos influenciam a média; por isso é útil comparar com mediana ou distribuição de frequências. Não se conclui que todos os valores estão próximos da média, nem que o desempenho melhorou apenas porque o total cresceu: a demanda atendida, a unidade, o período e a composição da amostra podem ter mudado. Quando um percentual é extraído de um conjunto de 30 e outro de 300, uma média aritmética simples entre os percentuais pode distorcer a taxa conjunta. Em dados administrativos, informe sempre a base da comparação.",
    "example": "Departamento A resolveu 20 de 40 casos (50%); B resolveu 90 de 100 (90%). Taxa conjunta=(20+90)/(40+100)=110/140≈78,57%, não a média simples de 70%.",
    "examTip": "Médias de médias exigem pesos. Pergunte sempre “quantas observações há em cada grupo?” antes de comparar indicadores.",
    "summary": "Média global = Σ(média de grupo×tamanho do grupo)/Σ(tamanhos). Percentuais de bases diferentes não podem ser simplesmente somados.",
    "reviewQuestion": "Uma equipe de 5 pessoas produziu em média 6 documentos e outra de 15 produziu em média 10. Qual a média global por pessoa?",
    "reviewAnswer": "(5×6+15×10)/20=180/20=9 documentos por pessoa. A média simples entre 6 e 10 seria 8, inadequada."
  },
  "MAT-24-001": {
    "objective": "Escolher entre os princípios aditivo e multiplicativo em procedimentos de contagem.",
    "concept": "Alternativas mutuamente exclusivas: somar. Etapas sucessivas independentes da escolha: multiplicar as quantidades de opções.",
    "explanation": "O princípio aditivo se aplica quando a realização pode ocorrer por uma alternativa OU outra sem sobreposição: se existem 3 rotas de um tipo e 4 de outro, são 7 rotas distintas. Se as categorias se sobrepõem, use inclusão e exclusão antes de somar. O princípio multiplicativo conta decisões em sequência: 3 opções para a primeira etapa e 4 para a segunda dão 12 pares possíveis. Com restrições, a quantidade de opções nas etapas seguintes pode diminuir. Uma senha com dois dígitos distintos tem 10 opções para o primeiro e 9 para o segundo, totalizando 90; sem a exigência de distintos haveria 100. Organize as etapas em tabela ou árvore quando houver dúvida. Na prova, palavras como “ou” podem indicar soma e “e”, produto, mas a interpretação do cenário é mais importante do que a palavra isolada.",
    "example": "Um uniforme usa uma camisa escolhida entre 4 modelos e uma calça entre 3: há 4×3=12 conjuntos. Para escolher só uma das 4 camisas ou uma das 3 calças, são 4+3=7 itens distintos.",
    "examTip": "Antes de multiplicar, confira se as escolhas são etapas da mesma configuração; antes de somar, confirme que os casos são disjuntos.",
    "summary": "Princípio aditivo: casos exclusivos. Multiplicativo: escolhas sucessivas. Restrições podem reduzir as opções por etapa.",
    "reviewQuestion": "Quantas senhas de dois algarismos distintos podem ser formadas com 0,1,2,3, sem restrição para o primeiro algarismo?",
    "reviewAnswer": "Há quatro escolhas para o primeiro e três para o segundo, então 4×3=12 senhas possíveis."
  },
  "MAT-24-002": {
    "objective": "Distinguir permutação, arranjo e combinação, usando a importância da ordem.",
    "concept": "Permutação de n distintos: n!; arranjo A(n,p)=n!/(n−p)!; combinação C(n,p)=n!/[p!(n−p)!].",
    "explanation": "A questão central da combinatória é decidir se a ordem altera o resultado. Para formar uma comissão de 3 entre 6 pessoas, Ana–Bruno–Caio é a mesma comissão em qualquer ordem, logo usamos combinação C(6,3)=20. Para atribuir três cargos distintos às mesmas seis pessoas, a ordem ou o papel importa: A(6,3)=6×5×4=120. Se vamos apenas ordenar todos os 6 participantes em fila, há 6!=720 permutações. O fatorial n! é o produto n×(n−1)×...×1; por convenção, 0!=1. Ao selecionar itens com repetição proibida, reduza as opções disponíveis; quando a repetição é permitida, a estrutura muda. A relação C(n,p)=A(n,p)/p! explica por que ordenar os escolhidos gera contagens adicionais. Não aplique uma fórmula por semelhança visual sem identificar primeiro se há funções ou posições distintas.",
    "example": "Entre 7 funcionários, comissão de 2 tem C(7,2)=7×6/2=21 pares. Para presidente e secretário distintos, A(7,2)=7×6=42 designações.",
    "examTip": "Pergunte: trocar a ordem dos selecionados cria resultado diferente? Se não, normalmente combinação; se sim, arranjo.",
    "summary": "Permutação ordena todos; arranjo seleciona e ordena; combinação só seleciona. Fatorial e restrição de repetição importam.",
    "reviewQuestion": "Em uma equipe com 6 pessoas, quantas duplas podem ser formadas sem funções diferentes?",
    "reviewAnswer": "C(6,2)=6×5/2=15 duplas; a ordem dos membros não cria outra dupla."
  },
  "MAT-24-003": {
    "objective": "Construir espaços amostrais e eventos, distinguindo possíveis resultados e casos favoráveis.",
    "concept": "Espaço amostral S reúne resultados possíveis; evento E é qualquer subconjunto de S; evento impossível é vazio.",
    "explanation": "Em um experimento aleatório, o espaço amostral precisa listar os resultados elementares possíveis em condições definidas. No lançamento de uma moeda equilibrada, S={cara,coroa}; em dois lançamentos, S={(cara,cara),(cara,coroa),(coroa,cara),(coroa,coroa)}. O evento “exatamente uma cara” contém dois desses quatro pares, e a ordem dos lançamentos importa. Um dado comum fornece resultados 1 a 6; o evento “múltiplo de 3” é {3,6}; o evento “valor maior que 6” é impossível. Eventos A e B podem ter resultados em comum; sua união contém resultados que pertencem a pelo menos um deles, e sua interseção, aos dois. Não pressuponha equiprobabilidade em qualquer espaço amostral: listar os resultados não garante que tenham a mesma chance. Ao contar casos, explicite se há reposição, se há ordem e se os resultados possíveis são igualmente prováveis.",
    "example": "No lançamento de um dado, A={1,2,3} e B={2,4,6}; A∩B={2} e A∪B={1,2,3,4,6}.",
    "examTip": "Em experimentos sucessivos, explicite os pares ordenados. Eventos podem se sobrepor e isso muda o cálculo da união.",
    "summary": "Evento E⊆S. Interseção = resultados comuns; união = resultados em A ou em B; complementar = S menos E.",
    "reviewQuestion": "No dado de seis faces, quais resultados pertencem ao evento “par e maior que 3”?",
    "reviewAnswer": "E={4,6}. Os resultados devem satisfazer simultaneamente as duas condições."
  },
  "MAT-24-004": {
    "objective": "Calcular probabilidades em espaços equiprováveis e usar o evento complementar corretamente.",
    "concept": "Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E).",
    "explanation": "Probabilidade quantifica a chance de um evento e assume valores de zero a um. Se um dado é honesto, seus seis resultados são equiprováveis; o evento obter resultado maior que 4 tem dois casos favoráveis, então P=2/6=1/3. O complemento desse evento é obter no máximo 4, com probabilidade 4/6=2/3. Uma urna com 3 bolas vermelhas e 7 azuis, retirando uma bola aleatoriamente, dá P(vermelha)=3/10 e P(não vermelha)=7/10. Em experiências não equiprováveis, dividir apenas a quantidade de rótulos favoráveis pela quantidade de rótulos possíveis pode estar errado: as probabilidades de cada resultado precisam ser consideradas. Para a união de eventos que se sobrepõem, P(A∪B)=P(A)+P(B)−P(A∩B). A soma de probabilidades de eventos complementares é exatamente 1, e “pelo menos um” pode ser resolvido mais facilmente subtraindo a probabilidade de nenhum.",
    "example": "Duas moedas honestas lançadas: P(pelo menos uma cara)=1−P(duas coroas)=1−1/4=3/4.",
    "examTip": "Antes de usar favoráveis/possíveis, certifique-se de que os casos elementares têm chances iguais.",
    "summary": "Com equiprobabilidade: P(E)=|E|/|S|. Complementar: P(Eᶜ)=1−P(E). Probabilidades pertencem a [0,1].",
    "reviewQuestion": "Uma urna possui 2 verdes e 8 amarelas. Ao retirar uma ao acaso, qual a probabilidade de não ser verde?",
    "reviewAnswer": "8/10=4/5=80%. É o complementar de ser verde, cuja probabilidade é 2/10."
  },
  "MAT-24-005": {
    "objective": "Calcular probabilidades sucessivas com ou sem reposição e reconhecer mudanças no espaço amostral.",
    "concept": "P(A e B)=P(A)×P(B dado A); em eventos independentes, P(B dado A)=P(B).",
    "explanation": "Eventos sucessivos pedem atenção à existência de reposição e à independência. Uma urna com 4 bolas brancas e 2 pretas: se há reposição, P(duas brancas)=4/6×4/6=4/9; sem reposição, P(duas brancas)=4/6×3/5=2/5. Na segunda situação, a primeira retirada altera o número de bolas disponíveis, logo não se repete automaticamente a probabilidade inicial. Para obter exatamente uma bola preta em duas retiradas sem reposição, some os caminhos distintos: preta-branca ou branca-preta. Em lançamentos independentes de uma moeda honesta, P(duas caras)=1/2×1/2=1/4. A regra geral P(A∩B)=P(A)×P(B|A) vale mesmo quando os eventos são dependentes. Use árvore de possibilidades quando houver diversos caminhos e confira se caminhos diferentes produzem eventos mutuamente exclusivos antes de somá-los.",
    "example": "Urna com 3 vermelhas e 2 azuis: em duas retiradas sem reposição, P(exatamente uma azul)=2/5×3/4 + 3/5×2/4=3/10+3/10=3/5.",
    "examTip": "Sem reposição, total e quantidade favorável podem mudar. Para “exatamente um”, some ordens possíveis sem duplicar casos.",
    "summary": "Sucessivos: multiplique probabilidades condicionais. Com reposição, os totais se mantêm; sem, mudam.",
    "reviewQuestion": "Em urna com 4 pretas e 1 branca, qual a probabilidade de retirar duas pretas sem reposição?",
    "reviewAnswer": "Na primeira retirada P=4/5; depois ficam 3 pretas de 4 fichas: P=4/5×3/4=3/5."
  }
});
