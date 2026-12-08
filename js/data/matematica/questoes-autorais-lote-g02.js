/** G02 — MAT-12; inéditas, elaboradas para estudo. */
export const MAT_AUTHORIAL_G02=Object.freeze([
  {
    "id": "Q-MAT-12-001-05",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um almoxarifado, há x pastas em estoque. Um terço delas é reservado e, em seguida, chegam 12 pastas que ficam disponíveis. A expressão para as pastas disponíveis é 2(x+12)/3, supondo x múltiplo de 3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: As 12 novas pastas não sofrem a reserva de um terço. A fórmula acrescenta somente 8 delas.",
      "Correta: Restam 2x/3 da quantidade inicial, e as 12 novas ficam disponíveis: 2x/3+12."
    ],
    "explanation": "Primeiro, subtraia x/3 de x: x−x/3=2x/3. Depois, acrescente 12. A fórmula dada equivale a 2x/3+8, quatro pastas a menos.",
    "concept": "A ordem temporal determina o alcance de uma operação algébrica.",
    "trap": "Distribuir a fração sobre o acréscimo posterior.",
    "examTip": "Traduza cada etapa na ordem em que ocorre; use parênteses quando o cálculo incide sobre todo o saldo.",
    "newExample": "De y formulários, metade fica retida e 8 chegam depois: disponíveis=y/2+8.",
    "challenge": "De 90 caixas, 2/5 são reservadas e chegam 15 livres. Quantas disponíveis?",
    "desafioResposta": "90×3/5+15=69.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-001-06",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma gráfica cobra taxa única de R$ f por pedido e R$ p por página. Uma secretaria fará dois pedidos iguais, cada um com n páginas. O fornecedor oferece reduzir em 10% apenas o valor das páginas em ambos. Qual expressão é o custo total?",
    "options": [
      "1,8(f+np)",
      "2f+1,8np",
      "f+1,8np",
      "2(f+np)−0,1np"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Desconta 10% também das duas taxas fixas.",
      "Correta: São duas taxas inteiras e 90% do valor das 2n páginas.",
      "Incorreta: Cobra apenas uma taxa, embora haja dois pedidos.",
      "Incorreta: Subtrai desconto sobre um único pedido de páginas."
    ],
    "explanation": "Cada pedido custa f+0,9np. Somando os dois, 2(f+0,9np)=2f+1,8np.",
    "concept": "O preço variável e a taxa fixa são parcelas distintas; o desconto incide apenas na parcela indicada.",
    "trap": "Aplicar o percentual ao total ou esquecer a repetição da taxa.",
    "examTip": "Separe parcelas fixas e variáveis antes de aplicar percentuais.",
    "newExample": "Três serviços com taxa de 20 e custo variável 50, desconto de 20% apenas no variável: 3(20+40)=180.",
    "challenge": "Dois pedidos com f=15, p=2, n=20. Qual o custo com a oferta?",
    "desafioResposta": "2×15+1,8×2×20=102.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-001-07",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Um setor protocolou x pedidos em janeiro. Em fevereiro foram 15 a mais que em janeiro; em março foram 20% a menos que em fevereiro. O total trimestral é ___; a diferença março menos janeiro é ___.",
    "options": [
      "2,8x+27; 12−0,2x",
      "2,8x+15; −0,2x",
      "2,8x+12; 12−0,2x",
      "3x+27; 12"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Março=0,8(x+15); as duas expressões resultam da soma e da diferença pedidas.",
      "Incorreta: Calcula março como 0,8x, omitindo os 15 pedidos adicionais de fevereiro na base da redução.",
      "Incorreta: Omite os 15 pedidos de fevereiro na soma trimestral.",
      "Incorreta: Aplica os 20% somente aos 15 pedidos adicionais, obtendo março=x+12; por isso x não diminui."
    ],
    "explanation": "Fev=x+15; mar=0,8(x+15)=0,8x+12. Soma=x+x+15+0,8x+12=2,8x+27. Diferença mar−jan=12−0,2x.",
    "concept": "Relações sucessivas devem ser referidas à grandeza explicitamente mencionada.",
    "trap": "Tomar janeiro como referência do desconto de março.",
    "examTip": "Crie uma linha para cada período antes de somar ou comparar.",
    "newExample": "Se A=y, B=y+10 e C=0,5B, a soma é 2,5y+15.",
    "challenge": "Para x=60, compare março e janeiro no enunciado.",
    "desafioResposta": "Março=0,8×75=60; diferença zero.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-001-08",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-001",
    "topic": "Variáveis e tradução algébrica de problemas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Em um concurso de produtividade, A digitaliza x documentos; B digitaliza 25% a mais que A; C digitaliza 20 documentos a menos que B. Considere x≥16, múltiplo de 4. Analise:\nI. O total é 3,5x−20.\nII. C digitaliza mais que A se x>80.\nIII. B digitaliza 25% a mais que C para todo x admissível.\nQuais estão corretas?",
    "options": [
      "I e III, apenas",
      "II e III, apenas",
      "I, II e III",
      "I e II, apenas"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III não é geral: a diferença B−C é fixa em 20.",
      "Incorreta: I é correta e III é falsa.",
      "Incorreta: III transforma uma diferença fixa em razão fixa.",
      "Correta: B=1,25x; C=1,25x−20; soma=3,5x−20 e C>A quando 0,25x>20."
    ],
    "explanation": "I: x+1,25x+1,25x−20=3,5x−20. II: 1,25x−20>x equivale a x>80. III: para x=80, B=100 e C=80, mas x=100 dá B=125 e C=105, cuja diferença relativa é 20/105, não 25%.",
    "concept": "Comparar expressões requer observar o domínio e distinguir diferenças fixas de percentuais.",
    "trap": "Generalizar uma relação percentual que vale apenas em uma situação.",
    "examTip": "Para refutar uma afirmação universal, basta um contraexemplo admissível.",
    "newExample": "Se P=2y+3 e Q=y+8, P>Q quando y>5.",
    "challenge": "Para x=120, quanto C excede A?",
    "desafioResposta": "C−A=0,25×120−20=10.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-002-05",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "ce",
    "difficulty": "media",
    "stem": "A diferença entre as expressões 7a²b−3ab² e 2a²b−5ab² é 5a²b+2ab².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Subtraia cada termo da segunda expressão: 7−2=5 e −3−(−5)=2.",
      "Incorreta: Os sinais do segundo polinômio precisam ser invertidos antes de reduzir."
    ],
    "explanation": "(7a²b−3ab²)−(2a²b−5ab²)=7a²b−3ab²−2a²b+5ab²=5a²b+2ab².",
    "concept": "Termos semelhantes têm exatamente a mesma parte literal, inclusive expoentes.",
    "trap": "Confundir a²b com ab² ou manter o sinal de um termo subtraído.",
    "examTip": "Distribua o sinal de menos antes de agrupar coeficientes.",
    "newExample": "(4x²y+y)−(x²y−2y)=3x²y+3y.",
    "challenge": "Reduza (6mn²−m²n)−(2mn²+3m²n).",
    "desafioResposta": "4mn²−4m²n.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-002-06",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma planilha calcula o saldo S=(5x²−2xy+3y²)−[2x²−(4xy−y²)]+(−3x²+xy). Qual é a forma reduzida?",
    "options": [
      "3xy+2y²",
      "−5xy+4y²",
      "3xy+4y²",
      "6x²+3xy+2y²"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os termos x² se anulam; xy tem coeficiente −2+4+1=3; y² tem 3−1=2.",
      "Incorreta: Inverte o sinal dos termos internos de forma incorreta.",
      "Incorreta: Mantém +y² ao retirar o colchete; ele passa a −y².",
      "Incorreta: Soma 3x² finais como positivo, quando são negativos."
    ],
    "explanation": "Colchete=2x²−4xy+y². Ao subtraí-lo: −2x²+4xy−y². Somando −3x²+xy, os coeficientes são 5−2−3=0, −2+4+1=3 e 3−1=2.",
    "concept": "Mais de um nível de agrupamento exige tratar os sinais de dentro para fora.",
    "trap": "A dupla negação interna não muda todos os sinais da mesma maneira.",
    "examTip": "Reescreva cada bloco em uma linha; confira cada monômio separadamente.",
    "newExample": "4a−[2a−(a−3)]=4a−(a+3)=3a−3.",
    "challenge": "Reduza 6u−[3u−(2u−4)]−u.",
    "desafioResposta": "6u−(u+4)−u=4u−4.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-002-07",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe cada expressão a seu coeficiente de x² após redução (k real).\n1. (k−2)x²+3x−(2k−5)x²\n2. 2(k+1)x²−(k+6)x²+x\n3. (3k−1)x²−(k+7)x²−2x\nA. 2k−8\nB. 3−k\nC. k−4\nQual a associação correta?",
    "options": [
      "1–B; 2–C; 3–A",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C",
      "1–A; 2–C; 3–B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os coeficientes são 3−k, k−4 e 2k−8.",
      "Incorreta: Troca os coeficientes dos itens 1 e 2, que têm sinais distintos de k.",
      "Incorreta: O item 2 tem coeficiente k−4, não 2k−8; o terceiro é 2k−8.",
      "Incorreta: O item 1 tem coeficiente 3−k e o terceiro 2k−8."
    ],
    "explanation": "1) k−2−(2k−5)=3−k. 2) 2(k+1)−(k+6)=k−4. 3) 3k−1−(k+7)=2k−8. Assim 1–B, 2–C, 3–A.",
    "concept": "O coeficiente de um termo pode depender de outro parâmetro; opera-se com ele como expressão algébrica.",
    "trap": "Confundir k, que parametriza o coeficiente, com x, a variável do polinômio.",
    "examTip": "Identifique a parte literal alvo e agrupe apenas seus coeficientes.",
    "newExample": "Em (h+1)t²−3t²+2t, o coeficiente quadrático zera em h=2.",
    "challenge": "Em (2k−3)x²−(k+2)x²−7, qual k elimina x²?",
    "desafioResposta": "2k−3−k−2=0; k=5.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-002-08",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-002",
    "topic": "Operações e redução de termos semelhantes",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Sejam P=2x²−3x+4 e Q=−x²+5x−2. Julgue:\nI. P+2Q tem grau 1.\nII. 2P−Q tem coeficiente de x igual a −11.\nIII. P−Q e Q−P possuem o mesmo termo constante.\nQual sequência?",
    "options": [
      "V, F, V",
      "F, V, F",
      "V, V, F",
      "V, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é verdadeira; III é falsa, pois os termos constantes são opostos.",
      "Incorreta: I é verdadeira: os quadráticos se cancelam.",
      "Correta: I e II são verdadeiras; os termos constantes de P−Q e Q−P são 6 e −6.",
      "Incorreta: III é falsa: trocar a ordem da subtração inverte os sinais."
    ],
    "explanation": "I: P+2Q=(2−2)x²+(−3+10)x+(4−4)=7x. II: 2P−Q=5x²−11x+10. III: P−Q=3x²−8x+6 e Q−P=−3x²+8x−6.",
    "concept": "O grau efetivo de um polinômio depende do maior expoente cujo coeficiente não é nulo.",
    "trap": "Presumir que a soma de quadráticos sempre permanece quadrática.",
    "examTip": "Verifique cancelamentos e lembre-se de que a subtração não é comutativa.",
    "newExample": "(x²+2x)−(x²−x)=3x, grau 1.",
    "challenge": "Para P=x²+1 e Q=−2x²+3, qual o grau de 2P+Q?",
    "desafioResposta": "2P+Q=5, grau 0.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-003-05",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão (a−b)(3c+2) é equivalente a 3ac−3bc+2a−2b para quaisquer valores reais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cada termo do primeiro fator multiplica cada termo do segundo, com todos os sinais preservados.",
      "Incorreta: O termo −b multiplica ambos os termos, resultando em −3bc−2b."
    ],
    "explanation": "(a−b)(3c+2)=a×3c+a×2−b×3c−b×2=3ac−3bc+2a−2b.",
    "concept": "A distributiva em dois binômios gera todos os produtos cruzados.",
    "trap": "Multiplicar apenas os primeiros e últimos termos.",
    "examTip": "Marque os quatro produtos antes de reduzir.",
    "newExample": "(u+2)(v−3)=uv−3u+2v−6.",
    "challenge": "Expanda (p−2)(2q−1).",
    "desafioResposta": "2pq−p−4q+2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-003-06",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um arquivo possui três estantes. A primeira contém 2x+4 pastas, a segunda contém 5x−1 e a terceira contém 3x+4. Na campanha de digitalização, remove-se metade das pastas da primeira e o dobro de (x−2) pastas da segunda, mantendo a terceira intacta. Para x inteiro ≥3, qual expressão representa o total restante?",
    "options": [
      "8x+9",
      "7x+9",
      "7x+1",
      "9x+9"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Subtrai apenas x, em vez de 2x, na segunda retirada.",
      "Correta: Total 10x+7; retiradas x+2 e 2x−4; saldo 7x+9.",
      "Incorreta: Distribui −2(x−2) como −2x−4, invertendo o sinal da constante.",
      "Incorreta: Considera apenas a retirada da primeira estante, omitindo a segunda."
    ],
    "explanation": "Total inicial=10x+7. Retirada 1=x+2; retirada 2=2(x−2)=2x−4. Saldo=10x+7−(3x−2)=7x+9.",
    "concept": "Para subtrair expressões que representam retiradas, os agrupamentos preservam o sinal de cada parcela.",
    "trap": "Distribuir o sinal de subtração incorretamente sobre 2(x−2).",
    "examTip": "Escreva total inicial menos a soma das retiradas antes de simplificar.",
    "newExample": "De 6y+12 itens, retiram-se 2(y−1): restam 4y+14.",
    "challenge": "Para x=5, quantas pastas restam?",
    "desafioResposta": "7×5+9=44 pastas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-003-07",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "A diferença 18a²(b−2)−12a(b−2), para a,b reais, tem fatoração por maior fator comum monomial e pelo binômio dado: ___. Para a=2, b=5, seu valor é ___.",
    "options": [
      "6a(b−2)(3a−2); 144",
      "6a(b−2)(3a−2); 120",
      "6a(b−2)(3a−2); 72",
      "6a(b−2)(3a+2); 288"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Fator comum 6a(b−2); para a=2,b=5: 6×2×3×4=144.",
      "Incorreta: A fatoração é correta, mas o produto numérico não é 120.",
      "Incorreta: Omite o fator a=2 na substituição.",
      "Incorreta: Troca o sinal do termo −12a e obtém expressão diferente."
    ],
    "explanation": "Dividindo os termos por 6a(b−2), obtemos 3a e −2. A identidade fatorada vale inclusive quando o fator é zero, por distributividade. Substituindo, 12×3×4=144.",
    "concept": "Evidenciar fator comum é a operação inversa da distributiva.",
    "trap": "Esquecer um fator literal ou trocar o sinal ao retirar o fator.",
    "examTip": "Expanda mentalmente a fatoração para confirmar os termos originais.",
    "newExample": "15x(y+1)−10(y+1)=5(y+1)(3x−2).",
    "challenge": "Fatore 8p(q−1)+12(q−1).",
    "desafioResposta": "4(q−1)(2p+3).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-003-08",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-003",
    "topic": "Distributiva e fator comum em evidência",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Para quaisquer x,y reais, considere E=4x(2y−3)−6(2y−3)+5(3−2y).\nI. E=(2y−3)(4x−11).\nII. E é zero para todo x quando y=3/2.\nIII. E=(3−2y)(11−4x).\nQuais são corretas?",
    "options": [
      "I e II, apenas",
      "II e III, apenas",
      "I e III, apenas",
      "I, II e III"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III também é verdadeira: ambos os fatores trocam de sinal.",
      "Incorreta: I é verdadeira, pois 5(3−2y)=−5(2y−3).",
      "Incorreta: II é verdadeira: um fator é zero.",
      "Correta: As três são verdadeiras; III é I com os dois fatores negados."
    ],
    "explanation": "Como 3−2y=−(2y−3), E=(2y−3)(4x−6−5)=(2y−3)(4x−11). Se y=3/2, o primeiro fator zera. Negando ambos os fatores resulta a identidade III.",
    "concept": "Binômios opostos podem ser reescritos a partir de um fator comum mediante mudança de sinal.",
    "trap": "Tratar os binômios opostos como iguais ou mudar apenas um dos sinais.",
    "examTip": "Identifique pares que diferem por fator −1.",
    "newExample": "7(a−b)+2(b−a)=5(a−b).",
    "challenge": "Fatore 3(u−v)−5(v−u).",
    "desafioResposta": "3(u−v)+5(u−v)=8(u−v), pois v−u=−(u−v).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-004-05",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para todo x real, (x+3)²−(x−3)²=6x.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A diferença dos quadrados é 6×2x=12x, não 6x.",
      "Correta: Os termos x² e 9 se cancelam; restam 6x e mais 6x, total 12x."
    ],
    "explanation": "Aplicando A²−B²=(A−B)(A+B), obtemos 6×2x=12x. Para x=1, por exemplo, 16−4=12, não 6.",
    "concept": "A diferença de quadrados pode reduzir duas expansões a um único produto.",
    "trap": "Subtrair os próprios lados e elevar o resultado ao quadrado.",
    "examTip": "Use diferença de quadrados quando houver dois quadrados subtraídos.",
    "newExample": "(t+5)²−(t−5)²=10×2t=20t.",
    "challenge": "Calcule (m+4)²−(m−4)².",
    "desafioResposta": "Pela diferença de quadrados: 8×2m=16m.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-004-06",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Num depósito quadrado de lado x+5 metros, reservou-se uma área quadrada de lado x−2 metros para equipamentos, com x≥2. Qual a expressão da área livre? E qual a área quando x=12?",
    "options": [
      "7x+21; 105 m²",
      "14x+21; 189 m²",
      "14x+49; 217 m²",
      "7x+49; 133 m²"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Usa apenas metade do coeficiente de x.",
      "Correta: Diferença de quadrados: 7(2x+3)=14x+21; para 12, 189.",
      "Incorreta: Trata a diferença das constantes quadradas como 49, não 21.",
      "Incorreta: Confunde (A−B)² ou os fatores da diferença."
    ],
    "explanation": "A livre=(x+5)²−(x−2)². Fatores: [(x+5)−(x−2)]×[(x+5)+(x−2)]=7(2x+3). Para x=12, 17²−10²=289−100=189.",
    "concept": "A diferença de áreas quadradas se calcula pela diferença dos quadrados dos lados.",
    "trap": "Confundir diferença de quadrados com quadrado da diferença.",
    "examTip": "Confirme unidades e use (A−B)(A+B) para evitar expansão longa.",
    "newExample": "Quadrados de lados y+2 e y−1 têm diferença 3(2y+1)=6y+3.",
    "challenge": "Se x=7, qual a área livre do depósito?",
    "desafioResposta": "14×7+21=119 m².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-004-07",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Se a+b=14 e ab=40, qual o valor de (a−b)²+(a²+b²)?",
    "options": [
      "36",
      "116",
      "152",
      "312"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 36 é apenas (a−b)².",
      "Incorreta: 116 é apenas a²+b².",
      "Correta: (a−b)²=36 e a²+b²=116; soma 152.",
      "Incorreta: 312=2×196−80, subtraindo 2ab apenas uma vez, quando a soma exige subtrair 6ab."
    ],
    "explanation": "(a+b)²=196. a²+b²=196−80=116. (a−b)²=196−160=36. Soma=152.",
    "concept": "Identidades permitem calcular expressões simétricas sem determinar a e b individualmente.",
    "trap": "O termo 2ab aparece com sinais distintos no quadrado da soma e da diferença.",
    "examTip": "Escreva as duas identidades antes de substituir.",
    "newExample": "Com u+v=10 e uv=16, u²+v²=100−32=68; (u−v)²=100−64=36.",
    "challenge": "Se p+q=9 e pq=20, calcule (p−q)².",
    "desafioResposta": "(p+q)²−4pq=9²−4×20=81−80=1.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-004-08",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-004",
    "topic": "Produtos notáveis fundamentais",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Para quaisquer reais x e y, julgue:\nI. (x+y)²+(x−y)²=2(x²+y²).\nII. (x+y)(x−y)+2y²=x²+y².\nIII. (x−y)²−(x+y)²=4xy.\nQual sequência?",
    "options": [
      "V, F, V",
      "V, V, V",
      "F, V, F",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II é verdadeira, III tem sinal invertido.",
      "Incorreta: III é falsa: diferença é −4xy.",
      "Incorreta: I é verdadeira: termos cruzados se anulam.",
      "Correta: I e II verdadeiras; III resulta em −4xy."
    ],
    "explanation": "I: ao somar, +2xy e −2xy se anulam. II: x²−y²+2y²=x²+y². III: x²−2xy+y²−x²−2xy−y²=−4xy.",
    "concept": "Produtos notáveis podem ser combinados para cancelar termos cruzados ou quadráticos.",
    "trap": "Ignorar a ordem da subtração.",
    "examTip": "Expanda apenas os termos relevantes ou use simetria antes de calcular.",
    "newExample": "(u+v)²−(u−v)²=4uv.",
    "challenge": "Para x=3,y=2, verifique a expressão III corrigida.",
    "desafioResposta": "(3−2)²−(3+2)²=1−25=−24=−4×3×2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-005-05",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão (x²+3x)/(x²+x) é equivalente a (x+3)/(x+1) no domínio x≠0 e x≠−1.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Fatorando x no numerador e no denominador, cancela-se apenas quando x≠0, mantendo também x≠−1.",
      "Incorreta: A equivalência vale para todo x do domínio indicado; as duas exclusões impedem divisão por zero."
    ],
    "explanation": "O numerador é x(x+3); o denominador é x(x+1). O domínio original exclui x=0 e x=−1. Cancelar x nesse domínio produz (x+3)/(x+1), sem incluir x=0 novamente.",
    "concept": "Fator comum literal pode ser cancelado em uma fração somente quando não se anula, preservando todas as restrições originais.",
    "trap": "Após a simplificação, esquecer que x=0 estava excluído.",
    "examTip": "Determine as raízes do denominador antes de cancelar fatores.",
    "newExample": "(t²+2t)/(t²−t)=t(t+2)/[t(t−1)]=(t+2)/(t−1), t≠0,1.",
    "challenge": "Simplifique (2u²−u)/(u²+2u), com as restrições.",
    "desafioResposta": "u(2u−1)/[u(u+2)]=(2u−1)/(u+2), u≠0 e u≠−2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-005-06",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Para x real, considere F=(x²−5x+6)/(x²−4). Qual forma simplificada preserva exatamente o domínio original?",
    "options": [
      "(x−3)/(x+2), x≠−2",
      "(x−3)/(x+2), x≠2 e x≠−2",
      "(x−2)/(x+2), x≠2 e x≠−2",
      "(x−3)/(x−2), x≠2 e x≠−2"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Cancela x−2 e perde a restrição x≠2.",
      "Correta: Numerador=(x−2)(x−3); denominador=(x−2)(x+2); ambos os zeros originais são excluídos.",
      "Incorreta: Cancela o fator x−3, que não se encontra no denominador.",
      "Incorreta: Mantém o fator incorreto após cancelar x−2."
    ],
    "explanation": "Fatore x²−5x+6=(x−2)(x−3) e x²−4=(x−2)(x+2). Exclua x=±2. Cancele x−2. Resta (x−3)/(x+2) com as duas exclusões.",
    "concept": "Fatorar numerador e denominador revela fatores comuns e pontos excluídos.",
    "trap": "Confundir domínio da expressão reduzida com o domínio original.",
    "examTip": "Resolva denominador=0 antes de cancelar.",
    "newExample": "(t²−t−6)/(t²−9)=(t−3)(t+2)/[(t−3)(t+3)]=(t+2)/(t+3), t≠±3.",
    "challenge": "Simplifique (u²−u−2)/(u²−4) com restrições.",
    "desafioResposta": "(u−2)(u+1)/[(u−2)(u+2)]=(u+1)/(u+2), u≠±2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-005-07",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um setor usa a fórmula de custo médio C=(4x²−25)/(2x−5), em que x é quantidade inteira de lotes e x≥3. Qual expressão equivalente permite calcular a diferença C(x+3)−C(x) e qual o valor dessa diferença?",
    "options": [
      "C=4x+5; diferença 12",
      "C=2x−5; diferença 6",
      "C=2x+5; diferença 6",
      "C=2x+5; diferença 11"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Confunde 4x² com quadrado de 4x.",
      "Incorreta: Sobra 2x+5 após cancelar 2x−5, não o próprio fator cancelado.",
      "Correta: Diferença de quadrados: C=2x+5; substituir x+3 aumenta 2×3.",
      "Incorreta: Somaria a constante 5 novamente, mas ela se cancela na diferença."
    ],
    "explanation": "4x²−25=(2x−5)(2x+5). Como x≥3, denominador não é zero. C(x)=2x+5. C(x+3)=2x+11; diferença=6.",
    "concept": "Simplificar uma função algébrica ajuda a identificar a variação entre entradas.",
    "trap": "Confundir valor absoluto da função com incremento.",
    "examTip": "Após fatorar, escreva explicitamente C(x+Δ) e C(x).",
    "newExample": "(t²−16)/(t−4)=t+4, t≠4. De t=5 a t=8, o valor aumenta 3.",
    "challenge": "Qual o aumento de C(x) para cinco lotes adicionais?",
    "desafioResposta": "O coeficiente de x é 2, logo cinco lotes acrescentam 2×5=10.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-MAT-12-005-08",
    "moduleId": "MAT-12",
    "subtopicId": "MAT-12-005",
    "topic": "Fatoração e simplificação de expressões",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Seja E=[(a+b)²−(a−b)²]/(a²−b²), para a,b reais e a²≠b². Avalie:\nI. E=4ab/[(a−b)(a+b)].\nII. Se b=0 e a≠0, E=0.\nIII. Trocar a por b e b por a conserva E para todo par admissível.\nQuais são corretas?",
    "options": [
      "II e III, apenas",
      "I e III, apenas",
      "I e II, apenas",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira; III é falsa, pois o denominador muda de sinal.",
      "Incorreta: II é verdadeira e III falsa no geral.",
      "Correta: Numerador=4ab; b=0 zera numerador; trocar a e b inverte E.",
      "Incorreta: III é falsa; por exemplo, a=2,b=1 dá 8/3, e a=1,b=2 dá −8/3."
    ],
    "explanation": "Expansão dos quadrados dá 4ab. Denominador=(a−b)(a+b). Para b=0, a≠0, E=0. Ao trocar a e b, numerador permanece e denominador muda de sinal, então E troca de sinal.",
    "concept": "Simplificação e simetria de frações algébricas exigem observar o sinal e o domínio.",
    "trap": "Presumir simetria pelo numerador sem considerar o denominador.",
    "examTip": "Teste uma dupla admissível para refutar uma identidade universal.",
    "newExample": "F(u,v)=(u+v)/(u−v), u≠v. F(v,u)=−F(u,v).",
    "challenge": "Para a=3,b=1, calcule E.",
    "desafioResposta": "4×3×1/(9−1)=12/8=3/2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  }
]);
