/** Fase D13 — 40 questões RAC autorais, 4 por subtópico. */
export const RAC_QUESTIONS = Object.freeze([
  {
    "id": "Q-RAC-01-001-01",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "ce",
    "difficulty": "media",
    "stem": "A frase “Qual é o número do processo?” constitui uma proposição lógica, pois tem significado claro.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Embora seja compreensível, a frase interrogativa não possui valor lógico V ou F como uma declaração.",
      "Correta: Uma pergunta solicita informação; não afirma algo avaliável como verdadeiro ou falso e, portanto, não é proposição."
    ],
    "explanation": "Uma pergunta solicita informação; não afirma algo avaliável como verdadeiro ou falso e, portanto, não é proposição.",
    "trap": "Confundir frase bem formada com sentença declarativa que possui valor lógico.",
    "newExample": "“O prazo é de 30 dias” é proposição caso o prazo esteja definido; “Qual é o prazo?” é pergunta; “n>10”, com n não especificado, é aberta.",
    "challenge": "A frase “Todo inteiro é racional” é proposição? E “y é racional”, sem definir y?",
    "concept": "Proposição é uma sentença declarativa com valor lógico determinado (V ou F); sentença aberta depende de uma variável sem valor especificado.",
    "examTip": "A banca pode perguntar quantas frases são proposições: não conte perguntas, comandos nem sentenças abertas sem quantificação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-001-02",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: 1. “7 é par”; 2. “x>3” sem definir x; 3. “Abra o arquivo!”. A) sentença aberta; B) ordem; C) proposição falsa.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Uma afirmação falsa continua sendo proposição; “7 é par” não depende de variável livre.",
      "Correta: “7 é par” é uma declaração falsa (C); x>3 depende da variável (A); “Abra” é um imperativo (B).",
      "Incorreta: A ordem é a terceira frase, não a sentença com x.",
      "Incorreta: “7 é par” não é ordem; é proposição declarativa com valor falso."
    ],
    "explanation": "“7 é par” é uma declaração falsa (C); x>3 depende da variável (A); “Abra” é um imperativo (B).",
    "trap": "Uma proposição falsa não deixa de ser proposição.",
    "newExample": "“O prazo é de 30 dias” é proposição caso o prazo esteja definido; “Qual é o prazo?” é pergunta; “n>10”, com n não especificado, é aberta.",
    "challenge": "A frase “Todo inteiro é racional” é proposição? E “y é racional”, sem definir y?",
    "concept": "Proposição é uma sentença declarativa com valor lógico determinado (V ou F); sentença aberta depende de uma variável sem valor especificado.",
    "examTip": "A banca pode perguntar quantas frases são proposições: não conte perguntas, comandos nem sentenças abertas sem quantificação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-001-03",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um edital apresenta: A. “n>5”, sem informar n; B. “11 é um número primo”; C. “Onde está o formulário?”; D. “Não atrase!”. Quantas são proposições clássicas completas?",
    "options": [
      "Nenhuma",
      "Uma",
      "Duas",
      "Três"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação B possui valor V; logo não são zero proposições.",
      "Correta: Somente B declara uma afirmação fechada avaliável como verdadeira; A é aberta, C interrogativa e D imperativa.",
      "Incorreta: A não é proposição fechada enquanto n não for atribuído.",
      "Incorreta: C e D não expressam declarações com V ou F."
    ],
    "explanation": "Somente B declara uma afirmação fechada avaliável como verdadeira; A é aberta, C interrogativa e D imperativa.",
    "trap": "Tratar frases abertas, perguntas e ordens como proposições apenas por terem sentido.",
    "newExample": "“O prazo é de 30 dias” é proposição caso o prazo esteja definido; “Qual é o prazo?” é pergunta; “n>10”, com n não especificado, é aberta.",
    "challenge": "A frase “Todo inteiro é racional” é proposição? E “y é racional”, sem definir y?",
    "concept": "Proposição é uma sentença declarativa com valor lógico determinado (V ou F); sentença aberta depende de uma variável sem valor especificado.",
    "examTip": "A banca pode perguntar quantas frases são proposições: não conte perguntas, comandos nem sentenças abertas sem quantificação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-001-04",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-001",
    "topic": "Sentenças abertas, fechadas e não proposições",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Julgue: I. “4<9” é proposição verdadeira. II. “y=6” sem atribuição de y é sentença aberta. III. “Entregue o relatório!” é proposição falsa.",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é correta: y sem valor atribuído impede valor lógico definido.",
      "Correta: I é verdadeira e II descreve corretamente sentença aberta; III é falsa, pois ordem não é proposição.",
      "Incorreta: III não é uma proposição com valor F, mas um comando.",
      "Incorreta: III é falsa: não se atribui falso a uma ordem."
    ],
    "explanation": "I é verdadeira e II descreve corretamente sentença aberta; III é falsa, pois ordem não é proposição.",
    "trap": "Classificar comando como proposição falsa e confundir abertura com falsidade.",
    "newExample": "“O prazo é de 30 dias” é proposição caso o prazo esteja definido; “Qual é o prazo?” é pergunta; “n>10”, com n não especificado, é aberta.",
    "challenge": "A frase “Todo inteiro é racional” é proposição? E “y é racional”, sem definir y?",
    "concept": "Proposição é uma sentença declarativa com valor lógico determinado (V ou F); sentença aberta depende de uma variável sem valor especificado.",
    "examTip": "A banca pode perguntar quantas frases são proposições: não conte perguntas, comandos nem sentenças abertas sem quantificação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-002-01",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se p é uma proposição simples, ¬p também é simples, porque a negação não utiliza qualquer operador lógico.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A presença do operador de negação faz ¬p ser uma fórmula composta, diferentemente da proposição atômica p.",
      "Correta: A negação ¬ é um operador unário aplicado à proposição simples p. Por isso, ¬p contém um conectivo e não é atômica."
    ],
    "explanation": "A negação ¬ é um operador unário aplicado à proposição simples p. Por isso, ¬p contém um conectivo e não é atômica.",
    "trap": "Pensar que só há composição quando duas letras distintas aparecem.",
    "newExample": "p = “O requerimento foi protocolado”; q = “A análise começou”. “p ∧ q” é composta; “¬p” é a negação da simples p.",
    "challenge": "Se p = “A equipe chegou” e q = “A reunião começou”, “p ou q” é simples ou composta?",
    "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
    "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-002-02",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Se p=“O ofício chegou” e q=“O despacho foi assinado”, qual fórmula representa uma proposição composta formada por conjunção?",
    "options": [
      "p",
      "q",
      "p∧q",
      "¬(p∧q) como proposição simples"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: p sozinho não une nenhuma declaração a outra.",
      "Incorreta: q sozinho é apenas a segunda declaração simples.",
      "Correta: p∧q une duas proposições simples pelo conectivo “e”, formando uma conjunção composta.",
      "Incorreta: ¬(p∧q) é composta também, não uma simples, e nega a conjunção."
    ],
    "explanation": "p∧q une duas proposições simples pelo conectivo “e”, formando uma conjunção composta.",
    "trap": "Confundir declaração atômica com fórmula que possui conectivos.",
    "newExample": "p = “O requerimento foi protocolado”; q = “A análise começou”. “p ∧ q” é composta; “¬p” é a negação da simples p.",
    "challenge": "Se p = “A equipe chegou” e q = “A reunião começou”, “p ou q” é simples ou composta?",
    "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
    "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-002-03",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Se p e q são proposições atômicas, avalie: I. p é simples. II. ¬p contém operador lógico. III. p∨q é simples. Assinale a sequência V/F.",
    "options": [
      "V, F, V",
      "F, V, F",
      "V, V, F",
      "V, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é verdadeira, visto que ¬ é um operador unário.",
      "Incorreta: I é verdadeira porque p representa uma unidade proposicional.",
      "Correta: I é verdadeira; II também, pois há negação; III é falsa: p∨q combina duas proposições pelo operador ou.",
      "Incorreta: III é falsa, pois uma disjunção é composta."
    ],
    "explanation": "I é verdadeira; II também, pois há negação; III é falsa: p∨q combina duas proposições pelo operador ou.",
    "trap": "Classificar uma expressão pelo número de palavras em vez de pela estrutura formal.",
    "newExample": "p = “O requerimento foi protocolado”; q = “A análise começou”. “p ∧ q” é composta; “¬p” é a negação da simples p.",
    "challenge": "Se p = “A equipe chegou” e q = “A reunião começou”, “p ou q” é simples ou composta?",
    "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
    "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-002-04",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-002",
    "topic": "Proposições simples e compostas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: a expressão ¬(p∧q) possui como operador principal a __, enquanto p∧q, tomada sem essa negação, é uma __.",
    "options": [
      "conjunção; negação",
      "negação; conjunção",
      "disjunção; condicional",
      "bicondicional; sentença aberta"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O operador principal da fórmula inteira é o ¬ externo, não o ∧ interno.",
      "Correta: O conectivo externo de ¬(p∧q) é ¬; a subfórmula p∧q contém a conjunção ∧.",
      "Incorreta: Não há ∨ nem → em nenhuma das fórmulas descritas.",
      "Incorreta: A expressão não contém ↔ e p∧q é proposição composta, não aberta."
    ],
    "explanation": "O conectivo externo de ¬(p∧q) é ¬; a subfórmula p∧q contém a conjunção ∧.",
    "trap": "Não identificar o escopo dos parênteses e o conectivo externo.",
    "newExample": "p = “O requerimento foi protocolado”; q = “A análise começou”. “p ∧ q” é composta; “¬p” é a negação da simples p.",
    "challenge": "Se p = “A equipe chegou” e q = “A reunião começou”, “p ou q” é simples ou composta?",
    "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
    "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-003-01",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na lógica clássica, a expressão p∧¬p é sempre falsa, qualquer que seja o valor lógico de p.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Se p é V, ¬p é F; se p é F, ¬p é V. Logo a conjunção p∧¬p é F em ambas as linhas.",
      "Incorreta: Uma proposição e sua negação não podem ser simultaneamente verdadeiras no mesmo contexto."
    ],
    "explanation": "Se p é V, ¬p é F; se p é F, ¬p é V. Logo a conjunção p∧¬p é F em ambas as linhas.",
    "trap": "Esquecer que a negação inverte o valor e que conjunção exige ambos verdadeiros.",
    "newExample": "Se p=V, então ¬p=F, p∧¬p=F e p∨¬p=V. Se p=F, os resultados finais de contradição e terceiro excluído não mudam.",
    "challenge": "Se p é falsa, quanto valem ¬p e p∨¬p?",
    "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
    "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-003-02",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "classica",
    "difficulty": "media",
    "stem": "Se p é falsa, qual o valor lógico de ¬p e de p∨¬p, respectivamente?",
    "options": [
      "F e F",
      "V e F",
      "F e V",
      "V e V"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A negação de F não é F e a disjunção contém ao menos uma parcela V.",
      "Incorreta: p∨¬p é V, pois ¬p vale V.",
      "Incorreta: A negação de p falsa é verdadeira, então o primeiro valor não pode ser F.",
      "Correta: ¬p é V quando p é F, e a disjunção inclusiva F∨V tem valor V."
    ],
    "explanation": "¬p é V quando p é F, e a disjunção inclusiva F∨V tem valor V.",
    "trap": "Confundir conhecimento do valor de p com o valor de sua negação.",
    "newExample": "Se p=V, então ¬p=F, p∧¬p=F e p∨¬p=V. Se p=F, os resultados finais de contradição e terceiro excluído não mudam.",
    "challenge": "Se p é falsa, quanto valem ¬p e p∨¬p?",
    "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
    "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-003-03",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Na lógica clássica, I. se p é V, então ¬p é F; II. p∧¬p é sempre F; III. p∨¬p é sempre F. Quais estão corretas?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "Todas"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é correta: a contradição nunca é V.",
      "Correta: I e II expressam negação e não contradição; III é falsa, pois p∨¬p é sempre verdadeira (terceiro excluído).",
      "Incorreta: III é falsa: a disjunção de p com sua negação é uma tautologia.",
      "Incorreta: III é falsa independentemente do valor de p."
    ],
    "explanation": "I e II expressam negação e não contradição; III é falsa, pois p∨¬p é sempre verdadeira (terceiro excluído).",
    "trap": "Trocar o valor de uma contradição pelo do terceiro excluído.",
    "newExample": "Se p=V, então ¬p=F, p∧¬p=F e p∨¬p=V. Se p=F, os resultados finais de contradição e terceiro excluído não mudam.",
    "challenge": "Se p é falsa, quanto valem ¬p e p∨¬p?",
    "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
    "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-003-04",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-003",
    "topic": "Valores lógicos e princípio da não contradição",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Ainda não foi divulgada a informação sobre a proposição fechada p=“A prova será aplicada no domingo”. Pela lógica clássica, qual análise é correta?",
    "options": [
      "A proposição passa a ter um terceiro valor lógico denominado desconhecido.",
      "Ela deixa de ser uma proposição porque ninguém sabe se é verdadeira.",
      "Não saber seu valor não altera o modelo: p terá V ou F no contexto definido.",
      "p e ¬p devem ser simultaneamente verdadeiras até a divulgação."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Desconhecimento não é um terceiro valor lógico no sistema clássico bivalente.",
      "Incorreta: Uma declaração fechada permanece proposição ainda que seu valor não seja conhecido.",
      "Correta: A incerteza do observador sobre o evento não acrescenta um terceiro valor na lógica proposicional clássica.",
      "Incorreta: Uma proposição e sua negação não são simultaneamente verdadeiras em lógica clássica."
    ],
    "explanation": "A incerteza do observador sobre o evento não acrescenta um terceiro valor na lógica proposicional clássica.",
    "trap": "Confundir a falta de informação disponível com ausência de valor lógico.",
    "newExample": "Se p=V, então ¬p=F, p∧¬p=F e p∨¬p=V. Se p=F, os resultados finais de contradição e terceiro excluído não mudam.",
    "challenge": "Se p é falsa, quanto valem ¬p e p∨¬p?",
    "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
    "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-004-01",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "ce",
    "difficulty": "media",
    "stem": "As fórmulas ¬p∧q e ¬(p∧q) possuem exatamente o mesmo valor lógico para todos os valores de p e q.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A diferença de escopo da negação produz valores distintos para p=V,q=F.",
      "Correta: Tome p=V e q=F: ¬p∧q=F∧F=F; ¬(p∧q)=¬F=V. Portanto não são equivalentes."
    ],
    "explanation": "Tome p=V e q=F: ¬p∧q=F∧F=F; ¬(p∧q)=¬F=V. Portanto não são equivalentes.",
    "trap": "Desconsiderar os parênteses e supor que a negação interna ou externa seja idêntica.",
    "newExample": "p=“A senha foi gerada”; q=“O boleto foi pago”. “Não é verdade que as duas coisas ocorreram” é ¬(p∧q).",
    "challenge": "Diferencie ¬(p∨q) e ¬p∨q em palavras.",
    "concept": "Letras p,q,r identificam declarações; ¬ nega, ∧ conjuga, ∨ disjunge, → condiciona e ↔ indica bicondicional.",
    "examTip": "Escreva primeiro p e q; depois localize escopo, conectivo principal e parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-004-02",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Considere p=“O edital foi publicado” e q=“As inscrições estão abertas”. “O edital não foi publicado e as inscrições estão abertas” representa __.",
    "options": [
      "¬(p∧q)",
      "¬p∧q",
      "p∧¬q",
      "¬p∨¬q"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: ¬(p∧q) significa apenas que não ocorreram ambas, o que é mais amplo.",
      "Correta: O “não” atinge somente p, e a palavra “e” une a negação de p com q: ¬p∧q.",
      "Incorreta: p∧¬q nega as inscrições, e não a publicação do edital.",
      "Incorreta: ¬p∨¬q usa ou e nega q, diferente da afirmação original."
    ],
    "explanation": "O “não” atinge somente p, e a palavra “e” une a negação de p com q: ¬p∧q.",
    "trap": "Negar a conjunção toda quando apenas a primeira proposição foi negada.",
    "newExample": "p=“A senha foi gerada”; q=“O boleto foi pago”. “Não é verdade que as duas coisas ocorreram” é ¬(p∧q).",
    "challenge": "Diferencie ¬(p∨q) e ¬p∨q em palavras.",
    "concept": "Letras p,q,r identificam declarações; ¬ nega, ∧ conjuga, ∨ disjunge, → condiciona e ↔ indica bicondicional.",
    "examTip": "Escreva primeiro p e q; depois localize escopo, conectivo principal e parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-004-03",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as fórmulas: 1. ¬(p∨q); 2. ¬p∧q; 3. p→q. A) p é falsa e q é verdadeira; B) se p, então q; C) nem p nem q.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A primeira fórmula nega ambas, não declara q verdadeira.",
      "Correta: Por De Morgan, ¬(p∨q) é nem p nem q; ¬p∧q é não p e q; p→q é se p, então q.",
      "Incorreta: A segunda é uma conjunção, não uma condicional.",
      "Incorreta: A primeira não representa a condicional e a terceira não representa “nem”."
    ],
    "explanation": "Por De Morgan, ¬(p∨q) é nem p nem q; ¬p∧q é não p e q; p→q é se p, então q.",
    "trap": "Trocar negação externa, conjunção e condicional durante a tradução.",
    "newExample": "p=“A senha foi gerada”; q=“O boleto foi pago”. “Não é verdade que as duas coisas ocorreram” é ¬(p∧q).",
    "challenge": "Diferencie ¬(p∨q) e ¬p∨q em palavras.",
    "concept": "Letras p,q,r identificam declarações; ¬ nega, ∧ conjuga, ∨ disjunge, → condiciona e ↔ indica bicondicional.",
    "examTip": "Escreva primeiro p e q; depois localize escopo, conectivo principal e parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-004-04",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-004",
    "topic": "Representação simbólica de proposições",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Com p=V e q=F, avalie I. ¬(p∨q)=F. II. ¬p∨q=F. III. ¬(p∧q)=V. Qual a sequência?",
    "options": [
      "V, F, V",
      "V, V, V",
      "F, V, V",
      "F, F, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda igualdade também é verdadeira: ¬p∨q=F, portanto o julgamento “=F” é V.",
      "Correta: I: p∨q=V e sua negação é F, logo a primeira é verdadeira; II: ¬p∨q=F e é verdadeira; III: p∧q=F e ¬F=V, também verdadeira.",
      "Incorreta: A primeira igualdade é verdadeira, porque V∨F=V e ¬V=F.",
      "Incorreta: Todas as três igualdades são verdadeiras, incluindo ¬(p∧q)=V."
    ],
    "explanation": "I: p∨q=V e sua negação é F, logo a primeira é verdadeira; II: ¬p∨q=F e é verdadeira; III: p∧q=F e ¬F=V, também verdadeira.",
    "trap": "Confundir a verdade da afirmação “uma expressão vale F” com o valor F da expressão.",
    "newExample": "p=“A senha foi gerada”; q=“O boleto foi pago”. “Não é verdade que as duas coisas ocorreram” é ¬(p∧q).",
    "challenge": "Diferencie ¬(p∨q) e ¬p∨q em palavras.",
    "concept": "Letras p,q,r identificam declarações; ¬ nega, ∧ conjuga, ∨ disjunge, → condiciona e ↔ indica bicondicional.",
    "examTip": "Escreva primeiro p e q; depois localize escopo, conectivo principal e parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-005-01",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na formalização verofuncional usual, “O documento chegou, mas não foi analisado” tem estrutura de conjunção entre p e ¬q.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: “Mas” realiza, quanto à verdade das duas declarações, o papel de “e”: p∧¬q.",
      "Incorreta: A nuance adversativa do “mas” não muda o requisito de duas condições verdadeiras da conjunção."
    ],
    "explanation": "“Mas” realiza, quanto à verdade das duas declarações, o papel de “e”: p∧¬q.",
    "trap": "Pensar que “mas” é um conectivo lógico diferente de “e”.",
    "newExample": "“O processo foi recebido, mas não foi analisado” corresponde a p∧¬q, com p=“recebido” e q=“analisado”.",
    "challenge": "Traduza “Nem houve recurso nem houve recurso acolhido” com p e q.",
    "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
    "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-005-02",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "classica",
    "difficulty": "media",
    "stem": "Se p=“Houve recurso” e q=“Houve impugnação”, qual fórmula traduz “Não houve recurso nem impugnação”?",
    "options": [
      "¬p∨¬q",
      "¬p∧¬q",
      "¬(p∧q)",
      "p∨q"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: ¬p∨¬q permite que uma das situações aconteça.",
      "Correta: “Nem... nem” exige ausência das duas situações: não p E não q, isto é ¬p∧¬q.",
      "Incorreta: ¬(p∧q) só impede ambas simultaneamente, não proíbe uma isolada.",
      "Incorreta: p∨q afirma ao menos uma ocorrência, o contrário do enunciado."
    ],
    "explanation": "“Nem... nem” exige ausência das duas situações: não p E não q, isto é ¬p∧¬q.",
    "trap": "Trocar a negação de cada termo pela negação da conjunção.",
    "newExample": "“O processo foi recebido, mas não foi analisado” corresponde a p∧¬q, com p=“recebido” e q=“analisado”.",
    "challenge": "Traduza “Nem houve recurso nem houve recurso acolhido” com p e q.",
    "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
    "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-005-03",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre o “ou” em lógica: I. p∨q é verdadeira se ambas forem V. II. A disjunção exclusiva é verdadeira quando ambas forem V. III. “Nem p nem q” equivale a ¬(p∨q). Julgue.",
    "options": [
      "Apenas I",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III também é correta: negar p∨q equivale a negar ambas.",
      "Correta: I é verdadeira na disjunção inclusiva; II é falsa porque a exclusiva exige apenas uma V; III corresponde à lei de De Morgan.",
      "Incorreta: II é falsa, pois V⊕V=F.",
      "Incorreta: II é falsa: a exclusiva rejeita V,V."
    ],
    "explanation": "I é verdadeira na disjunção inclusiva; II é falsa porque a exclusiva exige apenas uma V; III corresponde à lei de De Morgan.",
    "trap": "Aplicar a tabela da disjunção exclusiva à inclusiva.",
    "newExample": "“O processo foi recebido, mas não foi analisado” corresponde a p∧¬q, com p=“recebido” e q=“analisado”.",
    "challenge": "Traduza “Nem houve recurso nem houve recurso acolhido” com p e q.",
    "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
    "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-01-005-04",
    "moduleId": "RAC-01",
    "subtopicId": "RAC-01-005",
    "topic": "Leitura de enunciados sem ambiguidades",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um regulamento afirma: “O candidato participou da capacitação, mas não completou a avaliação”. Com p=“participou” e q=“completou”, qual fórmula e linha de verdade tornam a frase verdadeira?",
    "options": [
      "p∧¬q, com p=V e q=F",
      "p∨q, com p=F e q=V",
      "¬(p∧q), com p=F e q=F",
      "p∧q, com p=V e q=V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Participação precisa ser verdadeira e conclusão falsa; logo p∧¬q é verdadeira exatamente com V,F.",
      "Incorreta: p∨q não exige ter participado e tampouco obriga a não concluir.",
      "Incorreta: ¬(p∧q) seria V também sem participação, contrariando a frase.",
      "Incorreta: p∧q exige conclusão da avaliação, negada na frase."
    ],
    "explanation": "Participação precisa ser verdadeira e conclusão falsa; logo p∧¬q é verdadeira exatamente com V,F.",
    "trap": "Confundir o sentido adversativo com simples alternativa inclusiva.",
    "newExample": "“O processo foi recebido, mas não foi analisado” corresponde a p∧¬q, com p=“recebido” e q=“analisado”.",
    "challenge": "Traduza “Nem houve recurso nem houve recurso acolhido” com p e q.",
    "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
    "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-001-01",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-001",
    "topic": "Negação e conjunção",
    "type": "ce",
    "difficulty": "media",
    "stem": "A negação de p∧q é logicamente equivalente a ¬p∧¬q.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Com p=V e q=F, ¬(p∧q)=V, mas ¬p∧¬q=F, refutando a equivalência.",
      "Correta: Pela lei de De Morgan, ¬(p∧q) é equivalente a ¬p∨¬q, usando OU entre as negações."
    ],
    "explanation": "Pela lei de De Morgan, ¬(p∧q) é equivalente a ¬p∨¬q, usando OU entre as negações.",
    "trap": "Manter o conectivo “e” ao negar toda a conjunção.",
    "newExample": "Se p=“O protocolo foi aberto” e q=“O documento foi anexado”, a negação de “ambos ocorreram” é “o protocolo não foi aberto OU o documento não foi anexado”.",
    "challenge": "Se p=F e q=V, calcule p∧q, ¬p e ¬(p∧q).",
    "concept": "¬p troca V↔F. p∧q só é V quando p=V e q=V. Pela lei de De Morgan, ¬(p∧q)=¬p∨¬q.",
    "examTip": "O conectivo “e” é falso quando pelo menos uma parcela é falsa; use De Morgan para negar a estrutura inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-001-02",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-001",
    "topic": "Negação e conjunção",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Com p=V e q=F, avalie: I. ¬p=F. II. p∧q=F. III. ¬(p∧q)=V. Qual sequência V/F?",
    "options": [
      "V, F, V",
      "F, V, V",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II também é verdadeira, pois conjunção com F resulta F.",
      "Incorreta: I é verdadeira, pois a negação de V é F.",
      "Correta: Todas as igualdades são verdadeiras: ¬V=F; V∧F=F; ¬(F)=V.",
      "Incorreta: III é verdadeira, pois a negação de p∧q=F é V."
    ],
    "explanation": "Todas as igualdades são verdadeiras: ¬V=F; V∧F=F; ¬(F)=V.",
    "trap": "Misturar o valor F da fórmula com a veracidade da afirmação de que ela vale F.",
    "newExample": "Se p=“O protocolo foi aberto” e q=“O documento foi anexado”, a negação de “ambos ocorreram” é “o protocolo não foi aberto OU o documento não foi anexado”.",
    "challenge": "Se p=F e q=V, calcule p∧q, ¬p e ¬(p∧q).",
    "concept": "¬p troca V↔F. p∧q só é V quando p=V e q=V. Pela lei de De Morgan, ¬(p∧q)=¬p∨¬q.",
    "examTip": "O conectivo “e” é falso quando pelo menos uma parcela é falsa; use De Morgan para negar a estrutura inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-001-03",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-001",
    "topic": "Negação e conjunção",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as fórmulas às expressões naturais: 1. ¬p; 2. p∧q; 3. ¬(p∧q). A) não p ou não q; B) não p; C) p e q.",
    "options": [
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O item 2 traduz a conjunção p e q (C), não a sua negação (A).",
      "Correta: A negação simples é não p (B); p∧q é p e q (C); a negação da conjunção é não p ou não q (A).",
      "Incorreta: O item 1 nega p e não significa a conjunção p e q.",
      "Incorreta: O item 1 é ¬p, não a negação composta ¬(p∧q)."
    ],
    "explanation": "A negação simples é não p (B); p∧q é p e q (C); a negação da conjunção é não p ou não q (A).",
    "trap": "Negar a conjunção sem trocar o conectivo “e” por “ou”.",
    "newExample": "Se p=“O protocolo foi aberto” e q=“O documento foi anexado”, a negação de “ambos ocorreram” é “o protocolo não foi aberto OU o documento não foi anexado”.",
    "challenge": "Se p=F e q=V, calcule p∧q, ¬p e ¬(p∧q).",
    "concept": "¬p troca V↔F. p∧q só é V quando p=V e q=V. Pela lei de De Morgan, ¬(p∧q)=¬p∨¬q.",
    "examTip": "O conectivo “e” é falso quando pelo menos uma parcela é falsa; use De Morgan para negar a estrutura inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-001-04",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-001",
    "topic": "Negação e conjunção",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um setor exige “protocolo recebido e autenticação validada”. Qual frase representa a negação lógica de que ambos os requisitos foram atendidos?",
    "options": [
      "O protocolo não foi recebido e a autenticação não foi validada.",
      "O protocolo não foi recebido ou a autenticação não foi validada.",
      "O protocolo foi recebido ou a autenticação foi validada.",
      "O protocolo foi recebido e a autenticação não foi validada."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Esta expressão exige duas falhas e é mais restritiva do que a negação de “ambos”.",
      "Correta: Negar uma conjunção significa que pelo menos uma condição não ocorreu: ¬p∨¬q. Não é necessário que ambas falhem.",
      "Incorreta: A disjunção positiva não nega que ambos os requisitos estejam satisfeitos.",
      "Incorreta: Essa expressão cobre apenas um dos casos possíveis de falha, não todos."
    ],
    "explanation": "Negar uma conjunção significa que pelo menos uma condição não ocorreu: ¬p∨¬q. Não é necessário que ambas falhem.",
    "trap": "Negar “A e B” como “não A e não B”, em vez de “não A ou não B”.",
    "newExample": "Se p=“O protocolo foi aberto” e q=“O documento foi anexado”, a negação de “ambos ocorreram” é “o protocolo não foi aberto OU o documento não foi anexado”.",
    "challenge": "Se p=F e q=V, calcule p∧q, ¬p e ¬(p∧q).",
    "concept": "¬p troca V↔F. p∧q só é V quando p=V e q=V. Pela lei de De Morgan, ¬(p∧q)=¬p∨¬q.",
    "examTip": "O conectivo “e” é falso quando pelo menos uma parcela é falsa; use De Morgan para negar a estrutura inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-002-01",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-002",
    "topic": "Disjunção inclusiva e exclusiva",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando p e q são ambas verdadeiras, a disjunção inclusiva p∨q também é verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A disjunção inclusiva é verdadeira sempre que ao menos uma parcela é V, inclusive quando as duas são V.",
      "Incorreta: Na linha V,V, o “ou” inclusivo é V; apenas o exclusivo é F nessa linha."
    ],
    "explanation": "A disjunção inclusiva é verdadeira sempre que ao menos uma parcela é V, inclusive quando as duas são V.",
    "trap": "Aplicar a regra da disjunção exclusiva a um “ou” inclusivo.",
    "newExample": "Se há duas formas de atendimento, A e B, p∨q permite que ambas estejam disponíveis; p⊕q informa que exatamente uma está disponível.",
    "challenge": "Se p=V e q=F, quanto valem p∨q e p⊕q? E se ambas forem V?",
    "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
    "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-002-02",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-002",
    "topic": "Disjunção inclusiva e exclusiva",
    "type": "classica",
    "difficulty": "media",
    "stem": "Se p=V e q=V, qual é o valor da disjunção exclusiva p⊕q?",
    "options": [
      "V, porque ambas são verdadeiras.",
      "V, porque basta uma ser verdadeira.",
      "F, porque a exclusiva exige valores diferentes.",
      "Indeterminado, porque duas verdadeiras anulam a tabela."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: V,V não satisfaz a exclusividade exigida.",
      "Incorreta: “Basta uma” é a regra da inclusiva; a exclusiva exige uma única verdadeira.",
      "Correta: Na disjunção exclusiva, exatamente uma das proposições deve ser verdadeira; com V,V o valor é F.",
      "Incorreta: A tabela-verdade determina F na linha V,V, não indeterminação."
    ],
    "explanation": "Na disjunção exclusiva, exatamente uma das proposições deve ser verdadeira; com V,V o valor é F.",
    "trap": "Confundir “ao menos uma” com “exatamente uma”.",
    "newExample": "Se há duas formas de atendimento, A e B, p∨q permite que ambas estejam disponíveis; p⊕q informa que exatamente uma está disponível.",
    "challenge": "Se p=V e q=F, quanto valem p∨q e p⊕q? E se ambas forem V?",
    "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
    "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-002-03",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-002",
    "topic": "Disjunção inclusiva e exclusiva",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Com p=F e q=F, julgue: I. p∨q=F. II. p⊕q=F. III. ¬(p∨q)=V. Indique V/F.",
    "options": [
      "V, V, F",
      "V, V, V",
      "F, V, V",
      "V, F, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III também é verdadeira, pois ¬F=V.",
      "Correta: F∨F=F e F⊕F=F; negar a disjunção falsa produz V. Todas as igualdades estão corretas.",
      "Incorreta: I é verdadeira, já que ambas as parcelas são falsas.",
      "Incorreta: II é verdadeira, pois a exclusiva não tem exatamente uma verdadeira."
    ],
    "explanation": "F∨F=F e F⊕F=F; negar a disjunção falsa produz V. Todas as igualdades estão corretas.",
    "trap": "Confundir a veracidade das igualdades apresentadas com o valor de cada expressão.",
    "newExample": "Se há duas formas de atendimento, A e B, p∨q permite que ambas estejam disponíveis; p⊕q informa que exatamente uma está disponível.",
    "challenge": "Se p=V e q=F, quanto valem p∨q e p⊕q? E se ambas forem V?",
    "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
    "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-002-04",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-002",
    "topic": "Disjunção inclusiva e exclusiva",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: a disjunção exclusiva equivale à fórmula __; quando p=V e q=V, seu resultado é __.",
    "options": [
      "(p∧q)∨¬(p∨q); V",
      "(p∨q)∧¬(p∧q); F",
      "(p∨q)∨(p∧q); F",
      "¬(p∨q); V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Essa expressão descreve concordância de valores, e com V,V é V, não exclusiva.",
      "Correta: A exclusiva exige “ao menos uma” E “não ambas”: (p∨q)∧¬(p∧q); com V,V, a segunda condição é F.",
      "Incorreta: A fórmula se reduz a p∨q, que vale V em V,V.",
      "Incorreta: ¬(p∨q) é F em V,V, e não descreve a exclusiva em geral."
    ],
    "explanation": "A exclusiva exige “ao menos uma” E “não ambas”: (p∨q)∧¬(p∧q); com V,V, a segunda condição é F.",
    "trap": "Ignorar a cláusula “não ambas” ao formalizar o ou exclusivo.",
    "newExample": "Se há duas formas de atendimento, A e B, p∨q permite que ambas estejam disponíveis; p⊕q informa que exatamente uma está disponível.",
    "challenge": "Se p=V e q=F, quanto valem p∨q e p⊕q? E se ambas forem V?",
    "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
    "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-003-01",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-003",
    "topic": "Condicional: se... então",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma condicional material p→q é verdadeira quando tanto p quanto q são falsas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A condicional só é falsa na linha p=V,q=F; logo (F,F) gera verdadeiro por definição verofuncional.",
      "Incorreta: Quando o antecedente é F, a condicional material recebe V, independentemente do consequente."
    ],
    "explanation": "A condicional só é falsa na linha p=V,q=F; logo (F,F) gera verdadeiro por definição verofuncional.",
    "trap": "Tratar o condicional material como causa e efeito em vez de usar a tabela-verdade.",
    "newExample": "Se p=“O candidato foi aprovado” e q=“A nota alcançou o mínimo”, p→q é falsa apenas se foi aprovado, mas a nota não alcançou o mínimo.",
    "challenge": "A afirmação “Se p, então q” é verdadeira quando p=F e q=F? E se p=V e q=F?",
    "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
    "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-003-02",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-003",
    "topic": "Condicional: se... então",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual combinação de valores torna falsa a condicional p→q?",
    "options": [
      "p=F, q=F",
      "p=F, q=V",
      "p=V, q=V",
      "p=V, q=F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Se p=F, a implicação material vale V mesmo quando q=F.",
      "Incorreta: Com p=F, a implicação material vale V.",
      "Incorreta: Com ambas V, a implicação é verdadeira.",
      "Correta: A implicação é falsa apenas quando o antecedente é verdadeiro e o consequente falso."
    ],
    "explanation": "A implicação é falsa apenas quando o antecedente é verdadeiro e o consequente falso.",
    "trap": "Julgar que antecedente falso falsifica a condicional.",
    "newExample": "Se p=“O candidato foi aprovado” e q=“A nota alcançou o mínimo”, p→q é falsa apenas se foi aprovado, mas a nota não alcançou o mínimo.",
    "challenge": "A afirmação “Se p, então q” é verdadeira quando p=F e q=F? E se p=V e q=F?",
    "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
    "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-003-03",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-003",
    "topic": "Condicional: se... então",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Julgue: I. p→q equivale a ¬p∨q. II. p→q equivale à contrapositiva ¬q→¬p. III. p→q sempre equivale à recíproca q→p.",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é correta: a contrapositiva conserva a tabela.",
      "Correta: I e II são equivalências válidas. III é falsa: com p=V,q=F, p→q é F, mas q→p é V.",
      "Incorreta: III falha na linha p=V,q=F: a recíproca não é equivalente.",
      "Incorreta: III é falsa, embora as outras duas sejam verdadeiras."
    ],
    "explanation": "I e II são equivalências válidas. III é falsa: com p=V,q=F, p→q é F, mas q→p é V.",
    "trap": "Trocar contrapositiva por recíproca ao analisar implicações.",
    "newExample": "Se p=“O candidato foi aprovado” e q=“A nota alcançou o mínimo”, p→q é falsa apenas se foi aprovado, mas a nota não alcançou o mínimo.",
    "challenge": "A afirmação “Se p, então q” é verdadeira quando p=F e q=F? E se p=V e q=F?",
    "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
    "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-003-04",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-003",
    "topic": "Condicional: se... então",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Considere p=“O cadastro está aprovado” e q=“A documentação está completa”. Uma regra afirma p→q. Qual situação CONTRADIZ essa regra?",
    "options": [
      "Cadastro reprovado, documentação incompleta.",
      "Cadastro reprovado, documentação completa.",
      "Cadastro aprovado, documentação completa.",
      "Cadastro aprovado, documentação incompleta."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Com p falso, não há violação da condicional material.",
      "Incorreta: Com p falso, a condicional permanece verdadeira.",
      "Incorreta: Quando p e q ocorrem, a regra é cumprida.",
      "Correta: O antecedente p ocorreu e o consequente q falhou, a única linha que torna p→q falsa."
    ],
    "explanation": "O antecedente p ocorreu e o consequente q falhou, a única linha que torna p→q falsa.",
    "trap": "Confundir um cadastro reprovado com violação da regra condicional.",
    "newExample": "Se p=“O candidato foi aprovado” e q=“A nota alcançou o mínimo”, p→q é falsa apenas se foi aprovado, mas a nota não alcançou o mínimo.",
    "challenge": "A afirmação “Se p, então q” é verdadeira quando p=F e q=F? E se p=V e q=F?",
    "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
    "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-004-01",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-004",
    "topic": "Bicondicional: se e somente se",
    "type": "ce",
    "difficulty": "media",
    "stem": "A bicondicional p↔q é verdadeira quando p e q são ambas falsas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: p↔q exige igualdade dos valores, portanto recebe V tanto em V,V quanto em F,F.",
      "Incorreta: A tabela-verdade da bicondicional inclui a linha F,F como verdadeira."
    ],
    "explanation": "p↔q exige igualdade dos valores, portanto recebe V tanto em V,V quanto em F,F.",
    "trap": "Pensar que a bicondicional só pode ser V quando ambas as proposições são V.",
    "newExample": "Se p=“n é par” e q=“n é múltiplo de 2” para n inteiro, p↔q é verdadeira. Se as duas avaliações forem falsas para n=3, a bicondicional continua verdadeira.",
    "challenge": "Se p=V e q=F, calcule p↔q, p→q e q→p.",
    "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
    "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-004-02",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-004",
    "topic": "Bicondicional: se e somente se",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: p↔q é verdadeira se p e q possuem valores __; ela equivale à conjunção __.",
    "options": [
      "diferentes; (p→q)∧(q→p)",
      "iguais; (p→q)∧(q→p)",
      "iguais; (p→q)∨(q→p)",
      "diferentes; p∨q"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Valores diferentes produzem F na bicondicional.",
      "Correta: A bicondicional é dupla implicação e vale V quando as duas proposições têm o mesmo valor.",
      "Incorreta: A disjunção das implicações é insuficiente: fica verdadeira mesmo com valores diferentes.",
      "Incorreta: A disjunção inclusiva não modela a equivalência de verdade."
    ],
    "explanation": "A bicondicional é dupla implicação e vale V quando as duas proposições têm o mesmo valor.",
    "trap": "Trocar a dupla implicação por apenas uma ou por uma disjunção de condicionais.",
    "newExample": "Se p=“n é par” e q=“n é múltiplo de 2” para n inteiro, p↔q é verdadeira. Se as duas avaliações forem falsas para n=3, a bicondicional continua verdadeira.",
    "challenge": "Se p=V e q=F, calcule p↔q, p→q e q→p.",
    "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
    "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-004-03",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-004",
    "topic": "Bicondicional: se e somente se",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Com p=V e q=F, julgue: I. p↔q=F. II. p→q=F. III. q→p=V. Qual sequência?",
    "options": [
      "F, F, V",
      "V, F, V",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é verdadeira, pois a bicondicional exige valores iguais.",
      "Incorreta: II também é verdadeira, porque V→F é falsa.",
      "Correta: p↔q=F porque diferem; p→q=F por V→F; q→p=V por F→V. Todas as afirmações estão corretas.",
      "Incorreta: III também é verdadeira, porque F→V é verdadeira."
    ],
    "explanation": "p↔q=F porque diferem; p→q=F por V→F; q→p=V por F→V. Todas as afirmações estão corretas.",
    "trap": "Confundir o valor F de uma expressão com a falsidade do julgamento “=F”.",
    "newExample": "Se p=“n é par” e q=“n é múltiplo de 2” para n inteiro, p↔q é verdadeira. Se as duas avaliações forem falsas para n=3, a bicondicional continua verdadeira.",
    "challenge": "Se p=V e q=F, calcule p↔q, p→q e q→p.",
    "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
    "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-004-04",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-004",
    "topic": "Bicondicional: se e somente se",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um regulamento declara “A senha é válida se e somente se o token está ativo”. Qual formalização expressa exatamente essa exigência?",
    "options": [
      "p→q apenas",
      "q→p apenas",
      "(p→q)∧(q→p)",
      "p∨q"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Apenas p→q expressa só uma das direções e é insuficiente.",
      "Incorreta: Apenas q→p também omite uma direção exigida.",
      "Correta: “Se e somente se” requer as duas implicações: senha válida exige token e token ativo implica senha válida.",
      "Incorreta: p∨q permite que somente um esteja verdadeiro, o que viola a equivalência."
    ],
    "explanation": "“Se e somente se” requer as duas implicações: senha válida exige token e token ativo implica senha válida.",
    "trap": "Ler “se e somente se” como uma condicional de sentido único.",
    "newExample": "Se p=“n é par” e q=“n é múltiplo de 2” para n inteiro, p↔q é verdadeira. Se as duas avaliações forem falsas para n=3, a bicondicional continua verdadeira.",
    "challenge": "Se p=V e q=F, calcule p↔q, p→q e q→p.",
    "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
    "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-005-01",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-005",
    "topic": "Tradução entre linguagem natural e símbolos",
    "type": "ce",
    "difficulty": "media",
    "stem": "A afirmação “p se q” é simbolizada por p→q, pois a palavra “se” vem depois de p.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A condição suficiente vem depois do “se”: q é suficiente para p, logo q→p.",
      "Correta: “p se q” significa “se q, então p”, isto é q→p. A ordem das palavras não determina a direção da seta."
    ],
    "explanation": "“p se q” significa “se q, então p”, isto é q→p. A ordem das palavras não determina a direção da seta.",
    "trap": "Inverter antecedente e consequente ao ler “A se B”.",
    "newExample": "p=“o acesso foi concedido”; q=“há credencial válida”. “Acesso apenas se houver credencial” = p→q; “Acesso se houver credencial” = q→p.",
    "challenge": "Se p é condição necessária para q, qual o símbolo correto?",
    "concept": "“A se B” representa B→A; “A somente se B” representa A→B; “A se e somente se B” representa A↔B.",
    "examTip": "“Somente se” indica a condição necessária depois da expressão; “se” isolado introduz a condição suficiente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-005-02",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-005",
    "topic": "Tradução entre linguagem natural e símbolos",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe as frases: 1. “A se B”; 2. “A somente se B”; 3. “A se e somente se B”. A) A↔B; B) A→B; C) B→A.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: “Se” e “somente se” foram trocados; “A se B” começa por B na forma se-então.",
      "Correta: “A se B” equivale a B→A; “A somente se B” implica A→B; “A sse B” expressa A↔B.",
      "Incorreta: A bicondicional pertence ao item 3, não ao 1.",
      "Incorreta: “Somente se” marca B como necessário, logo A→B, não A↔B."
    ],
    "explanation": "“A se B” equivale a B→A; “A somente se B” implica A→B; “A sse B” expressa A↔B.",
    "trap": "Achar que “A se B” e “A somente se B” exprimem a mesma direção.",
    "newExample": "p=“o acesso foi concedido”; q=“há credencial válida”. “Acesso apenas se houver credencial” = p→q; “Acesso se houver credencial” = q→p.",
    "challenge": "Se p é condição necessária para q, qual o símbolo correto?",
    "concept": "“A se B” representa B→A; “A somente se B” representa A→B; “A se e somente se B” representa A↔B.",
    "examTip": "“Somente se” indica a condição necessária depois da expressão; “se” isolado introduz a condição suficiente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-005-03",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-005",
    "topic": "Tradução entre linguagem natural e símbolos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Se p é condição NECESSÁRIA para q, julgue: I. q→p. II. p→q necessariamente. III. q não pode ser V com p=F.",
    "options": [
      "Apenas I",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III também decorre de q→p: antecedente V e consequente F violariam a regra.",
      "Correta: Necessidade significa q→p: se q ocorre, p deve ocorrer. A inversa p→q não decorre; q=V,p=F viola a condição.",
      "Incorreta: II não é garantida: p necessário pode ocorrer sem q.",
      "Incorreta: II não decorre da necessidade de p para q."
    ],
    "explanation": "Necessidade significa q→p: se q ocorre, p deve ocorrer. A inversa p→q não decorre; q=V,p=F viola a condição.",
    "trap": "Confundir condição necessária com suficiente e presumir bicondicional.",
    "newExample": "p=“o acesso foi concedido”; q=“há credencial válida”. “Acesso apenas se houver credencial” = p→q; “Acesso se houver credencial” = q→p.",
    "challenge": "Se p é condição necessária para q, qual o símbolo correto?",
    "concept": "“A se B” representa B→A; “A somente se B” representa A→B; “A se e somente se B” representa A↔B.",
    "examTip": "“Somente se” indica a condição necessária depois da expressão; “se” isolado introduz a condição suficiente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-02-005-04",
    "moduleId": "RAC-02",
    "subtopicId": "RAC-02-005",
    "topic": "Tradução entre linguagem natural e símbolos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Se p=“A inscrição foi confirmada” e q=“O pagamento foi registrado”, qual fórmula traduz “A inscrição só é confirmada se o pagamento foi registrado”?",
    "options": [
      "q→p",
      "p↔q",
      "p→q",
      "¬p→q"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: q→p significaria que todo pagamento garante confirmação, o que não é afirmado.",
      "Incorreta: A bicondicional acrescentaria uma condição recíproca não mencionada.",
      "Correta: “p somente se q” expressa que q é condição necessária de p: se a inscrição foi confirmada, o pagamento foi registrado.",
      "Incorreta: ¬p→q exigiria pagamento em caso de inscrição não confirmada."
    ],
    "explanation": "“p somente se q” expressa que q é condição necessária de p: se a inscrição foi confirmada, o pagamento foi registrado.",
    "trap": "Ler “só se” como “se” e inverter a condicional.",
    "newExample": "p=“o acesso foi concedido”; q=“há credencial válida”. “Acesso apenas se houver credencial” = p→q; “Acesso se houver credencial” = q→p.",
    "challenge": "Se p é condição necessária para q, qual o símbolo correto?",
    "concept": "“A se B” representa B→A; “A somente se B” representa A→B; “A se e somente se B” representa A↔B.",
    "examTip": "“Somente se” indica a condição necessária depois da expressão; “se” isolado introduz a condição suficiente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
