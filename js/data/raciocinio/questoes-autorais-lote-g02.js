/** G02 — ampliação inédita do banco autoral. */
export const RAC_AUTHORIAL_G02=Object.freeze([
  {
    "id": "Q-RAC-01-001-05",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "ce",
    "difficulty": "media",
    "stem": "A sentença “Existe um número inteiro n tal que n²=2” é uma proposição falsa, apesar de conter a letra n.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O quantificador liga n; nenhum inteiro tem quadrado 2, logo a sentença é fechada e falsa.",
      "Incorreta: A presença de uma letra não implica sentença aberta quando o quantificador delimita a variável."
    ],
    "explanation": "“Existe um inteiro” quantifica n. Para qualquer inteiro, |n| é zero, um ou pelo menos dois; o quadrado é 0, 1 ou pelo menos 4. Nenhum inteiro tem quadrado 2. A sentença é fechada e falsa.",
    "concept": "Variável ligada por quantificação não torna a sentença aberta.",
    "trap": "Confundir variável livre com variável quantificada.",
    "examTip": "Identifique se a frase afirma existência, universalidade ou deixa a variável sem valor.",
    "newExample": "“Todo inteiro é par” é proposição falsa; “n é par”, sem definir n, é aberta.",
    "challenge": "Classifique “Existe um inteiro cujo quadrado é 9”.",
    "desafioResposta": "Proposição verdadeira, pois n=3 ou n=−3.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-001-06",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um servidor classifica registros para um exercício de lógica. Considere todos os nomes e datas devidamente identificados. A. “O pedido 45 foi recebido em 3 de maio.” B. “Para todo inteiro k, k+1>k.” C. “O protocolo de número x está pendente”, sem definir x. D. “Informe o número do protocolo.” E. “2+2=5.” Quantos são proposições fechadas, ainda que o valor de alguma não seja conhecido pelo servidor?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Exclui A por não saber se o fato aconteceu; desconhecimento não impede valor lógico.",
      "Correta: A, B e E são fechadas; C é aberta e D é ordem.",
      "Incorreta: Conta C ou D indevidamente como proposição.",
      "Incorreta: Inclui simultaneamente a variável livre e a ordem."
    ],
    "explanation": "A é declarativa e verificável, mesmo sem acesso ao registro. B é universal verdadeira. C tem variável livre, D é comando, E é declarativa falsa. Total=3.",
    "concept": "Proposição fechada declara algo que pode ser verdadeiro ou falso; não exige conhecimento atual da verdade.",
    "trap": "Confundir “falso”, “não verificado” e “não proposicional”.",
    "examTip": "Separe comandos, perguntas e predicados livres antes de contar.",
    "newExample": "“O ofício chegou ontem”, com data e ofício definidos, é proposição mesmo se não consultamos o sistema.",
    "challenge": "Quantas proposições em “x=2” (x livre), “3=4”, “Algum inteiro é ímpar”?",
    "desafioResposta": "Duas: a segunda (falsa) e a terceira (verdadeira).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-001-07",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Relacione cada frase ao tipo lógico.\n1. “O dobro de x é 10”, com x livre.\n2. “Nenhum múltiplo inteiro de 4 é ímpar.”\n3. “Por favor, encaminhe o ofício.”\n4. “Todos os números primos são ímpares.”\nA. Proposição verdadeira\nB. Proposição falsa\nC. Sentença aberta\nD. Ordem/pedido\nQual associação?",
    "options": [
      "1–C; 2–A; 3–D; 4–B",
      "1–B; 2–A; 3–D; 4–C",
      "1–C; 2–B; 3–D; 4–A",
      "1–D; 2–A; 3–C; 4–B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 1 tem x livre; 2 é verdadeira; 3 pede ação; 4 é falsa pelo primo 2.",
      "Incorreta: 1 não tem valor fixo; 4 tem quantificação e é falsa, não aberta.",
      "Incorreta: 2 é verdadeira; 4 é falsa porque 2 é primo e par.",
      "Incorreta: 1 é equação aberta, 3 é pedido, não variável livre."
    ],
    "explanation": "1 depende de atribuição de x. 2: todo múltiplo de 4 é par. 3 é pedido. 4 admite contraexemplo 2. Logo C,A,D,B.",
    "concept": "A classificação depende da estrutura declarativa e da vinculação de variáveis, não de palavras isoladas.",
    "trap": "Tratar sentença falsa como aberta ou ordem como proposição falsa.",
    "examTip": "Encontre contraexemplo para universal falsa, mas não confunda sua falsidade com ausência de verdade definida.",
    "newExample": "“Todos os inteiros negativos são menores que zero” é verdadeira; “x<0” livre é aberta.",
    "challenge": "Classifique “Todo múltiplo de 6 é múltiplo de 3”.",
    "desafioResposta": "Proposição verdadeira: 6k=3(2k).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-001-08",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Seja D(x): “x é divisível por 6”, com x inteiro livre. Considere ainda as sentenças “Existe um inteiro x que satisfaz D(x)” e “D(7)”.\nI. D(x) isolada é aberta.\nII. A sentença existencial é verdadeira.\nIII. D(7) é aberta porque D usa uma variável na definição.\nQuais são corretas?",
    "options": [
      "II e III, apenas",
      "I e III, apenas",
      "I, II e III",
      "I e II, apenas"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: I é verdadeira; III é falsa, pois x foi substituído por 7.",
      "Incorreta: II é verdadeira (por exemplo, x=6); III é falsa.",
      "Incorreta: III confunde função predicativa com sua aplicação a um valor concreto.",
      "Correta: D(x) é aberta; existe x=6; D(7) é fechada e falsa."
    ],
    "explanation": "D(x) depende do inteiro escolhido. A quantificação existencial fecha a sentença e x=6 a torna verdadeira. Em D(7), o valor está fixado e 7 não é divisível por 6, logo é proposição falsa.",
    "concept": "Um predicado aberto pode ser fechado por substituição concreta ou quantificação.",
    "trap": "Achar que toda aplicação de um predicado continua aberta.",
    "examTip": "Observe se a variável permanece livre na sentença efetivamente avaliada.",
    "newExample": "P(t): t>10. P(12) é verdadeira; existe inteiro t≤10 é também proposição fechada.",
    "challenge": "Para D(x), qual o valor de “Todo inteiro x satisfaz D(x)”?",
    "desafioResposta": "Falso; x=1 é contraexemplo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-002-05",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Adotando p como “A ata foi assinada” e q como “A ata foi arquivada”, a frase “A ata foi assinada e arquivada” representa proposição simples por ter apenas um sujeito gramatical.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O sujeito compartilhado não elimina os dois fatos ligados pelo “e”.",
      "Correta: A forma lógica é p∧q, composta, apesar de haver um único sujeito expresso."
    ],
    "explanation": "Expanda a elipse: “A ata foi assinada e a ata foi arquivada”. Cada afirmação pode ter seu próprio valor lógico; a conjunção é composta.",
    "concept": "Quantidade de sujeitos gramaticais não determina a quantidade de proposições atômicas.",
    "trap": "Confundir análise sintática com estrutura lógica.",
    "examTip": "Reponha os termos omitidos para identificar proposições componentes.",
    "newExample": "“O setor recebeu e conferiu o pedido” equivale a dois fatos unidos por conjunção.",
    "challenge": "“O servidor imprimiu, mas não enviou o relatório” possui quais operadores?",
    "desafioResposta": "Conjunção e negação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-002-06",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Adote p=“O lote chegou”, q=“O lote foi conferido” e r=“O lote foi registrado”. Considere a fórmula [p∧(q∨r)]→¬r. Qual descrição identifica corretamente seu operador principal e o número de letras proposicionais distintas?",
    "options": [
      "Conjunção; três",
      "Condicional; quatro",
      "Condicional; três",
      "Negação; três"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A conjunção pertence ao antecedente; não liga os dois blocos externos.",
      "Incorreta: r ocorre duas vezes, mas continua sendo uma única letra distinta.",
      "Correta: A seta liga o antecedente inteiro ao consequente ¬r; há p,q,r.",
      "Incorreta: A negação atua somente no consequente."
    ],
    "explanation": "Os blocos externos são [p∧(q∨r)] e ¬r, unidos por →. Portanto o conectivo principal é condicional. O conjunto de átomos é {p,q,r}, com três elementos.",
    "concept": "O operador principal governa a fórmula inteira; ocorrências repetidas não criam novos átomos.",
    "trap": "Contar ocorrências em vez de letras distintas ou escolher o primeiro símbolo visível.",
    "examTip": "Identifique o conectivo situado fora de todos os agrupamentos internos.",
    "newExample": "Em ¬(p∨q)∧p, ∧ é principal e há duas letras distintas.",
    "challenge": "Em ¬[(p→q)∨r], qual operador principal e quantos átomos?",
    "desafioResposta": "Negação; três átomos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-002-07",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Na fórmula ¬(p∧q)∨(q→¬p), em que p e q são proposições simples, o conectivo principal é ___ e o número total de ocorrências de operadores lógicos (contando repetições) é ___.",
    "options": [
      "Negação; 4",
      "Disjunção; 4",
      "Condicional; 5",
      "Disjunção; 5"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A primeira negação está restrita ao bloco esquerdo; há cinco operadores.",
      "Incorreta: Há duas negações, uma conjunção, uma disjunção e uma condicional, total 5.",
      "Incorreta: A condicional está somente no bloco direito.",
      "Correta: A disjunção conecta os blocos; contam-se 2 ¬, 1 ∧, 1 ∨, 1 →."
    ],
    "explanation": "A fórmula tem dois blocos unidos pelo ∨. Dentro do esquerdo há ¬ e ∧; no direito há → e ¬. Assim são quatro internos mais o principal, total cinco.",
    "concept": "Operadores unários e binários contam como ocorrências distintas, independentemente de se repetirem.",
    "trap": "Omitir negações por não ligarem duas proposições.",
    "examTip": "Marque o operador principal e depois conte símbolos nos subgrupos.",
    "newExample": "¬p∨(q∧¬r) possui quatro operadores: duas negações, uma disjunção e uma conjunção.",
    "challenge": "Quantos operadores em ¬(p→q)∧¬q?",
    "desafioResposta": "Quatro: dois ¬, uma → e um ∧.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-002-08",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Fixe p=“O arquivo está íntegro” e q=“O arquivo foi enviado”. Julgue:\nI. “O arquivo está íntegro, porém não foi enviado” contém uma conjunção e uma negação.\nII. “Não é verdade que o arquivo está íntegro e foi enviado” tem a conjunção como operador principal.\nIII. p∧p é sintaticamente composta, embora seja equivalente a p.\nQual sequência?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, F, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I traduz p∧¬q; II traduz ¬(p∧q); III tem operador ∧.",
      "Incorreta: II é falsa: a negação externa governa tudo.",
      "Incorreta: I é verdadeira: “porém” exprime conjunção.",
      "Incorreta: II é falsa, apesar de haver conjunção interna."
    ],
    "explanation": "I: p∧¬q, dois operadores. II: ¬(p∧q), ¬ principal, ∧ interno. III: p∧p possui ∧ e é composta sintaticamente; sua tabela tem os mesmos resultados de p.",
    "concept": "Equivalência semântica não significa identidade de estrutura sintática.",
    "trap": "Chamar uma fórmula composta de simples por ter uma única letra ou por ser equivalente a um átomo.",
    "examTip": "Diferencie a forma escrita de seu comportamento na tabela-verdade.",
    "newExample": "p∨p é composta pela presença de ∨, embora tenha o mesmo valor de p.",
    "challenge": "¬¬p é sintaticamente simples ou composta?",
    "desafioResposta": "Composta, com duas negações.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-003-05",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na lógica clássica, quando ainda não se consultou um registro para descobrir se a proposição fechada p é verdadeira, p e ¬p podem ser ambas verdadeiras simultaneamente.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Ignorância não produz dois valores verdadeiros; p e ¬p são opostas.",
      "Correta: Se p é V, ¬p é F; se p é F, ¬p é V, mesmo sem sabermos qual é o caso."
    ],
    "explanation": "Pelo princípio da não contradição, não há valoração clássica com p e ¬p ambas verdadeiras. A falta de informação é sobre nosso conhecimento, não sobre a regra lógica.",
    "concept": "Bivalência e não contradição não dependem de confirmação empírica do observador.",
    "trap": "Confundir desconhecimento com um terceiro valor ou dois valores simultâneos.",
    "examTip": "Trate “não sei se p” como falta de conhecimento, não como ¬p.",
    "newExample": "Se desconhecemos se o relatório está no armário, não concluímos que ele está e não está lá.",
    "challenge": "Podem p e ¬p ser ambas falsas na lógica clássica?",
    "desafioResposta": "Não; exatamente uma é verdadeira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-003-06",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma auditoria, p afirma que o pedido 17 foi aprovado, e q afirma que ele foi publicado. Sabe-se que p∨q é verdadeira e p∧q é falsa. Além disso, ¬q é falsa. Qual é a única combinação compatível?",
    "options": [
      "p=V; q=V",
      "p=F; q=V",
      "p=V; q=F",
      "p=F; q=F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Satisfaz a disjunção, mas torna a conjunção verdadeira.",
      "Correta: ¬q falsa implica q verdadeira; p∧q falsa exige p falsa.",
      "Incorreta: q falsa torna ¬q verdadeira, contrariando a informação.",
      "Incorreta: Torna a disjunção falsa e a negação de q verdadeira."
    ],
    "explanation": "Da falsidade de ¬q, q=V. Como p∧q=F, p=F. A disjunção F∨V é V, confirmando a consistência.",
    "concept": "Valores de fórmulas impõem restrições sobre os valores dos átomos.",
    "trap": "Usar somente uma condição e ignorar as demais.",
    "examTip": "Comece pela negação de um átomo, que fixa imediatamente seu valor.",
    "newExample": "Se p∧q=V e ¬r=V, então p=q=V e r=F.",
    "challenge": "Se p∨q=F, quais os valores de ¬p e ¬q?",
    "desafioResposta": "Ambos V, pois p=q=F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-003-07",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Em lógica clássica, p e q são proposições quaisquer.\nI. Não existe valoração que torne p∧¬p verdadeira.\nII. Se p→q e p→¬q são ambas verdadeiras, necessariamente p é falsa.\nIII. Se p e q são falsas, p∨¬q é falsa.\nQuais estão corretas?",
    "options": [
      "I e II, apenas",
      "I e III, apenas",
      "II e III, apenas",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é princípio de não contradição; II força p=F; III é falsa.",
      "Incorreta: III é falsa: F∨V=V; II também é verdadeira.",
      "Incorreta: I é verdadeira e III falsa.",
      "Incorreta: III usa q em vez de ¬q, cujo valor é V."
    ],
    "explanation": "I: p e ¬p nunca são V juntas. II: se p=V, ambas condicionais verdadeiras exigiriam q=V e ¬q=V, impossível; portanto p=F. III: quando p=q=F, p∨¬q=F∨V=V.",
    "concept": "Não contradição permite excluir valorações impossíveis, inclusive dentro de condicionais.",
    "trap": "Acreditar que duas condicionais com consequentes opostos são sempre incompatíveis, mesmo com antecedente falso.",
    "examTip": "Teste primeiro o antecedente verdadeiro; se gerar contradição, ele deve ser falso.",
    "newExample": "Se r→s e r→¬s são verdadeiras, r é falsa, sem fixar s.",
    "challenge": "Se p=F, ambas p→q e p→¬q podem ser verdadeiras?",
    "desafioResposta": "Sim; uma condicional com antecedente falso é verdadeira na lógica clássica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-003-08",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Adote p e q como átomos. Qual fórmula é falsa em todas as quatro valorações possíveis?",
    "options": [
      "(p∨q)∧¬p",
      "(p→q)∧p",
      "(p∨q)∧¬p∧¬q",
      "(p∧q)∨(¬p∧¬q)"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: É verdadeira quando p=F e q=V; portanto não é contradição.",
      "Incorreta: É verdadeira quando p=q=V.",
      "Correta: Se ¬p e ¬q são V, p∨q é F; em qualquer outro caso uma negação é F.",
      "Incorreta: É verdadeira quando ambos os átomos têm o mesmo valor."
    ],
    "explanation": "A fórmula (p∨q)∧¬p∧¬q exige p∨q=V e, ao mesmo tempo, p=q=F, incompatíveis. Em VV, VF, FV e FF, ela resulta F,F,F,F. As demais admitem ao menos uma linha verdadeira.",
    "concept": "Contradição é uma fórmula sem valoração satisfatória, e não apenas uma afirmação falsa em algum caso.",
    "trap": "Confundir contingência com contradição.",
    "examTip": "Para eliminar uma alternativa que não é contradição, basta encontrar uma linha V.",
    "newExample": "(r∧s)∧¬r é contradição, pois r precisaria ser V e F.",
    "challenge": "A fórmula r∨¬r é contraditória, contingente ou tautológica?",
    "desafioResposta": "Tautológica; em r=V ou F, a disjunção é V.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-004-05",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Considere p=“O relatório foi entregue” e q=“O relatório foi validado”. “O relatório foi validado somente se foi entregue” pode ser representada por q→p.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: “Somente se” introduz condição necessária: validação exige entrega.",
      "Incorreta: Inverter para p→q faria da entrega condição suficiente, não necessária."
    ],
    "explanation": "“q somente se p” significa que q não pode ocorrer sem p. A única situação proibida é q=V,p=F, exatamente a falsidade de q→p.",
    "concept": "Em A somente se B, A é suficiente para B e B é necessária para A.",
    "trap": "Interpretar “somente se” como se o conectivo apontasse para o primeiro termo.",
    "examTip": "Reescreva como “se A, então B” antes de simbolizar.",
    "newExample": "“Acesso somente se autorizado” corresponde a acesso→autorização.",
    "challenge": "“A matrícula é válida somente se o pagamento foi confirmado”: qual o antecedente?",
    "desafioResposta": "A matrícula é válida.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-004-06",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Fixe p=“O formulário foi revisado”, q=“O formulário foi assinado” e r=“O formulário foi enviado”. Associe:\n1. “Se foi revisado e assinado, então foi enviado.”\n2. “Foi revisado e, se foi assinado, então foi enviado.”\n3. “Se foi revisado, então foi assinado e enviado.”\nA. p→(q∧r)\nB. (p∧q)→r\nC. p∧(q→r)\nQual associação?",
    "options": [
      "1–A; 2–C; 3–B",
      "1–B; 2–C; 3–A",
      "1–C; 2–B; 3–A",
      "1–B; 2–A; 3–C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Troca os antecedentes de 1 e 3.",
      "Correta: Em 1, p∧q é antecedente; em 2, p é afirmado; em 3, q∧r é consequente.",
      "Incorreta: A primeira frase é condicional, não conjunção externa.",
      "Incorreta: Em 2, p é afirmado fora da condicional; em 3, p é antecedente."
    ],
    "explanation": "Leia os limites dos conectivos: 1) se [p e q], então r; 2) p e [se q, então r]; 3) se p, então [q e r]. Assim B,C,A.",
    "concept": "Parênteses registram o alcance de cada conectivo e preservam a estrutura do enunciado.",
    "trap": "Mover a conjunção entre antecedente, consequente e nível externo.",
    "examTip": "Sublinhe o trecho completo introduzido por “se” e delimite o consequente.",
    "newExample": "“Se A, então B, e C” é ambígua sem escopo; “Se A, então (B e C)” fixa A→(B∧C).",
    "challenge": "Traduza “A ocorreu e, caso B ocorra, C ocorrerá”.",
    "desafioResposta": "A∧(B→C): A é afirmada independentemente da condicional.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-004-07",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Considere p=“A comissão aprovou o pedido”, q=“A chefia assinou o pedido” e r=“O pedido foi encaminhado”. A regra afirma: “É falso que o pedido tenha sido encaminhado sem que a comissão o aprovasse; além disso, a chefia o assinou.” Qual tradução literal, mantendo a negação externa sobre o primeiro trecho?",
    "options": [
      "¬(r∧¬p)∧q",
      "¬r∧¬p∧q",
      "¬(r∧p)∧q",
      "¬(r∧¬p∧q)"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: “Encaminhado sem aprovação” é r∧¬p; negue o bloco e acrescente q.",
      "Incorreta: Nega o próprio encaminhamento, e não o bloco completo.",
      "Incorreta: “Sem aprovação” é ¬p, não p.",
      "Incorreta: Inclui a assinatura no alcance da negação, embora deva ser afirmada separadamente."
    ],
    "explanation": "Primeiro bloco: encaminhado sem aprovação = r∧¬p. A regra nega esse cenário: ¬(r∧¬p). “Além disso” acrescenta q por conjunção, fora da negação.",
    "concept": "Negação externa atua no grupo delimitado, não necessariamente em cada átomo isolado.",
    "trap": "Alargar o alcance da negação ou inverter a polaridade de “sem”.",
    "examTip": "Formalize a oração negada antes de acrescentar outros fatos.",
    "newExample": "“É falso que A ocorreu sem B” = ¬(A∧¬B), equivalente a A→B.",
    "challenge": "Simbolize “Não é verdade que p ocorreu sem q; além disso, r ocorreu”.",
    "desafioResposta": "¬(p∧¬q)∧r.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-004-08",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Use p=“O requerimento foi recebido”, q=“Foi deferido” e r=“Foi arquivado”. Julgue as traduções:\nI. “Foi recebido, mas não deferido” ↔ p∧¬q.\nII. “Foi deferido somente se foi recebido” ↔ p→q.\nIII. “Foi recebido e não é verdade que foi deferido ou arquivado” ↔ p∧¬(q∨r).\nQual sequência?",
    "options": [
      "V, V, F",
      "F, V, V",
      "V, F, V",
      "V, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é falsa: a direção correta é q→p; III é verdadeira.",
      "Incorreta: I é verdadeira, pois “mas” é conjunção.",
      "Correta: I e III são corretas; II troca condição necessária por suficiente.",
      "Incorreta: II é falsa, pois recebimento não é afirmado como suficiente."
    ],
    "explanation": "I: p∧¬q. II: “q somente se p” significa q→p. III: p está fora da negação, que abrange q∨r. Julgamentos V,F,V.",
    "concept": "A formalização preserva polaridade, escopo e direção da condição.",
    "trap": "Traduzir por ordem de palavras sem analisar a função de “somente se”.",
    "examTip": "Faça a tradução de cada item em separado; compare símbolo por símbolo.",
    "newExample": "“A é suficiente para B, mas C não ocorre” = (A→B)∧¬C.",
    "challenge": "Traduza “p é necessário para q e r não ocorreu”.",
    "desafioResposta": "(q→p)∧¬r: p é necessária para q, enquanto r é negada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-005-05",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma instrução hipotética exige a entrega de pelo menos dois dos três documentos A, B e C. A entrega dos três satisfaz a condição expressamente indicada.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: “Pelo menos dois” inclui tanto dois quanto três documentos.",
      "Incorreta: Excluir três exigiria a expressão “exatamente dois”, que não consta da instrução."
    ],
    "explanation": "A quantidade de documentos entregues pode ser 0, 1, 2 ou 3. A expressão “pelo menos dois” seleciona 2 e 3, portanto entregar todos satisfaz a regra.",
    "concept": "Expressões de quantidade mínima incluem os valores superiores ao limite, dentro do universo considerado.",
    "trap": "Trocar “pelo menos dois” por “exatamente dois”.",
    "examTip": "Traduza “pelo menos” por ≥ e “exatamente” por igualdade.",
    "newExample": "Em uma escolha de quatro anexos, “ao menos três” permite três ou quatro.",
    "challenge": "Em cinco documentos, quais quantidades satisfazem “no máximo três”?",
    "desafioResposta": "0, 1, 2 ou 3 documentos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-005-06",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um regulamento hipotético permite o acesso exatamente quando a pessoa apresenta crachá ou autorização temporária (pode apresentar ambos), mas exige, em todos os casos, registro de entrada. Defina p=crachá, q=autorização, r=registro. Qual condição representa exatamente os casos permitidos?",
    "options": [
      "(p∧q)∨r",
      "p∨(q∧r)",
      "(p∨q)∧r",
      "(p∨q)∧¬r"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Permite registro desacompanhado de credencial e credenciais sem registro.",
      "Incorreta: Permite crachá sem registro, contrariando “em todos os casos”.",
      "Correta: Exige pelo menos uma credencial e registro em qualquer caso.",
      "Incorreta: Exige ausência do registro, contrariando a regra."
    ],
    "explanation": "Credencial: p∨q. Registro obrigatório: r. As duas exigências são simultâneas: (p∨q)∧r. Por exemplo, p=V,q=F,r=F não autoriza entrada.",
    "concept": "Expressões como “em todos os casos” fixam alcance de uma condição comum.",
    "trap": "Colocar a exigência comum apenas no ramo da segunda credencial.",
    "examTip": "Teste um caso de fronteira que satisfaça a primeira alternativa mas viole a obrigação comum.",
    "newExample": "Para enviar tarefa por portal ou e-mail, sempre com identificação: (portal∨email)∧identificação.",
    "challenge": "É permitido com p=F, q=V, r=V?",
    "desafioResposta": "Sim; (F∨V)∧V=V.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-005-07",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma instrução hipotética diz: “Exatamente uma das duas pastas A e B deve ser encaminhada e a cópia C deve ser arquivada.” Se p=A encaminhada, q=B encaminhada e r=C arquivada, analise:\nI. A instrução é satisfeita se p=V,q=F,r=V.\nII. A instrução é satisfeita se p=q=V,r=V.\nIII. A expressão (p∨q)∧¬(p∧q)∧r descreve a instrução.\nQuais estão corretas?",
    "options": [
      "I e II, apenas",
      "II e III, apenas",
      "I, II e III",
      "I e III, apenas"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: II viola a exclusividade; III formaliza corretamente a regra.",
      "Incorreta: I é verdadeira; II é falsa porque ambas as pastas foram encaminhadas.",
      "Incorreta: II é falsa: exige exatamente uma.",
      "Correta: I tem uma pasta e cópia; III exige pelo menos uma, não ambas e r."
    ],
    "explanation": "I satisfaz exatamente uma e r. II apresenta duas pastas e viola a condição. III combina p∨q (ao menos uma), ¬(p∧q) (não ambas), e r (cópia arquivada).",
    "concept": "“Exatamente uma” equivale a “pelo menos uma e não ambas”; outra condição obrigatória mantém-se por conjunção.",
    "trap": "Confundir disjunção inclusiva com exclusividade ou interpretar “não ambas” como “nenhuma”.",
    "examTip": "Separe a condição de contagem da exigência adicional.",
    "newExample": "Para escolher exatamente A ou B e confirmar escolha: (A∨B)∧¬(A∧B)∧confirmação.",
    "challenge": "A condição é atendida com p=F,q=V,r=F?",
    "desafioResposta": "Não; a cópia não foi arquivada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  },
  {
    "id": "Q-RAC-01-005-08",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Uma instrução ambígua dizia: “Digitalizar o formulário e a procuração ou o comprovante.” Ela foi reescrita assim: “Digitalizar o formulário obrigatoriamente e pelo menos um dos outros dois documentos (podendo digitalizar ambos).” Com p=formulário, q=procuração, r=comprovante, a expressão sem ambiguidade é ___; quando p=F, q=V e r=V, ela é ___.",
    "options": [
      "(p∧q)∨r; verdadeira",
      "p∧(q∨r); falsa",
      "p∧(q∨r); verdadeira",
      "(p∨q)∧r; verdadeira"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Permite comprovante sem formulário, contrariando a obrigatoriedade.",
      "Correta: Exige p e ao menos um de q,r; F∧(V∨V)=F.",
      "Incorreta: A forma está correta, mas o cálculo ignora p=F.",
      "Incorreta: Permite q e r sem p, contrariando a reescrita."
    ],
    "explanation": "A reescrita estabelece p como necessário e q∨r como grupo inclusivo. Assim p∧(q∨r). Com os valores fornecidos, F∧V=F.",
    "concept": "Uma reformulação explícita elimina a ambiguidade de agrupamento entre “e” e “ou”.",
    "trap": "Escolher o agrupamento por ordem linear sem observar a condição obrigatória.",
    "examTip": "Transforme “obrigatoriamente” em uma exigência externa ao grupo de opções.",
    "newExample": "“Identificação obrigatória e pelo menos um comprovante A/B” = i∧(a∨b).",
    "challenge": "Para p=V,q=F,r=V, a expressão da reescrita é verdadeira?",
    "desafioResposta": "Sim: V∧(F∨V)=V.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "expansionLot": "G02"
  }
]);
