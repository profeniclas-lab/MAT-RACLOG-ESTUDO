/** G05 — MAT-18 e MAT-19; questões autorais inéditas. */
export const MAT_AUTHORIAL_G05=Object.freeze([
  {
    "id": "Q-MAT-18-001-05",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao converter 0,004 km em milímetros, obtém-se 4.000 mm.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 0,004 km=4 m=4.000 mm.",
      "Incorreta: O prefixo quilo multiplica por 1.000 e mili divide por 1.000; não basta uma única multiplicação."
    ],
    "explanation": "0,004 km=4 m=4.000 mm.",
    "concept": "O mesmo comprimento pode ser expresso em unidades com fatores diferentes.",
    "trap": "Conter duas mudanças de unidade.",
    "examTip": "Passe pela unidade metro para conferir.",
    "newExample": "0,012 km=12 m=12.000 mm.",
    "challenge": "Converta 0,0075 km em cm.",
    "desafioResposta": "750 cm.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-001-06",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um mapa digital registra três trechos consecutivos de um percurso: 0,018 km; 16.500 mm; 1.250 cm. Qual é o comprimento total em metros?",
    "options": [
      "35,75 m",
      "34,5 m",
      "47 m",
      "46,5 m"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Trata 1.250 cm como 1,25 m, reduzindo 11,25 m.",
      "Incorreta: Soma só os dois primeiros trechos.",
      "Correta: 0,018 km=18 m; 16.500 mm=16,5 m; 1.250 cm=12,5 m. Total=47 m.",
      "Incorreta: Despreza os 50 cm do último trecho, usando apenas 12 m."
    ],
    "explanation": "0,018 km=18 m; 16.500 mm=16,5 m; 1.250 cm=12,5 m. Total=47 m.",
    "concept": "Converta todos os termos para a mesma unidade antes de somar.",
    "trap": "Somar valores numéricos com escalas diferentes.",
    "examTip": "Escreva a unidade ao lado de cada parcela.",
    "newExample": "0,006 km+250 cm=6+2,5=8,5 m.",
    "challenge": "0,025 km+8.000 mm+350 cm em m?",
    "desafioResposta": "36,5 m.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-001-07",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as medidas às equivalentes: 1. 0,032 km; 2. 0,32 m; 3. 3,2 cm; 4. 3.200 mm. A. 32 m; B. 32 mm; C. 3,2 m; D. 3,2 dm.",
    "options": [
      "1–A; 2–D; 3–B; 4–C",
      "1–A; 2–B; 3–D; 4–C",
      "1–D; 2–A; 3–B; 4–C",
      "1–B; 2–D; 3–A; 4–C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 1: 32 m; 2: 3,2 dm; 3: 32 mm; 4: 3,2 m.",
      "Incorreta: 0,32 m=320 mm, não 32 mm; 3,2 cm=32 mm.",
      "Incorreta: 0,032 km=32 m; 0,32 m não é 32 m.",
      "Incorreta: Confunde quilômetros e milímetros, e centímetros e metros."
    ],
    "explanation": "1: 32 m; 2: 3,2 dm; 3: 32 mm; 4: 3,2 m.",
    "concept": "Prefixos métricos representam potências de dez.",
    "trap": "Perder posição decimal quando os algarismos coincidem.",
    "examTip": "Converta simbolicamente antes de olhar as alternativas.",
    "newExample": "0,8 dm=8 cm=80 mm.",
    "challenge": "0,056 km em dm?",
    "desafioResposta": "560 dm.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-001-08",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-001",
    "topic": "Sistema internacional e prefixos métricos",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Um rolo de fita de 0,024 km é cortado em tiras de 45 cm. Sem emendar sobras, obtêm-se ___ tiras inteiras e sobram ___ cm.",
    "options": [
      "54; 30",
      "53; 15",
      "52; 60",
      "53; 0,15"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Arredonda para cima e falta 30 cm, em vez de sobrar.",
      "Correta: 0,024 km=2.400 cm. 2.400=53×45+15. Portanto 53 tiras e 15 cm.",
      "Incorreta: 60 cm permitem cortar mais uma tira.",
      "Incorreta: 0,15 é a sobra em metros, não centímetros."
    ],
    "explanation": "0,024 km=2.400 cm. 2.400=53×45+15. Portanto 53 tiras e 15 cm.",
    "concept": "Divisão euclidiana após conversão de unidade.",
    "trap": "Arredondar o quociente e trocar a unidade do resto.",
    "examTip": "Converta e confira dividendo=divisor×quociente+resto.",
    "newExample": "5 m em tiras de 70 cm: 7 tiras e 10 cm.",
    "challenge": "0,015 km em tiras de 80 cm: quantas e sobra?",
    "desafioResposta": "18 tiras; 60 cm.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-002-05",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "ce",
    "difficulty": "media",
    "stem": "Duas amostras de igual volume, uma de densidade 0,8 kg/L e outra de 1,2 kg/L, têm massas iguais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O volume igual não elimina a diferença de densidade.",
      "Correta: Para 1 L de cada, as massas são 0,8 kg e 1,2 kg, diferentes."
    ],
    "explanation": "Para 1 L de cada, as massas são 0,8 kg e 1,2 kg, diferentes.",
    "concept": "Massa=densidade×volume, com unidades compatíveis.",
    "trap": "Tratar litro como unidade de massa.",
    "examTip": "Só converta capacidade em massa quando a densidade for conhecida.",
    "newExample": "2 L a 0,9 kg/L equivalem a 1,8 kg.",
    "challenge": "3 L a 1,4 kg/L: massa?",
    "desafioResposta": "4,2 kg.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-002-06",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um recipiente de capacidade 18.000 cm³ contém 12,6 L de solução. O restante será preenchido com frascos de 750 mL, podendo usar fração do último. Quantos frascos devem estar disponíveis, no mínimo?",
    "options": [
      "7",
      "24",
      "6",
      "8"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Sete frascos fornecem apenas 5,25 L; faltam 0,15 L.",
      "Incorreta: Usa a capacidade total de 18 L sem descontar o conteúdo.",
      "Incorreta: Trunca 5,4 L como se cada frasco contivesse 1 L, além de arredondar.",
      "Correta: 18.000 cm³=18 L. Faltam 5,4 L=5.400 mL. 5.400/750=7,2; são necessários 8 frascos."
    ],
    "explanation": "18.000 cm³=18 L. Faltam 5,4 L=5.400 mL. 5.400/750=7,2; são necessários 8 frascos.",
    "concept": "1 cm³=1 mL; arredondamento superior para fornecer quantidade suficiente.",
    "trap": "Descontar o conteúdo após calcular frascos ou arredondar para baixo.",
    "examTip": "Calcule a capacidade livre na unidade dos frascos.",
    "newExample": "Faltam 2,1 L; frascos de 500 mL: 5.",
    "challenge": "Capacidade 9 L, já há 4,6 L, frascos de 600 mL: mínimo?",
    "desafioResposta": "8 frascos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-002-07",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma caixa cúbica de aresta interna 30 cm é preenchida até 2/3 da capacidade por um líquido de densidade 1,1 kg/L. I. A capacidade total é 27 L. II. O volume ocupado é 18.000 cm³. III. A massa do líquido é 18 kg. Quais estão corretas?",
    "options": [
      "I e III, apenas",
      "I e II, apenas",
      "II e III, apenas",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é verdadeira; III ignora densidade.",
      "Correta: Capacidade=30³=27.000 cm³=27 L. Ocupado: 27×2/3=18 L=18.000 cm³. Massa=19,8 kg.",
      "Incorreta: I é verdadeira, pois 30³=27.000 cm³; III é falsa.",
      "Incorreta: Massa=18×1,1=19,8 kg, não 18."
    ],
    "explanation": "Capacidade=30³=27.000 cm³=27 L. Ocupado: 27×2/3=18 L=18.000 cm³. Massa=19,8 kg.",
    "concept": "Volume cúbico, fração ocupada e densidade são etapas distintas.",
    "trap": "Usar a aresta como fator linear ou igualar litros a quilogramas.",
    "examTip": "Calcule volume antes da fração e da massa.",
    "newExample": "Cubo de 20 cm comporta 8 L; metade a 0,8 kg/L tem 3,2 kg.",
    "challenge": "Cubo de 10 cm, cheio a 60%, densidade 2 kg/L: massa?",
    "desafioResposta": "1,2 kg.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-002-08",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-002",
    "topic": "Comprimento, massa, capacidade e volume",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. 2,4 kg mais 350 g totalizam 2.750 g. II. 0,015 m³ correspondem a 150 L. III. 960 mL somados a 0,04 L equivalem a 1 dm³.",
    "options": [
      "V, F, V",
      "V, V, V",
      "F, F, V",
      "V, F, F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: 2.400+350=2.750 g. II: 0,015×1.000=15 L. III: 40+960=1.000 mL=1 dm³.",
      "Incorreta: 0,015 m³=15 L, não 150.",
      "Incorreta: 2,4 kg=2.400 g; I é verdadeira.",
      "Incorreta: 960+40=1.000 mL=1 L=1 dm³."
    ],
    "explanation": "I: 2.400+350=2.750 g. II: 0,015×1.000=15 L. III: 40+960=1.000 mL=1 dm³.",
    "concept": "Conversões de massa, volume e capacidade usam fatores próprios.",
    "trap": "Confundir escala decimal de volume com comprimento.",
    "examTip": "Memorize 1 m³=1.000 L e 1 dm³=1 L.",
    "newExample": "0,002 m³=2 L=2.000 mL.",
    "challenge": "0,035 m³ mais 250 mL em L?",
    "desafioResposta": "35,25 L.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-003-05",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma tarefa registrada com duração de 1,75 hora decimal durou 1 hora e 45 minutos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 0,75×60=45 minutos, logo 1h45.",
      "Incorreta: A parte decimal 0,75 multiplica-se por 60, e não por 100 minutos."
    ],
    "explanation": "0,75×60=45 minutos, logo 1h45.",
    "concept": "Uma hora contém 60 minutos.",
    "trap": "Ler centésimos de hora como minutos.",
    "examTip": "Separe parte inteira e decimal.",
    "newExample": "2,4 h=2h24.",
    "challenge": "0,35 h equivale a quantos minutos?",
    "desafioResposta": "21 minutos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-003-06",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma digitalização inicia às 16h42. São 96 páginas, com 18 segundos por página. Há pausa de 7 min ao completar 48 páginas; depois de terminar, uma revisão dura 0,2 h. A que hora tudo termina?",
    "options": [
      "17h22min48s",
      "17h19min48s",
      "17h29min48s",
      "17h29min28s"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Ignora a pausa.",
      "Incorreta: Trata 0,2 h como 2 min em vez de 12.",
      "Correta: 96×18=1.728 s=28min48s. Pausa 7 min; revisão 0,2×60=12 min. Total 47min48s; início 16h42→17h29min48s.",
      "Incorreta: Converte erroneamente 1.728 s em 28min28s; o resto de 1.728−28×60 é 48 s."
    ],
    "explanation": "96×18=1.728 s=28min48s. Pausa 7 min; revisão 0,2×60=12 min. Total 47min48s; início 16h42→17h29min48s.",
    "concept": "Some durações em uma unidade comum antes de avançar no relógio.",
    "trap": "Confundir segundos, minutos e fração decimal.",
    "examTip": "Use segundos para cálculos com várias escalas.",
    "newExample": "Às 10h15, 50 itens a 30s, mais 5 min: 10h45.",
    "challenge": "Início 13h50; 80 itens a 15s e pausa de 6 min: fim?",
    "desafioResposta": "14h16.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-003-07",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Em uma planilha, o tempo de três atividades é registrado como 1,25 h, 38 min e 1.440 s. A duração conjunta é ___ min, e o saldo de uma janela de 3h é ___ min.",
    "options": [
      "147; 33",
      "151; 29",
      "137; 63",
      "137; 43"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Lê 1,25 h como 1h25, somando 85+38+24=147.",
      "Incorreta: Trata 1.440 s como 38 min em vez de 24.",
      "Incorreta: Usa 200 min como duração de 3 h.",
      "Correta: 1,25 h=75 min; 1.440 s=24 min; total 75+38+24=137. Janela de 180 min deixa 43."
    ],
    "explanation": "1,25 h=75 min; 1.440 s=24 min; total 75+38+24=137. Janela de 180 min deixa 43.",
    "concept": "Conversão sexagesimal e subtração de tempo.",
    "trap": "Usar base 100 para minutos.",
    "examTip": "Transforme cada período antes de somar.",
    "newExample": "0,5 h+720 s=30+12=42 min.",
    "challenge": "Janela 2 h; uso 0,8 h e 1.200 s: saldo?",
    "desafioResposta": "52 min.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-003-08",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-003",
    "topic": "Tempo e conversões de unidades",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Duas equipes registraram tempos em formatos distintos: A trabalhou 2,45 h decimais e B trabalhou 2h45min. Em quanto o tempo de B supera o de A?",
    "options": [
      "18 min",
      "0 min",
      "27 min",
      "45 min"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A=2h27min, pois 0,45×60=27. B=2h45min. Diferença=18 min.",
      "Incorreta: Iguala notação decimal e notação hora:minuto.",
      "Incorreta: É só a parte fracionária de A.",
      "Incorreta: É só a parte em minutos de B."
    ],
    "explanation": "A=2h27min, pois 0,45×60=27. B=2h45min. Diferença=18 min.",
    "concept": "A unidade decimal de hora vale 60 minutos, não 100.",
    "trap": "Comparar dígitos iguais em representações distintas.",
    "examTip": "Converta para minutos totais.",
    "newExample": "1,6 h=96 min; 1h50=110 min: diferença 14.",
    "challenge": "3,25 h e 3h40: diferença?",
    "desafioResposta": "25 min.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-004-05",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma área de 0,06 km² corresponde a 6 hectares.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 0,06×1.000.000=60.000 m²; 1 ha=10.000 m²; portanto 6 ha.",
      "Incorreta: O fator entre km² e ha é 100; não se aplica a conversão linear km→m."
    ],
    "explanation": "0,06×1.000.000=60.000 m²; 1 ha=10.000 m²; portanto 6 ha.",
    "concept": "Conversões quadradas elevam a relação linear ao quadrado.",
    "trap": "Aplicar fator de comprimento a área.",
    "examTip": "Passe por m² e confira a ordem de grandeza.",
    "newExample": "0,015 km²=15.000 m²=1,5 ha.",
    "challenge": "0,32 ha em cm²?",
    "desafioResposta": "32.000.000 cm².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-004-06",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma unidade dispõe de terreno de 0,24 ha. Reserva 360 m² para circulação e 18% da área total para jardim. O restante receberá placas que cobrem 0,8 m² cada, sem perdas. Quantas placas inteiras são necessárias?",
    "options": [
      "2.550",
      "2.010",
      "2.091",
      "1.608"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Subtrai apenas circulação e divide o restante por 0,8.",
      "Correta: 0,24 ha=2.400 m²; jardim=432 m². Livre=2.400−360−432=1.608 m². 1.608/0,8=2.010.",
      "Incorreta: Aplica 18% à área após retirar circulação; (2.040×0,82)/0,8=2.091.",
      "Incorreta: Calcula corretamente a área livre, mas omite divisão por 0,8."
    ],
    "explanation": "0,24 ha=2.400 m²; jardim=432 m². Livre=2.400−360−432=1.608 m². 1.608/0,8=2.010.",
    "concept": "Unidades quadradas, base percentual e cobertura por unidade.",
    "trap": "Percentual sobre base errada ou confundir área e quantidade.",
    "examTip": "Sublinhe a expressão área total para a base percentual.",
    "newExample": "100 m² menos 10 m² e 20% do total: 70 m²; placas de 2 m²:35.",
    "challenge": "0,08 ha menos 25% do total e 100 m²: livre?",
    "desafioResposta": "500 m².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-004-07",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as áreas às equivalentes em m²: 1. 12.500 cm²; 2. 0,012 ha; 3. 0,000045 km²; 4. 320 dm². A. 45; B. 3,2; C. 120; D. 1,25.",
    "options": [
      "1–B; 2–C; 3–A; 4–D",
      "1–D; 2–A; 3–C; 4–B",
      "1–D; 2–C; 3–A; 4–B",
      "1–C; 2–D; 3–A; 4–B"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 12.500/10.000=1,25; 320/100=3,2.",
      "Incorreta: 0,012×10.000=120; 0,000045×1.000.000=45.",
      "Correta: 1: 12.500/10.000=1,25; 2: 0,012×10.000=120; 3: 0,000045×1.000.000=45; 4: 320/100=3,2.",
      "Incorreta: Troca hectares com centímetros quadrados; cada fator é diferente."
    ],
    "explanation": "1: 12.500/10.000=1,25; 2: 0,012×10.000=120; 3: 0,000045×1.000.000=45; 4: 320/100=3,2.",
    "concept": "Unidades quadradas: 1 m²=100 dm²=10.000 cm².",
    "trap": "Contar casas decimais sem elevar ao quadrado.",
    "examTip": "Faça uma coluna de fatores com expoentes.",
    "newExample": "8.000 cm²=0,8 m².",
    "challenge": "650 dm² e 0,002 ha em m², somados?",
    "desafioResposta": "26,5 m².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-004-08",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-004",
    "topic": "Área e unidades quadradas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma maquete usa escala linear 1:200. Uma superfície retangular na maquete mede 15 cm por 8 cm. I. A área real é 480 m². II. A razão entre áreas real e da maquete, expressas na mesma unidade, é 40.000. III. Se as dimensões da maquete dobrassem mantendo a escala, a área real correspondente dobraria. Quais estão corretas?",
    "options": [
      "I e III, apenas",
      "II e III, apenas",
      "I, II e III",
      "I e II, apenas"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II é verdadeira; dobrar ambos os lados quadruplica a área.",
      "Incorreta: I é verdadeira: lados reais 30 e 16 m.",
      "Incorreta: III confunde escala linear com quadrática.",
      "Correta: Lados reais=15×200 cm=30 m e 8×200 cm=16 m. Área=480 m². Razão quadrada=200²=40.000. Dobrar ambos dá quatro vezes a área."
    ],
    "explanation": "Lados reais=15×200 cm=30 m e 8×200 cm=16 m. Área=480 m². Razão quadrada=200²=40.000. Dobrar ambos dá quatro vezes a área.",
    "concept": "Escala linear k gera escala de áreas k².",
    "trap": "Aplicar 200 à área diretamente.",
    "examTip": "Converta cada dimensão como checagem alternativa.",
    "newExample": "Escala 1:100 e 3×4 cm: área real 12 m².",
    "challenge": "Escala 1:50, área maquete 16 cm²: área real em m²?",
    "desafioResposta": "16×2.500 cm²=4 m².",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-005-05",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para converter 12 m/s em km/h, divide-se 12 por 3,6.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A mudança de segundos para horas multiplica por 3.600; a de metros para quilômetros divide por 1.000.",
      "Correta: 12 m/s=12×3,6=43,2 km/h."
    ],
    "explanation": "12 m/s=12×3,6=43,2 km/h.",
    "concept": "A conversão de uma razão depende do numerador e denominador.",
    "trap": "Inverter o sentido da conversão.",
    "examTip": "Lembre que 1 m/s=3,6 km/h.",
    "newExample": "5 m/s=18 km/h.",
    "challenge": "90 km/h em m/s?",
    "desafioResposta": "25 m/s.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-005-06",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um equipamento de transporte interno percorre 540 m em 1min30s, fica parado 30s e percorre mais 360 m em 1 min. Qual a velocidade média escalar incluindo a parada, em km/h?",
    "options": [
      "18",
      "21,6",
      "27",
      "5"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Distância=900 m; tempo=90+30+60=180 s. Velocidade média=5 m/s=18 km/h.",
      "Incorreta: Calcula 900/150=6 m/s, excluindo a parada.",
      "Incorreta: Divide pela duração do primeiro trecho mais a parada, omitindo o último minuto.",
      "Incorreta: É 900/180 em m/s, não em km/h."
    ],
    "explanation": "Distância=900 m; tempo=90+30+60=180 s. Velocidade média=5 m/s=18 km/h.",
    "concept": "Velocidade média escalar considera distância total e tempo total.",
    "trap": "Excluir parada ou esquecer a conversão final.",
    "examTip": "Inclua toda a janela solicitada.",
    "newExample": "300 m em 60 s mais parada 40 s: média 3 m/s.",
    "challenge": "480 m em 80 s e parada 40 s: km/h?",
    "desafioResposta": "14,4 km/h.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-005-07",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma impressora produz 24 páginas/min e outra 0,5 página/s. Trabalham simultaneamente durante 7min30s, sem interrupção. Quantas páginas completas são produzidas ao todo?",
    "options": [
      "360",
      "405",
      "180",
      "378"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Trata a segunda como 24 páginas/min e soma 48×7,5.",
      "Correta: 0,5 página/s=30 páginas/min. Juntas: 54 páginas/min durante 7,5 min. Total=405.",
      "Incorreta: Considera só a primeira impressora.",
      "Incorreta: Usa 7 min em vez de 7,5 min: 54×7."
    ],
    "explanation": "0,5 página/s=30 páginas/min. Juntas: 54 páginas/min durante 7,5 min. Total=405.",
    "concept": "Taxas de produção simultânea podem ser somadas após compatibilizar unidades.",
    "trap": "Confundir 7min30s com 7,30 min.",
    "examTip": "Converta produção e duração para a mesma base temporal.",
    "newExample": "15 páginas/min + 0,25 página/s =30 páginas/min.",
    "challenge": "12 páginas/min + 0,3 página/s por 5 min: total?",
    "desafioResposta": "150 páginas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-18-005-08",
    "moduleId": "MAT-18",
    "subtopicId": "MAT-18-005",
    "topic": "Velocidade e grandezas compostas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Uma bomba transfere 90 L/min; outra, 1,2 L/s. Ambas operam juntas por 2min30s. Julgue: I. A segunda fornece 72 L/min. II. Juntas transferem 405 L nesse intervalo. III. A primeira fornece menos volume que a segunda.",
    "options": [
      "V, F, V",
      "F, V, F",
      "V, V, F",
      "V, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 162×2,5=405 e 90>72.",
      "Incorreta: 1,2×60=72 confirma I.",
      "Correta: I: 1,2×60=72. II: (90+72)×2,5=405. III: primeira fornece 225 L, segunda 180 L.",
      "Incorreta: 90 L/min é maior do que 72 L/min."
    ],
    "explanation": "I: 1,2×60=72. II: (90+72)×2,5=405. III: primeira fornece 225 L, segunda 180 L.",
    "concept": "Vazão é volume por tempo; taxas compatíveis somam-se.",
    "trap": "Comparar números sem unidades e confundir 2,5 min com 2,30 min.",
    "examTip": "Compare vazões na mesma escala antes de multiplicar pelo prazo.",
    "newExample": "2 L/s=120 L/min; em meio minuto, 60 L.",
    "challenge": "Duas bombas de 30 L/min e 0,25 L/s por 4 min: volume?",
    "desafioResposta": "180 L.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-001-05",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se duas retas distintas de um mesmo plano cortadas por uma transversal formam um par de ângulos alternos internos congruentes, então as duas retas são paralelas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Pela recíproca do teorema dos alternos internos, medidas iguais implicam paralelismo.",
      "Incorreta: A congruência dos alternos internos é um critério suficiente de paralelismo no plano."
    ],
    "explanation": "Pela recíproca do teorema dos alternos internos, medidas iguais implicam paralelismo.",
    "concept": "A recíproca permite concluir paralelismo a partir das medidas.",
    "trap": "Confundir condição suficiente com simples coincidência de ângulos quaisquer.",
    "examTip": "Identifique primeiro a posição dos ângulos.",
    "newExample": "Alternos internos de 72° e 72° confirmam paralelismo.",
    "challenge": "Colaterais internos somam 180° em duas retas cortadas por transversal: são paralelas?",
    "desafioResposta": "Sim, pela recíproca do teorema dos colaterais internos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-001-06",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma transversal corta duas retas paralelas. Um ângulo interno obtuso mede o triplo de seu adjacente agudo menos 20°. Qual a diferença entre as medidas desses dois ângulos?",
    "options": [
      "90°",
      "50°",
      "80°",
      "130°"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Resulta de tratar o obtuso como exatamente o triplo do agudo, ignorando os 20°.",
      "Incorreta: É a medida do ângulo agudo, não a diferença.",
      "Correta: Se o agudo mede x, o obtuso mede 3x−20. São suplementares: 4x−20=180, x=50°. Obtuso=130°; diferença=80°.",
      "Incorreta: É a medida do ângulo obtuso, não a diferença."
    ],
    "explanation": "Se o agudo mede x, o obtuso mede 3x−20. São suplementares: 4x−20=180, x=50°. Obtuso=130°; diferença=80°.",
    "concept": "Adjacentes lineares somam 180°.",
    "trap": "Responder o valor de uma incógnita intermediária.",
    "examTip": "Após resolver, releia a grandeza solicitada.",
    "newExample": "Um obtuso é o dobro do agudo: 120° e 60°, diferença 60°.",
    "challenge": "Obtuso=4 vezes o agudo; diferença?",
    "desafioResposta": "144°−36°=108°.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-001-07",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Duas retas paralelas horizontais são cortadas por uma transversal inclinada, que sobe da esquerda para a direita. No cruzamento superior, o ângulo acima da reta e à direita da transversal mede 64°. I. O ângulo abaixo da reta superior e à esquerda da transversal mede 64°. II. O ângulo abaixo da reta inferior e à direita da transversal mede 116°. III. O ângulo acima da reta inferior e à direita da transversal mede 116°. Quais são corretas?",
    "options": [
      "I e II, apenas",
      "I e III, apenas",
      "II e III, apenas",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I: oposto pelo vértice=64°. II: correspondente superior agudo=64°, adjacente inferior=180−64=116°. III: correspondente ao dado=64°, não 116°.",
      "Incorreta: O correspondente do ângulo dado é 64°, portanto III é falsa.",
      "Incorreta: I é verdadeira por oposição pelo vértice, e III é falsa.",
      "Incorreta: No cruzamento inferior, os ângulos à direita são adjacentes: 64° e 116°, não ambos 116°."
    ],
    "explanation": "I: oposto pelo vértice=64°. II: correspondente superior agudo=64°, adjacente inferior=180−64=116°. III: correspondente ao dado=64°, não 116°.",
    "concept": "Ângulos opostos, correspondentes e adjacentes têm relações distintas.",
    "trap": "Trocar o ângulo correspondente pelo seu suplemento.",
    "examTip": "Classifique posição em cada cruzamento antes de calcular.",
    "newExample": "Se o correspondente mede 75°, o adjacente linear mede 105°.",
    "challenge": "Se alternos internos medem 82°, quanto mede o adjacente de um deles?",
    "desafioResposta": "98°.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05",
    "imagens": [
      {
        "src": "assets/questoes-autorais/g05/angulos-paralelas.png",
        "alt": "Duas retas horizontais paralelas e transversal ascendente. Ângulo acima da reta superior e à direita da transversal marcado como 64 graus.",
        "obrigatoria": false,
        "legenda": "Esquema autoral, sem escala obrigatória."
      }
    ]
  },
  {
    "id": "Q-MAT-19-001-08",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-001",
    "topic": "Ângulos e retas paralelas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Duas retas paralelas são cortadas por uma transversal. Dois ângulos colaterais internos são (5x−15)° e (2x+20)°. O valor de x é ___ e o maior ângulo mede ___.",
    "options": [
      "25; 70°",
      "25; 110°",
      "15; 60°",
      "26; 115°"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 70° é o menor ângulo.",
      "Correta: 5x−15+2x+20=180; 7x=175; x=25. Medidas 110° e 70°.",
      "Incorreta: Com x=15, as medidas são 60° e 50°, que somam 110°, não 180°.",
      "Incorreta: Arredonda ou soma incorretamente os termos constantes; os ângulos somariam 187°."
    ],
    "explanation": "5x−15+2x+20=180; 7x=175; x=25. Medidas 110° e 70°.",
    "concept": "Colaterais internos são suplementares, não necessariamente iguais.",
    "trap": "Aplicar relação de congruência onde a relação é de soma.",
    "examTip": "Faça a soma final como teste.",
    "newExample": "Colaterais x e 3x medem 45° e 135°.",
    "challenge": "Colaterais (4x+10)° e (x+20)°: maior?",
    "desafioResposta": "x=30, maior 130°.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-002-05",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se um triângulo possui dois ângulos que medem 35° e 55°, ele necessariamente é retângulo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 180°−35°−55°=90°, logo há um ângulo reto.",
      "Incorreta: A soma dos dois ângulos é 90°; o terceiro não pode ser agudo."
    ],
    "explanation": "180°−35°−55°=90°, logo há um ângulo reto.",
    "concept": "A soma dos ângulos internos de um triângulo plano é 180°.",
    "trap": "Inferir tipo de triângulo apenas pelos ângulos explicitados.",
    "examTip": "Calcule o ângulo restante antes de classificar.",
    "newExample": "20° e 70° implicam um ângulo reto.",
    "challenge": "Ângulos de 40° e 45°: classificação?",
    "desafioResposta": "Obtusângulo, pois o terceiro mede 95°.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-002-06",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma armação triangular precisará ter perímetro 36 cm. Dois lados medem x e x+4 cm, e o terceiro mede 14 cm. Quais são as medidas e a classificação quanto aos lados?",
    "options": [
      "11, 15 e 14 cm; escaleno",
      "11, 11 e 14 cm; isósceles",
      "8, 12 e 14 cm; escaleno",
      "9, 13 e 14 cm; escaleno"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O perímetro seria 40 cm.",
      "Incorreta: O perímetro é 36, mas a diferença de 4 entre os lados não é respeitada.",
      "Incorreta: As medidas respeitam a diferença, mas o total seria 34 cm.",
      "Correta: x+x+4+14=36, 2x=18, x=9. Lados 9,13,14: 9+13>14, todos diferentes, escaleno."
    ],
    "explanation": "x+x+4+14=36, 2x=18, x=9. Lados 9,13,14: 9+13>14, todos diferentes, escaleno.",
    "concept": "Perímetro, desigualdade triangular e classificação por lados.",
    "trap": "Satisfazer somente a soma ou apenas a diferença.",
    "examTip": "Substitua as medidas e verifique o maior lado.",
    "newExample": "Perímetro 24, lados x,x+2,10: 6,8,10, escaleno.",
    "challenge": "Perímetro 30, lados iguais e base 12: lados?",
    "desafioResposta": "9,9,12; isósceles.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-002-07",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Um triângulo tem ângulos internos A, B e C. O ângulo externo adjacente a C mede 124°, e A mede 30° a mais que B. Julgue: I. C=56°. II. A=77° e B=47°. III. O triângulo é obtusângulo.",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A+B=124 e A−B=30, logo 77 e 47; nenhum ângulo excede 90.",
      "Correta: C=180−124=56°. A+B=124°, A−B=30°; somando, 2A=154→A=77, B=47. Todos menores que 90°.",
      "Incorreta: O ângulo externo e C somam 180°, logo C=56.",
      "Incorreta: Todos os ângulos são agudos; III é falsa."
    ],
    "explanation": "C=180−124=56°. A+B=124°, A−B=30°; somando, 2A=154→A=77, B=47. Todos menores que 90°.",
    "concept": "Ângulo externo é a soma dos internos não adjacentes.",
    "trap": "Classificar pelo ângulo externo obtuso.",
    "examTip": "Classifique somente pelos internos.",
    "newExample": "Externo 140°, internos remotos 65° e 75°, terceiro 40°: acutângulo.",
    "challenge": "Externo 110°, um remoto 20°: outros internos?",
    "desafioResposta": "90° e 70°.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-002-08",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-002",
    "topic": "Triângulos: tipos e soma dos ângulos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Duas hastes medem 7 cm e 12 cm. A terceira deve ter comprimento inteiro, e o triângulo formado deve ser não degenerado e ter perímetro estritamente menor que 33 cm. Quantos comprimentos inteiros diferentes são possíveis para a terceira haste?",
    "options": [
      "8",
      "9",
      "13",
      "7"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Pela desigualdade triangular, 5<x<19. Pelo perímetro, 19+x<33, então x<14. Inteiros de 6 a 13, total 8.",
      "Incorreta: Inclui 14 cm, cujo perímetro é exatamente 33.",
      "Incorreta: Conta todos de 6 a 18 cm e ignora a condição do perímetro.",
      "Incorreta: Exclui indevidamente 6 ou 13, que satisfazem ambas as condições."
    ],
    "explanation": "Pela desigualdade triangular, 5<x<19. Pelo perímetro, 19+x<33, então x<14. Inteiros de 6 a 13, total 8.",
    "concept": "O terceiro lado deve exceder a diferença e ser menor que a soma dos outros.",
    "trap": "Incluir extremos de desigualdades estritas.",
    "examTip": "Interseccione todas as restrições antes de contar.",
    "newExample": "Lados 4 e 7, perímetro inferior a 20: x=4,5,6,7,8 (5 valores).",
    "challenge": "Lados 5 e 9, perímetro ≤25: quantos inteiros possíveis?",
    "desafioResposta": "x=5 a 11, 7 valores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-003-05",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Dois triângulos possuem dois lados correspondentes congruentes e o ângulo compreendido por eles também congruente. Logo, são congruentes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O caso LAL fixa a forma e o tamanho: os dois lados e o ângulo entre eles determinam o terceiro lado.",
      "Incorreta: O critério lado-ângulo-lado determina a congruência."
    ],
    "explanation": "O caso LAL fixa a forma e o tamanho: os dois lados e o ângulo entre eles determinam o terceiro lado.",
    "concept": "Congruência significa correspondência de forma e tamanho.",
    "trap": "Confundir o ângulo compreendido com um ângulo qualquer.",
    "examTip": "Localize o ângulo entre os lados dados.",
    "newExample": "Lados 4 e 6 com ângulo incluído 60° determinam triângulos congruentes.",
    "challenge": "Três ângulos correspondentes iguais garantem congruência?",
    "desafioResposta": "Não; garantem semelhança.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-003-06",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma planta, duas áreas triangulares semelhantes têm perímetros de 90 cm e 60 cm. A diferença de suas áreas é 80 cm². Qual é a área da menor?",
    "options": [
      "53,33 cm² (aprox.)",
      "160 cm²",
      "64 cm²",
      "35,56 cm² (aprox.)"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Resulta de dividir a diferença pela razão linear 1,5, sem usar a razão entre áreas.",
      "Incorreta: Resulta de usar a razão linear 1,5: 80/(1,5−1).",
      "Correta: Razão maior/menor=90/60=1,5. Se a menor tem área S, a maior tem 2,25S. Diferença 1,25S=80, S=64 cm².",
      "Incorreta: Aplica a razão quadrática a 80 como se fosse a área maior, mas 80 é a diferença."
    ],
    "explanation": "Razão maior/menor=90/60=1,5. Se a menor tem área S, a maior tem 2,25S. Diferença 1,25S=80, S=64 cm².",
    "concept": "Perímetros variam linearmente, áreas com o quadrado da razão.",
    "trap": "Usar a razão linear para áreas ou tomar diferença por área maior.",
    "examTip": "Escreva as duas áreas em função de uma incógnita.",
    "newExample": "Razão linear 2 e diferença de áreas 60: menor=60/(4−1)=20.",
    "challenge": "Razão linear 3 e diferença 96: menor?",
    "desafioResposta": "12 unidades quadradas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-003-07",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os dados suficientes à conclusão mais forte que garantem para dois triângulos não degenerados: 1. Três lados correspondentes de mesmas medidas. 2. Dois ângulos correspondentes iguais, sem dados de lados. 3. Um lado correspondente igual, apenas. A. Semelhança, mas não necessariamente congruência. B. Congruência. C. Nem semelhança nem congruência garantidas.",
    "options": [
      "1–A; 2–B; 3–C",
      "1–B; 2–C; 3–A",
      "1–C; 2–A; 3–B",
      "1–B; 2–A; 3–C"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: LLL garante congruência; AA garante somente semelhança.",
      "Incorreta: Dois ângulos fixam o terceiro; um lado isolado não fixa forma.",
      "Incorreta: Três lados iguais determinam o triângulo; um lado não basta.",
      "Correta: 1: LLL determina forma e tamanho. 2: AA fixa os três ângulos, mas admite escala diferente. 3: somente um lado não fixa os outros lados nem os ângulos."
    ],
    "explanation": "1: LLL determina forma e tamanho. 2: AA fixa os três ângulos, mas admite escala diferente. 3: somente um lado não fixa os outros lados nem os ângulos.",
    "concept": "Critérios de congruência e de semelhança.",
    "trap": "Confundir igualdade de um lado com igualdade de escala e forma.",
    "examTip": "Procure a condição geométrica mínima que determina a conclusão.",
    "newExample": "Triângulos 3-4-5 e 6-8-10 são semelhantes, não congruentes.",
    "challenge": "Lados proporcionais 4,6,8 e 6,9,12: razão linear maior/menor?",
    "desafioResposta": "3/2; semelhantes pelo caso LLL proporcional.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-003-08",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-003",
    "topic": "Congruência e semelhança básicas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma placa triangular ABC tem lados AB=8, BC=10 e CA=12 cm. Outra placa DEF semelhante tem lado DE=18 cm. Sabe-se que DE corresponde a CA, EF a AB e FD a BC. I. EF=12 cm. II. FD=15 cm. III. O perímetro de DEF é 45 cm. Quais são corretas?",
    "options": [
      "I, II e III",
      "I e II, apenas",
      "I e III, apenas",
      "II e III, apenas"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Razão=DE/CA=18/12=1,5. EF=8×1,5=12; FD=10×1,5=15. Perímetro=18+12+15=45.",
      "Incorreta: 18+12+15=45, logo III também é verdadeira.",
      "Incorreta: FD=10×1,5=15, logo II é verdadeira.",
      "Incorreta: EF corresponde a AB=8, portanto 8×1,5=12."
    ],
    "explanation": "Razão=DE/CA=18/12=1,5. EF=8×1,5=12; FD=10×1,5=15. Perímetro=18+12+15=45.",
    "concept": "Lados correspondentes devem respeitar a mesma razão linear.",
    "trap": "Parear vértices pela ordem de escrita, ignorando correspondência declarada.",
    "examTip": "Anote os pares antes de calcular a razão.",
    "newExample": "Lados 5,7,9; correspondente do 7 mede 14: outros 10 e 18.",
    "challenge": "Triângulo 4,5,6; correspondente do 6 mede 15: perímetro maior?",
    "desafioResposta": "15×2,5=37,5.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-004-05",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se as medidas dos lados de um triângulo são 9, 12 e 14 cm, então ele é retângulo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O maior lado é 14 e 9²+12²=225, diferente de 14²=196.",
      "Correta: Os lados satisfazem a desigualdade triangular, mas 225≠196. O triângulo não é retângulo."
    ],
    "explanation": "Os lados satisfazem a desigualdade triangular, mas 225≠196. O triângulo não é retângulo.",
    "concept": "A recíproca de Pitágoras exige igualdade dos quadrados.",
    "trap": "Reconhecer dois números de um trio pitagórico e aceitar qualquer terceiro.",
    "examTip": "Identifique o lado maior e teste os quadrados.",
    "newExample": "6,8,10 formam triângulo retângulo; 6,8,9 não.",
    "challenge": "Lados 7,24,25: é retângulo?",
    "desafioResposta": "Sim, 49+576=625.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-004-06",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma equipe instalará um cabo esticado entre dois pontos a 4 m e 13 m de altura em relação ao mesmo piso horizontal, em postes verticais separados por 12 m. Para fixação, é necessário acrescentar 0,75 m em cada extremidade. Quantos metros de cabo são necessários no total?",
    "options": [
      "15 m",
      "16,5 m",
      "15,75 m",
      "22,5 m"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Calcula só o segmento esticado, sem as duas sobras.",
      "Correta: Diferença vertical=13−4=9 m; distância horizontal=12 m. Hipotenusa=√(81+144)=15 m. Total=15+2×0,75=16,5 m.",
      "Incorreta: Acrescenta a margem de somente uma extremidade.",
      "Incorreta: Soma os catetos 9+12 em vez de calcular a hipotenusa, e acrescenta 1,5."
    ],
    "explanation": "Diferença vertical=13−4=9 m; distância horizontal=12 m. Hipotenusa=√(81+144)=15 m. Total=15+2×0,75=16,5 m.",
    "concept": "Pitágoras aplica-se aos deslocamentos perpendiculares.",
    "trap": "Usar alturas absolutas ou soma dos catetos.",
    "examTip": "Desenhe o triângulo entre os pontos de fixação.",
    "newExample": "Postes a 2 e 8 m, separados por 8 m: distância √(6²+8²)=10 m.",
    "challenge": "Pontos a 3 e 8 m, separados por 12 m; mais 0,5 m em cada ponta?",
    "desafioResposta": "14 m.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05",
    "imagens": [
      {
        "src": "assets/questoes-autorais/g05/cabo-entre-postes.png",
        "alt": "Dois postes com pontos de fixação a 4 e 13 metros de altura, separados horizontalmente por 12 metros, unidos pelo cabo.",
        "obrigatoria": false,
        "legenda": "Esquema autoral, sem escala obrigatória."
      }
    ]
  },
  {
    "id": "Q-MAT-19-004-07",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Em um triângulo retângulo, a hipotenusa mede 25 cm, e a diferença entre os catetos é 5 cm. O menor cateto mede ___ cm e o perímetro mede ___ cm.",
    "options": [
      "15; 40",
      "20; 60",
      "15; 60",
      "10; 50"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Soma hipotenusa e apenas o menor cateto.",
      "Incorreta: 20 é o maior cateto.",
      "Correta: Se catetos x e x+5: x²+(x+5)²=625. 2x²+10x−600=0, ou (x−15)(x+20)=0. x=15 por positividade; outro=20; perímetro=60.",
      "Incorreta: 10 e 15 não satisfazem 10²+15²=25²."
    ],
    "explanation": "Se catetos x e x+5: x²+(x+5)²=625. 2x²+10x−600=0, ou (x−15)(x+20)=0. x=15 por positividade; outro=20; perímetro=60.",
    "concept": "Pitágoras pode formar equação do segundo grau; medidas são positivas.",
    "trap": "Omitir a segunda parte ou aceitar raiz negativa.",
    "examTip": "Teste a solução nos dois dados originais.",
    "newExample": "Catetos diferem 2, hipotenusa 10: 6 e 8, perímetro 24.",
    "challenge": "Hipotenusa 17, catetos diferem 7: menor?",
    "desafioResposta": "8 cm, pois 8²+15²=289.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-004-08",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-004",
    "topic": "Teorema de Pitágoras",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Em um terreno plano, a pessoa parte de P, percorre 9 m para leste e 12 m para norte até Q. Depois, percorre 5 m para leste até R. Julgue: I. A distância em linha reta de P a Q é 15 m. II. A distância em linha reta de P a R é √340 m. III. O percurso realizado de P a R mede 20 m.",
    "options": [
      "V, F, V",
      "F, V, F",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O deslocamento total é (14,12) e a distância percorrida é 26 m.",
      "Incorreta: 9²+12²=225, portanto I é verdadeira.",
      "Incorreta: Percurso realizado=9+12+5=26 m; não 20.",
      "Correta: PQ=√(9²+12²)=15. PR=√((9+5)²+12²)=√340. Caminho efetivo=26 m."
    ],
    "explanation": "PQ=√(9²+12²)=15. PR=√((9+5)²+12²)=√340. Caminho efetivo=26 m.",
    "concept": "Distância direta e comprimento do caminho podem ser diferentes.",
    "trap": "Somar hipotenusa com o último trecho como se fosse percurso realizado.",
    "examTip": "Decomponha o deslocamento horizontal e vertical.",
    "newExample": "4 m leste, 3 m norte: trajeto 7 m, distância 5 m.",
    "challenge": "6 m leste, 8 m norte e 6 m oeste: distância direta e trajeto?",
    "desafioResposta": "8 m; 20 m.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-005-05",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Dois quadrados têm lados em razão 2:3. A razão entre suas diagonais é 4:9.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 4:9 é a razão das áreas, não das diagonais.",
      "Correta: Diagonal de quadrado d=l√2. Logo a razão entre diagonais é a mesma dos lados, 2:3."
    ],
    "explanation": "Diagonal de quadrado d=l√2. Logo a razão entre diagonais é a mesma dos lados, 2:3.",
    "concept": "Perímetro e diagonal são grandezas lineares.",
    "trap": "Usar razão de áreas para comprimento.",
    "examTip": "Identifique se o resultado tem dimensão linear ou quadrada.",
    "newExample": "Quadrados de lados 4 e 10: diagonais 4√2 e 10√2, razão 2:5.",
    "challenge": "Razão entre perímetros de quadrados de lados 7 e 14?",
    "desafioResposta": "1:2.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-005-06",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Dois pátios retangulares de 18 m×12 m e 10 m×8 m compartilham exatamente um trecho de 8 m de suas bordas, sem sobreposição de áreas. Será instalada uma grade somente ao longo do contorno externo da união, com abertura de 3 m. Qual o comprimento da grade?",
    "options": [
      "77 m",
      "93 m",
      "85 m",
      "80 m"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Perímetros 60 e 36 m. A borda comum de 8 m foi contada duas vezes e não integra o contorno externo: 60+36−16=80. Grade=80−3=77.",
      "Incorreta: Soma perímetros e desconta só a abertura; inclui ambas as bordas internas.",
      "Incorreta: Subtrai o trecho compartilhado uma vez, quando deve retirar duas vezes.",
      "Incorreta: Calcula corretamente o contorno, mas não desconta a abertura."
    ],
    "explanation": "Perímetros 60 e 36 m. A borda comum de 8 m foi contada duas vezes e não integra o contorno externo: 60+36−16=80. Grade=80−3=77.",
    "concept": "O perímetro da união exclui os segmentos internos em duplicidade.",
    "trap": "Descontar a fronteira compartilhada só uma vez.",
    "examTip": "Marque mentalmente quais segmentos deixam de ser externos.",
    "newExample": "Dois quadrados de lado 5 unidos por uma aresta: 20+20−10=30.",
    "challenge": "Retângulos de perímetros 40 e 28 com borda comum 6, abertura 2: grade?",
    "desafioResposta": "54 m.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-005-07",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Uma sala retangular tem diagonal de 13 m e largura de 5 m. Associe 1. Comprimento; 2. Perímetro; 3. Área; 4. Semiperímetro. A. 60 m²; B. 12 m; C. 17 m; D. 34 m.",
    "options": [
      "1–B; 2–C; 3–A; 4–D",
      "1–B; 2–D; 3–A; 4–C",
      "1–C; 2–D; 3–A; 4–B",
      "1–B; 2–D; 3–C; 4–A"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 17 m é semiperímetro; o perímetro é 34 m.",
      "Correta: Comprimento=√(13²−5²)=12 m; perímetro=2(12+5)=34 m; área=12×5=60 m²; semiperímetro=17 m.",
      "Incorreta: O comprimento é √(169−25)=12; semiperímetro=17.",
      "Incorreta: Área=12×5=60 m², não 17 m; 60 m² não é semiperímetro."
    ],
    "explanation": "Comprimento=√(13²−5²)=12 m; perímetro=2(12+5)=34 m; área=12×5=60 m²; semiperímetro=17 m.",
    "concept": "Use Pitágoras para obter a dimensão faltante; perímetro e área são medidas diferentes.",
    "trap": "Confundir semiperímetro com perímetro e unidade quadrada com linear.",
    "examTip": "Calcule as quatro grandezas separadamente.",
    "newExample": "Retângulo 6 por 8: diagonal 10, perímetro 28, área 48.",
    "challenge": "Diagonal 10 e largura 6: semiperímetro?",
    "desafioResposta": "14 m.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05"
  },
  {
    "id": "Q-MAT-19-005-08",
    "moduleId": "MAT-19",
    "subtopicId": "MAT-19-005",
    "topic": "Perímetros, diagonais e problemas geométricos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma placa quadrada de lado 18 cm recebe um corte reto unindo os pontos médios de dois lados adjacentes; descarta-se o pequeno triângulo do canto. Qual é o perímetro da figura que resta?",
    "options": [
      "72+9√2 cm",
      "54 cm",
      "54+9√2 cm",
      "63+9√2 cm"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Acrescenta a nova diagonal sem retirar os dois segmentos de 9.",
      "Incorreta: Retira dois segmentos, mas omite o contorno criado pelo corte.",
      "Correta: Os segmentos removidos somam 18 cm. O corte é hipotenusa de catetos 9 e 9, mede 9√2. Novo perímetro=72−18+9√2=54+9√2.",
      "Incorreta: Retira apenas um dos segmentos de 9 cm."
    ],
    "explanation": "Os segmentos removidos somam 18 cm. O corte é hipotenusa de catetos 9 e 9, mede 9√2. Novo perímetro=72−18+9√2=54+9√2.",
    "concept": "Ao recortar um polígono, subtraia bordas removidas e some novas bordas.",
    "trap": "Supor que o perímetro permanece igual ou ignorar o segmento oblíquo.",
    "examTip": "Liste segmentos antes e depois do corte.",
    "newExample": "Quadrado 10 com corte entre pontos médios: perímetro 30+5√2.",
    "challenge": "Quadrado de lado 12 com corte análogo: perímetro?",
    "desafioResposta": "36+6√2 cm.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G05",
    "imagens": [
      {
        "src": "assets/questoes-autorais/g05/recorte-quadrado.png",
        "alt": "Quadrado de lado 18 cm, com segmento ligando os pontos médios de dois lados adjacentes e pequeno triângulo de canto destacado.",
        "obrigatoria": false,
        "legenda": "Esquema autoral, sem escala obrigatória."
      }
    ]
  }
]);
