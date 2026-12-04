/** Conteúdo original MAT. Lotes D01 a D03; preservação dos IDs e gabaritos. */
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
  ],
  "MAT-05": [
    {
      "subtopicId": "MAT-05-001",
      "front": "Na expressão 30 − 3×(4+2)²÷6, o que deve ser resolvido primeiro e qual é o resultado final?",
      "back": "Comece pelo agrupamento: 4+2=6. Calcule a potência: 6²=36. Faça multiplicação e divisão da esquerda para a direita: 3×36÷6=18. Subtraia 30−18=12. A prioridade não autoriza trocar a ordem de multiplicações e divisões."
    },
    {
      "subtopicId": "MAT-05-002",
      "front": "Como distinguir −|−5|, |−5| e |−5−3|? Quando um sinal de menos está fora do módulo?",
      "back": "|−5|=5 e |−5−3|=|−8|=8. Já −|−5|=−5, porque o sinal externo permanece depois de calcular o valor absoluto. Módulo mede distância até zero; não é uma instrução para apagar sinais externos."
    },
    {
      "subtopicId": "MAT-05-003",
      "front": "Como usar arredondamento e ordem de grandeza para identificar erros em 198×51 ou em uma divisão? Estimar substitui a conta exata?",
      "back": "198×51 é próximo de 200×50=10.000; o valor exato é 10.098. A estimativa detecta resultados absurdos (como 1.000 ou 100.000), mas não substitui a resposta exata quando ela é exigida."
    },
    {
      "subtopicId": "MAT-05-004",
      "front": "Como transformar “o triplo de um número, diminuído de cinco” em expressão? Qual a diferença para “o triplo da diferença entre o número e cinco”?",
      "back": "Se o número for n, a primeira expressão é 3n−5; a segunda é 3(n−5). O alcance das palavras “triplo” e “diferença” determina os parênteses, que mudam o resultado."
    },
    {
      "subtopicId": "MAT-05-005",
      "front": "Um setor começa com 180 pastas, recebe 4 pacotes de 25 e distribui 3 caixas de 40. Como identificar a operação de cada movimento e o saldo?",
      "back": "O recebimento soma 4×25=100 pastas; a distribuição retira 3×40=120. Saldo: 180+100−120=160. É essencial interpretar os verbos e manter a mesma unidade durante os cálculos."
    }
  ],
  "MAT-06": [
    {
      "subtopicId": "MAT-06-001",
      "front": "O que significa dizer que a razão entre 18 atendimentos e 3 horas é 6 atendimentos por hora? Por que a unidade importa?",
      "back": "A taxa média é 18÷3=6 atendimentos/hora. A ordem da divisão define a unidade: 18 atendimentos por 3 horas é diferente de 3 horas por 18 atendimentos. Para comparar taxas, transforme as medidas em unidades compatíveis."
    },
    {
      "subtopicId": "MAT-06-002",
      "front": "O que caracteriza uma proporção? Como verificar se 3/5=12/20 e como encontrar o valor de x em 4/7=x/21?",
      "back": "Uma proporção é uma igualdade de duas razões. Como 3×20=5×12=60, 3/5=12/20. Em 4/7=x/21, a multiplicação cruzada dá 4×21=7x; logo x=12. Denominadores não podem ser zero."
    },
    {
      "subtopicId": "MAT-06-003",
      "front": "Como identificar grandezas diretamente proporcionais? Se 4 cadernos custam R$ 28, quanto custam 7, mantendo o preço unitário?",
      "back": "Duas grandezas são diretamente proporcionais quando sua razão é constante: se uma multiplica por k, a outra também. O preço unitário é R$ 28/4=R$ 7; sete cadernos custam 7×7=R$ 49."
    },
    {
      "subtopicId": "MAT-06-004",
      "front": "Por que, em uma tarefa fixa, aumentar o número de trabalhadores pode diminuir o tempo? Se quatro fazem uma tarefa em 12 horas, quanto tempo seis levam?",
      "back": "Mantendo rendimento individual igual e tarefa fixa, trabalhadores e tempo são inversamente proporcionais: 4×12=6×t. Logo t=8 horas. O produto trabalhadores×tempo fica constante, não a razão."
    },
    {
      "subtopicId": "MAT-06-005",
      "front": "Como dividir R$ 1.200 em partes diretamente proporcionais a 2, 3 e 5? E como seria a divisão inversamente proporcional a 2 e 4?",
      "back": "Na divisão direta, soma dos pesos 2+3+5=10: cada unidade pesa R$ 120; partes de R$ 240, R$ 360 e R$ 600. Na inversa a 2 e 4, pesos são 1/2 e 1/4, equivalentes a 2 e 1: partes R$ 800 e R$ 400."
    }
  ],
  "MAT-07": [
    {
      "subtopicId": "MAT-07-001",
      "front": "Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
      "back": "Na proporcionalidade direta, o quociente custo/quantidade permanece constante: 45÷6=7,50 reais por unidade. Para 10 unidades, 10×7,50=R$ 75. As duas quantidades crescem na mesma razão, supondo preço unitário constante."
    },
    {
      "subtopicId": "MAT-07-002",
      "front": "Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
      "back": "Numa relação inversa, o produto trabalhadores×tempo se conserva: 5×12=8×t; t=60/8=7,5 dias. Mais trabalhadores reduzem o prazo, mantidas quantidade de serviço e produtividade individual."
    },
    {
      "subtopicId": "MAT-07-003",
      "front": "Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
      "back": "A produção é diretamente proporcional ao número de máquinas e ao tempo: 240×(6/4)×(8/6)=480 peças. Antes de multiplicar, defina quais grandezas agem diretamente e quais inversamente."
    },
    {
      "subtopicId": "MAT-07-004",
      "front": "Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
      "back": "A escala 1:250 significa 1 cm no desenho para 250 cm reais. Assim, 8×250=2.000 cm=20 m. É necessário trabalhar inicialmente com as mesmas unidades e converter ao final."
    },
    {
      "subtopicId": "MAT-07-005",
      "front": "Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
      "back": "Velocidade média é distância total dividida pelo tempo total: 180÷3=60 km/h. Analogamente, produtividade média é produção total dividida pelo tempo total. Uma média não afirma que a taxa foi constante em cada instante."
    }
  ],
  "MAT-08": [
    {
      "subtopicId": "MAT-08-001",
      "front": "O que representam 15% e 0,15? Como calcular 15% de 240?",
      "back": "Porcentagem é razão por cem: 15%=15/100=0,15. Então 15% de 240 é 0,15×240=36. Não confunda porcentagem com pontos percentuais."
    },
    {
      "subtopicId": "MAT-08-002",
      "front": "Se 36 representa 12% de um total, como descobrir esse total?",
      "back": "Escreva 0,12×T=36. Logo T=36÷0,12=300. Para recuperar o todo a partir da parte, divida a parte pela taxa decimal, em vez de multiplicar."
    },
    {
      "subtopicId": "MAT-08-003",
      "front": "Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
      "back": "O fator de aumento é 1,20; o de desconto é 0,80. Preço final: 150×0,80=R$ 120. Um aumento de 20% e um desconto de 20% não se anulam, pois incidem sobre bases distintas."
    },
    {
      "subtopicId": "MAT-08-004",
      "front": "Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
      "back": "Não. Os fatores se multiplicam: 1,10×0,90=0,99. O preço final corresponde a 99% do inicial, isto é, 1% de redução. Somar algebricamente taxas sucessivas não é válido em geral."
    },
    {
      "subtopicId": "MAT-08-005",
      "front": "Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
      "back": "Lucro: 100−80=R$ 20. Acréscimo sobre custo: 20/80=25%; margem sobre receita: 20/100=20%. As taxas diferem porque os denominadores, custo e receita, não são iguais."
    }
  ],
  "MAT-09": [
    {
      "subtopicId": "MAT-09-001",
      "front": "Em uma operação a juros simples, o que representam capital, taxa, prazo, juros e montante? Se R$ 2.000 rendem 1,5% ao mês durante quatro meses, quanto são juros e montante?",
      "back": "O capital inicial é R$ 2.000, a taxa é 1,5% ao mês e o prazo é 4 meses. Juros simples: J=C×i×n=2.000×0,015×4=R$ 120. O montante é M=C+J=R$ 2.120. Taxa e prazo precisam usar a mesma unidade."
    },
    {
      "subtopicId": "MAT-09-002",
      "front": "Por que os juros simples são chamados de lineares? Compare o rendimento mensal de R$ 1.000 aplicados a 2% ao mês durante três meses.",
      "back": "Juros simples sempre incidem sobre o capital inicial, não sobre juros anteriores. Cada mês gera R$ 20, totalizando R$ 60 em três meses. O montante é R$ 1.060. O crescimento do montante é linear em relação ao tempo."
    },
    {
      "subtopicId": "MAT-09-003",
      "front": "Como calcular juros simples quando a taxa é anual e o prazo é mensal? Qual o juro de R$ 3.000 a 12% ao ano durante seis meses, adotando conversão proporcional?",
      "back": "Alinhe as unidades: 12% ao ano equivale a 1% ao mês no regime simples; em seis meses a taxa acumulada é 6%. Então J=3.000×0,01×6=R$ 180. Também é possível usar 12% ao ano por 0,5 ano."
    },
    {
      "subtopicId": "MAT-09-004",
      "front": "O que é desconto comercial simples? Um título nominal de R$ 2.000 vence em dois meses; com desconto comercial simples de 3% ao mês, qual o valor recebido sem tarifas?",
      "back": "No desconto comercial simples a taxa incide sobre o valor nominal N, o montante do título no vencimento. D=N×i×n=2.000×0,03×2=R$ 120. O valor atual comercial é A=N−D=R$ 1.880. Desconto racional simples usa fórmula diferente."
    },
    {
      "subtopicId": "MAT-09-005",
      "front": "Como comparar o total de uma compra à vista com o parcelamento, sem confundir acréscimo nominal e taxa de juros? Uma compra custa R$ 1.200 à vista ou entrada de R$ 300 mais 4 parcelas de R$ 250.",
      "back": "O total parcelado é 300+4×250=R$ 1.300: acréscimo nominal de R$ 100, equivalente a 100/1.200≈8,33% do preço à vista. Isso não é, por si só, a taxa mensal de juros do financiamento: parcelas e datas de pagamento precisam ser consideradas."
    }
  ],
  "MAT-10": [
    {
      "subtopicId": "MAT-10-001",
      "front": "Qual a diferença entre juros simples e compostos? Calcule o montante de R$ 1.000 por dois períodos a 10% por período em cada regime.",
      "back": "Em juros simples a base é sempre o capital: M=1.000×(1+0,10×2)=R$ 1.200. Em juros compostos, os juros são incorporados à base: M=1.000×1,10²=R$ 1.210. A diferença de R$ 10 aparece por causa da capitalização."
    },
    {
      "subtopicId": "MAT-10-002",
      "front": "Como calcular o montante e o valor presente em juros compostos? Que capital deve crescer a 10% por período, durante dois períodos, para atingir R$ 2.420?",
      "back": "Montante: M=C×(1+i)^n. Para encontrar o capital inicial, isole C=M/(1+i)^n. Assim, C=2.420/(1,10²)=2.420/1,21=R$ 2.000. Não subtraia apenas 20% do montante, pois a relação é multiplicativa."
    },
    {
      "subtopicId": "MAT-10-003",
      "front": "Em capitalização composta, o que fazer quando a taxa é trimestral e o prazo está em meses? Calcule o montante de R$ 2.000 a 5% ao trimestre durante um ano.",
      "back": "Um ano tem quatro trimestres. Use i=0,05 e n=4 na mesma unidade: M=2.000×1,05⁴=R$ 2.431,0125, ou R$ 2.431,01 ao arredondar para centavos. Não use 12 como número de períodos junto a uma taxa trimestral."
    },
    {
      "subtopicId": "MAT-10-004",
      "front": "Por que duas taxas são equivalentes no regime composto quando produzem o mesmo fator acumulado? Qual a taxa equivalente a dois meses de 5% ao mês?",
      "back": "O fator de dois meses é 1,05×1,05=1,1025. A taxa bimestral equivalente é 1,1025−1=0,1025=10,25%. Não basta somar 5%+5%=10%, porque o segundo período capitaliza também os juros do primeiro."
    },
    {
      "subtopicId": "MAT-10-005",
      "front": "O que é valor presente de um pagamento futuro hipotético? Se R$ 2.662 vencem em três meses e a taxa é 10% ao mês em regime composto, quanto representa hoje?",
      "back": "Valor presente é o capital equivalente na data inicial sob taxa e regime determinados. C=M/(1+i)^n=2.662/1,10³=2.662/1,331=R$ 2.000. Esse cálculo isolado não inclui impostos, tarifas ou risco; não é recomendação de investimento."
    }
  ],
  "MAT-11": [
    {
      "subtopicId": "MAT-11-001",
      "front": "O que significam valor presente e valor futuro? Qual é o valor presente de R$ 1.210 a receber em dois períodos com taxa composta hipotética de 10% por período?",
      "back": "O valor presente transporta o pagamento para a data inicial: VP=VF/(1+i)^n. Assim, VP=1.210/1,10²=1.210/1,21=R$ 1.000. O valor futuro é VF=VP×(1+i)^n. Não se comparam valores de datas distintas sem alinhá-las."
    },
    {
      "subtopicId": "MAT-11-002",
      "front": "Num fluxo de caixa, o que são entradas e saídas? Uma unidade inicia com R$ 400 e registra entrada de R$ 250 e saída de R$ 180. Qual o saldo final?",
      "back": "Entradas aumentam o caixa; saídas diminuem. Saldo final=saldo inicial+entradas−saídas=400+250−180=R$ 470. O fluxo líquido do período é +R$ 70; o saldo final também inclui os R$ 400 iniciais."
    },
    {
      "subtopicId": "MAT-11-003",
      "front": "Como comparar um preço à vista de R$ 200 com duas parcelas de R$ 110 e R$ 121, ao fim de um e dois meses, se a taxa de comparação é 10% ao mês?",
      "back": "Traga cada parcela à data de hoje: 110/1,10=R$ 100 e 121/1,10²=R$ 100. Valor presente do parcelamento=R$ 200. Assim, as duas condições são matematicamente equivalentes nessa taxa e nessas datas. A soma nominal R$ 231 não é um preço comparável na data de hoje."
    },
    {
      "subtopicId": "MAT-11-004",
      "front": "Qual é a ideia da taxa interna de retorno (TIR)? Se saem R$ 100 hoje e entram R$ 110 exatamente após um período, qual é a TIR desse fluxo simples?",
      "back": "A TIR é a taxa por período que torna zero o valor presente líquido de um fluxo: −100+110/(1+r)=0. Então 1+r=1,10 e r=10% no período. Essa interpretação direta depende de fluxo convencional simples; fluxos com mudanças repetidas de sinal podem ter mais de uma TIR."
    },
    {
      "subtopicId": "MAT-11-005",
      "front": "Como diferenciar custo fixo e variável em um orçamento? Um serviço tem custo fixo de R$ 600 e custo variável de R$ 15 por unidade. Qual o custo de 20 unidades?",
      "back": "Custo total=Custo fixo+(custo variável unitário × quantidade). Para 20 unidades, CT=600+15×20=R$ 900. O custo fixo independe da quantidade no intervalo considerado; o custo variável cresce com ela. Planejamento orçamentário também considera receitas e limites de gasto."
    }
  ],
  "MAT-12": [
    {
      "subtopicId": "MAT-12-001",
      "front": "Como traduzir “o dobro de um número, acrescido de cinco unidades”? Se o número for x, qual é a expressão, e quanto vale para x=7?",
      "back": "Lendo “o dobro do número, mais cinco”, escrevemos 2x+5. Para x=7, 2×7+5=19. A frase “o dobro da soma do número com cinco” seria 2(x+5) e teria valor 24. Parênteses alteram o significado."
    },
    {
      "subtopicId": "MAT-12-002",
      "front": "Quais termos são semelhantes em 4x+3−2x+5? Como reduzir a expressão? É possível somar x a x² como se fossem termos iguais?",
      "back": "Termos semelhantes possuem mesma parte literal e mesmos expoentes. 4x−2x=2x e 3+5=8; a forma reduzida é 2x+8. Já x e x² não são semelhantes e não se fundem em 2x²."
    },
    {
      "subtopicId": "MAT-12-003",
      "front": "Como aplicar a distributiva em −3(2x−4)? Como fatorar 6x+9 usando o maior fator comum inteiro?",
      "back": "Distribuindo −3 pelos dois termos: −3×2x=−6x e −3×(−4)=+12; resulta −6x+12. Em 6x+9, o fator comum é 3: 6x+9=3(2x+3). Expandir e fatorar são processos inversos."
    },
    {
      "subtopicId": "MAT-12-004",
      "front": "Qual a fórmula de (a+b)² e de (a−b)(a+b)? A expressão (x+4)² é x²+16?",
      "back": "(a+b)²=a²+2ab+b², logo (x+4)²=x²+8x+16. Já (a−b)(a+b)=a²−b². Esquecer o termo central 2ab é uma pegadinha frequente; (x+4)² não é x²+16."
    },
    {
      "subtopicId": "MAT-12-005",
      "front": "Como fatorar x²−9 e simplificar (x²−9)/(x−3)? O que acontece quando x=3?",
      "back": "Pela diferença de quadrados: x²−9=(x−3)(x+3). Para x≠3, cancela-se o fator x−3 e obtém-se x+3. Em x=3, a expressão original tem denominador zero e é indefinida: a forma simplificada não elimina essa restrição."
    }
  ]
