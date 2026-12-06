/** E04 — substituições imutáveis. Os objetos originais permanecem no banco
 * histórico e nunca recebem índices de alternativas de outra versão. */
export const QUESTION_REVISIONS = Object.freeze({
 'Q-MAT-02-001-02': Object.freeze({
  id:'Q-MAT-02-001-02-V2', version:2, previousId:'Q-MAT-02-001-02',
  options:Object.freeze(['2/3','3/4','4/6','3/5']),
  optionComments:Object.freeze([
   'Correta: MDC(24,36)=12; 24/36 = 2/3.',
   '3/4 não é equivalente a 24/36.',
   '4/6 é equivalente, mas ainda simplificável.',
   '3/5 não é equivalente: 3×36=108, enquanto 5×24=120.'
  ])
 }),
 'Q-MAT-02-004-04': Object.freeze({
  id:'Q-MAT-02-004-04-V2', version:2, previousId:'Q-MAT-02-004-04',
  options:Object.freeze(['9/20','5/11','5/9','4/9']),
  optionComments:Object.freeze([
   '9/20 = 0,45 exato, sem repetição indefinida.',
   'Correta: se x=0,454545..., então 100x−x=45; assim, x=45/99=5/11, fração irredutível.',
   '5/9 = 0,555..., período 5, diferente do período 45.',
   '4/9 = 0,444..., período 4.'
  ])
 })
,
 "Q-MAT-01-001-01": Object.freeze({
  "id": "Q-MAT-01-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-01-001-01",
  "stem": "Qualquer número racional pode ser escrito como um inteiro, sem introduzir uma parte fracionária.",
  "answer": 1,
  "explanation": "1/2 é racional, mas não pertence aos inteiros. Não inverta a inclusão entre inteiros e racionais.",
  "trap": "Não inverta a inclusão entre inteiros e racionais.",
  "optionComments": Object.freeze([
    "Incorreto: 1/2 é racional, mas não pertence aos inteiros. Não inverta a inclusão entre inteiros e racionais.",
    "Correto: 1/2 é racional, mas não pertence aos inteiros. Não inverta a inclusão entre inteiros e racionais."
  ])
}),
 "Q-MAT-01-004-01": Object.freeze({
  "id": "Q-MAT-01-004-01-V2",
  "version": 2,
  "previousId": "Q-MAT-01-004-01",
  "stem": "O quociente de dois números negativos diferentes de zero é necessariamente negativo.",
  "answer": 1,
  "explanation": "A divisão de dois números negativos é positiva, por exemplo (−12)/(−3)=4.",
  "trap": "Não confunda sinais iguais com sinais diferentes.",
  "optionComments": Object.freeze([
    "Incorreto: A divisão de dois números negativos é positiva, por exemplo (−12)/(−3)=4.",
    "Correto: A divisão de dois números negativos é positiva, por exemplo (−12)/(−3)=4."
  ])
}),
 "Q-MAT-06-001-01": Object.freeze({
  "id": "Q-MAT-06-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-06-001-01",
  "stem": "Uma equipe que conclui 54 processos em 6 horas possui taxa média de 6 processos por hora.",
  "answer": 1,
  "explanation": "A taxa é a quantidade dividida pelo tempo: 54/6=9 processos por hora.",
  "trap": "Divida a produção pelo intervalo de tempo.",
  "optionComments": Object.freeze([
    "Incorreto: A taxa é a quantidade dividida pelo tempo: 54/6=9 processos por hora.",
    "Correto: A taxa é a quantidade dividida pelo tempo: 54/6=9 processos por hora."
  ])
}),
 "Q-MAT-06-004-01": Object.freeze({
  "id": "Q-MAT-06-004-01-V2",
  "version": 2,
  "previousId": "Q-MAT-06-004-01",
  "stem": "Para uma mesma tarefa, triplicar a quantidade de trabalhadores com produtividade individual fixa também triplica o prazo.",
  "answer": 1,
  "explanation": "Com trabalho e produtividade fixa, o prazo é inversamente proporcional à equipe; passa a um terço.",
  "trap": "Não confunda proporcionalidade direta com inversa.",
  "optionComments": Object.freeze([
    "Incorreto: Com trabalho e produtividade fixa, o prazo é inversamente proporcional à equipe; passa a um terço.",
    "Correto: Com trabalho e produtividade fixa, o prazo é inversamente proporcional à equipe; passa a um terço."
  ])
}),
 "Q-MAT-07-001-01": Object.freeze({
  "id": "Q-MAT-07-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-07-001-01",
  "stem": "Mantido o preço unitário, se quatro cadernos custam R$ 32, sete cadernos custam R$ 48.",
  "answer": 1,
  "explanation": "Cada caderno custa R$ 8, portanto sete custam R$ 56. Calcule o valor unitário antes de multiplicar.",
  "trap": "Calcule o valor unitário antes de multiplicar.",
  "optionComments": Object.freeze([
    "Incorreto: Cada caderno custa R$ 8, portanto sete custam R$ 56. Calcule o valor unitário antes de multiplicar.",
    "Correto: Cada caderno custa R$ 8, portanto sete custam R$ 56. Calcule o valor unitário antes de multiplicar."
  ])
}),
 "Q-MAT-07-002-01": Object.freeze({
  "id": "Q-MAT-07-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-07-002-01",
  "stem": "Com produtividade individual constante e mesma tarefa, uma equipe de nove servidores leva dois terços do prazo de uma equipe de seis.",
  "answer": 0,
  "explanation": "A razão dos prazos é inversa à das equipes: 6/9=2/3. Mantenha o total de trabalho fixo.",
  "trap": "Mantenha o total de trabalho fixo.",
  "optionComments": Object.freeze([
    "Correto: A razão dos prazos é inversa à das equipes: 6/9=2/3. Mantenha o total de trabalho fixo.",
    "Incorreto: A razão dos prazos é inversa à das equipes: 6/9=2/3. Mantenha o total de trabalho fixo."
  ])
}),
 "Q-MAT-08-001-01": Object.freeze({
  "id": "Q-MAT-08-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-08-001-01",
  "stem": "A porcentagem 7,5% pode ser representada pela fração 3/20.",
  "answer": 1,
  "explanation": "7,5/100=75/1000=3/40; 3/20 corresponde a 15%. Converta o percentual dividindo por 100.",
  "trap": "Converta o percentual dividindo por 100.",
  "optionComments": Object.freeze([
    "Incorreto: 7,5/100=75/1000=3/40; 3/20 corresponde a 15%. Converta o percentual dividindo por 100.",
    "Correto: 7,5/100=75/1000=3/40; 3/20 corresponde a 15%. Converta o percentual dividindo por 100."
  ])
}),
 "Q-MAT-08-002-01": Object.freeze({
  "id": "Q-MAT-08-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-08-002-01",
  "stem": "Se 36 solicitações correspondem a 12% de todas as solicitações, o total é de 300.",
  "answer": 0,
  "explanation": "O total é 36/0,12=300, pois 12% de 300 é 36. Não use a parte como base do percentual.",
  "trap": "Não use a parte como base do percentual.",
  "optionComments": Object.freeze([
    "Correto: O total é 36/0,12=300, pois 12% de 300 é 36. Não use a parte como base do percentual.",
    "Incorreto: O total é 36/0,12=300, pois 12% de 300 é 36. Não use a parte como base do percentual."
  ])
}),
 "Q-MAT-09-001-01": Object.freeze({
  "id": "Q-MAT-09-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-09-001-01",
  "stem": "A soma do capital inicial com os juros simples acumulados corresponde somente ao valor dos juros.",
  "answer": 1,
  "explanation": "Essa soma é o montante M=C+J, não o valor isolado de J. Diferencie principal, juros e montante.",
  "trap": "Diferencie principal, juros e montante.",
  "optionComments": Object.freeze([
    "Incorreto: Essa soma é o montante M=C+J, não o valor isolado de J. Diferencie principal, juros e montante.",
    "Correto: Essa soma é o montante M=C+J, não o valor isolado de J. Diferencie principal, juros e montante."
  ])
}),
 "Q-MAT-09-002-01": Object.freeze({
  "id": "Q-MAT-09-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-09-002-01",
  "stem": "Com capital fixo de R$ 800 e taxa simples de 4% por período, os juros acumulados aumentam R$ 32 a cada período completo.",
  "answer": 0,
  "explanation": "Em juros simples a parcela por período é C×i=800×0,04=32. Não aplique juros sobre juros no regime simples.",
  "trap": "Não aplique juros sobre juros no regime simples.",
  "optionComments": Object.freeze([
    "Correto: Em juros simples a parcela por período é C×i=800×0,04=32. Não aplique juros sobre juros no regime simples.",
    "Incorreto: Em juros simples a parcela por período é C×i=800×0,04=32. Não aplique juros sobre juros no regime simples."
  ])
}),
 "Q-MAT-13-001-01": Object.freeze({
  "id": "Q-MAT-13-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-13-001-01",
  "stem": "Multiplicar ambos os membros de uma equação por zero preserva necessariamente o conjunto de soluções original.",
  "answer": 1,
  "explanation": "A equação x=1 vira 0=0, que admite todo real; a operação não é reversível.",
  "trap": "Só multiplique por valor não nulo ao preservar equivalência.",
  "optionComments": Object.freeze([
    "Incorreto: A equação x=1 vira 0=0, que admite todo real; a operação não é reversível.",
    "Correto: A equação x=1 vira 0=0, que admite todo real; a operação não é reversível."
  ])
}),
 "Q-MAT-13-002-01": Object.freeze({
  "id": "Q-MAT-13-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-13-002-01",
  "stem": "A equação 3(x−2)=3x−6 é satisfeita por todo número real x.",
  "answer": 0,
  "explanation": "A distributiva transforma o membro esquerdo em 3x−6, idêntico ao direito.",
  "trap": "Identidades não impõem uma solução isolada.",
  "optionComments": Object.freeze([
    "Correto: A distributiva transforma o membro esquerdo em 3x−6, idêntico ao direito.",
    "Incorreto: A distributiva transforma o membro esquerdo em 3x−6, idêntico ao direito."
  ])
}),
 "Q-MAT-15-001-01": Object.freeze({
  "id": "Q-MAT-15-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-15-001-01",
  "stem": "A igualdade 0x²+3x−6=0 é de segundo grau porque contém o termo escrito x².",
  "answer": 1,
  "explanation": "O coeficiente quadrático é zero; resta 3x−6=0, uma equação de primeiro grau.",
  "trap": "Verifique se o coeficiente de maior grau é não nulo.",
  "optionComments": Object.freeze([
    "Incorreto: O coeficiente quadrático é zero; resta 3x−6=0, uma equação de primeiro grau.",
    "Correto: O coeficiente quadrático é zero; resta 3x−6=0, uma equação de primeiro grau."
  ])
}),
 "Q-MAT-15-002-01": Object.freeze({
  "id": "Q-MAT-15-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-15-002-01",
  "stem": "Para x²−4x+4=0, o discriminante é zero e há uma única raiz real distinta.",
  "answer": 0,
  "explanation": "Δ=16−16=0; a raiz dupla é x=2, uma raiz real distinta. Diferencie multiplicidade de número de raízes distintas.",
  "trap": "Diferencie multiplicidade de número de raízes distintas.",
  "optionComments": Object.freeze([
    "Correto: Δ=16−16=0; a raiz dupla é x=2, uma raiz real distinta. Diferencie multiplicidade de número de raízes distintas.",
    "Incorreto: Δ=16−16=0; a raiz dupla é x=2, uma raiz real distinta. Diferencie multiplicidade de número de raízes distintas."
  ])
}),
 "Q-MAT-16-001-01": Object.freeze({
  "id": "Q-MAT-16-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-16-001-01",
  "stem": "A relação {(1,3),(2,3)} representa uma função com domínio igual a {1,2}.",
  "answer": 0,
  "explanation": "Cada entrada recebe exatamente uma imagem; imagens iguais para entradas diferentes são permitidas.",
  "trap": "Unicidade é exigida por entrada, não por saída.",
  "optionComments": Object.freeze([
    "Correto: Cada entrada recebe exatamente uma imagem; imagens iguais para entradas diferentes são permitidas.",
    "Incorreto: Cada entrada recebe exatamente uma imagem; imagens iguais para entradas diferentes são permitidas."
  ])
}),
 "Q-MAT-16-002-01": Object.freeze({
  "id": "Q-MAT-16-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-16-002-01",
  "stem": "A função f(x)=−3x+9 é crescente porque o termo independente é positivo.",
  "answer": 1,
  "explanation": "O coeficiente angular −3 é negativo; f é decrescente e tem zero em x=3.",
  "trap": "O sinal da inclinação não depende do termo constante.",
  "optionComments": Object.freeze([
    "Incorreto: O coeficiente angular −3 é negativo; f é decrescente e tem zero em x=3.",
    "Correto: O coeficiente angular −3 é negativo; f é decrescente e tem zero em x=3."
  ])
}),
 "Q-MAT-17-001-01": Object.freeze({
  "id": "Q-MAT-17-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-17-001-01",
  "stem": "Na sequência 5, 9, 13, 17, ... de diferença constante quatro, o sétimo termo é 33.",
  "answer": 1,
  "explanation": "O sétimo termo é 5+6×4=29, e 33 seria o oitavo. Conte n−1 acréscimos a partir do primeiro termo.",
  "trap": "Conte n−1 acréscimos a partir do primeiro termo.",
  "optionComments": Object.freeze([
    "Incorreto: O sétimo termo é 5+6×4=29, e 33 seria o oitavo. Conte n−1 acréscimos a partir do primeiro termo.",
    "Correto: O sétimo termo é 5+6×4=29, e 33 seria o oitavo. Conte n−1 acréscimos a partir do primeiro termo."
  ])
}),
 "Q-MAT-17-002-01": Object.freeze({
  "id": "Q-MAT-17-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-17-002-01",
  "stem": "Numa PA de primeiro termo 14 e razão −2, o sexto termo é 4.",
  "answer": 0,
  "explanation": "A fórmula a₆=14+(6−1)×(−2) fornece 4. O índice seis exige cinco passos.",
  "trap": "O índice seis exige cinco passos.",
  "optionComments": Object.freeze([
    "Correto: A fórmula a₆=14+(6−1)×(−2) fornece 4. O índice seis exige cinco passos.",
    "Incorreto: A fórmula a₆=14+(6−1)×(−2) fornece 4. O índice seis exige cinco passos."
  ])
}),
 "Q-MAT-18-001-01": Object.freeze({
  "id": "Q-MAT-18-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-18-001-01",
  "stem": "Um comprimento de 2,5 metros equivale exatamente a 250 centímetros.",
  "answer": 0,
  "explanation": "Como 1 m=100 cm, 2,5×100=250 cm. Converta usando a relação correta entre unidades lineares.",
  "trap": "Converta usando a relação correta entre unidades lineares.",
  "optionComments": Object.freeze([
    "Correto: Como 1 m=100 cm, 2,5×100=250 cm. Converta usando a relação correta entre unidades lineares.",
    "Incorreto: Como 1 m=100 cm, 2,5×100=250 cm. Converta usando a relação correta entre unidades lineares."
  ])
}),
 "Q-MAT-18-002-01": Object.freeze({
  "id": "Q-MAT-18-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-18-002-01",
  "stem": "Uma capacidade de 0,4 m³ equivale a 40 litros.",
  "answer": 1,
  "explanation": "1 m³=1000 L, logo 0,4 m³=400 L. Em capacidade, use a equivalência de 1000 L por metro cúbico.",
  "trap": "Em capacidade, use a equivalência de 1000 L por metro cúbico.",
  "optionComments": Object.freeze([
    "Incorreto: 1 m³=1000 L, logo 0,4 m³=400 L. Em capacidade, use a equivalência de 1000 L por metro cúbico.",
    "Correto: 1 m³=1000 L, logo 0,4 m³=400 L. Em capacidade, use a equivalência de 1000 L por metro cúbico."
  ])
}),
 "Q-MAT-21-001-01": Object.freeze({
  "id": "Q-MAT-21-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-21-001-01",
  "stem": "Um prisma de área da base 8 cm² e altura perpendicular 5 cm possui volume de 13 cm³.",
  "answer": 1,
  "explanation": "O volume é 8×5=40 cm³, não a soma das medidas. Multiplique área da base por altura.",
  "trap": "Multiplique área da base por altura.",
  "optionComments": Object.freeze([
    "Incorreto: O volume é 8×5=40 cm³, não a soma das medidas. Multiplique área da base por altura.",
    "Correto: O volume é 8×5=40 cm³, não a soma das medidas. Multiplique área da base por altura."
  ])
}),
 "Q-MAT-21-002-01": Object.freeze({
  "id": "Q-MAT-21-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-21-002-01",
  "stem": "Dobrar a altura de um cilindro sem modificar o raio de sua base duplica o volume.",
  "answer": 0,
  "explanation": "Como V=πr²h, com r fixo o volume varia diretamente com h. Identifique qual dimensão está variando.",
  "trap": "Identifique qual dimensão está variando.",
  "optionComments": Object.freeze([
    "Correto: Como V=πr²h, com r fixo o volume varia diretamente com h. Identifique qual dimensão está variando.",
    "Incorreto: Como V=πr²h, com r fixo o volume varia diretamente com h. Identifique qual dimensão está variando."
  ])
}),
 "Q-MAT-22-001-01": Object.freeze({
  "id": "Q-MAT-22-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-22-001-01",
  "stem": "Uma categoria com 8 ocorrências num total de 40 tem frequência relativa de 20%.",
  "answer": 0,
  "explanation": "A frequência relativa é 8/40=0,2=20%. Use o total de ocorrências como denominador.",
  "trap": "Use o total de ocorrências como denominador.",
  "optionComments": Object.freeze([
    "Correto: A frequência relativa é 8/40=0,2=20%. Use o total de ocorrências como denominador.",
    "Incorreto: A frequência relativa é 8/40=0,2=20%. Use o total de ocorrências como denominador."
  ])
}),
 "Q-MAT-22-002-01": Object.freeze({
  "id": "Q-MAT-22-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-22-002-01",
  "stem": "Um gráfico de colunas apresenta 18, 27 e 22 unidades, respectivamente. A primeira coluna é a de maior valor.",
  "answer": 1,
  "explanation": "27 é maior que 22 e 18, por isso a segunda coluna representa o maior valor.",
  "trap": "Compare os valores, não a posição visual isoladamente.",
  "optionComments": Object.freeze([
    "Incorreto: 27 é maior que 22 e 18, por isso a segunda coluna representa o maior valor.",
    "Correto: 27 é maior que 22 e 18, por isso a segunda coluna representa o maior valor."
  ])
}),
 "Q-MAT-23-001-01": Object.freeze({
  "id": "Q-MAT-23-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-23-001-01",
  "stem": "Em uma pesquisa sobre 500 servidores, entrevistar 80 deles constitui uma amostragem da população de interesse.",
  "answer": 0,
  "explanation": "A população tem 500 servidores; os 80 selecionados são uma amostra.",
  "trap": "Diferencie o universo estudado do grupo selecionado.",
  "optionComments": Object.freeze([
    "Correto: A população tem 500 servidores; os 80 selecionados são uma amostra.",
    "Incorreto: A população tem 500 servidores; os 80 selecionados são uma amostra."
  ])
}),
 "Q-MAT-23-002-01": Object.freeze({
  "id": "Q-MAT-23-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-23-002-01",
  "stem": "A média aritmética dos valores 3, 6, 9 e 14 é igual a 9.",
  "answer": 1,
  "explanation": "A soma é 32 e há quatro valores; 32/4=8. Divida a soma pelo número de observações.",
  "trap": "Divida a soma pelo número de observações.",
  "optionComments": Object.freeze([
    "Incorreto: A soma é 32 e há quatro valores; 32/4=8. Divida a soma pelo número de observações.",
    "Correto: A soma é 32 e há quatro valores; 32/4=8. Divida a soma pelo número de observações."
  ])
}),
 "Q-MAT-24-001-01": Object.freeze({
  "id": "Q-MAT-24-001-01-V2",
  "version": 2,
  "previousId": "Q-MAT-24-001-01",
  "stem": "Escolher uma entre cinco cores e um entre três tamanhos produz oito combinações distintas.",
  "answer": 1,
  "explanation": "Para cada cor há três tamanhos; 5×3=15 combinações. Para escolhas sucessivas independentes, multiplique.",
  "trap": "Para escolhas sucessivas independentes, multiplique.",
  "optionComments": Object.freeze([
    "Incorreto: Para cada cor há três tamanhos; 5×3=15 combinações. Para escolhas sucessivas independentes, multiplique.",
    "Correto: Para cada cor há três tamanhos; 5×3=15 combinações. Para escolhas sucessivas independentes, multiplique."
  ])
}),
 "Q-MAT-24-002-01": Object.freeze({
  "id": "Q-MAT-24-002-01-V2",
  "version": 2,
  "previousId": "Q-MAT-24-002-01",
  "stem": "Entre seis pessoas distintas, há 15 comissões de duas pessoas quando não existem cargos.",
  "answer": 0,
  "explanation": "A ordem é irrelevante: C(6,2)=6×5/2=15. Divida pelas duas ordens possíveis de cada par.",
  "trap": "Divida pelas duas ordens possíveis de cada par.",
  "optionComments": Object.freeze([
    "Correto: A ordem é irrelevante: C(6,2)=6×5/2=15. Divida pelas duas ordens possíveis de cada par.",
    "Incorreto: A ordem é irrelevante: C(6,2)=6×5/2=15. Divida pelas duas ordens possíveis de cada par."
  ])
}),
 "Q-RAC-04-001-01": Object.freeze({
  "id": "Q-RAC-04-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-04-001-01",
  "stem": "A negação da conjunção p∧q é equivalente a ¬p∨¬q.",
  "answer": 0,
  "explanation": "Pela lei de De Morgan, negar a conjunção produz a disjunção das negações.",
  "trap": "Na negação, troque o conectivo e negue cada termo.",
  "optionComments": Object.freeze([
    "Correto: Pela lei de De Morgan, negar a conjunção produz a disjunção das negações.",
    "Incorreto: Pela lei de De Morgan, negar a conjunção produz a disjunção das negações."
  ])
}),
 "Q-RAC-04-002-01": Object.freeze({
  "id": "Q-RAC-04-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-04-002-01",
  "stem": "A condicional p→q equivale à conjunção ¬p∧q em todas as linhas da tabela-verdade.",
  "answer": 1,
  "explanation": "Para p=F e q=F, a condicional é V, mas ¬p∧q é F. Não troque a disjunção da equivalência por conjunção.",
  "trap": "Não troque a disjunção da equivalência por conjunção.",
  "optionComments": Object.freeze([
    "Incorreto: Para p=F e q=F, a condicional é V, mas ¬p∧q é F. Não troque a disjunção da equivalência por conjunção.",
    "Correto: Para p=F e q=F, a condicional é V, mas ¬p∧q é F. Não troque a disjunção da equivalência por conjunção."
  ])
}),
 "Q-RAC-07-001-01": Object.freeze({
  "id": "Q-RAC-07-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-07-001-01",
  "stem": "Para B={1,3,5}, o conjunto {3,4} é subconjunto de B.",
  "answer": 1,
  "explanation": "4 não pertence a B; nem todos os elementos de {3,4} pertencem a B.",
  "trap": "Subconjunto exige que todos os elementos pertençam ao conjunto maior.",
  "optionComments": Object.freeze([
    "Incorreto: 4 não pertence a B; nem todos os elementos de {3,4} pertencem a B.",
    "Correto: 4 não pertence a B; nem todos os elementos de {3,4} pertencem a B."
  ])
}),
 "Q-RAC-07-002-01": Object.freeze({
  "id": "Q-RAC-07-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-07-002-01",
  "stem": "Para A={1,3,5} e B={3,5,7}, o conjunto A∩B é {3,5}.",
  "answer": 0,
  "explanation": "Os elementos comuns aos dois conjuntos são precisamente 3 e 5.",
  "trap": "Interseção exige pertinência simultânea.",
  "optionComments": Object.freeze([
    "Correto: Os elementos comuns aos dois conjuntos são precisamente 3 e 5.",
    "Incorreto: Os elementos comuns aos dois conjuntos são precisamente 3 e 5."
  ])
}),
 "Q-RAC-08-001-01": Object.freeze({
  "id": "Q-RAC-08-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-08-001-01",
  "stem": "Na sequência 3,12,6,24,9,36, os termos de posições ímpares formam uma PA de razão 3.",
  "answer": 0,
  "explanation": "As posições 1,3,5 contêm 3,6,9, com incrementos de 3. Analise subsequências separadamente.",
  "trap": "Analise subsequências separadamente.",
  "optionComments": Object.freeze([
    "Correto: As posições 1,3,5 contêm 3,6,9, com incrementos de 3. Analise subsequências separadamente.",
    "Incorreto: As posições 1,3,5 contêm 3,6,9, com incrementos de 3. Analise subsequências separadamente."
  ])
}),
 "Q-RAC-08-002-01": Object.freeze({
  "id": "Q-RAC-08-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-08-002-01",
  "stem": "As diferenças consecutivas da sequência 1,4,9,16,25 são constantes.",
  "answer": 1,
  "explanation": "As diferenças são 3,5,7,9, portanto não constantes. Calcule cada diferença adjacente.",
  "trap": "Calcule cada diferença adjacente.",
  "optionComments": Object.freeze([
    "Incorreto: As diferenças são 3,5,7,9, portanto não constantes. Calcule cada diferença adjacente.",
    "Correto: As diferenças são 3,5,7,9, portanto não constantes. Calcule cada diferença adjacente."
  ])
}),
 "Q-RAC-09-001-01": Object.freeze({
  "id": "Q-RAC-09-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-09-001-01",
  "stem": "Com posições distintas, se Ana precede Bruno e Bruno precede Caio, então Ana precede Caio.",
  "answer": 0,
  "explanation": "A relação de precedência é transitiva: A<B e B<C implicam A<C.",
  "trap": "Não confunda preceder com preceder imediatamente.",
  "optionComments": Object.freeze([
    "Correto: A relação de precedência é transitiva: A<B e B<C implicam A<C.",
    "Incorreto: A relação de precedência é transitiva: A<B e B<C implicam A<C."
  ])
}),
 "Q-RAC-09-002-01": Object.freeze({
  "id": "Q-RAC-09-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-09-002-01",
  "stem": "Em cadeiras numeradas da esquerda para a direita, Ana imediatamente à esquerda de Beto implica posição(Ana)=posição(Beto)+1.",
  "answer": 1,
  "explanation": "O assento de Ana tem número uma unidade menor: posição(Ana)=posição(Beto)−1.",
  "trap": "Observe a orientação da numeração.",
  "optionComments": Object.freeze([
    "Incorreto: O assento de Ana tem número uma unidade menor: posição(Ana)=posição(Beto)−1.",
    "Correto: O assento de Ana tem número uma unidade menor: posição(Ana)=posição(Beto)−1."
  ])
}),
 "Q-RAC-10-001-01": Object.freeze({
  "id": "Q-RAC-10-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-10-001-01",
  "stem": "Em uma associação um a um, atribuir a tarefa X a Ana não impede que Bruno receba a mesma tarefa.",
  "answer": 1,
  "explanation": "Uma associação um a um proíbe reutilizar X para outra pessoa.",
  "trap": "Aplique a restrição de exclusividade a todas as linhas.",
  "optionComments": Object.freeze([
    "Incorreto: Uma associação um a um proíbe reutilizar X para outra pessoa.",
    "Correto: Uma associação um a um proíbe reutilizar X para outra pessoa."
  ])
}),
 "Q-RAC-10-002-01": Object.freeze({
  "id": "Q-RAC-10-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-10-002-01",
  "stem": "Em uma associação bijetiva, se B pode receber azul ou verde e azul é atribuído a C, então B recebe verde.",
  "answer": 0,
  "explanation": "A atribuição a C elimina azul para B; sobra apenas verde. Propague as exclusões até restar uma possibilidade.",
  "trap": "Propague as exclusões até restar uma possibilidade.",
  "optionComments": Object.freeze([
    "Correto: A atribuição a C elimina azul para B; sobra apenas verde. Propague as exclusões até restar uma possibilidade.",
    "Incorreto: A atribuição a C elimina azul para B; sobra apenas verde. Propague as exclusões até restar uma possibilidade."
  ])
}),
 "Q-RAC-13-001-01": Object.freeze({
  "id": "Q-RAC-13-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-13-001-01",
  "stem": "Se a regra é que todo processo arquivado recebeu despacho, receber despacho é condição necessária para o arquivamento.",
  "answer": 0,
  "explanation": "Arquivamento implica despacho; sem despacho, não há arquivamento pela contrapositiva.",
  "trap": "Diferencie condição necessária de suficiente.",
  "optionComments": Object.freeze([
    "Correto: Arquivamento implica despacho; sem despacho, não há arquivamento pela contrapositiva.",
    "Incorreto: Arquivamento implica despacho; sem despacho, não há arquivamento pela contrapositiva."
  ])
}),
 "Q-RAC-13-002-01": Object.freeze({
  "id": "Q-RAC-13-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-13-002-01",
  "stem": "Das regras A→B e B→C, sabendo apenas que C é verdadeira, conclui-se necessariamente que A é verdadeira.",
  "answer": 1,
  "explanation": "Com A=F, B=F e C=V, ambas as regras e C são verdadeiras, mas A é falsa.",
  "trap": "Evite afirmar o antecedente a partir do consequente.",
  "optionComments": Object.freeze([
    "Incorreto: Com A=F, B=F e C=V, ambas as regras e C são verdadeiras, mas A é falsa.",
    "Correto: Com A=F, B=F e C=V, ambas as regras e C são verdadeiras, mas A é falsa."
  ])
}),
 "Q-RAC-14-001-01": Object.freeze({
  "id": "Q-RAC-14-001-01-V2",
  "version": 2,
  "previousId": "Q-RAC-14-001-01",
  "stem": "Na sequência ↑, →, ↓, ←, com giros sucessivos de 90° no sentido horário, o sexto símbolo é ↓.",
  "answer": 1,
  "explanation": "O quinto símbolo é ↑ e o sexto é →, pois o ciclo possui quatro passos.",
  "trap": "Conte os giros desde a primeira figura.",
  "optionComments": Object.freeze([
    "Incorreto: O quinto símbolo é ↑ e o sexto é →, pois o ciclo possui quatro passos.",
    "Correto: O quinto símbolo é ↑ e o sexto é →, pois o ciclo possui quatro passos."
  ])
}),
 "Q-RAC-14-002-01": Object.freeze({
  "id": "Q-RAC-14-002-01-V2",
  "version": 2,
  "previousId": "Q-RAC-14-002-01",
  "stem": "Na reflexão de (−4,3) no eixo vertical de um plano cartesiano usual, a imagem é (4,3).",
  "answer": 0,
  "explanation": "Refletir no eixo vertical troca o sinal de x e mantém y. Não confunda reflexão no eixo vertical com horizontal.",
  "trap": "Não confunda reflexão no eixo vertical com horizontal.",
  "optionComments": Object.freeze([
    "Correto: Refletir no eixo vertical troca o sinal de x e mantém y. Não confunda reflexão no eixo vertical com horizontal.",
    "Incorreto: Refletir no eixo vertical troca o sinal de x e mantém y. Não confunda reflexão no eixo vertical com horizontal."
  ])
}),
});
