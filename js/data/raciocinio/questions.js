/** Fases D13/D14 — 80 questões RAC autorais */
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
  },
  {
    "id": "Q-RAC-03-001-01",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-001",
    "topic": "Construção de tabelas para duas proposições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando p=F e q=V, a condicional material p→q é falsa.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A linha (F,V) gera verdadeiro, e não falso, para a condicional material.",
      "Correta: A condicional é falsa somente com p=V e q=F; antecedente falso e consequente verdadeiro produzem V."
    ],
    "explanation": "A condicional é falsa somente com p=V e q=F; antecedente falso e consequente verdadeiro produzem V.",
    "trap": "Confundir uma condicional com a conjunção que exige dois valores V.",
    "newExample": "Tabela de p∨¬q: nas linhas (V,V), (V,F), (F,V), (F,F), ¬q vale F,V,F,V; logo p∨¬q vale V,V,F,V. A terceira linha é a única falsa.",
    "challenge": "Complete p∧¬q para (V,V), (V,F), (F,V), (F,F) e explique a única linha verdadeira.",
    "concept": "Para n proposições independentes existem 2^n atribuições de V/F; duas variáveis geram quatro linhas.",
    "examTip": "Calcule primeiro as negações, depois os conectivos; confira se todas as quatro combinações foram listadas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-001-02",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-001",
    "topic": "Construção de tabelas para duas proposições",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Com p=V e q=F, julgue: I. p∧q=F. II. p∨q=V. III. p→q=V. Qual é a sequência V/F das afirmações?",
    "options": [
      "V, V, V",
      "V, F, F",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é falsa: o par V,F refuta a implicação material.",
      "Incorreta: II é verdadeira: basta p ser V na disjunção.",
      "Correta: I é verdadeira porque V∧F=F; II é verdadeira porque V∨F=V; III é falsa pois V→F=F.",
      "Incorreta: I é verdadeira, pois a conjunção não aceita q=F."
    ],
    "explanation": "I é verdadeira porque V∧F=F; II é verdadeira porque V∨F=V; III é falsa pois V→F=F.",
    "trap": "Confundir o valor F de uma expressão com a verdade da afirmação que declara esse valor.",
    "newExample": "Tabela de p∨¬q: nas linhas (V,V), (V,F), (F,V), (F,F), ¬q vale F,V,F,V; logo p∨¬q vale V,V,F,V. A terceira linha é a única falsa.",
    "challenge": "Complete p∧¬q para (V,V), (V,F), (F,V), (F,F) e explique a única linha verdadeira.",
    "concept": "Para n proposições independentes existem 2^n atribuições de V/F; duas variáveis geram quatro linhas.",
    "examTip": "Calcule primeiro as negações, depois os conectivos; confira se todas as quatro combinações foram listadas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-001-03",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-001",
    "topic": "Construção de tabelas para duas proposições",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Use a ordem de linhas (V,V), (V,F), (F,V), (F,F). Associe: 1. p∧q; 2. p∨q; 3. p→q. A) VFFF; B) VVVF; C) VFVV.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-A"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A conjunção só é V na primeira linha; a disjunção é F só na última; a implicação é F apenas na segunda.",
      "Incorreta: p∧q não tem três linhas verdadeiras; a fórmula 1 é A.",
      "Incorreta: A condicional não é VVVF, pois a linha V,F é falsa.",
      "Incorreta: A implicação não é VFFF; seu único F é na segunda linha."
    ],
    "explanation": "A conjunção só é V na primeira linha; a disjunção é F só na última; a implicação é F apenas na segunda.",
    "trap": "Trocar a linha refutadora da implicação com a da disjunção.",
    "newExample": "Tabela de p∨¬q: nas linhas (V,V), (V,F), (F,V), (F,F), ¬q vale F,V,F,V; logo p∨¬q vale V,V,F,V. A terceira linha é a única falsa.",
    "challenge": "Complete p∧¬q para (V,V), (V,F), (F,V), (F,F) e explique a única linha verdadeira.",
    "concept": "Para n proposições independentes existem 2^n atribuições de V/F; duas variáveis geram quatro linhas.",
    "examTip": "Calcule primeiro as negações, depois os conectivos; confira se todas as quatro combinações foram listadas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-001-04",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-001",
    "topic": "Construção de tabelas para duas proposições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um sistema aceita exatamente uma das duas verificações p ou q, mas nunca ambas. Quais linhas da tabela de p,q satisfazem a regra?",
    "options": [
      "(V,V) e (F,F)",
      "(V,V), (V,F) e (F,V)",
      "(V,F) e (F,V)",
      "Somente (F,F)"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Valores iguais não satisfazem a exigência de exatamente uma verificação.",
      "Incorreta: A linha (V,V) deveria ser excluída porque ambas ocorreram.",
      "Correta: A condição é disjunção exclusiva: uma avaliação deve ser V e a outra F, produzindo exatamente duas linhas.",
      "Incorreta: A linha (F,F) falha por não haver verificação verdadeira."
    ],
    "explanation": "A condição é disjunção exclusiva: uma avaliação deve ser V e a outra F, produzindo exatamente duas linhas.",
    "trap": "Tratar o OU exclusivo como se aceitasse o caso em que ambas são verdadeiras.",
    "newExample": "Tabela de p∨¬q: nas linhas (V,V), (V,F), (F,V), (F,F), ¬q vale F,V,F,V; logo p∨¬q vale V,V,F,V. A terceira linha é a única falsa.",
    "challenge": "Complete p∧¬q para (V,V), (V,F), (F,V), (F,F) e explique a única linha verdadeira.",
    "concept": "Para n proposições independentes existem 2^n atribuições de V/F; duas variáveis geram quatro linhas.",
    "examTip": "Calcule primeiro as negações, depois os conectivos; confira se todas as quatro combinações foram listadas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-002-01",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-002",
    "topic": "Tabelas com três ou mais proposições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma tabela-verdade completa com três letras proposicionais distintas p,q,r apresenta oito atribuições.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cada uma das três variáveis admite V ou F, de modo que 2×2×2=2³=8 combinações distintas.",
      "Incorreta: Seis linhas resultariam de uma soma indevida; as possibilidades independentes se multiplicam."
    ],
    "explanation": "Cada uma das três variáveis admite V ou F, de modo que 2×2×2=2³=8 combinações distintas.",
    "trap": "Aplicar 2×n em vez de 2 elevado a n.",
    "newExample": "Para (p∨q)∧r, as linhas verdadeiras são (V,V,V), (V,F,V) e (F,V,V); (F,F,V) falha porque p∨q é F.",
    "challenge": "Em uma tabela de p,q,r, quantas linhas tornam p∧(q∨r) verdadeira?",
    "concept": "Se n proposições distintas forem independentes, a tabela-verdade completa contém 2^n linhas.",
    "examTip": "Faça a tabela completa em ordem padronizada e confira a quantidade de V/F da coluna final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-002-02",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-002",
    "topic": "Tabelas com três ou mais proposições",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é o número de linhas de uma tabela-verdade com quatro variáveis proposicionais distintas?",
    "options": [
      "8 linhas",
      "12 linhas",
      "16 linhas",
      "32 linhas"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Oito é o total para três variáveis, não quatro.",
      "Incorreta: Doze não resulta do princípio multiplicativo de duas possibilidades por variável.",
      "Correta: Quatro variáveis independentes possuem duas possibilidades cada, gerando 2⁴=16 linhas.",
      "Incorreta: Trinta e duas linhas correspondem a cinco variáveis independentes."
    ],
    "explanation": "Quatro variáveis independentes possuem duas possibilidades cada, gerando 2⁴=16 linhas.",
    "trap": "Confundir o número de variáveis com a quantidade de linhas.",
    "newExample": "Para (p∨q)∧r, as linhas verdadeiras são (V,V,V), (V,F,V) e (F,V,V); (F,F,V) falha porque p∨q é F.",
    "challenge": "Em uma tabela de p,q,r, quantas linhas tornam p∧(q∨r) verdadeira?",
    "concept": "Se n proposições distintas forem independentes, a tabela-verdade completa contém 2^n linhas.",
    "examTip": "Faça a tabela completa em ordem padronizada e confira a quantidade de V/F da coluna final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-002-03",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-002",
    "topic": "Tabelas com três ou mais proposições",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Dados p=V, q=F, r=V, julgue: I. (p∨q)∧r=V. II. p∧(q∨r)=V. III. (p→q)∨r=F. Qual sequência?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é verdadeira: q∨r=V e p=V.",
      "Correta: I e II são verdadeiras pois ambas as fórmulas valem V; III é falsa porque (V→F)∨V=F∨V=V.",
      "Incorreta: I é verdadeira, pois p∨q=V e r=V.",
      "Incorreta: III é falsa: a disjunção final com r verdadeiro dá V."
    ],
    "explanation": "I e II são verdadeiras pois ambas as fórmulas valem V; III é falsa porque (V→F)∨V=F∨V=V.",
    "trap": "Parar no valor F de p→q e esquecer a disjunção final com r.",
    "newExample": "Para (p∨q)∧r, as linhas verdadeiras são (V,V,V), (V,F,V) e (F,V,V); (F,F,V) falha porque p∨q é F.",
    "challenge": "Em uma tabela de p,q,r, quantas linhas tornam p∧(q∨r) verdadeira?",
    "concept": "Se n proposições distintas forem independentes, a tabela-verdade completa contém 2^n linhas.",
    "examTip": "Faça a tabela completa em ordem padronizada e confira a quantidade de V/F da coluna final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-002-04",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-002",
    "topic": "Tabelas com três ou mais proposições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Considerando todas as oito atribuições de p,q,r, em quantas a fórmula (p∨q)∧r é verdadeira?",
    "options": [
      "Duas",
      "Três",
      "Quatro",
      "Seis"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: São três pares permitidos para p,q quando r=V, não apenas dois.",
      "Correta: É preciso r=V e pelo menos uma entre p e q verdadeira: entre quatro pares possíveis, três satisfazem p∨q.",
      "Incorreta: O par p=F,q=F deve ser excluído, restando três e não quatro.",
      "Incorreta: As quatro linhas com r=F são necessariamente falsas, inviabilizando seis V."
    ],
    "explanation": "É preciso r=V e pelo menos uma entre p e q verdadeira: entre quatro pares possíveis, três satisfazem p∨q.",
    "trap": "Contar as quatro linhas com r verdadeiro sem descartar o par F,F de p,q.",
    "newExample": "Para (p∨q)∧r, as linhas verdadeiras são (V,V,V), (V,F,V) e (F,V,V); (F,F,V) falha porque p∨q é F.",
    "challenge": "Em uma tabela de p,q,r, quantas linhas tornam p∧(q∨r) verdadeira?",
    "concept": "Se n proposições distintas forem independentes, a tabela-verdade completa contém 2^n linhas.",
    "examTip": "Faça a tabela completa em ordem padronizada e confira a quantidade de V/F da coluna final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-003-01",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-003",
    "topic": "Tautologia, contradição e contingência",
    "type": "ce",
    "difficulty": "media",
    "stem": "A fórmula p∨¬p é uma tautologia, porque é verdadeira qualquer que seja o valor de p.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Com p verdadeira, p∨¬p=V∨F=V; com p falsa, p∨¬p=F∨V=V. Todas as linhas são verdadeiras.",
      "Incorreta: As duas possíveis linhas resultam V, portanto a fórmula não é contingência."
    ],
    "explanation": "Com p verdadeira, p∨¬p=V∨F=V; com p falsa, p∨¬p=F∨V=V. Todas as linhas são verdadeiras.",
    "trap": "Supor que o valor de p precisa ser conhecido para reconhecer uma tautologia.",
    "newExample": "A fórmula (p∧q)∨¬(p∧q) é tautologia por ter forma A∨¬A. Já (p∨q)∧¬(p∨q) é contradição por ter forma A∧¬A.",
    "challenge": "Uma fórmula com oito linhas, das quais sete são V e uma é F, recebe qual classificação?",
    "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
    "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-003-02",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-003",
    "topic": "Tautologia, contradição e contingência",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: uma fórmula com todas as linhas V é __; com todas F é __; com V e F é __.",
    "options": [
      "contingência; contradição; tautologia",
      "tautologia; contradição; contingência",
      "tautologia; contingência; contradição",
      "contradição; tautologia; contingência"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Fórmula contingente possui resultados diferentes; não apenas V.",
      "Correta: Tautologia não admite F; contradição não admite V; contingência reúne ao menos um V e um F.",
      "Incorreta: Contradição tem apenas F; não mistura V e F.",
      "Incorreta: A primeira categoria é tautologia, e a segunda é contradição."
    ],
    "explanation": "Tautologia não admite F; contradição não admite V; contingência reúne ao menos um V e um F.",
    "trap": "Classificar pela primeira linha em vez de pela coluna inteira.",
    "newExample": "A fórmula (p∧q)∨¬(p∧q) é tautologia por ter forma A∨¬A. Já (p∨q)∧¬(p∨q) é contradição por ter forma A∧¬A.",
    "challenge": "Uma fórmula com oito linhas, das quais sete são V e uma é F, recebe qual classificação?",
    "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
    "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-003-03",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-003",
    "topic": "Tautologia, contradição e contingência",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Julgue: I. p→q é contingência. II. (p∨q)∧¬(p∨q) é contradição. III. p↔p é contingência. Qual opção correta?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é verdadeira, pois negar a própria disjunção impede a conjunção.",
      "Correta: I tem três V e um F; II tem forma A∧¬A e sempre F; III é sempre V, logo é tautologia e não contingência.",
      "Incorreta: III é falsa: p sempre tem o mesmo valor lógico que ela própria.",
      "Incorreta: III não é contingência; p↔p é verdadeira em todas as linhas."
    ],
    "explanation": "I tem três V e um F; II tem forma A∧¬A e sempre F; III é sempre V, logo é tautologia e não contingência.",
    "trap": "Classificar p↔p como contingência só porque p pode ser falsa.",
    "newExample": "A fórmula (p∧q)∨¬(p∧q) é tautologia por ter forma A∨¬A. Já (p∨q)∧¬(p∨q) é contradição por ter forma A∧¬A.",
    "challenge": "Uma fórmula com oito linhas, das quais sete são V e uma é F, recebe qual classificação?",
    "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
    "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-003-04",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-003",
    "topic": "Tautologia, contradição e contingência",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. p∧¬p; 2. p∨¬p; 3. p↔q. A) tautologia; B) contingência; C) contradição.",
    "options": [
      "1-B, 2-A, 3-C",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: p∧¬p é contradição e não contingência.",
      "Correta: p∧¬p nunca é V (C), p∨¬p sempre é V (A), e p↔q depende dos valores de p e q (B).",
      "Incorreta: p∨¬p é tautologia, não contingência.",
      "Incorreta: p∧¬p não pode ser tautologia porque não possui linhas V."
    ],
    "explanation": "p∧¬p nunca é V (C), p∨¬p sempre é V (A), e p↔q depende dos valores de p e q (B).",
    "trap": "Confundir bicondicional entre letras diferentes com uma tautologia automática.",
    "newExample": "A fórmula (p∧q)∨¬(p∧q) é tautologia por ter forma A∨¬A. Já (p∨q)∧¬(p∨q) é contradição por ter forma A∧¬A.",
    "challenge": "Uma fórmula com oito linhas, das quais sete são V e uma é F, recebe qual classificação?",
    "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
    "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-004-01",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-004",
    "topic": "Precedência de conectivos e parênteses",
    "type": "ce",
    "difficulty": "media",
    "stem": "As fórmulas ¬(p∨q) e (¬p)∨(¬q) são equivalentes para quaisquer valores de p e q.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Em (V,F), ¬(p∨q)=F, mas ¬p∨¬q=V; logo não há equivalência.",
      "Correta: A negação da disjunção é ¬p∧¬q, não ¬p∨¬q; a linha (V,F) distingue as duas fórmulas."
    ],
    "explanation": "A negação da disjunção é ¬p∧¬q, não ¬p∨¬q; a linha (V,F) distingue as duas fórmulas.",
    "trap": "Esquecer de trocar OU por E quando a negação envolve toda a disjunção.",
    "newExample": "Com p=F, q=F, temos p∧q=F e ¬(p∧q)=V; já ¬p∧q=V∧F=F, demonstrando a diferença do escopo, mesmo com a negação presente em ambas.",
    "challenge": "Compare p∨(q∧r) e (p∨q)∧r quando p=V, q=F, r=F.",
    "concept": "Parênteses delimitam o escopo; uma negação de subexpressão não equivale necessariamente à negação de um único termo.",
    "examTip": "Leia de dentro para fora; reescreva a fórmula com parênteses completos antes de montar a tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-004-02",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-004",
    "topic": "Precedência de conectivos e parênteses",
    "type": "classica",
    "difficulty": "media",
    "stem": "Com p=F e q=F, quais são, respectivamente, os valores de ¬(p∧q) e (¬p)∧q?",
    "options": [
      "V e V",
      "F e V",
      "V e F",
      "F e F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A segunda fórmula exige q=V, mas q foi informado como F.",
      "Incorreta: A primeira fórmula nega a conjunção falsa, produzindo V.",
      "Correta: p∧q=F e sua negação é V; já ¬p=V, mas V∧q=V∧F=F. Portanto, as duas expressões não possuem o mesmo valor nesta linha.",
      "Incorreta: A primeira expressão vale V, embora a segunda seja F."
    ],
    "explanation": "p∧q=F e sua negação é V; já ¬p=V, mas V∧q=V∧F=F. Portanto, as duas expressões não possuem o mesmo valor nesta linha.",
    "trap": "Desconsiderar que a negação dentro dos parênteses alcança p∧q inteiro.",
    "newExample": "Com p=F, q=F, temos p∧q=F e ¬(p∧q)=V; já ¬p∧q=V∧F=F, demonstrando a diferença do escopo, mesmo com a negação presente em ambas.",
    "challenge": "Compare p∨(q∧r) e (p∨q)∧r quando p=V, q=F, r=F.",
    "concept": "Parênteses delimitam o escopo; uma negação de subexpressão não equivale necessariamente à negação de um único termo.",
    "examTip": "Leia de dentro para fora; reescreva a fórmula com parênteses completos antes de montar a tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-004-03",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-004",
    "topic": "Precedência de conectivos e parênteses",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Dados p=V, q=F e r=F, julgue: I. p∨(q∧r)=V. II. (p∨q)∧r=F. III. ¬(p∨q)=V. Sequência?",
    "options": [
      "V, V, F",
      "F, V, F",
      "V, F, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira: V∨F=V; II é verdadeira: (V∨F)∧F=F; III é falsa, pois ¬(V∨F)=F.",
      "Incorreta: A primeira igualdade é verdadeira porque p=V torna a disjunção V.",
      "Incorreta: A segunda igualdade é verdadeira porque r=F anula a conjunção.",
      "Incorreta: A terceira igualdade é falsa: a disjunção já é V e a negação dá F."
    ],
    "explanation": "I é verdadeira: V∨F=V; II é verdadeira: (V∨F)∧F=F; III é falsa, pois ¬(V∨F)=F.",
    "trap": "Trocar indevidamente a ordem dos parênteses, tratando duas fórmulas distintas como iguais.",
    "newExample": "Com p=F, q=F, temos p∧q=F e ¬(p∧q)=V; já ¬p∧q=V∧F=F, demonstrando a diferença do escopo, mesmo com a negação presente em ambas.",
    "challenge": "Compare p∨(q∧r) e (p∨q)∧r quando p=V, q=F, r=F.",
    "concept": "Parênteses delimitam o escopo; uma negação de subexpressão não equivale necessariamente à negação de um único termo.",
    "examTip": "Leia de dentro para fora; reescreva a fórmula com parênteses completos antes de montar a tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-004-04",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-004",
    "topic": "Precedência de conectivos e parênteses",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete a equivalência e o valor: ¬(p∧q)∨r equivale a __; com p=V,q=V,r=F vale __.",
    "options": [
      "(¬p∧¬q)∨r; F",
      "(¬p∨¬q)∨r; F",
      "(¬p∨¬q)∧r; F",
      "(¬p∨¬q)∨r; V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: De Morgan exige OU entre ¬p e ¬q, não conjunção.",
      "Correta: De Morgan troca a conjunção interna por disjunção: ¬p∨¬q∨r. Com V,V,F, os três termos são falsos.",
      "Incorreta: O operador externo é OU; transformá-lo em E modifica a fórmula.",
      "Incorreta: Com p e q verdadeiros e r falso, cada termo da disjunção final é F."
    ],
    "explanation": "De Morgan troca a conjunção interna por disjunção: ¬p∨¬q∨r. Com V,V,F, os três termos são falsos.",
    "trap": "Distribuir negações sem respeitar quais conectivos estão dentro do escopo.",
    "newExample": "Com p=F, q=F, temos p∧q=F e ¬(p∧q)=V; já ¬p∧q=V∧F=F, demonstrando a diferença do escopo, mesmo com a negação presente em ambas.",
    "challenge": "Compare p∨(q∧r) e (p∨q)∧r quando p=V, q=F, r=F.",
    "concept": "Parênteses delimitam o escopo; uma negação de subexpressão não equivale necessariamente à negação de um único termo.",
    "examTip": "Leia de dentro para fora; reescreva a fórmula com parênteses completos antes de montar a tabela.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-005-01",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-005",
    "topic": "Resolução de questões com tabelas-verdade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se (p→q)∧p é verdadeira, então q necessariamente também é verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A conjunção exige p=V; com antecedente verdadeiro, p→q só permanece verdadeira quando q=V.",
      "Incorreta: Se q fosse F, a implicação V→F seria falsa e a conjunção inteira falharia."
    ],
    "explanation": "A conjunção exige p=V; com antecedente verdadeiro, p→q só permanece verdadeira quando q=V.",
    "trap": "Afirmação do consequente não é usada aqui: temos p e a implicação, o que permite concluir q.",
    "newExample": "Se [(p∨q)∧¬p] é V, então p=F e p∨q=V; consequentemente q=V. A checagem direta na fórmula original dá (F∨V)∧V=V, sem linhas omitidas.",
    "challenge": "Se ¬(p∨q) é verdadeira, qual valor p e q devem assumir?",
    "concept": "Uma conjunção é verdadeira somente se cada fator for verdadeiro; use restrições para reduzir as linhas candidatas.",
    "examTip": "Elimine linhas impossíveis começando pelos conectivos mais restritivos e valide a combinação restante.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-005-02",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-005",
    "topic": "Resolução de questões com tabelas-verdade",
    "type": "caso",
    "difficulty": "media",
    "stem": "Um candidato sabe que (p∨q)∧¬p é verdadeira. Quais valores de p e q são obrigatórios?",
    "options": [
      "p=V, q=V",
      "p=F, q=F",
      "p=V, q=F",
      "p=F, q=V"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Se p=V, ¬p é F e toda a conjunção falha.",
      "Incorreta: Com ambos F, a disjunção inicial vale F.",
      "Incorreta: p=V contradiz o fator ¬p, que deve ser V.",
      "Correta: O segundo fator obriga p=F. Para a disjunção p∨q continuar verdadeira, q deve ser V."
    ],
    "explanation": "O segundo fator obriga p=F. Para a disjunção p∨q continuar verdadeira, q deve ser V.",
    "trap": "Não aplicar a restrição adicional dada pela negação de p.",
    "newExample": "Se [(p∨q)∧¬p] é V, então p=F e p∨q=V; consequentemente q=V. A checagem direta na fórmula original dá (F∨V)∧V=V, sem linhas omitidas.",
    "challenge": "Se ¬(p∨q) é verdadeira, qual valor p e q devem assumir?",
    "concept": "Uma conjunção é verdadeira somente se cada fator for verdadeiro; use restrições para reduzir as linhas candidatas.",
    "examTip": "Elimine linhas impossíveis começando pelos conectivos mais restritivos e valide a combinação restante.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-005-03",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-005",
    "topic": "Resolução de questões com tabelas-verdade",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sabendo que p→q é F, julgue: I. p é V. II. q é F. III. p∨q é F. Quais são corretas?",
    "options": [
      "Apenas II",
      "Apenas I e III",
      "Apenas I e II",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I também é correta porque antecedente V é necessário para refutar a implicação.",
      "Incorreta: III é falsa: o OU com p verdadeiro resulta V.",
      "Correta: Para a condicional ser falsa, p=V e q=F; assim I e II são verdadeiras, mas p∨q é V, tornando III falsa.",
      "Incorreta: III é falsa, pois a disjunção inclusiva aceita uma parcela verdadeira."
    ],
    "explanation": "Para a condicional ser falsa, p=V e q=F; assim I e II são verdadeiras, mas p∨q é V, tornando III falsa.",
    "trap": "Achar que a falsidade da condicional implica a falsidade de toda expressão com p e q.",
    "newExample": "Se [(p∨q)∧¬p] é V, então p=F e p∨q=V; consequentemente q=V. A checagem direta na fórmula original dá (F∨V)∧V=V, sem linhas omitidas.",
    "challenge": "Se ¬(p∨q) é verdadeira, qual valor p e q devem assumir?",
    "concept": "Uma conjunção é verdadeira somente se cada fator for verdadeiro; use restrições para reduzir as linhas candidatas.",
    "examTip": "Elimine linhas impossíveis começando pelos conectivos mais restritivos e valide a combinação restante.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-03-005-04",
    "moduleId": "RAC-03",
    "subtopicId": "RAC-03-005",
    "topic": "Resolução de questões com tabelas-verdade",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe a condição à atribuição obrigatória: 1. p∧q=V; 2. p∨q=F; 3. p→q=F. A) p=F,q=F; B) p=V,q=V; C) p=V,q=F.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-A, 3-C",
      "1-C, 2-A, 3-B",
      "1-B, 2-C, 3-A"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Conjunção verdadeira não admite p=F nem q=F.",
      "Correta: Conjunção verdadeira exige V,V; disjunção falsa exige F,F; condicional falsa exige V,F.",
      "Incorreta: A condicional falsa requer p=V e q=F, não ambos V.",
      "Incorreta: Disjunção falsa requer os dois F, não a linha V,F."
    ],
    "explanation": "Conjunção verdadeira exige V,V; disjunção falsa exige F,F; condicional falsa exige V,F.",
    "trap": "Confundir a única linha falsa da condicional com a única linha falsa da disjunção.",
    "newExample": "Se [(p∨q)∧¬p] é V, então p=F e p∨q=V; consequentemente q=V. A checagem direta na fórmula original dá (F∨V)∧V=V, sem linhas omitidas.",
    "challenge": "Se ¬(p∨q) é verdadeira, qual valor p e q devem assumir?",
    "concept": "Uma conjunção é verdadeira somente se cada fator for verdadeiro; use restrições para reduzir as linhas candidatas.",
    "examTip": "Elimine linhas impossíveis começando pelos conectivos mais restritivos e valide a combinação restante.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-001-01",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-001",
    "topic": "Dupla negação e leis de De Morgan",
    "type": "ce",
    "difficulty": "media",
    "stem": "A negação ¬(p∨q) é equivalente a ¬p∨¬q, pois basta negar cada termo sem trocar o conectivo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A linha (V,F) distingue as fórmulas: a negação do OU é F e o OU das negações é V.",
      "Correta: De Morgan impõe troca de OU por E: ¬(p∨q)≡¬p∧¬q. Não basta negar cada parcela isoladamente."
    ],
    "explanation": "De Morgan impõe troca de OU por E: ¬(p∨q)≡¬p∧¬q. Não basta negar cada parcela isoladamente.",
    "trap": "Aplicar a distribuição de NÃO sem modificar o conectivo entre as parcelas.",
    "newExample": "Para p=V,q=F, ¬(p∧q)=V e ¬p∨¬q=F∨V=V. Para p=V,q=V, as duas fórmulas valem F, confirmando a equivalência em linhas distintas.",
    "challenge": "Negue corretamente a expressão (p∧q)∨r usando apenas negações simples.",
    "concept": "Dupla negação: ¬¬p≡p. De Morgan: ¬(p∧q)≡¬p∨¬q e ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar um bloco com E, troque por OU; ao negar um bloco com OU, troque por E.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-001-02",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-001",
    "topic": "Dupla negação e leis de De Morgan",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: ¬(p∧q) equivale a __, enquanto ¬(p∨q) equivale a __.",
    "options": [
      "¬p∧¬q; ¬p∨¬q",
      "¬p∨¬q; ¬p∧¬q",
      "p∨q; p∧q",
      "¬p∨q; ¬p∧q"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Os conectivos foram mantidos indevidamente em vez de trocados.",
      "Correta: A negação de E troca por OU entre as parcelas negadas, enquanto a negação de OU troca por E.",
      "Incorreta: A ausência de negação nas parcelas perde o efeito das duas leis.",
      "Incorreta: Somente uma parcela foi negada em cada expressão, alterando o sentido."
    ],
    "explanation": "A negação de E troca por OU entre as parcelas negadas, enquanto a negação de OU troca por E.",
    "trap": "Fazer a troca dos conectivos, mas esquecer de negar também a outra proposição.",
    "newExample": "Para p=V,q=F, ¬(p∧q)=V e ¬p∨¬q=F∨V=V. Para p=V,q=V, as duas fórmulas valem F, confirmando a equivalência em linhas distintas.",
    "challenge": "Negue corretamente a expressão (p∧q)∨r usando apenas negações simples.",
    "concept": "Dupla negação: ¬¬p≡p. De Morgan: ¬(p∧q)≡¬p∨¬q e ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar um bloco com E, troque por OU; ao negar um bloco com OU, troque por E.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-001-03",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-001",
    "topic": "Dupla negação e leis de De Morgan",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Com p=F e q=V, avalie: I. ¬¬p=F. II. ¬(p∧q)=V. III. ¬p∧¬q=V. Qual sequência?",
    "options": [
      "V, V, V",
      "F, V, F",
      "V, F, F",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III é falsa; a conjunção das negações tem fator ¬q=F.",
      "Incorreta: I é verdadeira porque ¬¬p tem o mesmo valor de p.",
      "Incorreta: II é verdadeira: a negação de uma conjunção falsa é V.",
      "Correta: I é verdadeira pois dupla negação devolve F; II é verdadeira porque p∧q=F; III é falsa porque ¬q=F."
    ],
    "explanation": "I é verdadeira pois dupla negação devolve F; II é verdadeira porque p∧q=F; III é falsa porque ¬q=F.",
    "trap": "Confundir ¬p∧¬q com a lei de De Morgan para negar p∧q.",
    "newExample": "Para p=V,q=F, ¬(p∧q)=V e ¬p∨¬q=F∨V=V. Para p=V,q=V, as duas fórmulas valem F, confirmando a equivalência em linhas distintas.",
    "challenge": "Negue corretamente a expressão (p∧q)∨r usando apenas negações simples.",
    "concept": "Dupla negação: ¬¬p≡p. De Morgan: ¬(p∧q)≡¬p∨¬q e ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar um bloco com E, troque por OU; ao negar um bloco com OU, troque por E.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-001-04",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-001",
    "topic": "Dupla negação e leis de De Morgan",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Qual fórmula é equivalente à negação de (p∧q)∨r?",
    "options": [
      "(¬p∧¬q)∨¬r",
      "(¬p∨¬q)∧¬r",
      "(¬p∨¬q)∨¬r",
      "¬p∧¬q∧¬r"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: De Morgan exige troca de E por OU na negação do primeiro bloco.",
      "Correta: Negue o OU externo para obter ¬(p∧q)∧¬r e depois negue a conjunção interna: (¬p∨¬q)∧¬r.",
      "Incorreta: O operador externo, depois da negação, deve ser E e não OU.",
      "Incorreta: A negação da conjunção interna requer OU, não E, entre ¬p e ¬q."
    ],
    "explanation": "Negue o OU externo para obter ¬(p∧q)∧¬r e depois negue a conjunção interna: (¬p∨¬q)∧¬r.",
    "trap": "Aplicar apenas a primeira das duas distribuições de negação necessárias.",
    "newExample": "Para p=V,q=F, ¬(p∧q)=V e ¬p∨¬q=F∨V=V. Para p=V,q=V, as duas fórmulas valem F, confirmando a equivalência em linhas distintas.",
    "challenge": "Negue corretamente a expressão (p∧q)∨r usando apenas negações simples.",
    "concept": "Dupla negação: ¬¬p≡p. De Morgan: ¬(p∧q)≡¬p∨¬q e ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar um bloco com E, troque por OU; ao negar um bloco com OU, troque por E.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-002-01",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-002",
    "topic": "Equivalência da condicional",
    "type": "ce",
    "difficulty": "media",
    "stem": "A condicional material p→q é logicamente equivalente à disjunção ¬p∨q.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Ambas são falsas apenas quando p=V e q=F e verdadeiras nas outras três atribuições possíveis.",
      "Incorreta: A tabela-verdade completa coincide nas quatro linhas, portanto são equivalentes."
    ],
    "explanation": "Ambas são falsas apenas quando p=V e q=F e verdadeiras nas outras três atribuições possíveis.",
    "trap": "Escrever p∨q e esquecer de negar o antecedente p.",
    "newExample": "Com p=V e q=F: p→q=F; ¬p∨q=F∨F=F; ¬(p∧¬q)=¬(V∧V)=F. As três expressões coincidem nesta linha e em todas as demais da tabela-verdade.",
    "challenge": "Reescreva a condição “Se o processo foi recebido, então houve protocolo” usando OU.",
    "concept": "A condicional material é equivalente à disjunção ¬p∨q e à negação ¬(p∧¬q).",
    "examTip": "Uma implicação pode ser reescrita em OU: negue o antecedente e mantenha o consequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-002-02",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-002",
    "topic": "Equivalência da condicional",
    "type": "classica",
    "difficulty": "media",
    "stem": "Se p significa “o sistema foi aberto” e q “houve servidor presente”, qual frase expressa p→q de modo equivalente?",
    "options": [
      "O sistema foi aberto ou houve servidor presente.",
      "O sistema não foi aberto ou houve servidor presente.",
      "O sistema não foi aberto e houve servidor presente.",
      "Se houve servidor presente, o sistema foi aberto."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: p∨q vale V no par p=V,q=F, mas a condicional é F.",
      "Correta: A expressão p→q equivale a ¬p∨q: antecedente negado ou consequente afirmado.",
      "Incorreta: ¬p∧q é mais forte do que p→q e não tem a mesma tabela.",
      "Incorreta: A recíproca q→p não equivale necessariamente à condicional original."
    ],
    "explanation": "A expressão p→q equivale a ¬p∨q: antecedente negado ou consequente afirmado.",
    "trap": "Trocar a condicional pela recíproca ou esquecer a negação de p.",
    "newExample": "Com p=V e q=F: p→q=F; ¬p∨q=F∨F=F; ¬(p∧¬q)=¬(V∧V)=F. As três expressões coincidem nesta linha e em todas as demais da tabela-verdade.",
    "challenge": "Reescreva a condição “Se o processo foi recebido, então houve protocolo” usando OU.",
    "concept": "A condicional material é equivalente à disjunção ¬p∨q e à negação ¬(p∧¬q).",
    "examTip": "Uma implicação pode ser reescrita em OU: negue o antecedente e mantenha o consequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-002-03",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-002",
    "topic": "Equivalência da condicional",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. p→q≡¬(p∧¬q). II. p→q≡p∨q. III. p→q≡¬q∨p. Qual opção correta?",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira porque a condicional exclui p=V,q=F; II e III são falsas porque admitem esse par.",
      "Incorreta: II é falsa na linha V,F: p∨q=V e p→q=F.",
      "Incorreta: III é falsa: ¬q∨p tem V na linha V,F, enquanto p→q tem F.",
      "Incorreta: II e III são falsas por diferirem da tabela da implicação material."
    ],
    "explanation": "I é verdadeira porque a condicional exclui p=V,q=F; II e III são falsas porque admitem esse par.",
    "trap": "Trocar a negação do antecedente pela negação do consequente ao remover a seta.",
    "newExample": "Com p=V e q=F: p→q=F; ¬p∨q=F∨F=F; ¬(p∧¬q)=¬(V∧V)=F. As três expressões coincidem nesta linha e em todas as demais da tabela-verdade.",
    "challenge": "Reescreva a condição “Se o processo foi recebido, então houve protocolo” usando OU.",
    "concept": "A condicional material é equivalente à disjunção ¬p∨q e à negação ¬(p∧¬q).",
    "examTip": "Uma implicação pode ser reescrita em OU: negue o antecedente e mantenha o consequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-002-04",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-002",
    "topic": "Equivalência da condicional",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Com p=F e q=F, julgue: I. p→q=V. II. ¬p∨q=V. III. ¬(p∧¬q)=F. Qual sequência?",
    "options": [
      "V, V, F",
      "F, V, F",
      "V, F, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Com p falso, a implicação é V; ¬p∨q=V; a terceira expressão também é V, então a igualdade “=F” é falsa.",
      "Incorreta: I é verdadeira: antecedente falso mantém a implicação material V.",
      "Incorreta: II é verdadeira, pois ¬p=V torna a disjunção V.",
      "Incorreta: III é falsa porque a negação de F∧V é V, não F."
    ],
    "explanation": "Com p falso, a implicação é V; ¬p∨q=V; a terceira expressão também é V, então a igualdade “=F” é falsa.",
    "trap": "Confundir o valor verdadeiro da expressão com a veracidade da afirmação “a expressão é falsa”.",
    "newExample": "Com p=V e q=F: p→q=F; ¬p∨q=F∨F=F; ¬(p∧¬q)=¬(V∧V)=F. As três expressões coincidem nesta linha e em todas as demais da tabela-verdade.",
    "challenge": "Reescreva a condição “Se o processo foi recebido, então houve protocolo” usando OU.",
    "concept": "A condicional material é equivalente à disjunção ¬p∨q e à negação ¬(p∧¬q).",
    "examTip": "Uma implicação pode ser reescrita em OU: negue o antecedente e mantenha o consequente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-003-01",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-003",
    "topic": "Contrapositiva da implicação",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão ¬p→¬q é sempre equivalente à condicional original p→q, pois ambas negam os termos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Negar os termos sem trocar antecedente e consequente produz inversa, não contrapositiva.",
      "Correta: ¬p→¬q é a inversa; a equivalente de p→q é a contrapositiva ¬q→¬p, que também troca a ordem."
    ],
    "explanation": "¬p→¬q é a inversa; a equivalente de p→q é a contrapositiva ¬q→¬p, que também troca a ordem.",
    "trap": "Memorizar a negação dupla e esquecer a inversão da direção dos termos.",
    "newExample": "Se “se aprovado, então inscrito” é p→q, a contrapositiva é “se não inscrito, então não aprovado”. Não é “se inscrito, aprovado”.",
    "challenge": "Para p=F e q=V, compare p→q com q→p e a contrapositiva ¬q→¬p.",
    "concept": "A contrapositiva de p→q é ¬q→¬p; recíproca q→p; inversa ¬p→¬q.",
    "examTip": "A contrapositiva troca e nega os dois termos; trocar apenas é recíproca e negar apenas é inversa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-003-02",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-003",
    "topic": "Contrapositiva da implicação",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: 1. p→q; 2. q→p; 3. ¬q→¬p. A) “se não q, então não p”; B) “se p, então q”; C) “se q, então p”.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A primeira proposição não nega q, logo corresponde a B.",
      "Incorreta: A recíproca q→p não corresponde à frase que nega q.",
      "Correta: A implicação original é B; a recíproca troca a ordem e é C; a contrapositiva troca e nega, sendo A.",
      "Incorreta: A original p→q não é “se q, então p”, que é a recíproca."
    ],
    "explanation": "A implicação original é B; a recíproca troca a ordem e é C; a contrapositiva troca e nega, sendo A.",
    "trap": "Tomar a recíproca por contrapositiva porque as duas trocam o sentido da seta.",
    "newExample": "Se “se aprovado, então inscrito” é p→q, a contrapositiva é “se não inscrito, então não aprovado”. Não é “se inscrito, aprovado”.",
    "challenge": "Para p=F e q=V, compare p→q com q→p e a contrapositiva ¬q→¬p.",
    "concept": "A contrapositiva de p→q é ¬q→¬p; recíproca q→p; inversa ¬p→¬q.",
    "examTip": "A contrapositiva troca e nega os dois termos; trocar apenas é recíproca e negar apenas é inversa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-003-03",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-003",
    "topic": "Contrapositiva da implicação",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma norma estabelece “Se a autorização foi concedida (p), então o cadastro está regular (q)”. Qual é sua contrapositiva?",
    "options": [
      "Se o cadastro está regular, então houve autorização.",
      "Se não houve autorização, então o cadastro é irregular.",
      "Se o cadastro não está regular, então não houve autorização.",
      "Se a autorização foi concedida, então o cadastro é irregular."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Esta é a recíproca q→p, que não é equivalente em geral.",
      "Incorreta: É a inversa ¬p→¬q, também não equivalente em geral.",
      "Correta: A contrapositiva ¬q→¬p troca a ordem e nega ambas as condições, preservando o valor lógico original.",
      "Incorreta: A afirmação contradiz o consequente original, não é sua contrapositiva."
    ],
    "explanation": "A contrapositiva ¬q→¬p troca a ordem e nega ambas as condições, preservando o valor lógico original.",
    "trap": "Confundir requisito necessário com suficiente quando se inverte a direção da implicação.",
    "newExample": "Se “se aprovado, então inscrito” é p→q, a contrapositiva é “se não inscrito, então não aprovado”. Não é “se inscrito, aprovado”.",
    "challenge": "Para p=F e q=V, compare p→q com q→p e a contrapositiva ¬q→¬p.",
    "concept": "A contrapositiva de p→q é ¬q→¬p; recíproca q→p; inversa ¬p→¬q.",
    "examTip": "A contrapositiva troca e nega os dois termos; trocar apenas é recíproca e negar apenas é inversa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-003-04",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-003",
    "topic": "Contrapositiva da implicação",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Com p=F e q=V, julgue: I. p→q=V. II. q→p=F. III. ¬q→¬p=F. Qual sequência?",
    "options": [
      "V, F, F",
      "V, V, F",
      "V, V, V",
      "F, V, F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é verdadeira: q→p é V→F e vale F.",
      "Correta: I é verdadeira, II também porque V→F=F, e III é falsa porque ¬q→¬p é F→V=V.",
      "Incorreta: III é falsa: ¬q é F e ¬p é V, portanto a contrapositiva vale V.",
      "Incorreta: I é verdadeira: com antecedente F, p→q recebe V."
    ],
    "explanation": "I é verdadeira, II também porque V→F=F, e III é falsa porque ¬q→¬p é F→V=V.",
    "trap": "Confundir o valor F escrito na afirmação com a falsidade da própria afirmação.",
    "newExample": "Se “se aprovado, então inscrito” é p→q, a contrapositiva é “se não inscrito, então não aprovado”. Não é “se inscrito, aprovado”.",
    "challenge": "Para p=F e q=V, compare p→q com q→p e a contrapositiva ¬q→¬p.",
    "concept": "A contrapositiva de p→q é ¬q→¬p; recíproca q→p; inversa ¬p→¬q.",
    "examTip": "A contrapositiva troca e nega os dois termos; trocar apenas é recíproca e negar apenas é inversa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-004-01",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-004",
    "topic": "Equivalências envolvendo bicondicional",
    "type": "ce",
    "difficulty": "media",
    "stem": "A bicondicional p↔q equivale a (p∧q)∨(¬p∧¬q), pois é verdadeira nos casos de concordância dos valores.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A fórmula é V quando ambas as proposições são V ou ambas são F, exatamente como p↔q.",
      "Incorreta: Na linha F,F, o segundo termo ¬p∧¬q vale V, mantendo a equivalência."
    ],
    "explanation": "A fórmula é V quando ambas as proposições são V ou ambas são F, exatamente como p↔q.",
    "trap": "Pensar que a bicondicional é verdadeira apenas quando ambas as proposições são V.",
    "newExample": "Com p=F,q=F, p↔q=V; p→q e q→p também valem V. Já p∧q=F, porém ¬p∧¬q=V, mantendo a equivalência.",
    "challenge": "Qual é a negação de p↔q usando apenas E, OU e NÃO?",
    "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
    "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-004-02",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-004",
    "topic": "Equivalências envolvendo bicondicional",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Com p=F e q=F, julgue: I. p↔q=V. II. (p→q)∧(q→p)=V. III. p⊕q=V. Qual sequência?",
    "options": [
      "V, F, F",
      "V, V, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é verdadeira: as duas implicações têm antecedente F.",
      "Correta: A bicondicional e as duas implicações valem V com ambos F; já o OU exclusivo é F por não haver diferença de valores.",
      "Incorreta: I é verdadeira porque a bicondicional aceita F,F.",
      "Incorreta: III é falsa: OU exclusivo requer valores diferentes."
    ],
    "explanation": "A bicondicional e as duas implicações valem V com ambos F; já o OU exclusivo é F por não haver diferença de valores.",
    "trap": "Confundir bicondicional com disjunção exclusiva quando as duas letras são falsas.",
    "newExample": "Com p=F,q=F, p↔q=V; p→q e q→p também valem V. Já p∧q=F, porém ¬p∧¬q=V, mantendo a equivalência.",
    "challenge": "Qual é a negação de p↔q usando apenas E, OU e NÃO?",
    "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
    "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-004-03",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-004",
    "topic": "Equivalências envolvendo bicondicional",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Qual das fórmulas representa exatamente a negação da bicondicional p↔q?",
    "options": [
      "(p∧q)∨(¬p∧¬q)",
      "(p∧¬q)∨(¬p∧q)",
      "(p→q)∧(q→p)",
      "p∧q"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Esta expressão descreve concordância e equivale à bicondicional positiva.",
      "Correta: A negação do bicondicional exige valores diferentes: p verdadeira e q falsa ou vice-versa.",
      "Incorreta: As duas implicações juntas equivalem a p↔q, não à sua negação.",
      "Incorreta: A conjunção é V apenas em V,V; a negação deve ser V em V,F e F,V."
    ],
    "explanation": "A negação do bicondicional exige valores diferentes: p verdadeira e q falsa ou vice-versa.",
    "trap": "Tomar o bicondicional pela conjunção simples ou pela própria negação de apenas uma parcela.",
    "newExample": "Com p=F,q=F, p↔q=V; p→q e q→p também valem V. Já p∧q=F, porém ¬p∧¬q=V, mantendo a equivalência.",
    "challenge": "Qual é a negação de p↔q usando apenas E, OU e NÃO?",
    "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
    "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-004-04",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-004",
    "topic": "Equivalências envolvendo bicondicional",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: p↔q é verdadeira quando p e q têm valores __; sua negação é verdadeira quando têm valores __.",
    "options": [
      "diferentes; iguais",
      "iguais; diferentes",
      "iguais; iguais",
      "diferentes; diferentes"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A primeira condição foi invertida: igualdade torna o bicondicional verdadeiro.",
      "Correta: A bicondicional descreve a concordância V,V ou F,F; negar esse resultado produz discordância V,F ou F,V.",
      "Incorreta: A negação exige valores diferentes, não iguais.",
      "Incorreta: A bicondicional não é verdadeira na linha V,F, portanto a primeira palavra está errada."
    ],
    "explanation": "A bicondicional descreve a concordância V,V ou F,F; negar esse resultado produz discordância V,F ou F,V.",
    "trap": "Interpretar “se e somente se” como OU exclusivo, que exige exatamente uma verdade.",
    "newExample": "Com p=F,q=F, p↔q=V; p→q e q→p também valem V. Já p∧q=F, porém ¬p∧¬q=V, mantendo a equivalência.",
    "challenge": "Qual é a negação de p↔q usando apenas E, OU e NÃO?",
    "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
    "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-005-01",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-005",
    "topic": "Simplificação de expressões lógicas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Pela absorção, a fórmula p∧(p∨q) é equivalente a p∨q para quaisquer p e q.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A atribuição F,V refuta a equivalência proposta e confirma a redução para p.",
      "Correta: A absorção correta é p∧(p∨q)≡p. Por exemplo, com p=F,q=V, a primeira expressão é F e p∨q é V."
    ],
    "explanation": "A absorção correta é p∧(p∨q)≡p. Por exemplo, com p=F,q=V, a primeira expressão é F e p∨q é V.",
    "trap": "Esquecer que a conjunção externa obriga p=V.",
    "newExample": "Simplifique (p∧q)∨(p∧¬q)=p∧(q∨¬q)=p∧V=p. A expressão independe de q porque q∨¬q é tautologia.",
    "challenge": "Simplifique (p∨q)∧(p∨¬q) e justifique pela distributividade.",
    "concept": "Leis úteis: p∨(p∧q)≡p; p∧(p∨q)≡p; p∨p≡p; p∧V≡p; p∨F≡p.",
    "examTip": "Use uma lei por etapa e, em caso de dúvida, compare as tabelas-verdade das fórmulas originais e reduzidas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-005-02",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-005",
    "topic": "Simplificação de expressões lógicas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual simplificação é equivalente a p∨(p∧q), para quaisquer valores de p e q?",
    "options": [
      "p∧q",
      "p",
      "p∨q",
      "q"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: p∧q exige também q=V, mas a expressão original basta p=V.",
      "Correta: Pela absorção, o segundo termo p∧q não acrescenta casos verdadeiros: p∨(p∧q)≡p.",
      "Incorreta: p∨q pode ser V com p=F, enquanto a expressão original seria F.",
      "Incorreta: q pode ser V mesmo quando p=F; isso não satisfaz a expressão original."
    ],
    "explanation": "Pela absorção, o segundo termo p∧q não acrescenta casos verdadeiros: p∨(p∧q)≡p.",
    "trap": "Escolher a parcela mais longa e esquecer a lei da absorção.",
    "newExample": "Simplifique (p∧q)∨(p∧¬q)=p∧(q∨¬q)=p∧V=p. A expressão independe de q porque q∨¬q é tautologia.",
    "challenge": "Simplifique (p∨q)∧(p∨¬q) e justifique pela distributividade.",
    "concept": "Leis úteis: p∨(p∧q)≡p; p∧(p∨q)≡p; p∨p≡p; p∧V≡p; p∨F≡p.",
    "examTip": "Use uma lei por etapa e, em caso de dúvida, compare as tabelas-verdade das fórmulas originais e reduzidas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-005-03",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-005",
    "topic": "Simplificação de expressões lógicas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as fórmulas: 1. p∧(p∨q); 2. p∨¬p; 3. p∧¬p. A) V (constante); B) F (constante); C) p.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A primeira expressão não é tautologia: quando p=F vale F.",
      "Correta: A absorção reduz 1 a p; o terceiro excluído torna 2 sempre V; a contradição torna 3 sempre F.",
      "Incorreta: A primeira não é contradição: quando p=V vale V.",
      "Incorreta: p∨¬p é tautologia e não constante F."
    ],
    "explanation": "A absorção reduz 1 a p; o terceiro excluído torna 2 sempre V; a contradição torna 3 sempre F.",
    "trap": "Confundir o terceiro excluído e a não contradição ao simplificar expressões.",
    "newExample": "Simplifique (p∧q)∨(p∧¬q)=p∧(q∨¬q)=p∧V=p. A expressão independe de q porque q∨¬q é tautologia.",
    "challenge": "Simplifique (p∨q)∧(p∨¬q) e justifique pela distributividade.",
    "concept": "Leis úteis: p∨(p∧q)≡p; p∧(p∨q)≡p; p∨p≡p; p∧V≡p; p∨F≡p.",
    "examTip": "Use uma lei por etapa e, em caso de dúvida, compare as tabelas-verdade das fórmulas originais e reduzidas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-04-005-04",
    "moduleId": "RAC-04",
    "subtopicId": "RAC-04-005",
    "topic": "Simplificação de expressões lógicas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um sistema de regras avalia a fórmula [(p∨q)∧(p∨¬q)]∧r. Qual expressão simplificada é equivalente para quaisquer p,q,r?",
    "options": [
      "p∨r",
      "p∧r",
      "q∧r",
      "r"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Com p=F,r=V, p∨r seria V, mas a expressão original é F.",
      "Correta: Distribuindo, (p∨q)∧(p∨¬q)=p∨(q∧¬q)=p∨F=p. Assim, toda a fórmula reduz a p∧r.",
      "Incorreta: A expressão é independente de q após a simplificação, logo q∧r não serve.",
      "Incorreta: A fórmula também exige p=V; r isolado não representa essa restrição."
    ],
    "explanation": "Distribuindo, (p∨q)∧(p∨¬q)=p∨(q∧¬q)=p∨F=p. Assim, toda a fórmula reduz a p∧r.",
    "trap": "Remover uma condição necessária ao simplificar e acabar com expressão excessivamente permissiva.",
    "newExample": "Simplifique (p∧q)∨(p∧¬q)=p∧(q∨¬q)=p∧V=p. A expressão independe de q porque q∨¬q é tautologia.",
    "challenge": "Simplifique (p∨q)∧(p∨¬q) e justifique pela distributividade.",
    "concept": "Leis úteis: p∨(p∧q)≡p; p∧(p∨q)≡p; p∨p≡p; p∧V≡p; p∨F≡p.",
    "examTip": "Use uma lei por etapa e, em caso de dúvida, compare as tabelas-verdade das fórmulas originais e reduzidas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