,
  "MAT-13": [
    {
      "subtopicId": "MAT-13-001",
      "front": "Que operação mantém uma igualdade verdadeira? Se 2x+7=19, como isolar x?",
      "back": "Somar ou subtrair a mesma quantidade dos dois lados mantém a igualdade; multiplicar ou dividir pelo mesmo número não nulo também. 2x+7=19 → 2x=12 → x=6. Dividir por zero é proibido."
    },
    {
      "subtopicId": "MAT-13-002",
      "front": "Como resolver 3(x−2)+4=2x+7 sem perder sinais ou termos?",
      "back": "Distribua: 3x−6+4=2x+7 → 3x−2=2x+7 → x=9. Confira: esquerda 3(9−2)+4=25; direita 2×9+7=25. A solução deve satisfazer os dois membros da equação original."
    },
    {
      "subtopicId": "MAT-13-003",
      "front": "Se um ingresso inteiro custa o dobro do meia-entrada e ambos somam R$ 45, como modelar o preço de cada um?",
      "back": "Defina x como o valor da meia-entrada; o inteiro vale 2x. A igualdade é x+2x=45, então 3x=45, x=15 e 2x=30. A escolha da incógnita deve corresponder exatamente à frase."
    },
    {
      "subtopicId": "MAT-13-004",
      "front": "Qual regra especial se aplica ao multiplicar ou dividir uma inequação por número negativo? Resolva −2x+3>11.",
      "back": "Subtraindo 3: −2x>8. Ao dividir por −2, inverta o sentido: x<−4. Verifique x=−5: −2(−5)+3=13>11; x=−4 dá igualdade e não pertence à solução."
    },
    {
      "subtopicId": "MAT-13-005",
      "front": "Por que resolver uma equação não basta para um problema de quantidade de pessoas? O que ocorre se x=2,5?",
      "back": "É necessário substituir na igualdade, verificar restrições do enunciado e interpretar a unidade. Se x representa pessoas, 2,5 não é uma quantidade admissível; o modelo pode não ter solução inteira nas condições descritas."
    }
  ],
  "MAT-14": [
    {
      "subtopicId": "MAT-14-001",
      "front": "Como montar duas equações a partir de “cinco itens, entre cadernos e canetas; caderno custa R$ 8 e caneta R$ 2; gasto R$ 22”?",
      "back": "Defina c = quantidade de cadernos e p = de canetas. Então c+p=5 e 8c+2p=22. Resolvendo, c=2 e p=3. Identifique duas incógnitas e duas relações independentes."
    },
    {
      "subtopicId": "MAT-14-002",
      "front": "Como resolver x+y=11 e x−y=3 pelo método da substituição?",
      "back": "Da primeira, x=11−y. Substituindo na segunda: 11−y−y=3 → 2y=8 → y=4 e x=7. Confira as duas equações: 7+4=11 e 7−4=3."
    },
    {
      "subtopicId": "MAT-14-003",
      "front": "Em x+y=13 e x−y=5, qual variável desaparece ao somar as equações?",
      "back": "Somando membro a membro, y e −y se cancelam: 2x=18, logo x=9. Substituindo, y=4. Em outros casos, multiplique uma ou ambas as equações por números não nulos para obter coeficientes opostos."
    },
    {
      "subtopicId": "MAT-14-004",
      "front": "O que significa um sistema possível determinado, possível indeterminado ou impossível? Compare x+y=4 com 2x+2y=8 e com 2x+2y=10.",
      "back": "Se as equações representam a mesma relação, há infinitas soluções (SPI): x+y=4 e 2x+2y=8. Se são incompatíveis, não há solução (SI): x+y=4 e 2x+2y=10. Duas retas que se cruzam num ponto formam SPD."
    },
    {
      "subtopicId": "MAT-14-005",
      "front": "Uma compra tem três produtos A de R$ 4 e dois produtos B de R$ 7. Como representar duas compras para encontrar os preços desconhecidos?",
      "back": "Escolha x e y como preços unitários. Cada compra fornece uma equação, como 3x+2y=26. É necessária outra compra com combinação independente para determinar ambos. Duas equações proporcionais podem não determinar preços únicos."
    }
  ]
,
  "MAT-15": [
    {
      "subtopicId": "MAT-15-001",
      "front": "Como reconhecer uma equação do segundo grau? Resolva x²−9=0 e diga por que x²+4=0 não tem raiz real.",
      "back": "A forma é ax²+bx+c=0, com a≠0. Se b=0 ou c=0, a equação é incompleta. x²−9=0 exige x²=9 e gera x=−3 ou x=3. Já x²+4=0 exigiria x²=−4, impossível nos números reais."
    },
    {
      "subtopicId": "MAT-15-002",
      "front": "Como fatorar x²−5x+6 e o que indica o sinal de Δ=b²−4ac sobre as raízes reais?",
      "back": "x²−5x+6=(x−2)(x−3), com raízes 2 e 3. Seu discriminante é 25−24=1>0. Δ>0 indica duas raízes reais distintas; Δ=0, uma raiz real dupla; Δ<0, nenhuma raiz real."
    },
    {
      "subtopicId": "MAT-15-003",
      "front": "Use x=(−b±√Δ)/(2a) para resolver x²−4x−5=0. Quais são as raízes?",
      "back": "a=1, b=−4, c=−5; Δ=16+20=36, √Δ=6. Logo x=(4±6)/2 e as raízes são x=5 e x=−1. A substituição confirma que ambas anulam o polinômio."
    },
    {
      "subtopicId": "MAT-15-004",
      "front": "Sem resolver diretamente, qual é a soma e o produto das raízes de 2x²−7x+3=0?",
      "back": "Pelas relações de Viète, soma=−b/a=7/2 e produto=c/a=3/2. As raízes 3 e 1/2 confirmam as relações."
    },
    {
      "subtopicId": "MAT-15-005",
      "front": "Qual é a área máxima de um retângulo cujos lados x e 12−x, com 0<x<12?",
      "back": "A(x)=x(12−x)=−x²+12x é parábola voltada para baixo. O vértice ocorre em x=6 e A(6)=36 unidades quadradas, máximo no domínio dado."
    }
  ],
  "MAT-16": [
    {
      "subtopicId": "MAT-16-001",
      "front": "O que torna uma relação uma função? Para f(x)=2x+1, com domínio {0,1,2}, qual é a imagem?",
      "back": "Uma função associa cada elemento do domínio a exatamente um valor de saída. f(0)=1, f(1)=3, f(2)=5. Logo, a imagem nesse domínio é {1,3,5}. Várias entradas podem ter a mesma saída; a mesma entrada não pode ter duas."
    },
    {
      "subtopicId": "MAT-16-002",
      "front": "Na função f(x)=−2x+6, quais são o coeficiente angular, a ordenada na origem e o zero?",
      "back": "O coeficiente angular é −2, logo a reta é decrescente; o coeficiente linear é 6, logo passa por (0,6). O zero resolve −2x+6=0, portanto x=3."
    },
    {
      "subtopicId": "MAT-16-003",
      "front": "Uma reta passa por (1,3) e (4,9). Qual é sua taxa de variação e onde corta o eixo vertical?",
      "back": "A taxa é (9−3)/(4−1)=6/3=2. Escrevendo y=2x+b, use (1,3): 3=2+b, então b=1. A reta é y=2x+1 e corta o eixo vertical em (0,1)."
    },
    {
      "subtopicId": "MAT-16-004",
      "front": "Para f(x)=x²−4x+3, quais são os zeros e o vértice do gráfico?",
      "back": "Fatorando (x−1)(x−3), os zeros são 1 e 3. O vértice tem xᵥ=4/2=2 e yᵥ=f(2)=−1, portanto V=(2,−1). Como a>0, o gráfico abre para cima."
    },
    {
      "subtopicId": "MAT-16-005",
      "front": "Uma tabela informa custos de R$ 20 para 0 itens, R$ 30 para 2 itens e R$ 40 para 4 itens. Se o custo é afim, qual é a regra?",
      "back": "O custo cresce R$ 10 quando a quantidade cresce duas unidades, taxa de R$ 5 por item. Há R$ 20 de custo fixo. Assim, C(x)=20+5x, para valores de x admitidos pelo contexto."
    }
  ]
,
  "MAT-17": [
    {
      "subtopicId": "MAT-17-001",
      "front": "Ao observar 4, 7, 10, 13, ..., como reconhecer a regularidade e encontrar o sexto termo? Todo padrão de quatro termos determina uma única continuação?",
      "back": "A diferença entre termos consecutivos é 3; supondo essa regra, a sequência segue 16, 19, e o sexto termo é 19. Poucos termos não determinam uma continuação única: é preciso que o enunciado especifique ou sugira a regra."
    },
    {
      "subtopicId": "MAT-17-002",
      "front": "Uma PA começa em 5 e tem razão 3. Qual é seu décimo termo e por que a fórmula usa n−1?",
      "back": "aₙ=a₁+(n−1)r. Assim, a₁₀=5+9×3=32. Do primeiro ao décimo termo ocorrem nove intervalos, não dez."
    },
    {
      "subtopicId": "MAT-17-003",
      "front": "Por que a soma dos dez primeiros termos 2, 4, 6, ... é 110 e não 100?",
      "back": "O décimo termo é 2+9×2=20. S₁₀=(a₁+a₁₀)×10/2=(2+20)×5=110. É preciso usar o último termo correto, não simplesmente 10×10."
    },
    {
      "subtopicId": "MAT-17-004",
      "front": "Uma PG começa em 3 e tem razão 2. Qual é o quinto termo e qual é a diferença entre razão da PG e razão da PA?",
      "back": "a₅=3×2⁴=48. Na PG a razão é o quociente aₙ₊₁/aₙ (se aₙ≠0); na PA é a diferença aₙ₊₁−aₙ."
    },
    {
      "subtopicId": "MAT-17-005",
      "front": "Uma PG tem 2, 6, 18, 54. Quanto somam os quatro primeiros termos e qual fórmula permite somar os n primeiros?",
      "back": "A soma é 2+6+18+54=80. Para q≠1, Sₙ=a₁(qⁿ−1)/(q−1); para q=1, Sₙ=n×a₁. O índice n indica quantas parcelas estão sendo somadas."
    }
  ],
  "MAT-18": [
    {
      "subtopicId": "MAT-18-001",
      "front": "Quantos metros há em 2,5 km? Qual a relação entre os prefixos quilo, centi e mili?",
      "back": "2,5 km=2.500 m. Quilo representa 10³ unidades, centi representa 10⁻² e mili representa 10⁻³ da unidade de referência."
    },
    {
      "subtopicId": "MAT-18-002",
      "front": "Um reservatório contém 0,75 m³ de água. Quantos litros há nele e por que 1 m³ não equivale a 1 litro?",
      "back": "Como 1 m³=1000 L, 0,75 m³=750 L. O litro é equivalente a um decímetro cúbico: 1 L=1 dm³."
    },
    {
      "subtopicId": "MAT-18-003",
      "front": "Uma atividade durou 2 h 35 min. Quantos minutos são e qual seu tempo em horas decimais?",
      "back": "2×60+35=155 minutos; 155/60=31/12 h, aproximadamente 2,5833 horas. 2 h 35 min não é 2,35 horas."
    },
    {
      "subtopicId": "MAT-18-004",
      "front": "Por que 1 m² corresponde a 10.000 cm², e não a 100 cm²?",
      "back": "Como 1 m=100 cm, a área de um quadrado de lado 1 m é 100 cm×100 cm=10.000 cm². O fator linear é elevado ao quadrado."
    },
    {
      "subtopicId": "MAT-18-005",
      "front": "Uma viagem percorre 90 km em 1h30. Qual é a velocidade média em km/h e em m/s?",
      "back": "1h30=1,5 h. A velocidade média escalar é 90/1,5=60 km/h. Convertendo, 60÷3,6≈16,67 m/s."
    }
  ]
,
  "MAT-19": [
    {
      "subtopicId": "MAT-19-001",
      "front": "Quando duas retas paralelas são cortadas por uma transversal, por que os ângulos alternos internos são iguais? E quanto somam dois ângulos adjacentes que formam uma reta?",
      "back": "Em paralelas cortadas por transversal, ângulos alternos internos e correspondentes têm a mesma medida. Dois ângulos adjacentes que formam uma linha reta são suplementares e somam 180°."
    },
    {
      "subtopicId": "MAT-19-002",
      "front": "É possível construir um triângulo com lados de 3, 4 e 8 unidades? E qual é a soma dos ângulos internos de qualquer triângulo plano?",
      "back": "Não: 3+4=7 não é maior que 8, contrariando a desigualdade triangular. Em geometria plana euclidiana, os três ângulos internos de um triângulo somam 180°."
    },
    {
      "subtopicId": "MAT-19-003",
      "front": "Dois triângulos têm ângulos correspondentes 40°, 60° e 80°. Isso prova congruência ou apenas semelhança? O que mais caracteriza triângulos congruentes?",
      "back": "A igualdade dos três ângulos garante semelhança, não congruência. Congruência exige mesma forma e mesmo tamanho, por critérios como LLL, LAL ou ALA com correspondências corretas."
    },
    {
      "subtopicId": "MAT-19-004",
      "front": "Quando podemos aplicar a²+b²=c² e qual lado é representado por c? Um triângulo de lados 6, 8 e 10 é retângulo?",
      "back": "A relação vale em triângulos retângulos, com a e b catetos e c a hipotenusa, oposta ao ângulo reto. Como 6²+8²=36+64=100=10², esse triângulo é retângulo."
    },
    {
      "subtopicId": "MAT-19-005",
      "front": "Uma moldura retangular mede 7 cm por 4 cm. Qual é o perímetro e como calcular sua diagonal?",
      "back": "O perímetro é 2(7+4)=22 cm. A diagonal mede √(7²+4²)=√65 cm, aproximadamente 8,06 cm."
    }
  ],
  "MAT-20": [
    {
      "subtopicId": "MAT-20-001",
      "front": "Qual é a soma dos ângulos internos de um pentágono simples convexo? O que caracteriza um paralelogramo e um trapézio?",
      "back": "Um pentágono tem soma dos ângulos internos de (5−2)×180°=540°. Paralelogramo tem dois pares de lados opostos paralelos; no uso escolar brasileiro, trapézio costuma ter exatamente um par de lados opostos paralelos."
    },
    {
      "subtopicId": "MAT-20-002",
      "front": "Um retângulo mede 8 m por 3 m. Qual é sua área? E por que a área de um triângulo com base 8 m e altura 3 m é metade disso?",
      "back": "Área do retângulo é 8×3=24 m². Um triângulo com base 8 m e altura perpendicular 3 m tem área 8×3/2=12 m²."
    },
    {
      "subtopicId": "MAT-20-003",
      "front": "Como calcular a área de um paralelogramo de base 9 cm e altura 4 cm? E a de um trapézio de bases 12 e 6 cm e altura 5 cm?",
      "back": "Paralelogramo: multiplique base pela altura perpendicular, A=9×4=36 cm². Trapézio: use a média das bases, A=(12+6)×5/2=45 cm²."
    },
    {
      "subtopicId": "MAT-20-004",
      "front": "Qual a diferença entre circunferência e círculo? Se o raio é 4 cm, quais são comprimento e área?",
      "back": "Circunferência é o contorno, comprimento C=2πr=8π cm. Círculo é a região interna delimitada pelo contorno, área A=πr²=16π cm²."
    },
    {
      "subtopicId": "MAT-20-005",
      "front": "Uma região em forma de L é obtida de um retângulo de 10×8 m retirando-se um quadrado de 3×3 m. Qual é a área restante?",
      "back": "Área do retângulo =80 m²; a abertura quadrada mede 9 m². A região restante possui 80−9=71 m²."
    }
  ]
,
  "MAT-21": [
    {
      "subtopicId": "MAT-21-001",
      "front": "O que caracteriza um prisma reto e como calcular o volume de uma caixa retangular de 6 m por 3 m por 2 m?",
      "back": "Prisma tem duas bases paralelas e congruentes. Em prisma reto, volume = área da base × altura. Na caixa retangular, V=6×3×2=36 m³; são três medidas de comprimento multiplicadas."
    },
    {
      "subtopicId": "MAT-21-002",
      "front": "Qual é o volume de um cubo de aresta 4 cm e de um cilindro de raio 3 cm e altura 5 cm?",
      "back": "Cubo: V=a³=4³=64 cm³. Cilindro circular reto: V=πr²h=π×3²×5=45π cm³. Não esqueça de elevar somente o raio ao quadrado."
    },
    {
      "subtopicId": "MAT-21-003",
      "front": "Por que uma pirâmide e um cone com mesma base e altura de um prisma ou cilindro correspondente têm apenas um terço do volume?",
      "back": "Para pirâmide e cone, V=A_base×h/3. A esfera tem fórmula específica V=4πr³/3. O fator 1/3 não vale para a esfera."
    },
    {
      "subtopicId": "MAT-21-004",
      "front": "Uma caixa retangular fechada tem dimensões 4, 3 e 2 cm. Como somar as áreas de suas seis faces?",
      "back": "A área total de paralelepípedo fechado é 2(ab+ac+bc); para 4, 3 e 2: 2(12+8+6)=52 cm². Não confunda esse resultado com volume 24 cm³."
    },
    {
      "subtopicId": "MAT-21-005",
      "front": "Como converter o volume de um reservatório de 2 m por 1,5 m por 1 m para litros?",
      "back": "Volume=2×1,5×1=3 m³. Como 1 m³=1.000 L, a capacidade máxima é 3.000 litros, desconsiderando paredes e espaço não preenchido."
    }
  ],
  "MAT-22": [
    {
      "subtopicId": "MAT-22-001",
      "front": "Uma tabela informa 8, 12 e 5 atendimentos em três turnos. Qual o total e qual a frequência relativa do segundo turno?",
      "back": "Total=8+12+5=25 atendimentos. Frequência relativa do segundo turno=12/25=48%. A soma das frequências relativas deve ser 100%."
    },
    {
      "subtopicId": "MAT-22-002",
      "front": "Se as vendas de janeiro a março foram 30, 45 e 40 unidades, qual mês teve maior valor e qual foi a variação de fevereiro para março?",
      "back": "Fevereiro teve o maior valor (45). De fevereiro para março houve redução de 5 unidades. Gráfico de linha destaca a evolução temporal; barras e colunas facilitam comparações."
    },
    {
      "subtopicId": "MAT-22-003",
      "front": "Em um gráfico de pizza, um setor de 72° representa qual percentual do total? Se o total é 150 pessoas, quantas estão nesse setor?",
      "back": "72/360=20% do círculo; 20% de 150=30 pessoas. Em gráfico de setores, os ângulos centrais somam 360°."
    },
    {
      "subtopicId": "MAT-22-004",
      "front": "Uma quantidade passa de 80 para 100 e depois para 90. Qual o crescimento do primeiro ao segundo período e a queda do segundo ao terceiro?",
      "back": "De 80 para 100: (100−80)/80=25% de aumento. De 100 para 90: (90−100)/100=−10% de variação, isto é, queda de 10%."
    },
    {
      "subtopicId": "MAT-22-005",
      "front": "Um relatório apresenta 90 pedidos recebidos, 60 concluídos e 15 ainda pendentes do mês anterior. É correto somar todos como novos pedidos?",
      "back": "Não. Os 15 pendentes são estoque anterior, não entradas novas. É necessário distinguir fluxo de entrada, conclusão e saldo, evitando somar categorias ou períodos diferentes."
    }
  ]
,
  "MAT-23": [
    {
      "subtopicId": "MAT-23-001",
      "front": "Em uma pesquisa com 800 servidores, apenas 100 responderam ao questionário. Quem é a população, quem é a amostra e o que é uma variável?",
      "back": "População: os 800 servidores do universo definido; amostra: os 100 respondentes. Variável é a característica observada, como tempo de serviço, faixa de idade ou setor."
    },
    {
      "subtopicId": "MAT-23-002",
      "front": "As notas 6, 8 e 10 têm média 8. Se os pesos forem 1, 2 e 3, a média continua sendo 8?",
      "back": "Não. Média simples=(6+8+10)/3=8; ponderada=(6×1+8×2+10×3)/(1+2+3)=52/6≈8,67."
    },
    {
      "subtopicId": "MAT-23-003",
      "front": "Na lista 3, 5, 5, 9, 20, qual é a mediana e qual é a moda? O 20 altera as duas da mesma maneira?",
      "back": "Mediana é o valor central após ordenar: 5. Moda é o valor de maior frequência: 5. O valor extremo 20 pode elevar a média, mas não altera esses dois resultados."
    },
    {
      "subtopicId": "MAT-23-004",
      "front": "Duas séries têm médias iguais a 10: A=(9,10,11) e B=(2,10,18). Qual tem maior amplitude e por quê?",
      "back": "A amplitude de A é 11−9=2; a de B é 18−2=16. B tem maior espalhamento, embora as médias sejam iguais."
    },
    {
      "subtopicId": "MAT-23-005",
      "front": "Uma unidade atende 10 pessoas em um dia e outra atende 90. A média simples dos tempos médios das unidades é uma média adequada para os 100 atendimentos?",
      "back": "Não necessariamente. A média geral dos atendimentos deve ponderar os tempos médios de cada unidade pela quantidade atendida: 10 e 90."
    }
  ],
  "MAT-24": [
    {
      "subtopicId": "MAT-24-001",
      "front": "Um atendimento pode ser realizado presencialmente em 3 guichês ou virtualmente em 2 canais distintos. Quantas opções há? E quantos pares guichê×turno se há 4 turnos?",
      "back": "Escolhas exclusivas: 3+2=5 opções. Etapas combinadas: 3×4=12 pares guichê-turno."
    },
    {
      "subtopicId": "MAT-24-002",
      "front": "Escolher 2 representantes entre 5 pessoas dá a mesma quantidade de possibilidades que distribuir presidente e vice entre as mesmas 5?",
      "back": "Não. Escolha sem ordem: C(5,2)=10. Presidente e vice são funções diferentes: A(5,2)=5×4=20."
    },
    {
      "subtopicId": "MAT-24-003",
      "front": "Lançar um dado comum de seis faces produz qual espaço amostral? O evento “número par” tem quais resultados?",
      "back": "S={1,2,3,4,5,6}. Evento par E={2,4,6}; é subconjunto de S e contém três resultados."
    },
    {
      "subtopicId": "MAT-24-004",
      "front": "Em um dado honesto, qual a probabilidade de sair número ímpar? Qual é a chance do evento complementar?",
      "back": "Há três ímpares em seis faces: P(ímpar)=3/6=1/2. Complementar (par) também tem chance 1/2."
    },
    {
      "subtopicId": "MAT-24-005",
      "front": "Uma caixa tem 3 fichas azuis e 2 vermelhas. Ao retirar duas sem reposição, a probabilidade de ambas serem azuis é 3/5×3/5?",
      "back": "Não. Sem reposição, após retirar uma azul restam 2 azuis entre 4 fichas: P=3/5×2/4=3/10."
    }
  ]
});
