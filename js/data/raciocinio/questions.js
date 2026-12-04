/** Fases D13–D18 — 240 questões autorais de Raciocínio Lógico */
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
  },
  {
    "id": "Q-RAC-05-001-01",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-001",
    "topic": "Negação de conjunção e disjunção",
    "type": "ce",
    "difficulty": "media",
    "stem": "A negação de “o servidor leu o edital E assinou o termo” é “o servidor não leu o edital OU não assinou o termo”.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A negação de p∧q é ¬p∨¬q: basta que uma das duas condições deixe de ocorrer para a conjunção original ser falsa.",
      "Incorreta: A lei de De Morgan troca a conjunção por disjunção e nega as duas parcelas, confirmando a afirmação."
    ],
    "explanation": "A negação de p∧q é ¬p∨¬q: basta que uma das duas condições deixe de ocorrer para a conjunção original ser falsa.",
    "trap": "Negar as duas parcelas mas manter o E ao final.",
    "newExample": "Se p=“o ofício foi encaminhado” e q=“o aviso foi publicado”, negar “p ou q” resulta em “o ofício não foi encaminhado E o aviso não foi publicado”. Com p=F e q=V, a disjunção é V e sua negação é F.",
    "challenge": "Negue: “O documento foi rubricado OU o formulário foi validado”.",
    "concept": "Leis de De Morgan: ¬(p∧q)≡¬p∨¬q; ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar E, use OU; ao negar OU, use E. Só negue os componentes abrangidos pelos parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-001-02",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-001",
    "topic": "Negação de conjunção e disjunção",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual é a negação de “O documento foi enviado OU foi recebido”, considerando OU inclusivo?",
    "options": [
      "O documento não foi enviado OU não foi recebido.",
      "O documento não foi enviado E não foi recebido.",
      "O documento foi enviado E não foi recebido.",
      "O documento não foi enviado E foi recebido."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Usar OU na negação admite um cenário em que o documento foi recebido e a frase original era verdadeira.",
      "Correta: A disjunção p∨q só é falsa se p e q forem falsas simultaneamente; a negação correta é ¬p∧¬q.",
      "Incorreta: Essa frase mantém o envio verdadeiro, portanto não nega todos os casos de OU.",
      "Incorreta: Esta frase mantém o recebimento verdadeiro, portanto não nega a disjunção original."
    ],
    "explanation": "A disjunção p∨q só é falsa se p e q forem falsas simultaneamente; a negação correta é ¬p∧¬q.",
    "trap": "Trocar indevidamente a negação de OU pelo OU das negações.",
    "newExample": "Se p=“o ofício foi encaminhado” e q=“o aviso foi publicado”, negar “p ou q” resulta em “o ofício não foi encaminhado E o aviso não foi publicado”. Com p=F e q=V, a disjunção é V e sua negação é F.",
    "challenge": "Negue: “O documento foi rubricado OU o formulário foi validado”.",
    "concept": "Leis de De Morgan: ¬(p∧q)≡¬p∨¬q; ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar E, use OU; ao negar OU, use E. Só negue os componentes abrangidos pelos parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-001-03",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-001",
    "topic": "Negação de conjunção e disjunção",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Se p=V e q=F, julgue: I. ¬(p∧q)=V. II. ¬(p∨q)=F. III. ¬p∨¬q=F. Qual sequência de veracidade das três afirmações?",
    "options": [
      "V, F, F",
      "V, V, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda afirmação é verdadeira, pois a negação de V é F como declarado.",
      "Correta: I é verdadeira, pois p∧q=F; II é verdadeira, pois p∨q=V; III é falsa, porque ¬p∨¬q=F∨V=V, não F.",
      "Incorreta: A primeira afirmação é verdadeira: a conjunção com q falso é falsa e sua negação é V.",
      "Incorreta: A terceira afirmação é falsa, porque ¬q é V e torna a disjunção verdadeira."
    ],
    "explanation": "I é verdadeira, pois p∧q=F; II é verdadeira, pois p∨q=V; III é falsa, porque ¬p∨¬q=F∨V=V, não F.",
    "trap": "Confundir o valor da fórmula com a veracidade da afirmação de que ela vale F.",
    "newExample": "Se p=“o ofício foi encaminhado” e q=“o aviso foi publicado”, negar “p ou q” resulta em “o ofício não foi encaminhado E o aviso não foi publicado”. Com p=F e q=V, a disjunção é V e sua negação é F.",
    "challenge": "Negue: “O documento foi rubricado OU o formulário foi validado”.",
    "concept": "Leis de De Morgan: ¬(p∧q)≡¬p∨¬q; ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar E, use OU; ao negar OU, use E. Só negue os componentes abrangidos pelos parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-001-04",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-001",
    "topic": "Negação de conjunção e disjunção",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma norma exige simultaneamente cadastro ativo (p) e assinatura válida (q). Qual frase é logicamente equivalente à negação dessa exigência?",
    "options": [
      "Cadastro ativo e assinatura válida.",
      "Cadastro inativo e assinatura inválida, necessariamente juntos.",
      "Cadastro inativo ou assinatura inválida, admitindo que ambas falhem.",
      "Cadastro ativo ou assinatura válida."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Esta é precisamente a condição original p∧q, e não sua negação.",
      "Incorreta: Exigir a ausência de ambas restringe indevidamente os casos que negam a conjunção.",
      "Correta: A negação de p∧q corresponde à falha de ao menos uma condição: ¬p∨¬q. Pode faltar somente uma ou faltarem as duas.",
      "Incorreta: A disjunção afirmativa pode ocorrer mesmo quando as duas condições originais são válidas."
    ],
    "explanation": "A negação de p∧q corresponde à falha de ao menos uma condição: ¬p∨¬q. Pode faltar somente uma ou faltarem as duas.",
    "trap": "Achar que negar a exigência de dois itens obriga a ausência simultânea dos dois.",
    "newExample": "Se p=“o ofício foi encaminhado” e q=“o aviso foi publicado”, negar “p ou q” resulta em “o ofício não foi encaminhado E o aviso não foi publicado”. Com p=F e q=V, a disjunção é V e sua negação é F.",
    "challenge": "Negue: “O documento foi rubricado OU o formulário foi validado”.",
    "concept": "Leis de De Morgan: ¬(p∧q)≡¬p∨¬q; ¬(p∨q)≡¬p∧¬q.",
    "examTip": "Ao negar E, use OU; ao negar OU, use E. Só negue os componentes abrangidos pelos parênteses.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-002-01",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-002",
    "topic": "Negação de condicionais e bicondicionais",
    "type": "ce",
    "difficulty": "media",
    "stem": "A negação de p→q é a condicional ¬q→¬p.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A contrapositiva preserva o valor lógico da condicional; não a contradiz.",
      "Correta: ¬q→¬p é a contrapositiva e equivale a p→q. Sua negação é p∧¬q, a única linha em que a condicional original é falsa."
    ],
    "explanation": "¬q→¬p é a contrapositiva e equivale a p→q. Sua negação é p∧¬q, a única linha em que a condicional original é falsa.",
    "trap": "Trocar a negação de uma implicação por sua contrapositiva equivalente.",
    "newExample": "A norma “Se há protocolo (p), então existe recibo (q)” é negada pelo cenário em que há protocolo mas não existe recibo. Já “o sistema abre se e somente se a senha é válida” é negado quando um desses estados ocorre sem o outro.",
    "challenge": "A negação de p↔q é verdadeira se p=F e q=V? Justifique.",
    "concept": "¬(p→q)≡p∧¬q; ¬(p↔q)≡(p∧¬q)∨(¬p∧q).",
    "examTip": "Negar “se p, então q” é p E não q. Negar “p se e somente se q” é fazer p e q discordarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-002-02",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-002",
    "topic": "Negação de condicionais e bicondicionais",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: a negação de p→q é __; e a negação de p↔q é verdadeira quando p e q são __.",
    "options": [
      "¬p∨q; iguais",
      "p∧¬q; diferentes",
      "¬p∧q; diferentes",
      "p∨¬q; iguais"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: ¬p∨q equivale à condicional original, e a discordância é que nega a bicondicional.",
      "Correta: A condicional só falha com antecedente V e consequente F; a bicondicional só falha quando os dois valores divergem.",
      "Incorreta: ¬p∧q não corresponde à linha refutadora p=V,q=F da condicional.",
      "Incorreta: A disjunção p∨¬q é mais ampla e a bicondicional é negada por valores diferentes, não iguais."
    ],
    "explanation": "A condicional só falha com antecedente V e consequente F; a bicondicional só falha quando os dois valores divergem.",
    "trap": "Confundir as condições que tornam falsas uma condicional e uma bicondicional.",
    "newExample": "A norma “Se há protocolo (p), então existe recibo (q)” é negada pelo cenário em que há protocolo mas não existe recibo. Já “o sistema abre se e somente se a senha é válida” é negado quando um desses estados ocorre sem o outro.",
    "challenge": "A negação de p↔q é verdadeira se p=F e q=V? Justifique.",
    "concept": "¬(p→q)≡p∧¬q; ¬(p↔q)≡(p∧¬q)∨(¬p∧q).",
    "examTip": "Negar “se p, então q” é p E não q. Negar “p se e somente se q” é fazer p e q discordarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-002-03",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-002",
    "topic": "Negação de condicionais e bicondicionais",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. ¬(p→q)≡p∧¬q. II. ¬(p↔q)≡(p∧¬q)∨(¬p∧q). III. ¬(p→q)≡¬q→¬p. Quais estão corretas?",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é correta: a bicondicional negada é o OU exclusivo.",
      "Correta: I e II são equivalências corretas; III é falsa, pois ¬q→¬p é a contrapositiva e equivale à condicional, não à negação.",
      "Incorreta: III é falsa, porque a contrapositiva mantém a tabela da condicional original.",
      "Incorreta: III é falsa; substituir a condicional por contrapositiva não produz sua negação."
    ],
    "explanation": "I e II são equivalências corretas; III é falsa, pois ¬q→¬p é a contrapositiva e equivale à condicional, não à negação.",
    "trap": "Marcar a contrapositiva como se ela negasse a implicação original.",
    "newExample": "A norma “Se há protocolo (p), então existe recibo (q)” é negada pelo cenário em que há protocolo mas não existe recibo. Já “o sistema abre se e somente se a senha é válida” é negado quando um desses estados ocorre sem o outro.",
    "challenge": "A negação de p↔q é verdadeira se p=F e q=V? Justifique.",
    "concept": "¬(p→q)≡p∧¬q; ¬(p↔q)≡(p∧¬q)∨(¬p∧q).",
    "examTip": "Negar “se p, então q” é p E não q. Negar “p se e somente se q” é fazer p e q discordarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-002-04",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-002",
    "topic": "Negação de condicionais e bicondicionais",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "A regra é “O cadastro será liberado se e somente se a documentação estiver válida”. Qual cenário torna verdadeira a negação da regra?",
    "options": [
      "Cadastro liberado e documentação válida.",
      "Cadastro não liberado e documentação inválida.",
      "Cadastro liberado e documentação inválida.",
      "Cadastro não liberado e documentação inválida, necessariamente."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Com ambos verdadeiros, a bicondicional original é verdadeira.",
      "Incorreta: Com ambos falsos, a bicondicional também é verdadeira, não sua negação.",
      "Correta: Uma bicondicional é negada quando os valores são diferentes: liberação V e validade F é um dos dois cenários refutadores.",
      "Incorreta: O par F,F faz a bicondicional verdadeira; é preciso discordância entre os valores."
    ],
    "explanation": "Uma bicondicional é negada quando os valores são diferentes: liberação V e validade F é um dos dois cenários refutadores.",
    "trap": "Confundir a bicondicional com conjunção que exigiria ambos verdadeiros.",
    "newExample": "A norma “Se há protocolo (p), então existe recibo (q)” é negada pelo cenário em que há protocolo mas não existe recibo. Já “o sistema abre se e somente se a senha é válida” é negado quando um desses estados ocorre sem o outro.",
    "challenge": "A negação de p↔q é verdadeira se p=F e q=V? Justifique.",
    "concept": "¬(p→q)≡p∧¬q; ¬(p↔q)≡(p∧¬q)∨(¬p∧q).",
    "examTip": "Negar “se p, então q” é p E não q. Negar “p se e somente se q” é fazer p e q discordarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-003-01",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-003",
    "topic": "Quantificadores universal e existencial",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão ∃x P(x) afirma que existe exatamente um elemento x com a propriedade P.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: É suficiente apresentar um exemplo, mas outros elementos também podem satisfazer a propriedade.",
      "Correta: O quantificador existencial significa pelo menos um elemento, podendo haver vários; a unicidade exige uma condição adicional explícita."
    ],
    "explanation": "O quantificador existencial significa pelo menos um elemento, podendo haver vários; a unicidade exige uma condição adicional explícita.",
    "trap": "Confundir existe ao menos um com existe um único.",
    "newExample": "No conjunto {2,4,6}, ∀x (x é par) é verdadeira. ∃x (x é maior que 5) também é verdadeira, pois x=6. A afirmação ∀x (x é maior que 5) é falsa, porque 2 e 4 são contraexemplos.",
    "challenge": "Se o domínio é {1,2,3}, avalie ∃x(x>2) e ∀x(x>2).",
    "concept": "∀x P(x): todos satisfazem P. ∃x P(x): há ao menos um. O domínio é essencial.",
    "examTip": "Um exemplo confirma “algum”; um contraexemplo derruba “todo”. Sempre declare o domínio.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-003-02",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-003",
    "topic": "Quantificadores universal e existencial",
    "type": "classica",
    "difficulty": "media",
    "stem": "No conjunto D={2,4,6}, qual sentença é verdadeira?",
    "options": [
      "∀x∈D, x>3",
      "∃x∈D, x é ímpar",
      "∀x∈D, x é par",
      "∃x∈D, x<0"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O elemento 2 não é maior que 3, logo o universal é falso.",
      "Incorreta: Nenhum dos três elementos de D é ímpar, então o existencial é falso.",
      "Correta: Todos os elementos de D são pares; 2 é contraexemplo à primeira frase, e não há ímpares nem negativos no domínio.",
      "Incorreta: O domínio contém apenas positivos; não há x negativo em D."
    ],
    "explanation": "Todos os elementos de D são pares; 2 é contraexemplo à primeira frase, e não há ímpares nem negativos no domínio.",
    "trap": "Ignorar o domínio e procurar exemplos fora do conjunto dado.",
    "newExample": "No conjunto {2,4,6}, ∀x (x é par) é verdadeira. ∃x (x é maior que 5) também é verdadeira, pois x=6. A afirmação ∀x (x é maior que 5) é falsa, porque 2 e 4 são contraexemplos.",
    "challenge": "Se o domínio é {1,2,3}, avalie ∃x(x>2) e ∀x(x>2).",
    "concept": "∀x P(x): todos satisfazem P. ∃x P(x): há ao menos um. O domínio é essencial.",
    "examTip": "Um exemplo confirma “algum”; um contraexemplo derruba “todo”. Sempre declare o domínio.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-003-03",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-003",
    "topic": "Quantificadores universal e existencial",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "No domínio dos inteiros, associe: 1. ∀x P(x); 2. ∃x P(x); 3. ¬∃x P(x). A) Nenhum inteiro satisfaz P; B) Todo inteiro satisfaz P; C) Pelo menos um inteiro satisfaz P.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O universal não significa ausência de exemplos; isso é o terceiro item.",
      "Incorreta: O existencial não é “nenhum”, mas sim pelo menos um.",
      "Correta: O universal é B, o existencial é C e a negação do existencial significa ausência de exemplos, opção A.",
      "Incorreta: O universal não equivale a pelo menos um; ele exige todos os inteiros."
    ],
    "explanation": "O universal é B, o existencial é C e a negação do existencial significa ausência de exemplos, opção A.",
    "trap": "Tratar existencial como universal ou esquecer a negação do terceiro símbolo.",
    "newExample": "No conjunto {2,4,6}, ∀x (x é par) é verdadeira. ∃x (x é maior que 5) também é verdadeira, pois x=6. A afirmação ∀x (x é maior que 5) é falsa, porque 2 e 4 são contraexemplos.",
    "challenge": "Se o domínio é {1,2,3}, avalie ∃x(x>2) e ∀x(x>2).",
    "concept": "∀x P(x): todos satisfazem P. ∃x P(x): há ao menos um. O domínio é essencial.",
    "examTip": "Um exemplo confirma “algum”; um contraexemplo derruba “todo”. Sempre declare o domínio.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-003-04",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-003",
    "topic": "Quantificadores universal e existencial",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "No domínio {1,2,3}, com P(x): “x é par”, julgue: I. ∀x P(x) é falsa. II. ∃x P(x) é verdadeira. III. ∃x ¬P(x) é falsa. Qual sequência?",
    "options": [
      "V, V, F",
      "V, F, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O universal é falso por 1 e 3; o existencial é verdadeiro por 2; já ∃x ¬P(x) é verdadeiro por 1, tornando III falsa.",
      "Incorreta: II é verdadeira, pois o elemento 2 satisfaz P.",
      "Incorreta: I é verdadeira como afirmação de falsidade do universal.",
      "Incorreta: III é falsa, pois o domínio possui 1 e 3, que não são pares."
    ],
    "explanation": "O universal é falso por 1 e 3; o existencial é verdadeiro por 2; já ∃x ¬P(x) é verdadeiro por 1, tornando III falsa.",
    "trap": "Não distinguir o valor de P(x) do valor da frase que descreve esse valor.",
    "newExample": "No conjunto {2,4,6}, ∀x (x é par) é verdadeira. ∃x (x é maior que 5) também é verdadeira, pois x=6. A afirmação ∀x (x é maior que 5) é falsa, porque 2 e 4 são contraexemplos.",
    "challenge": "Se o domínio é {1,2,3}, avalie ∃x(x>2) e ∀x(x>2).",
    "concept": "∀x P(x): todos satisfazem P. ∃x P(x): há ao menos um. O domínio é essencial.",
    "examTip": "Um exemplo confirma “algum”; um contraexemplo derruba “todo”. Sempre declare o domínio.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-004-01",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-004",
    "topic": "Negação de todo, algum e nenhum",
    "type": "ce",
    "difficulty": "media",
    "stem": "A negação de “Nenhum processo recebeu parecer” é “Pelo menos um processo recebeu parecer”.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: “Nenhum P” corresponde a ∀x ¬P(x); sua negação é ∃x P(x), isto é, existe ao menos um processo com parecer.",
      "Incorreta: A negação do universal negativo exige apenas um caso positivo, sem exigir todos os processos."
    ],
    "explanation": "“Nenhum P” corresponde a ∀x ¬P(x); sua negação é ∃x P(x), isto é, existe ao menos um processo com parecer.",
    "trap": "Negar nenhum por todos quando basta um contraexemplo.",
    "newExample": "Num grupo de cinco candidaturas, quatro foram deferidas e uma indeferida: “todas foram deferidas” é falsa; “ao menos uma não foi deferida” é verdadeira; “nenhuma foi deferida” é falsa. Isso distingue negação lógica de oposição exagerada.",
    "challenge": "Qual é a negação de “nenhum documento tem assinatura digital”?",
    "concept": "¬∀x P(x)≡∃x ¬P(x); ¬∃x P(x)≡∀x ¬P(x).",
    "examTip": "Para negar “todo”, escreva “existe ao menos um que não”. Para negar “algum”, escreva “nenhum”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-004-02",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-004",
    "topic": "Negação de todo, algum e nenhum",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual frase nega corretamente “Todos os formulários foram assinados”?",
    "options": [
      "Nenhum formulário foi assinado.",
      "Pelo menos um formulário não foi assinado.",
      "Exatamente dois formulários não foram assinados.",
      "Exatamente um formulário foi assinado."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A ausência de todas as assinaturas é mais forte do que a negação lógica necessária.",
      "Correta: Negar ∀x P(x) produz ∃x ¬P(x): basta um formulário não assinado para tornar falsa a afirmação “todos”.",
      "Incorreta: Essa frase exige exatamente dois casos, mas basta um e podem existir muitos mais.",
      "Incorreta: A afirmação de exatamente uma assinatura não cobre todos os cenários que refutam “todos”."
    ],
    "explanation": "Negar ∀x P(x) produz ∃x ¬P(x): basta um formulário não assinado para tornar falsa a afirmação “todos”.",
    "trap": "Exagerar a oposição e transformar “não todos” em “nenhum”.",
    "newExample": "Num grupo de cinco candidaturas, quatro foram deferidas e uma indeferida: “todas foram deferidas” é falsa; “ao menos uma não foi deferida” é verdadeira; “nenhuma foi deferida” é falsa. Isso distingue negação lógica de oposição exagerada.",
    "challenge": "Qual é a negação de “nenhum documento tem assinatura digital”?",
    "concept": "¬∀x P(x)≡∃x ¬P(x); ¬∃x P(x)≡∀x ¬P(x).",
    "examTip": "Para negar “todo”, escreva “existe ao menos um que não”. Para negar “algum”, escreva “nenhum”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-004-03",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-004",
    "topic": "Negação de todo, algum e nenhum",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: ¬∀x P(x) equivale a __; ¬∃x P(x) equivale a __.",
    "options": [
      "∀x ¬P(x); ∃x ¬P(x)",
      "∃x ¬P(x); ∀x ¬P(x)",
      "∃x P(x); ∀x P(x)",
      "∀x P(x); ∃x P(x)"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O primeiro quantificador deve tornar-se existencial e o segundo universal.",
      "Correta: A negação troca universal por existencial e vice-versa, negando também o predicado em cada caso.",
      "Incorreta: É obrigatório negar também o predicado P, não apenas trocar o quantificador.",
      "Incorreta: Não basta manter P sem negá-lo, pois isso não inverte os valores lógicos."
    ],
    "explanation": "A negação troca universal por existencial e vice-versa, negando também o predicado em cada caso.",
    "trap": "Alterar somente o quantificador sem negar a propriedade.",
    "newExample": "Num grupo de cinco candidaturas, quatro foram deferidas e uma indeferida: “todas foram deferidas” é falsa; “ao menos uma não foi deferida” é verdadeira; “nenhuma foi deferida” é falsa. Isso distingue negação lógica de oposição exagerada.",
    "challenge": "Qual é a negação de “nenhum documento tem assinatura digital”?",
    "concept": "¬∀x P(x)≡∃x ¬P(x); ¬∃x P(x)≡∀x ¬P(x).",
    "examTip": "Para negar “todo”, escreva “existe ao menos um que não”. Para negar “algum”, escreva “nenhum”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-004-04",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-004",
    "topic": "Negação de todo, algum e nenhum",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma auditoria contesta a frase “Nenhum pedido foi aprovado”. Qual evidência isolada é suficiente para demonstrar que ela é falsa?",
    "options": [
      "A existência de um único pedido aprovado.",
      "A existência de um pedido rejeitado.",
      "A ausência de pedidos aprovados.",
      "A existência de pedidos sem análise."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: “Nenhum foi aprovado” é um universal negativo; basta um caso aprovado para provar sua negação existencial.",
      "Incorreta: Um pedido rejeitado é compatível com a ausência total de aprovações.",
      "Incorreta: A ausência de aprovados confirma, em vez de refutar, a frase original.",
      "Incorreta: Pedidos sem análise não garantem haver qualquer pedido aprovado."
    ],
    "explanation": "“Nenhum foi aprovado” é um universal negativo; basta um caso aprovado para provar sua negação existencial.",
    "trap": "Procurar a ausência de um item quando o contraexemplo necessário é uma aprovação.",
    "newExample": "Num grupo de cinco candidaturas, quatro foram deferidas e uma indeferida: “todas foram deferidas” é falsa; “ao menos uma não foi deferida” é verdadeira; “nenhuma foi deferida” é falsa. Isso distingue negação lógica de oposição exagerada.",
    "challenge": "Qual é a negação de “nenhum documento tem assinatura digital”?",
    "concept": "¬∀x P(x)≡∃x ¬P(x); ¬∃x P(x)≡∀x ¬P(x).",
    "examTip": "Para negar “todo”, escreva “existe ao menos um que não”. Para negar “algum”, escreva “nenhum”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-005-01",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-005",
    "topic": "Problemas com afirmações e negações em provas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Negar “Todo relatório tem data OU protocolo” resulta em “Há pelo menos um relatório sem data E sem protocolo”.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A negação de ∀x(D(x)∨P(x)) é ∃x(¬D(x)∧¬P(x)); troca-se o quantificador e aplica-se De Morgan.",
      "Incorreta: Um único relatório sem ambos os campos já falsifica o universal disjuntivo original."
    ],
    "explanation": "A negação de ∀x(D(x)∨P(x)) é ∃x(¬D(x)∧¬P(x)); troca-se o quantificador e aplica-se De Morgan.",
    "trap": "Trocar o quantificador mas deixar o OU na negação do predicado.",
    "newExample": "Se “Todo relatório tem data OU número” é falso, há pelo menos um relatório sem data E sem número. É suficiente imaginar apenas esse relatório para invalidar a frase universal, mesmo que os outros relatórios estejam completos.",
    "challenge": "Negue “Todos os processos estão abertos OU concluídos”.",
    "concept": "Traduza frases para fórmulas, delimite o alcance de NÃO e negue a estrutura externa.",
    "examTip": "Identifique o quantificador externo, aplique a negação ao predicado composto e confira um contraexemplo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-005-02",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-005",
    "topic": "Problemas com afirmações e negações em provas",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Julgue: I. “Não é verdade que nenhum A é B” equivale a “Algum A é B”. II. Negar “Todos A são B” equivale a “Nenhum A é B”. III. ¬¬p≡p. Sequência?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, F, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é verdadeira; II é falsa porque basta um A não B; III é verdadeira pela dupla negação.",
      "Incorreta: II é falsa, pois “nenhum” não é a única maneira de “todos” falhar.",
      "Incorreta: I é verdadeira, pois negar nenhum afirma a existência de algum.",
      "Incorreta: II é falsa, mesmo que as outras duas relações sejam corretas."
    ],
    "explanation": "I é verdadeira; II é falsa porque basta um A não B; III é verdadeira pela dupla negação.",
    "trap": "Confundir “nem todos” com “nenhum” em afirmações quantitativas.",
    "newExample": "Se “Todo relatório tem data OU número” é falso, há pelo menos um relatório sem data E sem número. É suficiente imaginar apenas esse relatório para invalidar a frase universal, mesmo que os outros relatórios estejam completos.",
    "challenge": "Negue “Todos os processos estão abertos OU concluídos”.",
    "concept": "Traduza frases para fórmulas, delimite o alcance de NÃO e negue a estrutura externa.",
    "examTip": "Identifique o quantificador externo, aplique a negação ao predicado composto e confira um contraexemplo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-005-03",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-005",
    "topic": "Problemas com afirmações e negações em provas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere D(x): “x tem data” e P(x): “x tem protocolo”. Julgue: I. ¬∀x(D(x)∨P(x))≡∃x(¬D(x)∧¬P(x)). II. ¬∃x D(x)≡∀x ¬D(x). III. ¬∀x D(x)≡∀x ¬D(x). Quais são corretas?",
    "options": [
      "Somente I",
      "Somente II e III",
      "Somente I e II",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II também é verdadeira: nenhum x com D equivale a todos sem D.",
      "Incorreta: III é falsa, pois negar um universal exige apenas um contraexemplo.",
      "Correta: I combina corretamente quantificador e De Morgan; II é a negação do existencial; III confunde existir exceção com ausência universal.",
      "Incorreta: III é falsa: a conclusão universal negativa é mais forte do que a negação de ∀xD(x)."
    ],
    "explanation": "I combina corretamente quantificador e De Morgan; II é a negação do existencial; III confunde existir exceção com ausência universal.",
    "trap": "Distribuir a negação pelo predicado sem alternar corretamente ∀ e ∃.",
    "newExample": "Se “Todo relatório tem data OU número” é falso, há pelo menos um relatório sem data E sem número. É suficiente imaginar apenas esse relatório para invalidar a frase universal, mesmo que os outros relatórios estejam completos.",
    "challenge": "Negue “Todos os processos estão abertos OU concluídos”.",
    "concept": "Traduza frases para fórmulas, delimite o alcance de NÃO e negue a estrutura externa.",
    "examTip": "Identifique o quantificador externo, aplique a negação ao predicado composto e confira um contraexemplo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-05-005-04",
    "moduleId": "RAC-05",
    "subtopicId": "RAC-05-005",
    "topic": "Problemas com afirmações e negações em provas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "A frase “Todos os contratos foram assinados OU arquivados” foi considerada falsa. Qual informação decorre logicamente?",
    "options": [
      "Todos os contratos não foram assinados nem arquivados.",
      "Existe contrato que não foi assinado e não foi arquivado.",
      "Existe contrato assinado e arquivado.",
      "Nenhum contrato foi arquivado."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A negação existencial não permite afirmar o mesmo sobre todos os contratos.",
      "Correta: A negação de ∀x(A(x)∨R(x)) é ∃x(¬A(x)∧¬R(x)); um único contrato sem as duas condições refuta a frase.",
      "Incorreta: Um contrato com ambos os atributos confirma a frase original para esse item, sem refutar o universal.",
      "Incorreta: A ausência universal de arquivamento não é consequência da falsidade da frase original."
    ],
    "explanation": "A negação de ∀x(A(x)∨R(x)) é ∃x(¬A(x)∧¬R(x)); um único contrato sem as duas condições refuta a frase.",
    "trap": "Inferir sobre todos os contratos a partir da existência de apenas um contraexemplo.",
    "newExample": "Se “Todo relatório tem data OU número” é falso, há pelo menos um relatório sem data E sem número. É suficiente imaginar apenas esse relatório para invalidar a frase universal, mesmo que os outros relatórios estejam completos.",
    "challenge": "Negue “Todos os processos estão abertos OU concluídos”.",
    "concept": "Traduza frases para fórmulas, delimite o alcance de NÃO e negue a estrutura externa.",
    "examTip": "Identifique o quantificador externo, aplique a negação ao predicado composto e confira um contraexemplo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-001-01",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-001",
    "topic": "Premissas, conclusão e estrutura argumentativa",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um argumento dedutivo, a conclusão é a proposição que se pretende justificar a partir das premissas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Premissas fornecem razões e a conclusão é a proposição apoiada por elas, independentemente de sua posição no texto.",
      "Incorreta: A conclusão pode aparecer antes das premissas; a função inferencial é o que a identifica."
    ],
    "explanation": "Premissas fornecem razões e a conclusão é a proposição apoiada por elas, independentemente de sua posição no texto.",
    "trap": "Supor que a conclusão deva sempre aparecer na última frase.",
    "newExample": "“Se o prazo terminou, o protocolo foi fechado. O prazo terminou. Logo, o protocolo foi fechado.” A primeira e a segunda frases são premissas; a terceira é conclusão. Abstraindo, obtemos p→q; p; ∴q.",
    "challenge": "Identifique a conclusão em: “Todo parecer aprovado foi revisado; este parecer foi aprovado; portanto foi revisado”.",
    "concept": "Argumento: conjunto de premissas apresentadas para justificar uma conclusão.",
    "examTip": "Sublinhe “portanto” e “pois”, mas confirme o papel lógico de cada sentença na inferência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-001-02",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-001",
    "topic": "Premissas, conclusão e estrutura argumentativa",
    "type": "classica",
    "difficulty": "media",
    "stem": "Considere: “Se há autorização, então há registro. Há autorização. Portanto, há registro”. Qual é a conclusão?",
    "options": [
      "Se há autorização, então há registro.",
      "Há autorização.",
      "Há registro.",
      "Há autorização e há registro são a mesma premissa."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Essa é a premissa condicional, não a conclusão deduzida.",
      "Incorreta: Essa é a segunda premissa factual do argumento.",
      "Correta: A expressão “portanto” indica que “há registro” está sendo inferida das premissas p→q e p.",
      "Incorreta: As duas frases têm papéis diferentes e a conclusão é apenas q."
    ],
    "explanation": "A expressão “portanto” indica que “há registro” está sendo inferida das premissas p→q e p.",
    "trap": "Confundir indicador de conclusão com uma nova premissa do argumento.",
    "newExample": "“Se o prazo terminou, o protocolo foi fechado. O prazo terminou. Logo, o protocolo foi fechado.” A primeira e a segunda frases são premissas; a terceira é conclusão. Abstraindo, obtemos p→q; p; ∴q.",
    "challenge": "Identifique a conclusão em: “Todo parecer aprovado foi revisado; este parecer foi aprovado; portanto foi revisado”.",
    "concept": "Argumento: conjunto de premissas apresentadas para justificar uma conclusão.",
    "examTip": "Sublinhe “portanto” e “pois”, mas confirme o papel lógico de cada sentença na inferência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-001-03",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-001",
    "topic": "Premissas, conclusão e estrutura argumentativa",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os elementos do argumento: 1. “Se p, então q”; 2. “p”; 3. “Logo, q”. A) premissa simples; B) conclusão; C) premissa condicional.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-C, 2-A, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A primeira é uma condicional, não a premissa simples p.",
      "Correta: A primeira frase é premissa condicional (C); a segunda premissa simples (A); a terceira conclusão (B).",
      "Incorreta: A frase introduzida por “logo” é conclusão e não premissa simples.",
      "Incorreta: A expressão “se p, então q” é premissa, não a conclusão."
    ],
    "explanation": "A primeira frase é premissa condicional (C); a segunda premissa simples (A); a terceira conclusão (B).",
    "trap": "Classificar uma frase pelo conteúdo em vez do papel que exerce no argumento.",
    "newExample": "“Se o prazo terminou, o protocolo foi fechado. O prazo terminou. Logo, o protocolo foi fechado.” A primeira e a segunda frases são premissas; a terceira é conclusão. Abstraindo, obtemos p→q; p; ∴q.",
    "challenge": "Identifique a conclusão em: “Todo parecer aprovado foi revisado; este parecer foi aprovado; portanto foi revisado”.",
    "concept": "Argumento: conjunto de premissas apresentadas para justificar uma conclusão.",
    "examTip": "Sublinhe “portanto” e “pois”, mas confirme o papel lógico de cada sentença na inferência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-001-04",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-001",
    "topic": "Premissas, conclusão e estrutura argumentativa",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um parecer argumenta: “O pedido deve ser deferido, pois a documentação está completa e a norma determina o deferimento nesse caso”. Como se organiza a frase?",
    "options": [
      "As premissas são “documentação completa” e “norma determina o deferimento”; a conclusão é “pedido deve ser deferido”.",
      "A conclusão é que a documentação está completa.",
      "Não existe conclusão porque o texto utiliza “pois” e não “logo”.",
      "As três afirmações são conclusões independentes."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A locução “pois” introduz as razões apresentadas para sustentar a tese inicial “deve ser deferido”.",
      "Incorreta: A documentação completa é apresentada como premissa factual, não como o que se pretende demonstrar.",
      "Incorreta: O indicador “pois” pode introduzir razões mesmo quando a conclusão aparece no começo.",
      "Incorreta: O texto possui uma tese apoiada por duas razões, não três conclusões."
    ],
    "explanation": "A locução “pois” introduz as razões apresentadas para sustentar a tese inicial “deve ser deferido”.",
    "trap": "Buscar a conclusão apenas no final ou exclusivamente depois da palavra “logo”.",
    "newExample": "“Se o prazo terminou, o protocolo foi fechado. O prazo terminou. Logo, o protocolo foi fechado.” A primeira e a segunda frases são premissas; a terceira é conclusão. Abstraindo, obtemos p→q; p; ∴q.",
    "challenge": "Identifique a conclusão em: “Todo parecer aprovado foi revisado; este parecer foi aprovado; portanto foi revisado”.",
    "concept": "Argumento: conjunto de premissas apresentadas para justificar uma conclusão.",
    "examTip": "Sublinhe “portanto” e “pois”, mas confirme o papel lógico de cada sentença na inferência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-002-01",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-002",
    "topic": "Validade versus verdade factual",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um argumento dedutivamente válido necessariamente tem premissas verdadeiras na realidade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Um argumento pode possuir forma válida e premissas falsas, sem perder sua validade dedutiva.",
      "Correta: Validade depende da impossibilidade de premissas simultaneamente verdadeiras e conclusão falsa, não da veracidade factual das premissas."
    ],
    "explanation": "Validade depende da impossibilidade de premissas simultaneamente verdadeiras e conclusão falsa, não da veracidade factual das premissas.",
    "trap": "Confundir validade formal com solidez ou verdade das premissas.",
    "newExample": "Premissas: “Todo X é Y” e “a pertence a X”. Conclusão: “a pertence a Y”. A forma é válida para qualquer interpretação de X e Y: se as duas premissas forem verdadeiras, a conclusão necessariamente o será.",
    "challenge": "Se um argumento válido tem todas as premissas verdadeiras, a conclusão pode ser falsa?",
    "concept": "Validade é preservação necessária de verdade: premissas verdadeiras implicam conclusão verdadeira.",
    "examTip": "Validade pergunta “poderiam as premissas ser V e a conclusão F?”; factualidade pergunta o que ocorre no mundo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-002-02",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-002",
    "topic": "Validade versus verdade factual",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: argumento __ não admite premissas todas verdadeiras e conclusão falsa; argumento __ é válido e tem premissas verdadeiras.",
    "options": [
      "sólido; inválido",
      "válido; sólido",
      "verdadeiro; válido",
      "inválido; sólido"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Sólido é o caso mais específico, mas o segundo termo não pode ser inválido.",
      "Correta: Validade é propriedade da inferência; solidez acrescenta premissas verdadeiras, garantindo conclusão verdadeira.",
      "Incorreta: “Verdadeiro” classifica proposições isoladas, não a estrutura dedutiva em vez de “válido”.",
      "Incorreta: Um argumento inválido admite contraexemplo, ao contrário do que descreve a primeira lacuna."
    ],
    "explanation": "Validade é propriedade da inferência; solidez acrescenta premissas verdadeiras, garantindo conclusão verdadeira.",
    "trap": "Usar “verdadeiro” para classificar a forma de um argumento em vez de “válido”.",
    "newExample": "Premissas: “Todo X é Y” e “a pertence a X”. Conclusão: “a pertence a Y”. A forma é válida para qualquer interpretação de X e Y: se as duas premissas forem verdadeiras, a conclusão necessariamente o será.",
    "challenge": "Se um argumento válido tem todas as premissas verdadeiras, a conclusão pode ser falsa?",
    "concept": "Validade é preservação necessária de verdade: premissas verdadeiras implicam conclusão verdadeira.",
    "examTip": "Validade pergunta “poderiam as premissas ser V e a conclusão F?”; factualidade pergunta o que ocorre no mundo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-002-03",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-002",
    "topic": "Validade versus verdade factual",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. Um argumento válido pode possuir premissa falsa. II. Um argumento inválido pode ter conclusão verdadeira. III. Um argumento sólido pode ter conclusão falsa. Quais afirmativas são corretas?",
    "options": [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é possível: uma conclusão verdadeira não transforma a inferência inválida em válida.",
      "Correta: I e II são possíveis; III é impossível, pois solidez exige premissas verdadeiras e forma válida.",
      "Incorreta: III é falsa, pois argumento sólido conduz necessariamente a conclusão verdadeira.",
      "Incorreta: III é falsa pela definição de solidez, mesmo que I e II sejam possíveis."
    ],
    "explanation": "I e II são possíveis; III é impossível, pois solidez exige premissas verdadeiras e forma válida.",
    "trap": "Achar que a conclusão verdadeira por coincidência demonstra validade.",
    "newExample": "Premissas: “Todo X é Y” e “a pertence a X”. Conclusão: “a pertence a Y”. A forma é válida para qualquer interpretação de X e Y: se as duas premissas forem verdadeiras, a conclusão necessariamente o será.",
    "challenge": "Se um argumento válido tem todas as premissas verdadeiras, a conclusão pode ser falsa?",
    "concept": "Validade é preservação necessária de verdade: premissas verdadeiras implicam conclusão verdadeira.",
    "examTip": "Validade pergunta “poderiam as premissas ser V e a conclusão F?”; factualidade pergunta o que ocorre no mundo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-002-04",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-002",
    "topic": "Validade versus verdade factual",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Avalie: “Todos os gatos são aves. Todo animal dessa sala é gato. Logo, todo animal dessa sala é ave”. O argumento é:",
    "options": [
      "Inválido porque a primeira premissa é falsa.",
      "Válido na forma, mas não sólido se a primeira premissa for falsa.",
      "Sólido porque a conclusão decorre da primeira premissa.",
      "Inválido porque uma conclusão universal nunca é permitida."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A falsidade factual de uma premissa não torna a forma inválida.",
      "Correta: A forma silogística A⊆B e C⊆A implica C⊆B é válida, mas a premissa “gatos são aves” não é verdadeira no mundo real.",
      "Incorreta: Solidez exige premissas factualmente verdadeiras, e a primeira não é.",
      "Incorreta: Conclusões universais podem ser deduzidas validamente de premissas universais adequadas."
    ],
    "explanation": "A forma silogística A⊆B e C⊆A implica C⊆B é válida, mas a premissa “gatos são aves” não é verdadeira no mundo real.",
    "trap": "Confundir validade dedutiva com verdade factual de uma premissa fantasiosa.",
    "newExample": "Premissas: “Todo X é Y” e “a pertence a X”. Conclusão: “a pertence a Y”. A forma é válida para qualquer interpretação de X e Y: se as duas premissas forem verdadeiras, a conclusão necessariamente o será.",
    "challenge": "Se um argumento válido tem todas as premissas verdadeiras, a conclusão pode ser falsa?",
    "concept": "Validade é preservação necessária de verdade: premissas verdadeiras implicam conclusão verdadeira.",
    "examTip": "Validade pergunta “poderiam as premissas ser V e a conclusão F?”; factualidade pergunta o que ocorre no mundo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-003-01",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-003",
    "topic": "Modus ponens e modus tollens",
    "type": "ce",
    "difficulty": "media",
    "stem": "Das premissas p→q e ¬q, a conclusão ¬p é válida pela regra modus tollens.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Se q é falsa, p não pode ser verdadeira sem violar p→q; portanto ¬p segue necessariamente das duas premissas.",
      "Incorreta: A contrapositiva ¬q→¬p permite obter ¬p a partir de ¬q."
    ],
    "explanation": "Se q é falsa, p não pode ser verdadeira sem violar p→q; portanto ¬p segue necessariamente das duas premissas.",
    "trap": "Confundir o modus tollens com a falácia de negar o antecedente.",
    "newExample": "Se p significa “sistema acessado” e q “login registrado”, de p→q e p concluímos q por modus ponens. De p→q e ¬q concluímos ¬p por modus tollens: sem registro não houve acesso que satisfizesse a regra.",
    "challenge": "De p→q e ¬q, qual conclusão é válida e como ela se chama?",
    "concept": "Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ¬q ⊢ ¬p.",
    "examTip": "Antecedente afirmado permite concluir consequente; consequente negado permite negar antecedente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-003-02",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-003",
    "topic": "Modus ponens e modus tollens",
    "type": "classica",
    "difficulty": "media",
    "stem": "Quais premissas sustentam a conclusão q por modus ponens?",
    "options": [
      "p→q e ¬p",
      "p→q e p",
      "p→q e ¬q",
      "q→p e p"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Negar o antecedente não garante que q seja falsa nem verdadeira.",
      "Correta: Modus ponens usa a condicional e a afirmação do antecedente: p→q e p implicam q.",
      "Incorreta: Essas premissas levam a ¬p por modus tollens, e não a q.",
      "Incorreta: q→p com p é a afirmação do consequente, que não autoriza concluir q."
    ],
    "explanation": "Modus ponens usa a condicional e a afirmação do antecedente: p→q e p implicam q.",
    "trap": "Aplicar uma condicional em sentido inverso, confundindo sua recíproca com a original.",
    "newExample": "Se p significa “sistema acessado” e q “login registrado”, de p→q e p concluímos q por modus ponens. De p→q e ¬q concluímos ¬p por modus tollens: sem registro não houve acesso que satisfizesse a regra.",
    "challenge": "De p→q e ¬q, qual conclusão é válida e como ela se chama?",
    "concept": "Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ¬q ⊢ ¬p.",
    "examTip": "Antecedente afirmado permite concluir consequente; consequente negado permite negar antecedente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-003-03",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-003",
    "topic": "Modus ponens e modus tollens",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. p→q; p; logo q é válido. II. p→q; ¬q; logo ¬p é válido. III. p→q; q; logo p é válido. Qual sequência?",
    "options": [
      "V, V, V",
      "V, F, F",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III é inválido, porque q pode ocorrer com p falsa.",
      "Incorreta: II é válido: a negação de q impede a ocorrência de p.",
      "Correta: I é modus ponens e II é modus tollens; III é a falácia da afirmação do consequente, refutada com p=F,q=V.",
      "Incorreta: I é válido porque afirmar o antecedente de implicação permite afirmar o consequente."
    ],
    "explanation": "I é modus ponens e II é modus tollens; III é a falácia da afirmação do consequente, refutada com p=F,q=V.",
    "trap": "Tratar a conclusão p a partir de q como se a seta fosse bicondicional.",
    "newExample": "Se p significa “sistema acessado” e q “login registrado”, de p→q e p concluímos q por modus ponens. De p→q e ¬q concluímos ¬p por modus tollens: sem registro não houve acesso que satisfizesse a regra.",
    "challenge": "De p→q e ¬q, qual conclusão é válida e como ela se chama?",
    "concept": "Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ¬q ⊢ ¬p.",
    "examTip": "Antecedente afirmado permite concluir consequente; consequente negado permite negar antecedente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-003-04",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-003",
    "topic": "Modus ponens e modus tollens",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Regra: “Se o sistema foi acessado, o login ficou registrado”. O login não ficou registrado. Qual conclusão é logicamente necessária?",
    "options": [
      "O sistema foi acessado, mas o registro falhou.",
      "O sistema não foi acessado.",
      "Houve outro tipo de registro de login.",
      "Nada se conclui sobre o acesso, embora a regra seja verdadeira."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Isso contradiz a regra dada como premissa, pois haveria p=V,q=F.",
      "Correta: Com p→q e ¬q, aplica-se modus tollens para obter ¬p; acesso verdadeiro contradiria a condicional admitida.",
      "Incorreta: Nenhuma premissa trata de outro tipo de registro; não há tal inferência.",
      "Incorreta: As premissas permitem uma conclusão necessária por modus tollens."
    ],
    "explanation": "Com p→q e ¬q, aplica-se modus tollens para obter ¬p; acesso verdadeiro contradiria a condicional admitida.",
    "trap": "Ignorar que uma implicação assumida verdadeira elimina o caso p verdadeiro e q falso.",
    "newExample": "Se p significa “sistema acessado” e q “login registrado”, de p→q e p concluímos q por modus ponens. De p→q e ¬q concluímos ¬p por modus tollens: sem registro não houve acesso que satisfizesse a regra.",
    "challenge": "De p→q e ¬q, qual conclusão é válida e como ela se chama?",
    "concept": "Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ¬q ⊢ ¬p.",
    "examTip": "Antecedente afirmado permite concluir consequente; consequente negado permite negar antecedente.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-004-01",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-004",
    "topic": "Falácias de afirmação do consequente e negação do antecedente",
    "type": "ce",
    "difficulty": "media",
    "stem": "A inferência p→q; ¬p; portanto ¬q é sempre válida pela negação do antecedente.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O par p falso e q verdadeiro é contraexemplo da inferência proposta.",
      "Correta: Negar o antecedente é uma falácia; a combinação p=F,q=V torna verdadeiras as premissas e falsa a conclusão ¬q."
    ],
    "explanation": "Negar o antecedente é uma falácia; a combinação p=F,q=V torna verdadeiras as premissas e falsa a conclusão ¬q.",
    "trap": "Confundir modus tollens, que nega q, com a negação de p.",
    "newExample": "Escolha p=F e q=V. A premissa p→q é V. Na afirmação do consequente, q é V mas a conclusão p é F. Na negação do antecedente, ¬p é V mas a conclusão ¬q é F. Um único par refuta as duas formas.",
    "challenge": "Qual par p,q refuta as duas falácias usuais relacionadas a p→q?",
    "concept": "Afirmação do consequente: p→q, q ⊬ p. Negação do antecedente: p→q, ¬p ⊬ ¬q.",
    "examTip": "Para refutar uma inferência, mantenha as premissas verdadeiras e faça a conclusão falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-004-02",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-004",
    "topic": "Falácias de afirmação do consequente e negação do antecedente",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: 1. p→q; q; logo p. 2. p→q; ¬p; logo ¬q. 3. p→q; ¬q; logo ¬p. A) modus tollens; B) afirmação do consequente; C) negação do antecedente.",
    "options": [
      "1-A, 2-C, 3-B",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O primeiro argumento não é modus tollens, pois afirma q em vez de negá-lo.",
      "Correta: A primeira afirma q indevidamente para concluir p (B); a segunda nega p (C); a terceira usa modus tollens (A).",
      "Incorreta: A afirmação do consequente aparece no primeiro, não no segundo argumento.",
      "Incorreta: O terceiro nega q e conclui ¬p; portanto é tollens, não negação do antecedente."
    ],
    "explanation": "A primeira afirma q indevidamente para concluir p (B); a segunda nega p (C); a terceira usa modus tollens (A).",
    "trap": "Classificar todos os usos de condicionais como regras dedutivas válidas.",
    "newExample": "Escolha p=F e q=V. A premissa p→q é V. Na afirmação do consequente, q é V mas a conclusão p é F. Na negação do antecedente, ¬p é V mas a conclusão ¬q é F. Um único par refuta as duas formas.",
    "challenge": "Qual par p,q refuta as duas falácias usuais relacionadas a p→q?",
    "concept": "Afirmação do consequente: p→q, q ⊬ p. Negação do antecedente: p→q, ¬p ⊬ ¬q.",
    "examTip": "Para refutar uma inferência, mantenha as premissas verdadeiras e faça a conclusão falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-004-03",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-004",
    "topic": "Falácias de afirmação do consequente e negação do antecedente",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. p→q e q permitem deduzir p. II. p→q e ¬p permitem deduzir ¬q. III. p→q e p permitem deduzir q. Quais inferências são válidas?",
    "options": [
      "Somente I",
      "Somente II",
      "Somente III",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I falha com p=F,q=V, mesmo que p→q e q sejam verdadeiras.",
      "Incorreta: II falha com p=F,q=V, quando ¬q é falsa.",
      "Correta: I e II são as duas falácias condicionais; III é modus ponens e preserva verdade em todas as atribuições.",
      "Incorreta: I e II são inválidas; apenas a terceira corresponde a modus ponens."
    ],
    "explanation": "I e II são as duas falácias condicionais; III é modus ponens e preserva verdade em todas as atribuições.",
    "trap": "Confundir uma condição necessária com a suficiência do consequente.",
    "newExample": "Escolha p=F e q=V. A premissa p→q é V. Na afirmação do consequente, q é V mas a conclusão p é F. Na negação do antecedente, ¬p é V mas a conclusão ¬q é F. Um único par refuta as duas formas.",
    "challenge": "Qual par p,q refuta as duas falácias usuais relacionadas a p→q?",
    "concept": "Afirmação do consequente: p→q, q ⊬ p. Negação do antecedente: p→q, ¬p ⊬ ¬q.",
    "examTip": "Para refutar uma inferência, mantenha as premissas verdadeiras e faça a conclusão falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-004-04",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-004",
    "topic": "Falácias de afirmação do consequente e negação do antecedente",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "“Se o pedido foi deferido, houve parecer favorável. Houve parecer favorável; logo o pedido foi deferido.” Qual diagnóstico correto?",
    "options": [
      "É modus ponens, pois parecer favorável é o antecedente.",
      "É modus tollens, pois a conclusão confirma o antecedente.",
      "É inválido por afirmação do consequente: parecer favorável pode existir sem deferimento.",
      "É válido porque toda condicional permite inverter os termos."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O antecedente é o deferimento; a frase adicional afirma o consequente q.",
      "Incorreta: Modus tollens exige ¬q e conclui ¬p, o que não ocorre aqui.",
      "Correta: A forma p→q; q; logo p é inválida; com p=F e q=V, ambas as premissas permanecem verdadeiras e a conclusão é falsa.",
      "Incorreta: A recíproca q→p não decorre automaticamente de p→q."
    ],
    "explanation": "A forma p→q; q; logo p é inválida; com p=F e q=V, ambas as premissas permanecem verdadeiras e a conclusão é falsa.",
    "trap": "Tomar parecer favorável como condição suficiente do deferimento sem que a regra o assegure.",
    "newExample": "Escolha p=F e q=V. A premissa p→q é V. Na afirmação do consequente, q é V mas a conclusão p é F. Na negação do antecedente, ¬p é V mas a conclusão ¬q é F. Um único par refuta as duas formas.",
    "challenge": "Qual par p,q refuta as duas falácias usuais relacionadas a p→q?",
    "concept": "Afirmação do consequente: p→q, q ⊬ p. Negação do antecedente: p→q, ¬p ⊬ ¬q.",
    "examTip": "Para refutar uma inferência, mantenha as premissas verdadeiras e faça a conclusão falsa.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-005-01",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-005",
    "topic": "Testes de validade por contraexemplo",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para mostrar que um argumento dedutivo é inválido, basta encontrar um cenário em que as premissas sejam todas falsas e a conclusão verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A validade só é refutada quando todas as premissas são V e a conclusão é F na mesma atribuição.",
      "Correta: O contraexemplo de invalidade exige premissas todas verdadeiras e conclusão falsa; premissas falsas e conclusão verdadeira não refutam validade."
    ],
    "explanation": "O contraexemplo de invalidade exige premissas todas verdadeiras e conclusão falsa; premissas falsas e conclusão verdadeira não refutam validade.",
    "trap": "Aceitar um caso com premissas falsas como se demonstrasse invalidade.",
    "newExample": "Argumento: p∨q; ¬p; logo q. Se ¬p=V, então p=F; para p∨q=V é preciso q=V. Não existe linha com premissas V e conclusão q=F, portanto a forma é válida. Já p→q; q; logo p falha com p=F,q=V.",
    "challenge": "Teste p∨q e ¬p, concluindo q: essa inferência é válida?",
    "concept": "Contraexemplo de validade = premissas todas V e conclusão F na mesma atribuição.",
    "examTip": "Busque V em todas as premissas e F na conclusão; se não conseguir, explique por que é impossível.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-005-02",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-005",
    "topic": "Testes de validade por contraexemplo",
    "type": "classica",
    "difficulty": "media",
    "stem": "Qual par de valores refuta a inferência p→q; q; logo p?",
    "options": [
      "p=V, q=V",
      "p=V, q=F",
      "p=F, q=V",
      "p=F, q=F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Nesse caso as premissas e a conclusão são V; não há contraexemplo.",
      "Incorreta: Com p=V,q=F, a condicional é F e as premissas não são todas verdadeiras.",
      "Correta: Com p=F,q=V, a condicional é V e a premissa q é V, mas a conclusão p é F; isso demonstra invalidade.",
      "Incorreta: Com q=F, a premissa q não é verdadeira e não refuta a validade."
    ],
    "explanation": "Com p=F,q=V, a condicional é V e a premissa q é V, mas a conclusão p é F; isso demonstra invalidade.",
    "trap": "Escolher uma linha em que a conclusão é falsa, mas também há alguma premissa falsa.",
    "newExample": "Argumento: p∨q; ¬p; logo q. Se ¬p=V, então p=F; para p∨q=V é preciso q=V. Não existe linha com premissas V e conclusão q=F, portanto a forma é válida. Já p→q; q; logo p falha com p=F,q=V.",
    "challenge": "Teste p∨q e ¬p, concluindo q: essa inferência é válida?",
    "concept": "Contraexemplo de validade = premissas todas V e conclusão F na mesma atribuição.",
    "examTip": "Busque V em todas as premissas e F na conclusão; se não conseguir, explique por que é impossível.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-005-03",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-005",
    "topic": "Testes de validade por contraexemplo",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Julgue: I. Um contraexemplo à validade tem premissas V e conclusão F. II. p∨q; ¬p; logo q é inválido. III. p→q; q; logo p é inválido. Qual sequência?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, F, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I é a definição do contraexemplo. II é falsa, pois com ¬p e p∨q verdadeiros, q deve ser V. III é verdadeira pelo par p=F,q=V.",
      "Incorreta: II é falsa porque não existe linha com as duas premissas V e q=F.",
      "Incorreta: I é verdadeira: exige todas as premissas simultaneamente V.",
      "Incorreta: III é verdadeira: p=F,q=V mantém as premissas V e torna p falsa."
    ],
    "explanation": "I é a definição do contraexemplo. II é falsa, pois com ¬p e p∨q verdadeiros, q deve ser V. III é verdadeira pelo par p=F,q=V.",
    "trap": "Confundir a existência de uma premissa disjuntiva com liberdade irrestrita para q.",
    "newExample": "Argumento: p∨q; ¬p; logo q. Se ¬p=V, então p=F; para p∨q=V é preciso q=V. Não existe linha com premissas V e conclusão q=F, portanto a forma é válida. Já p→q; q; logo p falha com p=F,q=V.",
    "challenge": "Teste p∨q e ¬p, concluindo q: essa inferência é válida?",
    "concept": "Contraexemplo de validade = premissas todas V e conclusão F na mesma atribuição.",
    "examTip": "Busque V em todas as premissas e F na conclusão; se não conseguir, explique por que é impossível.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-06-005-04",
    "moduleId": "RAC-06",
    "subtopicId": "RAC-06-005",
    "topic": "Testes de validade por contraexemplo",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma prova apresenta: “p ou q”; “não p”; logo “q”. Qual veredito segue da busca de contraexemplo?",
    "options": [
      "Inválido com p=F e q=F, pois as premissas continuam V.",
      "Inválido com p=V e q=F, pois todas as premissas são V.",
      "Válido: não existe atribuição com ambas as premissas V e q falsa.",
      "Válido apenas se p e q forem ambas verdadeiras."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Com p=F,q=F, a disjunção p∨q é F; a primeira premissa não é V.",
      "Incorreta: Com p=V,q=F, a segunda premissa ¬p é F; não há premissas todas V.",
      "Correta: A premissa ¬p obriga p=F; para p∨q continuar V, então q precisa ser V. Logo não há contraexemplo com conclusão falsa.",
      "Incorreta: O argumento é válido precisamente com p falsa e q verdadeira, não com ambas verdadeiras."
    ],
    "explanation": "A premissa ¬p obriga p=F; para p∨q continuar V, então q precisa ser V. Logo não há contraexemplo com conclusão falsa.",
    "trap": "Não exigir que todas as premissas sejam V na mesma linha ao testar validade.",
    "newExample": "Argumento: p∨q; ¬p; logo q. Se ¬p=V, então p=F; para p∨q=V é preciso q=V. Não existe linha com premissas V e conclusão q=F, portanto a forma é válida. Já p→q; q; logo p falha com p=F,q=V.",
    "challenge": "Teste p∨q e ¬p, concluindo q: essa inferência é válida?",
    "concept": "Contraexemplo de validade = premissas todas V e conclusão F na mesma atribuição.",
    "examTip": "Busque V em todas as premissas e F na conclusão; se não conseguir, explique por que é impossível.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-001-01",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-001",
    "topic": "Elementos, conjuntos e subconjuntos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para A={2,4,6}, a afirmação {4}⊆A é verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O conjunto unitário {4} é subconjunto de A porque seu único elemento, 4, pertence a A.",
      "Incorreta: Incluir um conjunto unitário não exige que ele seja listado como elemento; basta seu conteúdo estar em A."
    ],
    "explanation": "O conjunto unitário {4} é subconjunto de A porque seu único elemento, 4, pertence a A.",
    "trap": "Confundir subconjunto com pertencimento do conjunto unitário.",
    "newExample": "Considere A={2,4,6} e B={2,4,6,8}. Temos 4∈A, A⊆B, {4}⊆A e ∅⊆A. Já B⊆A é falso porque 8∈B e 8∉A. E {4}∈A é falso: A contém o número 4, não o conjunto unitário {4}.",
    "challenge": "Em A={1,{2}}, qual afirmação sobre 2 e {2} é correta?",
    "concept": "A⊆B significa que cada elemento de A também pertence a B; A∈B significa que A é um elemento de B.",
    "examTip": "Antes de decidir, olhe o objeto à esquerda: é elemento simples ou conjunto delimitado por chaves?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-001-02",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-001",
    "topic": "Elementos, conjuntos e subconjuntos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Considere A={1,{2},3}. Qual afirmação é correta?",
    "options": [
      "2∈A",
      "{2}∈A",
      "{2,3}⊆A",
      "{1,2}⊆A"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O número 2 não é um elemento de A; o que aparece é o conjunto {2}.",
      "Correta: O conjunto {2} foi listado como elemento de A, diferentemente do número 2, que não foi listado.",
      "Incorreta: O número 2 não integra A, logo {2,3} não é subconjunto dele.",
      "Incorreta: O número 2 não integra A, logo {1,2} não é subconjunto."
    ],
    "explanation": "O conjunto {2} foi listado como elemento de A, diferentemente do número 2, que não foi listado.",
    "trap": "Ignorar o efeito das chaves ao listar elementos.",
    "newExample": "Considere A={2,4,6} e B={2,4,6,8}. Temos 4∈A, A⊆B, {4}⊆A e ∅⊆A. Já B⊆A é falso porque 8∈B e 8∉A. E {4}∈A é falso: A contém o número 4, não o conjunto unitário {4}.",
    "challenge": "Em A={1,{2}}, qual afirmação sobre 2 e {2} é correta?",
    "concept": "A⊆B significa que cada elemento de A também pertence a B; A∈B significa que A é um elemento de B.",
    "examTip": "Antes de decidir, olhe o objeto à esquerda: é elemento simples ou conjunto delimitado por chaves?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-001-03",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-001",
    "topic": "Elementos, conjuntos e subconjuntos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Se B={a,b}, julgue: I. ∅⊆B. II. B⊆B. III. {a}∈B. Quais são verdadeiras?",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O próprio B também é subconjunto de B, portanto a II deve ser incluída.",
      "Correta: O conjunto vazio é subconjunto de qualquer conjunto, e todo conjunto contém a si mesmo; {a} não é elemento listado em B.",
      "Incorreta: A III é falsa: a letra a pertence, mas o conjunto {a} não foi listado como elemento.",
      "Incorreta: A III é falsa porque B tem a e b, não o conjunto unitário {a}."
    ],
    "explanation": "O conjunto vazio é subconjunto de qualquer conjunto, e todo conjunto contém a si mesmo; {a} não é elemento listado em B.",
    "trap": "Substituir indevidamente a∈B por {a}∈B.",
    "newExample": "Considere A={2,4,6} e B={2,4,6,8}. Temos 4∈A, A⊆B, {4}⊆A e ∅⊆A. Já B⊆A é falso porque 8∈B e 8∉A. E {4}∈A é falso: A contém o número 4, não o conjunto unitário {4}.",
    "challenge": "Em A={1,{2}}, qual afirmação sobre 2 e {2} é correta?",
    "concept": "A⊆B significa que cada elemento de A também pertence a B; A∈B significa que A é um elemento de B.",
    "examTip": "Antes de decidir, olhe o objeto à esquerda: é elemento simples ou conjunto delimitado por chaves?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-001-04",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-001",
    "topic": "Elementos, conjuntos e subconjuntos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "No inventário, A={notebook,impressora} e B={notebook,impressora,scanner}. Qual conclusão decorre das listas?",
    "options": [
      "A∈B, pois as listas têm itens comuns.",
      "B⊆A, pois scanner pertence a B.",
      "A⊆B, mas B não é subconjunto de A.",
      "A=B, porque ambos possuem notebook."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A é um conjunto de equipamentos, não foi listado como elemento de B.",
      "Incorreta: Scanner é contraexemplo à alegação de B⊆A.",
      "Correta: Todos os dois elementos de A pertencem a B, mas scanner pertence a B e não pertence a A.",
      "Incorreta: Ter elementos em comum não torna dois conjuntos iguais."
    ],
    "explanation": "Todos os dois elementos de A pertencem a B, mas scanner pertence a B e não pertence a A.",
    "trap": "Confundir compartilhar elementos com igualdade ou inclusão.",
    "newExample": "Considere A={2,4,6} e B={2,4,6,8}. Temos 4∈A, A⊆B, {4}⊆A e ∅⊆A. Já B⊆A é falso porque 8∈B e 8∉A. E {4}∈A é falso: A contém o número 4, não o conjunto unitário {4}.",
    "challenge": "Em A={1,{2}}, qual afirmação sobre 2 e {2} é correta?",
    "concept": "A⊆B significa que cada elemento de A também pertence a B; A∈B significa que A é um elemento de B.",
    "examTip": "Antes de decidir, olhe o objeto à esquerda: é elemento simples ou conjunto delimitado por chaves?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-002-01",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-002",
    "topic": "União, interseção e diferença",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para A={1,2,3} e B={3,4}, a interseção A∩B é {1,2,3,4}.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Os quatro elementos aparecem na união, mas apenas o elemento 3 aparece nos dois conjuntos.",
      "Correta: A interseção reúne somente os elementos comuns, ou seja, A∩B={3}; {1,2,3,4} é a união."
    ],
    "explanation": "A interseção reúne somente os elementos comuns, ou seja, A∩B={3}; {1,2,3,4} é a união.",
    "trap": "Trocar interseção por união.",
    "newExample": "A={1,2,3,5}, B={3,4,5,6}. Então A∩B={3,5}; A∪B={1,2,3,4,5,6}; A−B={1,2}; B−A={4,6}. A união tem seis, e não oito elementos, pois os comuns não são duplicados.",
    "challenge": "Se A={a,b,c} e B={b,d}, determine A−B e A∩B.",
    "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
    "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-002-02",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-002",
    "topic": "União, interseção e diferença",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Para A={1,2,4}, B={2,3,4}, complete: A∩B=__ e A−B=__.",
    "options": [
      "{1,2,3,4}; {3}",
      "{2,4}; {1}",
      "{1,3}; {2,4}",
      "{2,4}; {3}"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Essa primeira parte é união, não interseção; a diferença também está invertida.",
      "Correta: 2 e 4 pertencem simultaneamente a A e B; o número 1 pertence a A, mas não a B.",
      "Incorreta: 1 e 3 não são comuns aos dois conjuntos.",
      "Incorreta: O 3 pertence apenas a B, não à diferença A−B."
    ],
    "explanation": "2 e 4 pertencem simultaneamente a A e B; o número 1 pertence a A, mas não a B.",
    "trap": "Inverter A−B com B−A.",
    "newExample": "A={1,2,3,5}, B={3,4,5,6}. Então A∩B={3,5}; A∪B={1,2,3,4,5,6}; A−B={1,2}; B−A={4,6}. A união tem seis, e não oito elementos, pois os comuns não são duplicados.",
    "challenge": "Se A={a,b,c} e B={b,d}, determine A−B e A∩B.",
    "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
    "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-002-03",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-002",
    "topic": "União, interseção e diferença",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Para A={a,b,c} e B={b,c,d}, analise: I. A∩B={b,c}. II. A−B={a}. III. B−A={a}. Indique a sequência V/F.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A interseção é {b,c}; a diferença A−B é {a}; mas B−A é {d}, de modo que a III é falsa.",
      "Incorreta: A segunda afirmação é verdadeira porque somente a está em A sem estar em B.",
      "Incorreta: A primeira afirmação é verdadeira: b e c são os elementos comuns.",
      "Incorreta: A terceira afirmação é falsa: a pertence apenas a A, enquanto d pertence apenas a B."
    ],
    "explanation": "A interseção é {b,c}; a diferença A−B é {a}; mas B−A é {d}, de modo que a III é falsa.",
    "trap": "Supor a diferença comutativa.",
    "newExample": "A={1,2,3,5}, B={3,4,5,6}. Então A∩B={3,5}; A∪B={1,2,3,4,5,6}; A−B={1,2}; B−A={4,6}. A união tem seis, e não oito elementos, pois os comuns não são duplicados.",
    "challenge": "Se A={a,b,c} e B={b,d}, determine A−B e A∩B.",
    "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
    "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-002-04",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-002",
    "topic": "União, interseção e diferença",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "A={1,2,3,5}, B={2,4,5}. Associe 1.A∩B 2.A∪B 3.A−B às listas A){1,3} B){1,2,3,4,5} C){2,5}.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C",
      "1-C, 2-A, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A lista A contém exclusivos de A, e não os comuns.",
      "Correta: Os comuns são {2,5}=C; a união reúne cinco elementos=B; exclusivos de A são {1,3}=A.",
      "Incorreta: B reúne a união, não a interseção.",
      "Incorreta: A lista A é a diferença A−B, enquanto B é a união."
    ],
    "explanation": "Os comuns são {2,5}=C; a união reúne cinco elementos=B; exclusivos de A são {1,3}=A.",
    "trap": "Trocar interseção, união e diferença pela ordem da lista.",
    "newExample": "A={1,2,3,5}, B={3,4,5,6}. Então A∩B={3,5}; A∪B={1,2,3,4,5,6}; A−B={1,2}; B−A={4,6}. A união tem seis, e não oito elementos, pois os comuns não são duplicados.",
    "challenge": "Se A={a,b,c} e B={b,d}, determine A−B e A∩B.",
    "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
    "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-003-01",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-003",
    "topic": "Complementar de conjuntos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se U={1,2,3,4} e A={1,3}, o complementar de A em U é {2,4}.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O complemento Aᶜ contém exatamente os elementos do universo que não pertencem a A: 2 e 4.",
      "Incorreta: Os números 2 e 4 pertencem a U, mas não pertencem a A; a afirmativa está correta."
    ],
    "explanation": "O complemento Aᶜ contém exatamente os elementos do universo que não pertencem a A: 2 e 4.",
    "trap": "Buscar complemento fora do universo informado.",
    "newExample": "Se U={1,2,3,4,5,6}, A={1,2,4} e B={2,3}, temos (A∪B)ᶜ={5,6}. Também Aᶜ={3,5,6} e Bᶜ={1,4,5,6}; a interseção Aᶜ∩Bᶜ={5,6} confirma De Morgan.",
    "challenge": "Com U={a,b,c,d} e A={a,c}, qual é Aᶜ?",
    "concept": "Se A⊆U, seu complementar Aᶜ contém os elementos de U que não pertencem a A.",
    "examTip": "A primeira informação a identificar é o universo U; negue o pertencimento somente dentro dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-003-02",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-003",
    "topic": "Complementar de conjuntos",
    "type": "classica",
    "difficulty": "media",
    "stem": "U={a,b,c,d,e}, A={a,c,e}. Qual é Aᶜ em U?",
    "options": [
      "{a,c,e}",
      "{b,d}",
      "{a,b,c,d,e}",
      "∅"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Essa lista descreve o próprio A, não seu complemento.",
      "Correta: b e d são os únicos elementos de U que não aparecem em A, compondo o complemento relativo.",
      "Incorreta: O universo completo inclui elementos de A, que não podem estar em Aᶜ.",
      "Incorreta: A não coincide com U, portanto seu complemento não está vazio."
    ],
    "explanation": "b e d são os únicos elementos de U que não aparecem em A, compondo o complemento relativo.",
    "trap": "Esquecer que complemento é universo menos A.",
    "newExample": "Se U={1,2,3,4,5,6}, A={1,2,4} e B={2,3}, temos (A∪B)ᶜ={5,6}. Também Aᶜ={3,5,6} e Bᶜ={1,4,5,6}; a interseção Aᶜ∩Bᶜ={5,6} confirma De Morgan.",
    "challenge": "Com U={a,b,c,d} e A={a,c}, qual é Aᶜ?",
    "concept": "Se A⊆U, seu complementar Aᶜ contém os elementos de U que não pertencem a A.",
    "examTip": "A primeira informação a identificar é o universo U; negue o pertencimento somente dentro dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-003-03",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-003",
    "topic": "Complementar de conjuntos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Num universo U, julgue: I. (A∪B)ᶜ=Aᶜ∩Bᶜ. II. (A∩B)ᶜ=Aᶜ∪Bᶜ. III. A∩Aᶜ=U. Quais estão corretas?",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda lei de De Morgan também é verdadeira.",
      "Correta: As duas primeiras são as leis de De Morgan; A e seu complemento são disjuntos, então A∩Aᶜ=∅.",
      "Incorreta: A primeira é verdadeira; a terceira falha porque a interseção é vazia.",
      "Incorreta: A terceira é falsa: nenhum elemento pertence simultaneamente a A e ao seu complemento."
    ],
    "explanation": "As duas primeiras são as leis de De Morgan; A e seu complemento são disjuntos, então A∩Aᶜ=∅.",
    "trap": "Trocar união pelo universo na interseção de conjunto e complemento.",
    "newExample": "Se U={1,2,3,4,5,6}, A={1,2,4} e B={2,3}, temos (A∪B)ᶜ={5,6}. Também Aᶜ={3,5,6} e Bᶜ={1,4,5,6}; a interseção Aᶜ∩Bᶜ={5,6} confirma De Morgan.",
    "challenge": "Com U={a,b,c,d} e A={a,c}, qual é Aᶜ?",
    "concept": "Se A⊆U, seu complementar Aᶜ contém os elementos de U que não pertencem a A.",
    "examTip": "A primeira informação a identificar é o universo U; negue o pertencimento somente dentro dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-003-04",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-003",
    "topic": "Complementar de conjuntos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em U={1,2,3,4,5,6,7}, A={1,2,4,6}, B={2,3,6}. Quais elementos não pertencem nem a A nem a B?",
    "options": [
      "{2,6}",
      "{1,3,4}",
      "{5,7}",
      "{3,5,7}"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 2 e 6 pertencem aos dois, não à região externa.",
      "Incorreta: 1,3 e 4 pertencem a pelo menos um dos conjuntos.",
      "Correta: A∪B={1,2,3,4,6}; o complemento da união no universo é {5,7}.",
      "Incorreta: O número 3 pertence a B, portanto não está fora da união."
    ],
    "explanation": "A∪B={1,2,3,4,6}; o complemento da união no universo é {5,7}.",
    "trap": "Confundir complemento da união com diferença de apenas um conjunto.",
    "newExample": "Se U={1,2,3,4,5,6}, A={1,2,4} e B={2,3}, temos (A∪B)ᶜ={5,6}. Também Aᶜ={3,5,6} e Bᶜ={1,4,5,6}; a interseção Aᶜ∩Bᶜ={5,6} confirma De Morgan.",
    "challenge": "Com U={a,b,c,d} e A={a,c}, qual é Aᶜ?",
    "concept": "Se A⊆U, seu complementar Aᶜ contém os elementos de U que não pertencem a A.",
    "examTip": "A primeira informação a identificar é o universo U; negue o pertencimento somente dentro dele.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-004-01",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-004",
    "topic": "Diagramas de Venn com duas e três classes",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se 9 pessoas estão em A∩B e 3 também estão em C, então exatamente 9 pertencem a A e B, mas não a C.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A contagem nove inclui a interseção tripla, que deve ser removida quando se diz exatamente A e B.",
      "Correta: Exatamente A e B, sem C, corresponde a 9−3=6 pessoas, e não às nove da interseção inclusiva."
    ],
    "explanation": "Exatamente A e B, sem C, corresponde a 9−3=6 pessoas, e não às nove da interseção inclusiva.",
    "trap": "Ignorar a região central de três conjuntos.",
    "newExample": "Numa pesquisa, |A∩B|=12 e |A∩B∩C|=5. A região somente A∩B, excluindo C, possui 12−5=7 pessoas. Se também existem 3 somente A, 4 somente B e 6 somente C, conte cada grupo apenas na região específica correspondente.",
    "challenge": "Se 14 estão em A e B, incluindo 4 que também estão em C, quantos estão em exatamente A e B?",
    "concept": "Um diagrama de Venn com três classes possui oito regiões quando se inclui a área externa aos três conjuntos.",
    "examTip": "Comece pelo centro: o valor de A∩B∩C é retirado das interseções aos pares antes de completar o desenho.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-004-02",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-004",
    "topic": "Diagramas de Venn com duas e três classes",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma turma tem 18 alunos em X, 14 em Y e 6 em ambos. Quantos frequentam somente X?",
    "options": [
      "6",
      "8",
      "12",
      "26"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Seis é a interseção, não a parte exclusiva de X.",
      "Incorreta: Oito corresponde a 14−6, isto é, somente Y.",
      "Correta: Somente X é o total de X menos aqueles também em Y: 18−6=12.",
      "Incorreta: Vinte e seis é a união, e não somente X."
    ],
    "explanation": "Somente X é o total de X menos aqueles também em Y: 18−6=12.",
    "trap": "Confundir valor da união com valor de uma região exclusiva.",
    "newExample": "Numa pesquisa, |A∩B|=12 e |A∩B∩C|=5. A região somente A∩B, excluindo C, possui 12−5=7 pessoas. Se também existem 3 somente A, 4 somente B e 6 somente C, conte cada grupo apenas na região específica correspondente.",
    "challenge": "Se 14 estão em A e B, incluindo 4 que também estão em C, quantos estão em exatamente A e B?",
    "concept": "Um diagrama de Venn com três classes possui oito regiões quando se inclui a área externa aos três conjuntos.",
    "examTip": "Comece pelo centro: o valor de A∩B∩C é retirado das interseções aos pares antes de completar o desenho.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-004-03",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-004",
    "topic": "Diagramas de Venn com duas e três classes",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma pesquisa registrou |A|=20, |B|=18, |C|=15, |A∩B|=7, |A∩C|=6, |B∩C|=5 e |A∩B∩C|=2. Julgue: I. |A∪B∪C|=37. II. Exatamente A e B =5. III. Exatamente B e C =3. Quais estão certas?",
    "options": [
      "Somente I",
      "Somente II e III",
      "I, II e III",
      "Somente I e II"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A segunda e a terceira afirmações também são verdadeiras após retirar a interseção tripla.",
      "Incorreta: A união da primeira afirmação também vale 37 pela inclusão-exclusão.",
      "Correta: A união é 20+18+15−7−6−5+2=37; exatamente A e B são 7−2=5, e exatamente B e C são 5−2=3.",
      "Incorreta: A terceira é verdadeira: 5 em B∩C, sendo 2 também em A, deixam 3 exclusivos."
    ],
    "explanation": "A união é 20+18+15−7−6−5+2=37; exatamente A e B são 7−2=5, e exatamente B e C são 5−2=3.",
    "trap": "Esquecer o + da interseção tripla na inclusão-exclusão.",
    "newExample": "Numa pesquisa, |A∩B|=12 e |A∩B∩C|=5. A região somente A∩B, excluindo C, possui 12−5=7 pessoas. Se também existem 3 somente A, 4 somente B e 6 somente C, conte cada grupo apenas na região específica correspondente.",
    "challenge": "Se 14 estão em A e B, incluindo 4 que também estão em C, quantos estão em exatamente A e B?",
    "concept": "Um diagrama de Venn com três classes possui oito regiões quando se inclui a área externa aos três conjuntos.",
    "examTip": "Comece pelo centro: o valor de A∩B∩C é retirado das interseções aos pares antes de completar o desenho.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-004-04",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-004",
    "topic": "Diagramas de Venn com duas e três classes",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em 40 candidatos, 19 fizeram curso A, 16 curso B e 13 curso C; 7 fizeram A e B, 5 A e C, 4 B e C, e 2 os três. Quantos não fizeram nenhum dos cursos?",
    "options": [
      "0",
      "4",
      "6",
      "8"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A união não cobre os 40 candidatos; resta uma região externa.",
      "Incorreta: Quatro é o tamanho de B∩C, não da região externa.",
      "Correta: Pela inclusão-exclusão, a união vale 19+16+13−7−5−4+2=34; fora dos três há 40−34=6.",
      "Incorreta: Oito corresponde a subtrair a região tripla na fórmula em vez de somá-la."
    ],
    "explanation": "Pela inclusão-exclusão, a união vale 19+16+13−7−5−4+2=34; fora dos três há 40−34=6.",
    "trap": "Usar as interseções aos pares sem reintroduzir a tripla.",
    "newExample": "Numa pesquisa, |A∩B|=12 e |A∩B∩C|=5. A região somente A∩B, excluindo C, possui 12−5=7 pessoas. Se também existem 3 somente A, 4 somente B e 6 somente C, conte cada grupo apenas na região específica correspondente.",
    "challenge": "Se 14 estão em A e B, incluindo 4 que também estão em C, quantos estão em exatamente A e B?",
    "concept": "Um diagrama de Venn com três classes possui oito regiões quando se inclui a área externa aos três conjuntos.",
    "examTip": "Comece pelo centro: o valor de A∩B∩C é retirado das interseções aos pares antes de completar o desenho.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-005-01",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-005",
    "topic": "Problemas com quantificadores e contagem de elementos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se 25 pessoas usam A, 20 usam B e 8 usam ambos, então 37 usam ao menos um dos sistemas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Pela inclusão-exclusão, |A∪B|=25+20−8=37, sem duplicar os oito participantes comuns.",
      "Incorreta: A interseção de oito precisa ser retirada uma vez, o que leva exatamente a 37."
    ],
    "explanation": "Pela inclusão-exclusão, |A∪B|=25+20−8=37, sem duplicar os oito participantes comuns.",
    "trap": "Somar A+B e duplicar a interseção.",
    "newExample": "Em uma turma de 50, 27 estudam inglês, 21 espanhol e 8 ambos. A união vale 27+21−8=40. Logo, dez não estudam nenhum dos dois; apenas inglês são 19 e apenas espanhol são 13.",
    "challenge": "Com 40 entrevistados, 22 em A, 15 em B e 7 em ambos, quantos não estão em nenhum?",
    "concept": "Para dois conjuntos finitos, |A∪B|=|A|+|B|−|A∩B|.",
    "examTip": "Traduza palavras-chave: pelo menos um=união; ambos=interseção; nenhum=total menos união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-005-02",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-005",
    "topic": "Problemas com quantificadores e contagem de elementos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Entre 70 servidores, 36 usam A, 28 usam B e 12 usam ambos. Quantos não usam nenhum dos sistemas?",
    "options": [
      "6",
      "18",
      "52",
      "24"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Seis não corresponde à região externa; os dois sistemas têm união maior.",
      "Correta: A união possui 36+28−12=52 usuários; os que não usam nenhum são 70−52=18.",
      "Incorreta: Cinquenta e dois é a quantidade que usa ao menos um, não nenhum.",
      "Incorreta: Vinte e quatro ignora parte da sobreposição e não corresponde à inclusão-exclusão."
    ],
    "explanation": "A união possui 36+28−12=52 usuários; os que não usam nenhum são 70−52=18.",
    "trap": "Trocar união com complementar da união.",
    "newExample": "Em uma turma de 50, 27 estudam inglês, 21 espanhol e 8 ambos. A união vale 27+21−8=40. Logo, dez não estudam nenhum dos dois; apenas inglês são 19 e apenas espanhol são 13.",
    "challenge": "Com 40 entrevistados, 22 em A, 15 em B e 7 em ambos, quantos não estão em nenhum?",
    "concept": "Para dois conjuntos finitos, |A∪B|=|A|+|B|−|A∩B|.",
    "examTip": "Traduza palavras-chave: pelo menos um=união; ambos=interseção; nenhum=total menos união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-005-03",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-005",
    "topic": "Problemas com quantificadores e contagem de elementos",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Em uma classe, |A|=31, |B|=24 e |A∩B|=9. Complete: somente A=__; exatamente um dos dois=__.",
    "options": [
      "22; 37",
      "31; 46",
      "22; 46",
      "9; 37"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Somente A=31−9=22; somente B=24−9=15; exatamente um dos dois=22+15=37.",
      "Incorreta: 31 inclui os nove comuns e por isso não é somente A; 46 é a soma das partes totais menos a interseção.",
      "Incorreta: 46 é a união, que ainda inclui as nove pessoas em ambos.",
      "Incorreta: Nove corresponde à interseção, e não à região exclusiva de A."
    ],
    "explanation": "Somente A=31−9=22; somente B=24−9=15; exatamente um dos dois=22+15=37.",
    "trap": "Confundir exatamente um com ao menos um.",
    "newExample": "Em uma turma de 50, 27 estudam inglês, 21 espanhol e 8 ambos. A união vale 27+21−8=40. Logo, dez não estudam nenhum dos dois; apenas inglês são 19 e apenas espanhol são 13.",
    "challenge": "Com 40 entrevistados, 22 em A, 15 em B e 7 em ambos, quantos não estão em nenhum?",
    "concept": "Para dois conjuntos finitos, |A∪B|=|A|+|B|−|A∩B|.",
    "examTip": "Traduza palavras-chave: pelo menos um=união; ambos=interseção; nenhum=total menos união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-07-005-04",
    "moduleId": "RAC-07",
    "subtopicId": "RAC-07-005",
    "topic": "Problemas com quantificadores e contagem de elementos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma equipe de 100 pessoas, 62 conhecem Excel, 47 conhecem Power BI e 25 conhecem ambos. Quantas conhecem exatamente uma das duas ferramentas?",
    "options": [
      "84",
      "59",
      "25",
      "16"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Oitenta e quatro é a união e inclui as 25 pessoas que conhecem as duas ferramentas.",
      "Correta: Somente Excel=62−25=37; somente Power BI=47−25=22; exatamente uma =37+22=59.",
      "Incorreta: Vinte e cinco é a quantidade em ambos, excluída de exatamente uma.",
      "Incorreta: Dezesseis é a quantidade que não conhece nenhuma, não exatamente uma."
    ],
    "explanation": "Somente Excel=62−25=37; somente Power BI=47−25=22; exatamente uma =37+22=59.",
    "trap": "Aplicar |A∪B| sem retirar também a interseção ao perguntar exatamente uma.",
    "newExample": "Em uma turma de 50, 27 estudam inglês, 21 espanhol e 8 ambos. A união vale 27+21−8=40. Logo, dez não estudam nenhum dos dois; apenas inglês são 19 e apenas espanhol são 13.",
    "challenge": "Com 40 entrevistados, 22 em A, 15 em B e 7 em ambos, quantos não estão em nenhum?",
    "concept": "Para dois conjuntos finitos, |A∪B|=|A|+|B|−|A∩B|.",
    "examTip": "Traduza palavras-chave: pelo menos um=união; ambos=interseção; nenhum=total menos união.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-001-01",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-001",
    "topic": "Sequências aritméticas e relações alternadas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na sequência 2,10,4,20,6,30,8,40, os termos das posições ímpares crescem de 4 em 4.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A diferença entre os termos de posições ímpares é 2, não 4, embora seus índices cresçam de dois em dois.",
      "Correta: Os termos ímpares são 2,4,6,8, cuja diferença é +2; a afirmação de acréscimo de 4 está incorreta."
    ],
    "explanation": "Os termos ímpares são 2,4,6,8, cuja diferença é +2; a afirmação de acréscimo de 4 está incorreta.",
    "trap": "Confundir a distância entre índices com a diferença numérica.",
    "newExample": "Considere 3, 20, 6, 18, 9, 16, 12, ... A subsequência de índices ímpares é 3,6,9,12, crescendo de 3 em 3; a de índices pares é 20,18,16,..., decrescendo de 2 em 2. O oitavo termo é 14.",
    "challenge": "Complete 5, 30, 10, 25, 15, 20, 20, __ mantendo as duas regras.",
    "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
    "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-001-02",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-001",
    "topic": "Sequências aritméticas e relações alternadas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Complete 4, 21, 8, 18, 12, 15, 16, __, sabendo que as posições ímpares somam 4 e as pares diminuem 3.",
    "options": [
      "9",
      "12",
      "19",
      "24"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Nove seria um termo posterior da subsequência dos pares.",
      "Correta: Os termos pares são 21,18,15,12; o oitavo termo deve ser 12, mantendo a diminuição de três.",
      "Incorreta: Dezenove mistura indevidamente as duas regras alternadas.",
      "Incorreta: Vinte e quatro prolonga a progressão dos ímpares em posição par."
    ],
    "explanation": "Os termos pares são 21,18,15,12; o oitavo termo deve ser 12, mantendo a diminuição de três.",
    "trap": "Aplicar o padrão da posição errada.",
    "newExample": "Considere 3, 20, 6, 18, 9, 16, 12, ... A subsequência de índices ímpares é 3,6,9,12, crescendo de 3 em 3; a de índices pares é 20,18,16,..., decrescendo de 2 em 2. O oitavo termo é 14.",
    "challenge": "Complete 5, 30, 10, 25, 15, 20, 20, __ mantendo as duas regras.",
    "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
    "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-001-03",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-001",
    "topic": "Sequências aritméticas e relações alternadas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Para a sequência 3,16,6,14,9,12,12,10, julgue: I. A subsequência ímpar é PA de razão 3. II. A subsequência par diminui 2. III. O décimo termo é 5. Qual a sequência V/F?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As posições ímpares são 3,6,9,12; as pares são 16,14,12,10 e o décimo termo é 8, não 5.",
      "Incorreta: A segunda afirmativa é verdadeira; o salto nas posições pares é −2.",
      "Incorreta: A primeira é verdadeira, pois a diferença nos índices ímpares é +3.",
      "Incorreta: A III é falsa: os pares seguintes são 8 no 10º termo, não 5."
    ],
    "explanation": "As posições ímpares são 3,6,9,12; as pares são 16,14,12,10 e o décimo termo é 8, não 5.",
    "trap": "Contar incorretamente a posição do próximo termo de cada subsequência.",
    "newExample": "Considere 3, 20, 6, 18, 9, 16, 12, ... A subsequência de índices ímpares é 3,6,9,12, crescendo de 3 em 3; a de índices pares é 20,18,16,..., decrescendo de 2 em 2. O oitavo termo é 14.",
    "challenge": "Complete 5, 30, 10, 25, 15, 20, 20, __ mantendo as duas regras.",
    "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
    "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-001-04",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-001",
    "topic": "Sequências aritméticas e relações alternadas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "A fila de senhas intercala uma sequência crescente de múltiplos de 5 e uma decrescente de dezenas: 5,90,10,80,15,70,20,60. Quais são os próximos dois termos?",
    "options": [
      "25,50",
      "30,50",
      "25,70",
      "50,25"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As posições ímpares seguem 5,10,15,20,25 e as pares seguem 90,80,70,60,50.",
      "Incorreta: Trinta pula o próximo múltiplo de cinco esperado.",
      "Incorreta: Setenta volta ao valor da posição par anterior.",
      "Incorreta: A ordem de alternância é crescente ímpar, depois decrescente par."
    ],
    "explanation": "As posições ímpares seguem 5,10,15,20,25 e as pares seguem 90,80,70,60,50.",
    "trap": "Acertar os valores mas inverter sua ordem.",
    "newExample": "Considere 3, 20, 6, 18, 9, 16, 12, ... A subsequência de índices ímpares é 3,6,9,12, crescendo de 3 em 3; a de índices pares é 20,18,16,..., decrescendo de 2 em 2. O oitavo termo é 14.",
    "challenge": "Complete 5, 30, 10, 25, 15, 20, 20, __ mantendo as duas regras.",
    "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
    "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-002-01",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-002",
    "topic": "Sequências por diferenças e razões",
    "type": "ce",
    "difficulty": "media",
    "stem": "A sequência 2,5,10,17,26 apresenta diferenças consecutivas 3,5,7,9.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Subtraindo cada termo de seu sucessor obtemos 3,5,7,9, números ímpares consecutivos.",
      "Incorreta: As diferenças são obtidas por subtração, não por divisão, e correspondem ao padrão indicado."
    ],
    "explanation": "Subtraindo cada termo de seu sucessor obtemos 3,5,7,9, números ímpares consecutivos.",
    "trap": "Confundir diferenças com razões.",
    "newExample": "Na sequência 1,4,9,16,25, as diferenças consecutivas são 3,5,7,9 e a próxima é 11; o sexto termo vale 36. Isso também corresponde a quadrados perfeitos 1²,2²,3²,..., reforçando a regra.",
    "challenge": "Na série 2, 6, 12, 20, 30, qual é o próximo termo?",
    "concept": "Diferença a(n+1)−a(n) e razão a(n+1)/a(n) são testes diferentes de regularidade.",
    "examTip": "Calcule diferenças; depois razões; em seguida, diferenças das diferenças, sempre verificando tudo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-002-02",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-002",
    "topic": "Sequências por diferenças e razões",
    "type": "classica",
    "difficulty": "media",
    "stem": "Na sequência geométrica 3,9,27,81,... com razão 3, qual é o próximo termo?",
    "options": [
      "108",
      "162",
      "243",
      "729"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Cento e oito resulta de adicionar 27, o que não é a regra geométrica.",
      "Incorreta: Cento e sessenta e dois multiplica por 2, alterando a razão.",
      "Correta: Razão três significa multiplicar cada termo por 3; depois de 81 vem 81×3=243.",
      "Incorreta: Setecentos e vinte e nove equivale a pular um termo, multiplicando por 9."
    ],
    "explanation": "Razão três significa multiplicar cada termo por 3; depois de 81 vem 81×3=243.",
    "trap": "Somar a razão ou aplicá-la duas vezes.",
    "newExample": "Na sequência 1,4,9,16,25, as diferenças consecutivas são 3,5,7,9 e a próxima é 11; o sexto termo vale 36. Isso também corresponde a quadrados perfeitos 1²,2²,3²,..., reforçando a regra.",
    "challenge": "Na série 2, 6, 12, 20, 30, qual é o próximo termo?",
    "concept": "Diferença a(n+1)−a(n) e razão a(n+1)/a(n) são testes diferentes de regularidade.",
    "examTip": "Calcule diferenças; depois razões; em seguida, diferenças das diferenças, sempre verificando tudo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-002-03",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-002",
    "topic": "Sequências por diferenças e razões",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Se uma sequência começa 1,4,9,16,25 e o incremento seguinte é 11, complete: sexto termo=__; sétimo termo, com incremento seguinte 13=__.",
    "options": [
      "36; 47",
      "36; 49",
      "35; 48",
      "49; 64"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Depois de 36, o próximo acréscimo é 13, e não 11.",
      "Correta: Somamos 11 a 25, obtendo 36; depois somamos 13, obtendo 49, como os quadrados 6² e 7².",
      "Incorreta: Vinte e cinco mais onze não é 35.",
      "Incorreta: Quarenta e nove é o sétimo termo, não o sexto."
    ],
    "explanation": "Somamos 11 a 25, obtendo 36; depois somamos 13, obtendo 49, como os quadrados 6² e 7².",
    "trap": "Reutilizar o incremento anterior quando os incrementos crescem.",
    "newExample": "Na sequência 1,4,9,16,25, as diferenças consecutivas são 3,5,7,9 e a próxima é 11; o sexto termo vale 36. Isso também corresponde a quadrados perfeitos 1²,2²,3²,..., reforçando a regra.",
    "challenge": "Na série 2, 6, 12, 20, 30, qual é o próximo termo?",
    "concept": "Diferença a(n+1)−a(n) e razão a(n+1)/a(n) são testes diferentes de regularidade.",
    "examTip": "Calcule diferenças; depois razões; em seguida, diferenças das diferenças, sempre verificando tudo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-002-04",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-002",
    "topic": "Sequências por diferenças e razões",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma sequência obedece à regra “as diferenças sucessivas começam em 2 e aumentam 3 a cada passo”. Partindo de 4, os próximos termos são 6,11,19. Qual vem depois?",
    "options": [
      "27",
      "30",
      "33",
      "35"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Oito foi o incremento anterior, e não o próximo.",
      "Correta: As diferenças são +2,+5,+8 e agora +11, de modo que 19+11=30.",
      "Incorreta: Trinta e três corresponderia a adicionar 14 e pular um incremento.",
      "Incorreta: Trinta e cinco não segue os incrementos informados de 2 em 2 mais 3."
    ],
    "explanation": "As diferenças são +2,+5,+8 e agora +11, de modo que 19+11=30.",
    "trap": "Aplicar acréscimos crescentes ao termo errado.",
    "newExample": "Na sequência 1,4,9,16,25, as diferenças consecutivas são 3,5,7,9 e a próxima é 11; o sexto termo vale 36. Isso também corresponde a quadrados perfeitos 1²,2²,3²,..., reforçando a regra.",
    "challenge": "Na série 2, 6, 12, 20, 30, qual é o próximo termo?",
    "concept": "Diferença a(n+1)−a(n) e razão a(n+1)/a(n) são testes diferentes de regularidade.",
    "examTip": "Calcule diferenças; depois razões; em seguida, diferenças das diferenças, sempre verificando tudo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-003-01",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-003",
    "topic": "Padrões com letras, símbolos e códigos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Com A=1, B=2, ..., Z=26, a sequência B, E, H, K avança duas posições a cada etapa.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A conversão das letras em números mostra diferença três em cada par consecutivo.",
      "Correta: As letras ocupam as posições 2,5,8 e 11, com deslocamento constante +3, não +2."
    ],
    "explanation": "As letras ocupam as posições 2,5,8 e 11, com deslocamento constante +3, não +2.",
    "trap": "Contar as letras sem usar seus índices.",
    "newExample": "Com A=1,...,Z=26 e sem reinício, a sequência C,F,J,O,... corresponde às posições 3,6,10,15 com saltos 3,4,5. O próximo salto 6 leva a posição 21, letra U.",
    "challenge": "No alfabeto A=1 a Z=26, qual segue após A,C,F,J,O se os saltos crescem uma unidade?",
    "concept": "A posição ordinal das letras pode traduzir um padrão textual em sequência numérica.",
    "examTip": "Sempre escreva o índice numérico da letra; isso facilita detectar diferenças e verificar a regra.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-003-02",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-003",
    "topic": "Padrões com letras, símbolos e códigos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Com o alfabeto A=1 até Z=26, complete C, F, J, O, __, se os saltos são +3,+4,+5,+6.",
    "options": [
      "T",
      "U",
      "V",
      "Z"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: T é a posição 20, um salto de cinco e não seis.",
      "Correta: C=3, F=6, J=10, O=15; o salto seguinte +6 produz 21, que corresponde à letra U.",
      "Incorreta: V é a posição 22, um salto de sete e não seis.",
      "Incorreta: Z é a posição 26, maior do que o salto definido."
    ],
    "explanation": "C=3, F=6, J=10, O=15; o salto seguinte +6 produz 21, que corresponde à letra U.",
    "trap": "Contar o salto incluindo a letra inicial novamente.",
    "newExample": "Com A=1,...,Z=26 e sem reinício, a sequência C,F,J,O,... corresponde às posições 3,6,10,15 com saltos 3,4,5. O próximo salto 6 leva a posição 21, letra U.",
    "challenge": "No alfabeto A=1 a Z=26, qual segue após A,C,F,J,O se os saltos crescem uma unidade?",
    "concept": "A posição ordinal das letras pode traduzir um padrão textual em sequência numérica.",
    "examTip": "Sempre escreva o índice numérico da letra; isso facilita detectar diferenças e verificar a regra.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-003-03",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-003",
    "topic": "Padrões com letras, símbolos e códigos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Com A=1 a Z=26, associe os códigos ao resultado: 1. deslocar C em +2; 2. deslocar J em +4; 3. deslocar M em −3. A) J; B) E; C) N.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: C+2 resulta em E e não em J.",
      "Correta: C é 3, mais 2 dá E; J é 10, mais 4 dá N; M é 13, menos 3 dá J.",
      "Incorreta: O segundo deslocamento chega a N, não a J.",
      "Incorreta: J+4 é N; o código E corresponde ao primeiro deslocamento."
    ],
    "explanation": "C é 3, mais 2 dá E; J é 10, mais 4 dá N; M é 13, menos 3 dá J.",
    "trap": "Trocar a letra de partida com a letra obtida.",
    "newExample": "Com A=1,...,Z=26 e sem reinício, a sequência C,F,J,O,... corresponde às posições 3,6,10,15 com saltos 3,4,5. O próximo salto 6 leva a posição 21, letra U.",
    "challenge": "No alfabeto A=1 a Z=26, qual segue após A,C,F,J,O se os saltos crescem uma unidade?",
    "concept": "A posição ordinal das letras pode traduzir um padrão textual em sequência numérica.",
    "examTip": "Sempre escreva o índice numérico da letra; isso facilita detectar diferenças e verificar a regra.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-003-04",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-003",
    "topic": "Padrões com letras, símbolos e códigos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em um código, A=1 até Z=26 e a regra é avançar 2, depois 3, depois 4, depois 5 posições. Partindo de D, a sequência é D,F,I,M,___. Qual é a próxima letra?",
    "options": [
      "P",
      "Q",
      "R",
      "S"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: P é a posição 16, correspondente a um salto de três.",
      "Incorreta: Q é a posição 17, salto de quatro e não cinco.",
      "Correta: As posições são 4,6,9,13,18; o último salto é +5, chegando ao índice 18, correspondente a R.",
      "Incorreta: S é a posição 19, salto de seis e não cinco."
    ],
    "explanation": "As posições são 4,6,9,13,18; o último salto é +5, chegando ao índice 18, correspondente a R.",
    "trap": "Repetir o último deslocamento em vez de aumentar uma unidade.",
    "newExample": "Com A=1,...,Z=26 e sem reinício, a sequência C,F,J,O,... corresponde às posições 3,6,10,15 com saltos 3,4,5. O próximo salto 6 leva a posição 21, letra U.",
    "challenge": "No alfabeto A=1 a Z=26, qual segue após A,C,F,J,O se os saltos crescem uma unidade?",
    "concept": "A posição ordinal das letras pode traduzir um padrão textual em sequência numérica.",
    "examTip": "Sempre escreva o índice numérico da letra; isso facilita detectar diferenças e verificar a regra.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-004-01",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-004",
    "topic": "Regularidades em quadros e matrizes",
    "type": "ce",
    "difficulty": "media",
    "stem": "Num quadro em que cada linha (a,b,c) obedece a c=a×(b+1), a linha (3,4,15) respeita a regra.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Basta substituir a=3 e b=4: c=3×(4+1)=15, exatamente o terceiro valor mostrado.",
      "Incorreta: Os parênteses exigem somar um ao segundo número antes da multiplicação."
    ],
    "explanation": "Basta substituir a=3 e b=4: c=3×(4+1)=15, exatamente o terceiro valor mostrado.",
    "trap": "Esquecer os parênteses na regra da linha.",
    "newExample": "Quadro: linha 1 (2,3,8), linha 2 (4,2,12), linha 3 (5,4,?). A regra terceiro = primeiro×(segundo+1) dá 2×4=8, 4×3=12 e 5×5=25. Assim, o termo faltante é 25.",
    "challenge": "Se cada linha (a,b,c) satisfaz c=a×(b+1), calcule c para (6,3,c).",
    "concept": "Matrizes lógicas são problemas de regularidade em que uma regra vincula entradas de linhas ou colunas.",
    "examTip": "Valide a regra com todas as linhas conhecidas; destaque parênteses antes de calcular.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-004-02",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-004",
    "topic": "Regularidades em quadros e matrizes",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em todas as linhas do quadro vale c=a×(b+1). Se uma linha começa com a=5 e b=3, quanto vale c?",
    "options": [
      "15",
      "18",
      "20",
      "25"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Quinze seria apenas 5×3, sem adicionar 1 no parêntese.",
      "Incorreta: Dezoito soma 3 após multiplicar, sem respeitar a regra.",
      "Correta: Aplicando c=5×(3+1), temos c=5×4=20.",
      "Incorreta: Vinte e cinco resultaria de usar b+2 em vez de b+1."
    ],
    "explanation": "A regra do quadro é c=a×(b+1). Na linha indicada, substitua a por 5 e b por 3: c=5×(3+1)=5×4=20. Primeiro resolvemos a soma entre parênteses; só depois multiplicamos pelo valor de a.",
    "trap": "Aplicar uma regra não fornecida ou ignorar parênteses.",
    "newExample": "Quadro: linha 1 (2,3,8), linha 2 (4,2,12), linha 3 (5,4,?). A regra terceiro = primeiro×(segundo+1) dá 2×4=8, 4×3=12 e 5×5=25. Assim, o termo faltante é 25.",
    "challenge": "Se cada linha (a,b,c) satisfaz c=a×(b+1), calcule c para (6,3,c).",
    "concept": "Matrizes lógicas são problemas de regularidade em que uma regra vincula entradas de linhas ou colunas.",
    "examTip": "Valide a regra com todas as linhas conhecidas; destaque parênteses antes de calcular.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-004-03",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-004",
    "topic": "Regularidades em quadros e matrizes",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Em cada linha (a,b,c), c=2a+b. Complete: (3,4,__); (5,1,__); (7,2,__).",
    "options": [
      "10; 11; 16",
      "7; 6; 9",
      "10; 12; 16",
      "14; 11; 16"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Pela regra c=2a+b, os resultados são 2×3+4=10; 2×5+1=11; 2×7+2=16.",
      "Incorreta: Os valores 7,6,9 seriam a+b, ignorando o fator 2.",
      "Incorreta: Na segunda linha, 2×5+1 é 11, não 12.",
      "Incorreta: Na primeira linha, 2×3+4 é 10, não 14."
    ],
    "explanation": "Pela regra c=2a+b, os resultados são 2×3+4=10; 2×5+1=11; 2×7+2=16.",
    "trap": "Aplicar a fórmula de forma inconsistente em linhas diferentes.",
    "newExample": "Quadro: linha 1 (2,3,8), linha 2 (4,2,12), linha 3 (5,4,?). A regra terceiro = primeiro×(segundo+1) dá 2×4=8, 4×3=12 e 5×5=25. Assim, o termo faltante é 25.",
    "challenge": "Se cada linha (a,b,c) satisfaz c=a×(b+1), calcule c para (6,3,c).",
    "concept": "Matrizes lógicas são problemas de regularidade em que uma regra vincula entradas de linhas ou colunas.",
    "examTip": "Valide a regra com todas as linhas conhecidas; destaque parênteses antes de calcular.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-004-04",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-004",
    "topic": "Regularidades em quadros e matrizes",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma planilha contém linhas (2,5,12), (3,4,15), (4,6,__). Em cada linha, o último campo é o primeiro multiplicado pelo segundo acrescido de 1. Qual o campo faltante?",
    "options": [
      "24",
      "28",
      "30",
      "32"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Vinte e quatro é 4×6, sem o acréscimo de 1.",
      "Correta: A regra explícita é c=a×(b+1); na última linha, 4×(6+1)=28.",
      "Incorreta: Trinta é 5×6, usando o multiplicador da linha errada.",
      "Incorreta: Trinta e dois equivale a 4×8, somando 2 ao segundo valor."
    ],
    "explanation": "A regra explícita é c=a×(b+1); na última linha, 4×(6+1)=28.",
    "trap": "Inferir outra regra em vez de seguir a operação informada.",
    "newExample": "Quadro: linha 1 (2,3,8), linha 2 (4,2,12), linha 3 (5,4,?). A regra terceiro = primeiro×(segundo+1) dá 2×4=8, 4×3=12 e 5×5=25. Assim, o termo faltante é 25.",
    "challenge": "Se cada linha (a,b,c) satisfaz c=a×(b+1), calcule c para (6,3,c).",
    "concept": "Matrizes lógicas são problemas de regularidade em que uma regra vincula entradas de linhas ou colunas.",
    "examTip": "Valide a regra com todas as linhas conhecidas; destaque parênteses antes de calcular.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-005-01",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-005",
    "topic": "Seleção da continuação logicamente consistente",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se uma sequência começa em 2 e alterna ×2 e +3, os termos iniciais são 2,4,7,14,16.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O último passo deve acrescentar três, de modo que dezesseis viola a regra declarada.",
      "Correta: A alternância produz 2→4→7→14→17: após 14 deve somar 3, obtendo 17, não 16."
    ],
    "explanation": "A alternância produz 2→4→7→14→17: após 14 deve somar 3, obtendo 17, não 16.",
    "trap": "Aplicar acréscimo diferente da regra no último passo.",
    "newExample": "Uma sequência começa em 2 e alterna as operações ×2 e +3. Obtemos 2→4→7→14→17→34. O termo seguinte será 37, porque após multiplicar por 2 deve-se acrescentar 3; 68 seria seguir repetindo ×2 e violar a alternância.",
    "challenge": "Partindo de 3 e alternando +4 e ×2, quais são os próximos termos após 3,7,14,18,36?",
    "concept": "Uma hipótese de padrão precisa ser coerente com todos os dados, não apenas com o último par.",
    "examTip": "Identifique a regra, confira todos os passos e verifique se a alternativa mantém a mesma operação na posição correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-005-02",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-005",
    "topic": "Seleção da continuação logicamente consistente",
    "type": "classica",
    "difficulty": "media",
    "stem": "Partindo de 3, aplique repetidamente a regra alternada “+4, ×2”. Qual termo sucede 3,7,14,18,36?",
    "options": [
      "40",
      "43",
      "72",
      "32"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Depois de 36, retorna a operação +4, obtendo 40; ×2 será usada somente no passo seguinte.",
      "Incorreta: Quarenta e três seria somar 7, operação não prevista.",
      "Incorreta: Setenta e dois aplica ×2 duas vezes seguidas na alternância.",
      "Incorreta: Trinta e dois diminui 4, em vez de acrescentar."
    ],
    "explanation": "Depois de 36, retorna a operação +4, obtendo 40; ×2 será usada somente no passo seguinte.",
    "trap": "Repetir a multiplicação do passo anterior.",
    "newExample": "Uma sequência começa em 2 e alterna as operações ×2 e +3. Obtemos 2→4→7→14→17→34. O termo seguinte será 37, porque após multiplicar por 2 deve-se acrescentar 3; 68 seria seguir repetindo ×2 e violar a alternância.",
    "challenge": "Partindo de 3 e alternando +4 e ×2, quais são os próximos termos após 3,7,14,18,36?",
    "concept": "Uma hipótese de padrão precisa ser coerente com todos os dados, não apenas com o último par.",
    "examTip": "Identifique a regra, confira todos os passos e verifique se a alternativa mantém a mesma operação na posição correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-005-03",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-005",
    "topic": "Seleção da continuação logicamente consistente",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Dada a regra explícita “comece em 1 e alterne ×3, +2”, julgue: I. Os termos iniciais são 1,3,5,15. II. O quinto termo é 17. III. O sexto termo é 51. Indique a sequência V/F.",
    "options": [
      "V, V, V",
      "V, V, F",
      "V, F, V",
      "F, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As operações geram 1→3→5→15→17→51, confirmando respectivamente todas as três afirmações.",
      "Incorreta: O sexto termo é 17×3=51, portanto a III é verdadeira.",
      "Incorreta: O quinto termo é 15+2=17, então a II é verdadeira.",
      "Incorreta: A primeira afirmação descreve corretamente as quatro posições iniciais."
    ],
    "explanation": "As operações geram 1→3→5→15→17→51, confirmando respectivamente todas as três afirmações.",
    "trap": "Deslocar a alternância uma etapa após ler o quarto termo.",
    "newExample": "Uma sequência começa em 2 e alterna as operações ×2 e +3. Obtemos 2→4→7→14→17→34. O termo seguinte será 37, porque após multiplicar por 2 deve-se acrescentar 3; 68 seria seguir repetindo ×2 e violar a alternância.",
    "challenge": "Partindo de 3 e alternando +4 e ×2, quais são os próximos termos após 3,7,14,18,36?",
    "concept": "Uma hipótese de padrão precisa ser coerente com todos os dados, não apenas com o último par.",
    "examTip": "Identifique a regra, confira todos os passos e verifique se a alternativa mantém a mesma operação na posição correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-08-005-04",
    "moduleId": "RAC-08",
    "subtopicId": "RAC-08-005",
    "topic": "Seleção da continuação logicamente consistente",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma sequência inicia em 5 e repete o ciclo “somar 2, depois multiplicar por 2”. Os termos são 5,7,14,16,32. Qual é o sexto termo?",
    "options": [
      "34",
      "36",
      "64",
      "30"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O quinto termo 32 foi obtido por multiplicação; o próximo passo do ciclo é somar 2, chegando a 34.",
      "Incorreta: Trinta e seis somaria quatro, operação inexistente na regra.",
      "Incorreta: Sessenta e quatro repete a multiplicação em vez de alternar.",
      "Incorreta: Trinta corresponderia a subtrair dois, contrariando a regra."
    ],
    "explanation": "O quinto termo 32 foi obtido por multiplicação; o próximo passo do ciclo é somar 2, chegando a 34.",
    "trap": "Inverter as operações ou pular uma etapa do ciclo.",
    "newExample": "Uma sequência começa em 2 e alterna as operações ×2 e +3. Obtemos 2→4→7→14→17→34. O termo seguinte será 37, porque após multiplicar por 2 deve-se acrescentar 3; 68 seria seguir repetindo ×2 e violar a alternância.",
    "challenge": "Partindo de 3 e alternando +4 e ×2, quais são os próximos termos após 3,7,14,18,36?",
    "concept": "Uma hipótese de padrão precisa ser coerente com todos os dados, não apenas com o último par.",
    "examTip": "Identifique a regra, confira todos os passos e verifique se a alternativa mantém a mesma operação na posição correta.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-001-01",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-001",
    "topic": "Ordenação linear e classificação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma classificação com posições distintas, se Ana ficou antes de Beto e antes de Caio, necessariamente Beto ficou antes de Caio.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: As relações de Ana com Beto e Caio não definem a comparação entre estes dois participantes.",
      "Correta: Das duas comparações só se sabe que Ana precede os outros; Beto e Caio podem aparecer em qualquer uma das duas ordens."
    ],
    "explanation": "Das duas comparações só se sabe que Ana precede os outros; Beto e Caio podem aparecer em qualquer uma das duas ordens.",
    "trap": "Tratar uma ordem parcial como se fosse uma classificação inteiramente determinada.",
    "newExample": "Três participantes, Lia, Nilo e Rosa, tiveram notas distintas. Lia ficou à frente de Nilo, e Rosa ficou atrás de Nilo. Logo, a única classificação do primeiro ao último é Lia, Nilo, Rosa. Se a única pista fosse que Lia ficou à frente dos outros dois, haveria duas ordens possíveis para Nilo e Rosa.",
    "challenge": "Se A está antes de B e B está antes de C, é possível que C esteja antes de A?",
    "concept": "Uma ordem linear coloca elementos em sequência e respeita todas as relações de precedência informadas.",
    "examTip": "Desenhe uma seta de precedência e só fixe posições quando as pistas realmente as determinarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-001-02",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-001",
    "topic": "Ordenação linear e classificação",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em uma corrida com quatro participantes e posições distintas, A chegou antes de B, B antes de D e D antes de C. Qual foi a ordem do primeiro ao último?",
    "options": [
      "A, D, B, C",
      "B, A, D, C",
      "A, B, D, C",
      "A, B, C, D"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Colocar D antes de B contraria a pista de que B chegou antes de D.",
      "Incorreta: Colocar B antes de A contraria a primeira comparação informada.",
      "Correta: A cadeia A antes de B, B antes de D e D antes de C determina, por transitividade, a classificação A-B-D-C.",
      "Incorreta: Colocar C antes de D contraria a pista de que D chegou antes de C."
    ],
    "explanation": "A cadeia A antes de B, B antes de D e D antes de C determina, por transitividade, a classificação A-B-D-C.",
    "trap": "Confundir a ordem em que as pistas aparecem com a ordem cronológica.",
    "newExample": "Três participantes, Lia, Nilo e Rosa, tiveram notas distintas. Lia ficou à frente de Nilo, e Rosa ficou atrás de Nilo. Logo, a única classificação do primeiro ao último é Lia, Nilo, Rosa. Se a única pista fosse que Lia ficou à frente dos outros dois, haveria duas ordens possíveis para Nilo e Rosa.",
    "challenge": "Se A está antes de B e B está antes de C, é possível que C esteja antes de A?",
    "concept": "Uma ordem linear coloca elementos em sequência e respeita todas as relações de precedência informadas.",
    "examTip": "Desenhe uma seta de precedência e só fixe posições quando as pistas realmente as determinarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-001-03",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-001",
    "topic": "Ordenação linear e classificação",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Em uma ordem de quatro pessoas A, B, C e D, sabe-se que A precede B, B precede C e D está depois de B. Julgue: I. A precede C. II. D está depois de A. III. C precede D. Quais são necessariamente verdadeiras?",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda também decorre de A<B<D e deve ser incluída.",
      "Correta: A<B<C e B<D implicam A<C e A<D; não há pista que compare C e D, logo a III não é necessária.",
      "Incorreta: A III não é demonstrada; C e D podem trocar de ordem após B.",
      "Incorreta: É possível D preceder C, de modo que a III não é consequência das pistas."
    ],
    "explanation": "A<B<C e B<D implicam A<C e A<D; não há pista que compare C e D, logo a III não é necessária.",
    "trap": "Deduzir a posição de dois elementos que só possuem um antecessor comum.",
    "newExample": "Três participantes, Lia, Nilo e Rosa, tiveram notas distintas. Lia ficou à frente de Nilo, e Rosa ficou atrás de Nilo. Logo, a única classificação do primeiro ao último é Lia, Nilo, Rosa. Se a única pista fosse que Lia ficou à frente dos outros dois, haveria duas ordens possíveis para Nilo e Rosa.",
    "challenge": "Se A está antes de B e B está antes de C, é possível que C esteja antes de A?",
    "concept": "Uma ordem linear coloca elementos em sequência e respeita todas as relações de precedência informadas.",
    "examTip": "Desenhe uma seta de precedência e só fixe posições quando as pistas realmente as determinarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-001-04",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-001",
    "topic": "Ordenação linear e classificação",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "No ranking de produtividade de quatro servidores, Paulo ficou à frente de Marta; Marta à frente de Joana; e Joana à frente de Rita. Qual lista respeita todas as pistas, do primeiro ao quarto?",
    "options": [
      "Marta, Paulo, Joana, Rita",
      "Paulo, Joana, Marta, Rita",
      "Rita, Joana, Marta, Paulo",
      "Paulo, Marta, Joana, Rita"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Paulo precisa ficar antes de Marta, não depois.",
      "Incorreta: Marta precisa ficar à frente de Joana, não atrás.",
      "Incorreta: A ordem apresentada inverte todas as relações de precedência informadas.",
      "Correta: A sequência obrigatória pelas três comparações é Paulo>Marta>Joana>Rita, sem nenhum par livre para troca."
    ],
    "explanation": "A sequência obrigatória pelas três comparações é Paulo>Marta>Joana>Rita, sem nenhum par livre para troca.",
    "trap": "Interpretar a classificação de produtividade como ordem crescente, sem observar à frente de.",
    "newExample": "Três participantes, Lia, Nilo e Rosa, tiveram notas distintas. Lia ficou à frente de Nilo, e Rosa ficou atrás de Nilo. Logo, a única classificação do primeiro ao último é Lia, Nilo, Rosa. Se a única pista fosse que Lia ficou à frente dos outros dois, haveria duas ordens possíveis para Nilo e Rosa.",
    "challenge": "Se A está antes de B e B está antes de C, é possível que C esteja antes de A?",
    "concept": "Uma ordem linear coloca elementos em sequência e respeita todas as relações de precedência informadas.",
    "examTip": "Desenhe uma seta de precedência e só fixe posições quando as pistas realmente as determinarem.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-002-01",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-002",
    "topic": "Posições relativas e vizinhança",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em assentos numerados consecutivamente da esquerda para a direita, se B está imediatamente à direita de A, então posição(B)=posição(A)+1.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Imediatamente à direita significa ocupar o lugar seguinte, sem pessoa intermediária; a diferença dos índices é exatamente 1.",
      "Incorreta: Uma diferença de um lugar traduz exatamente a adjacência exigida pela expressão imediatamente à direita."
    ],
    "explanation": "Imediatamente à direita significa ocupar o lugar seguinte, sem pessoa intermediária; a diferença dos índices é exatamente 1.",
    "trap": "Confundir apenas à direita, que admite intervalos, com imediatamente à direita.",
    "newExample": "Cinco pessoas ocupam assentos numerados 1 a 5 da esquerda para a direita. B está em 3, A imediatamente à esquerda de B e C imediatamente à direita de B. Assim, A está em 2 e C em 4; a primeira e a quinta posições continuam livres para as outras duas pessoas.",
    "challenge": "Em uma fila numerada, B está na posição 4. Onde fica A se está imediatamente à esquerda de B?",
    "concept": "Vizinhos ocupam posições consecutivas; a direção esquerda/direita deve ser definida pelo referencial.",
    "examTip": "Transforme \"imediatamente\" em diferença de posição igual a um e fixe a orientação da fila.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-002-02",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-002",
    "topic": "Posições relativas e vizinhança",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Cinco cadeiras estão numeradas 1 a 5 da esquerda para a direita. C senta na cadeira 3; B senta imediatamente à esquerda de C; D, imediatamente à direita de C. Complete: posição(B)=__ e posição(D)=__.",
    "options": [
      "1 e 5",
      "2 e 4",
      "4 e 2",
      "2 e 5"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: As cadeiras 1 e 5 não são vizinhas imediatas da cadeira central 3.",
      "Correta: Como C ocupa 3, o vizinho imediato à esquerda é 2 e o vizinho imediato à direita é 4.",
      "Incorreta: As posições 4 e 2 trocam esquerda e direita.",
      "Incorreta: A posição 5 fica a duas cadeiras de C e não é vizinha imediata."
    ],
    "explanation": "Como C ocupa 3, o vizinho imediato à esquerda é 2 e o vizinho imediato à direita é 4.",
    "trap": "Trocar os referenciais de esquerda e direita.",
    "newExample": "Cinco pessoas ocupam assentos numerados 1 a 5 da esquerda para a direita. B está em 3, A imediatamente à esquerda de B e C imediatamente à direita de B. Assim, A está em 2 e C em 4; a primeira e a quinta posições continuam livres para as outras duas pessoas.",
    "challenge": "Em uma fila numerada, B está na posição 4. Onde fica A se está imediatamente à esquerda de B?",
    "concept": "Vizinhos ocupam posições consecutivas; a direção esquerda/direita deve ser definida pelo referencial.",
    "examTip": "Transforme \"imediatamente\" em diferença de posição igual a um e fixe a orientação da fila.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-002-03",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-002",
    "topic": "Posições relativas e vizinhança",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Em uma fila da esquerda para a direita, A está na posição 2 e B na 4. Avalie: I. A está à esquerda de B. II. Existem duas pessoas entre A e B. III. A pessoa da posição 3 é vizinha de ambos. Assinale a sequência V/F.",
    "options": [
      "V, V, F",
      "F, F, V",
      "V, F, V",
      "V, V, V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Há apenas uma pessoa entre A e B; portanto a II é falsa.",
      "Incorreta: A ocupa posição menor que B, tornando a I verdadeira.",
      "Correta: A precede B; só a posição 3 está entre as posições 2 e 4, e seu ocupante é vizinho imediato dos dois.",
      "Incorreta: A II é falsa porque a contagem entre índices exclui as posições extremas."
    ],
    "explanation": "A precede B; só a posição 3 está entre as posições 2 e 4, e seu ocupante é vizinho imediato dos dois.",
    "trap": "Confundir a diferença 4−2=2 com o número de pessoas estritamente entre os extremos.",
    "newExample": "Cinco pessoas ocupam assentos numerados 1 a 5 da esquerda para a direita. B está em 3, A imediatamente à esquerda de B e C imediatamente à direita de B. Assim, A está em 2 e C em 4; a primeira e a quinta posições continuam livres para as outras duas pessoas.",
    "challenge": "Em uma fila numerada, B está na posição 4. Onde fica A se está imediatamente à esquerda de B?",
    "concept": "Vizinhos ocupam posições consecutivas; a direção esquerda/direita deve ser definida pelo referencial.",
    "examTip": "Transforme \"imediatamente\" em diferença de posição igual a um e fixe a orientação da fila.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-002-04",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-002",
    "topic": "Posições relativas e vizinhança",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Quatro pessoas A, B, C e D ocupam cadeiras 1 a 4. D senta na 1, A imediatamente à direita de D, B imediatamente à direita de A, e C no lugar restante. Associe 1.A 2.B 3.C às posições X)4 Y)2 Z)3.",
    "options": [
      "1-X, 2-Y, 3-Z",
      "1-Z, 2-Y, 3-X",
      "1-Y, 2-Z, 3-X",
      "1-Y, 2-X, 3-Z"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A não pode ocupar 4 porque deve ficar imediatamente à direita de D em 1.",
      "Incorreta: A fica em 2 e B fica em 3, e não o contrário.",
      "Correta: D ocupa 1, A ocupa 2 (Y), B ocupa 3 (Z) e C ocupa 4 (X). A associação correta é 1-Y, 2-Z, 3-X.",
      "Incorreta: B fica em 3, enquanto C fica na última posição 4."
    ],
    "explanation": "D ocupa 1, A ocupa 2 (Y), B ocupa 3 (Z) e C ocupa 4 (X). A associação correta é 1-Y, 2-Z, 3-X.",
    "trap": "Perder a orientação dos lugares ao transformar as pistas em associação.",
    "newExample": "Cinco pessoas ocupam assentos numerados 1 a 5 da esquerda para a direita. B está em 3, A imediatamente à esquerda de B e C imediatamente à direita de B. Assim, A está em 2 e C em 4; a primeira e a quinta posições continuam livres para as outras duas pessoas.",
    "challenge": "Em uma fila numerada, B está na posição 4. Onde fica A se está imediatamente à esquerda de B?",
    "concept": "Vizinhos ocupam posições consecutivas; a direção esquerda/direita deve ser definida pelo referencial.",
    "examTip": "Transforme \"imediatamente\" em diferença de posição igual a um e fixe a orientação da fila.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-003-01",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-003",
    "topic": "Direções e deslocamentos básicos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma pessoa voltada para o norte que gira 90° à direita passa a olhar para o oeste.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O oeste é atingido por um giro de 90° à esquerda a partir do norte; à direita chega-se ao leste.",
      "Correta: Na rosa dos ventos convencional, o giro de 90° à direita do norte leva ao leste, e não ao oeste."
    ],
    "explanation": "Na rosa dos ventos convencional, o giro de 90° à direita do norte leva ao leste, e não ao oeste.",
    "trap": "Inverter o sentido horário e anti-horário do giro.",
    "newExample": "Uma pessoa começa em (0,0) voltada para o norte. Anda 4 m, gira à direita, anda 3 m e gira à direita novamente, sem andar depois. Termina em (3,4), voltada para o sul; percorreu 7 m, embora esteja a 5 m do ponto inicial em linha reta.",
    "challenge": "Voltado ao oeste, alguém gira 90 graus à esquerda. Para que direção passa a olhar?",
    "concept": "Norte, leste, sul e oeste formam um ciclo de quatro orientações; direita e esquerda dependem da direção atual.",
    "examTip": "Faça uma tabela com orientação antes do giro, orientação depois do giro e coordenadas após cada movimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-003-02",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-003",
    "topic": "Direções e deslocamentos básicos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Partindo da origem (0,0), uma pessoa caminha 2 m para o norte e depois 3 m para o leste. Qual é sua posição final, usando x positivo para leste e y positivo para norte?",
    "options": [
      "(2,3)",
      "(−3,2)",
      "(3,2)",
      "(3,−2)"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A alternativa troca o eixo do deslocamento norte com o eixo leste.",
      "Incorreta: O movimento para leste torna x positivo, não negativo.",
      "Correta: O deslocamento de 3 m a leste soma 3 à coordenada x; o de 2 m ao norte soma 2 à coordenada y.",
      "Incorreta: O movimento para norte torna y positivo, não negativo."
    ],
    "explanation": "O deslocamento de 3 m a leste soma 3 à coordenada x; o de 2 m ao norte soma 2 à coordenada y.",
    "trap": "Trocar eixos x/y ou sinais ao montar coordenadas.",
    "newExample": "Uma pessoa começa em (0,0) voltada para o norte. Anda 4 m, gira à direita, anda 3 m e gira à direita novamente, sem andar depois. Termina em (3,4), voltada para o sul; percorreu 7 m, embora esteja a 5 m do ponto inicial em linha reta.",
    "challenge": "Voltado ao oeste, alguém gira 90 graus à esquerda. Para que direção passa a olhar?",
    "concept": "Norte, leste, sul e oeste formam um ciclo de quatro orientações; direita e esquerda dependem da direção atual.",
    "examTip": "Faça uma tabela com orientação antes do giro, orientação depois do giro e coordenadas após cada movimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-003-03",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-003",
    "topic": "Direções e deslocamentos básicos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma servidora parte de (0,0) olhando para leste, caminha 4 m, gira 90° à esquerda e caminha 3 m; depois gira à esquerda e caminha 1 m. Qual a posição final e a direção em que está voltada?",
    "options": [
      "(3,3), oeste",
      "(4,3), oeste",
      "(3,3), norte",
      "(5,3), leste"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os movimentos são +4 em x, +3 em y e −1 em x, resultando (3,3); o segundo giro à esquerda, partindo do norte, aponta para oeste.",
      "Incorreta: A posição x=4 ignora o último metro caminhado para oeste.",
      "Incorreta: A pessoa estava voltada para norte antes do segundo giro, e termina olhando oeste.",
      "Incorreta: O último trecho diminui x, não o aumenta; também não termina olhando leste."
    ],
    "explanation": "Os movimentos são +4 em x, +3 em y e −1 em x, resultando (3,3); o segundo giro à esquerda, partindo do norte, aponta para oeste.",
    "trap": "Ignorar a caminhada posterior ao último giro e confundir orientação com posição.",
    "newExample": "Uma pessoa começa em (0,0) voltada para o norte. Anda 4 m, gira à direita, anda 3 m e gira à direita novamente, sem andar depois. Termina em (3,4), voltada para o sul; percorreu 7 m, embora esteja a 5 m do ponto inicial em linha reta.",
    "challenge": "Voltado ao oeste, alguém gira 90 graus à esquerda. Para que direção passa a olhar?",
    "concept": "Norte, leste, sul e oeste formam um ciclo de quatro orientações; direita e esquerda dependem da direção atual.",
    "examTip": "Faça uma tabela com orientação antes do giro, orientação depois do giro e coordenadas após cada movimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-003-04",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-003",
    "topic": "Direções e deslocamentos básicos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Uma pessoa começa em (0,0) olhando para sul, vira 90° à esquerda e anda 2 m; vira 90° à direita e anda 1 m. Avalie: I. Termina voltada para sul. II. Termina em (2,−1). III. Percorreu √5 metros. Quais são verdadeiras?",
    "options": [
      "Somente I",
      "Somente II e III",
      "I, II e III",
      "Somente I e II"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A posição final indicada na II também é verdadeira.",
      "Incorreta: A III confunde distância direta de √5 m com os 3 m percorridos em dois trechos.",
      "Incorreta: A III é falsa: o percurso vale 3 m, embora a distância retilínea seja √5 m.",
      "Correta: Sul→esquerda aponta leste e sul é retomado após virar à direita. A posição é (2,−1), mas a caminhada percorreu 2+1=3 m, não √5 m."
    ],
    "explanation": "Sul→esquerda aponta leste e sul é retomado após virar à direita. A posição é (2,−1), mas a caminhada percorreu 2+1=3 m, não √5 m.",
    "trap": "Confundir comprimento do caminho com a distância direta entre início e fim.",
    "newExample": "Uma pessoa começa em (0,0) voltada para o norte. Anda 4 m, gira à direita, anda 3 m e gira à direita novamente, sem andar depois. Termina em (3,4), voltada para o sul; percorreu 7 m, embora esteja a 5 m do ponto inicial em linha reta.",
    "challenge": "Voltado ao oeste, alguém gira 90 graus à esquerda. Para que direção passa a olhar?",
    "concept": "Norte, leste, sul e oeste formam um ciclo de quatro orientações; direita e esquerda dependem da direção atual.",
    "examTip": "Faça uma tabela com orientação antes do giro, orientação depois do giro e coordenadas após cada movimento.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-004-01",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-004",
    "topic": "Problemas com filas, lugares e rankings",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma fila de N pessoas, se alguém é o 5º da frente e o 8º de trás, então N=12.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O total é 5+8−1=12, porque a mesma pessoa entra nas duas contagens das extremidades.",
      "Incorreta: A contagem inclusiva permite somar 5 e 8, retirando uma ocorrência duplicada da própria pessoa."
    ],
    "explanation": "O total é 5+8−1=12, porque a mesma pessoa entra nas duas contagens das extremidades.",
    "trap": "Somar as duas posições sem subtrair a pessoa contada nas duas direções.",
    "newExample": "Maria está em 6º lugar a partir da frente e em 9º a partir de trás. A fila tem 6+9−1=14 pessoas. Existem cinco antes dela e oito depois; 5+1+8=14 confirma o cálculo.",
    "challenge": "Uma pessoa é 7ª da frente e 5ª de trás. Quantas pessoas há ao todo?",
    "concept": "Uma posição é inclusiva: quem ocupa a quinta posição tem quatro pessoas antes, não cinco.",
    "examTip": "Escreva F+T=N+1 antes de substituir números; para posições entre pessoas, subtraia também os extremos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-004-02",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-004",
    "topic": "Problemas com filas, lugares e rankings",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Uma fila tem 10 pessoas. Associe 1.3º da frente 2.7º da frente 3.10º da frente à posição contada de trás: A)1º B)4º C)8º.",
    "options": [
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-A, 2-B, 3-C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Em dez pessoas, posição de trás=11−posição da frente; assim 3→8 (C), 7→4 (B) e 10→1 (A).",
      "Incorreta: A 3ª pessoa da frente é a 8ª de trás, não a 4ª.",
      "Incorreta: A 7ª pessoa da frente é a 4ª de trás, não a 1ª.",
      "Incorreta: A última da frente é a primeira de trás, não a oitava."
    ],
    "explanation": "Em dez pessoas, posição de trás=11−posição da frente; assim 3→8 (C), 7→4 (B) e 10→1 (A).",
    "trap": "Esquecer que a soma das posições de frente e de trás deve ser N+1.",
    "newExample": "Maria está em 6º lugar a partir da frente e em 9º a partir de trás. A fila tem 6+9−1=14 pessoas. Existem cinco antes dela e oito depois; 5+1+8=14 confirma o cálculo.",
    "challenge": "Uma pessoa é 7ª da frente e 5ª de trás. Quantas pessoas há ao todo?",
    "concept": "Uma posição é inclusiva: quem ocupa a quinta posição tem quatro pessoas antes, não cinco.",
    "examTip": "Escreva F+T=N+1 antes de substituir números; para posições entre pessoas, subtraia também os extremos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-004-03",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-004",
    "topic": "Problemas com filas, lugares e rankings",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Uma fila tem 18 pessoas e Joana é a 6ª da frente. Analise: I. Joana é 13ª de trás. II. Há 12 pessoas atrás dela. III. Há seis pessoas à sua frente. Qual sequência V/F é correta?",
    "options": [
      "V, F, V",
      "V, V, F",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda afirmação é verdadeira, porque são doze pessoas atrás da posição 6.",
      "Correta: A posição de trás é 18−6+1=13; há 18−6=12 atrás e apenas 6−1=5 pessoas à frente.",
      "Incorreta: A primeira é verdadeira: 13ª de trás representa a sexta posição de frente.",
      "Incorreta: A terceira é falsa porque a própria Joana ocupa a sexta posição, restando cinco à frente."
    ],
    "explanation": "A posição de trás é 18−6+1=13; há 18−6=12 atrás e apenas 6−1=5 pessoas à frente.",
    "trap": "Tratar o número da posição como a quantidade de pessoas anteriores.",
    "newExample": "Maria está em 6º lugar a partir da frente e em 9º a partir de trás. A fila tem 6+9−1=14 pessoas. Existem cinco antes dela e oito depois; 5+1+8=14 confirma o cálculo.",
    "challenge": "Uma pessoa é 7ª da frente e 5ª de trás. Quantas pessoas há ao todo?",
    "concept": "Uma posição é inclusiva: quem ocupa a quinta posição tem quatro pessoas antes, não cinco.",
    "examTip": "Escreva F+T=N+1 antes de substituir números; para posições entre pessoas, subtraia também os extremos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-004-04",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-004",
    "topic": "Problemas com filas, lugares e rankings",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em um ranking sem empates, Pedro ocupa o 4º lugar e Regina o 11º, contando a partir do primeiro. Quantos participantes estão estritamente entre Pedro e Regina?",
    "options": [
      "5",
      "7",
      "6",
      "8"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Cinco participantes não incluem todas as posições entre o quarto e o décimo primeiro.",
      "Incorreta: Sete é a diferença dos índices, que inclui um dos extremos na contagem.",
      "Correta: As posições internas são 5,6,7,8,9 e 10; portanto são 11−4−1=6 pessoas entre os dois.",
      "Incorreta: Oito contaria indevidamente os próprios extremos ou extrapolaria o intervalo."
    ],
    "explanation": "As posições internas são 5,6,7,8,9 e 10; portanto são 11−4−1=6 pessoas entre os dois.",
    "trap": "Não subtrair uma unidade ao contar quantos elementos ficam entre duas posições.",
    "newExample": "Maria está em 6º lugar a partir da frente e em 9º a partir de trás. A fila tem 6+9−1=14 pessoas. Existem cinco antes dela e oito depois; 5+1+8=14 confirma o cálculo.",
    "challenge": "Uma pessoa é 7ª da frente e 5ª de trás. Quantas pessoas há ao todo?",
    "concept": "Uma posição é inclusiva: quem ocupa a quinta posição tem quatro pessoas antes, não cinco.",
    "examTip": "Escreva F+T=N+1 antes de substituir números; para posições entre pessoas, subtraia também os extremos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-005-01",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-005",
    "topic": "Restrições simultâneas de posição",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se A ocupa a primeira posição e B está antes de C, então B deve estar imediatamente antes de C.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A relação de precedência não obriga posições consecutivas, salvo se o enunciado disser imediatamente.",
      "Correta: A pista B antes de C permite pessoas entre eles; a adjacência não foi exigida pela informação fornecida."
    ],
    "explanation": "A pista B antes de C permite pessoas entre eles; a adjacência não foi exigida pela informação fornecida.",
    "trap": "Acrescentar uma restrição de vizinhança que não está entre as pistas.",
    "newExample": "Quatro pessoas A, B, C e D ocupam quatro lugares. A fica na posição 1, B imediatamente à esquerda de C e D não pode ocupar a posição 4. As únicas vagas para o bloco B-C seriam 2-3 ou 3-4; a primeira deixaria D em 4, proibido. Logo B=3, C=4 e D=2. A ordem é A,D,B,C.",
    "challenge": "Em quatro lugares, A está na ponta esquerda, B à esquerda imediata de C e D não está na ponta direita. Qual é a ordem?",
    "concept": "Uma solução válida satisfaz simultaneamente todas as restrições, e unicidade requer excluir as demais disposições.",
    "examTip": "Teste primeiro os blocos e as posições proibidas; uma única pista negativa pode eliminar uma alternativa inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-005-02",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-005",
    "topic": "Restrições simultâneas de posição",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Cinco pessoas A,B,C,D,E ocupam lugares 1 a 5. A está no 1, E no 5, B imediatamente à esquerda de C e D não ocupa a posição 2. Complete: posição(B)=__ e posição(D)=__.",
    "options": [
      "3 e 2",
      "2 e 4",
      "3 e 4",
      "2 e 3"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Caso B fique em 3, D seria obrigado a ocupar 2, contrariando o enunciado.",
      "Correta: B-C deve ocupar 2-3 ou 3-4; a segunda opção colocaria D no lugar 2, proibido. Logo B=2, C=3, D=4.",
      "Incorreta: O bloco 3-4 também colocaria D na posição 2, e não na 4.",
      "Incorreta: D não ocupa 3, pois 3 deve ser de C quando B ocupa 2."
    ],
    "explanation": "B-C deve ocupar 2-3 ou 3-4; a segunda opção colocaria D no lugar 2, proibido. Logo B=2, C=3, D=4.",
    "trap": "Ignorar uma condição negativa depois de posicionar o bloco consecutivo.",
    "newExample": "Quatro pessoas A, B, C e D ocupam quatro lugares. A fica na posição 1, B imediatamente à esquerda de C e D não pode ocupar a posição 4. As únicas vagas para o bloco B-C seriam 2-3 ou 3-4; a primeira deixaria D em 4, proibido. Logo B=3, C=4 e D=2. A ordem é A,D,B,C.",
    "challenge": "Em quatro lugares, A está na ponta esquerda, B à esquerda imediata de C e D não está na ponta direita. Qual é a ordem?",
    "concept": "Uma solução válida satisfaz simultaneamente todas as restrições, e unicidade requer excluir as demais disposições.",
    "examTip": "Teste primeiro os blocos e as posições proibidas; uma única pista negativa pode eliminar uma alternativa inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-005-03",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-005",
    "topic": "Restrições simultâneas de posição",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Cinco pessoas A,B,C,D,E ocupam lugares consecutivos. A é a primeira, E a última, B imediatamente antes de C e D não está na segunda posição. Julgue: I. D é o quarto. II. C é o terceiro. III. B é o terceiro. Quais são necessárias?",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A segunda afirmação também é consequência da disposição única.",
      "Correta: A disposição única é A-B-C-D-E. Portanto D está em 4, C em 3 e B em 2; I e II são verdadeiras.",
      "Incorreta: A terceira é falsa, pois B ocupa a segunda posição, não a terceira.",
      "Incorreta: A terceira é falsa: o terceiro lugar pertence a C, não a B."
    ],
    "explanation": "A disposição única é A-B-C-D-E. Portanto D está em 4, C em 3 e B em 2; I e II são verdadeiras.",
    "trap": "Verificar apenas uma pista e esquecer o bloqueio do segundo lugar para D.",
    "newExample": "Quatro pessoas A, B, C e D ocupam quatro lugares. A fica na posição 1, B imediatamente à esquerda de C e D não pode ocupar a posição 4. As únicas vagas para o bloco B-C seriam 2-3 ou 3-4; a primeira deixaria D em 4, proibido. Logo B=3, C=4 e D=2. A ordem é A,D,B,C.",
    "challenge": "Em quatro lugares, A está na ponta esquerda, B à esquerda imediata de C e D não está na ponta direita. Qual é a ordem?",
    "concept": "Uma solução válida satisfaz simultaneamente todas as restrições, e unicidade requer excluir as demais disposições.",
    "examTip": "Teste primeiro os blocos e as posições proibidas; uma única pista negativa pode eliminar uma alternativa inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-09-005-04",
    "moduleId": "RAC-09",
    "subtopicId": "RAC-09-005",
    "topic": "Restrições simultâneas de posição",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma apresentação, A fica na primeira posição e B na quinta. C fala imediatamente depois de D, e E não fala na segunda posição. Cada uma das cinco pessoas fala uma vez. Qual é a ordem única?",
    "options": [
      "A, E, D, C, B",
      "A, D, C, E, B",
      "A, D, E, C, B",
      "A, C, D, E, B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O bloco D-C até poderia aparecer em 3-4, mas E ficaria em 2, o que é proibido.",
      "Correta: O bloco D-C ocupa 2-3 ou 3-4; se ocupasse 3-4, E sobraria para 2, proibido. Assim D=2, C=3 e E=4.",
      "Incorreta: C precisa vir imediatamente após D, o que não acontece com E entre eles.",
      "Incorreta: C não pode aparecer antes de D, pois a pista fixa D imediatamente antes de C."
    ],
    "explanation": "O bloco D-C ocupa 2-3 ou 3-4; se ocupasse 3-4, E sobraria para 2, proibido. Assim D=2, C=3 e E=4.",
    "trap": "Esquecer que a pista de posição proibida elimina uma das duas posições possíveis do bloco.",
    "newExample": "Quatro pessoas A, B, C e D ocupam quatro lugares. A fica na posição 1, B imediatamente à esquerda de C e D não pode ocupar a posição 4. As únicas vagas para o bloco B-C seriam 2-3 ou 3-4; a primeira deixaria D em 4, proibido. Logo B=3, C=4 e D=2. A ordem é A,D,B,C.",
    "challenge": "Em quatro lugares, A está na ponta esquerda, B à esquerda imediata de C e D não está na ponta direita. Qual é a ordem?",
    "concept": "Uma solução válida satisfaz simultaneamente todas as restrições, e unicidade requer excluir as demais disposições.",
    "examTip": "Teste primeiro os blocos e as posições proibidas; uma única pista negativa pode eliminar uma alternativa inteira.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-001-01",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-001",
    "topic": "Quadros de associação entre pessoas e atributos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma tabela de associação um a um entre três pessoas e três tarefas distintas, confirmar que Ana realiza a tarefa X elimina X das possibilidades das outras pessoas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Como a tarefa X só pode pertencer a uma pessoa, sua confirmação para Ana proíbe a associação X com as demais.",
      "Incorreta: A exclusividade explicitada no enunciado permite riscar a coluna X para todas as outras pessoas."
    ],
    "explanation": "Como a tarefa X só pode pertencer a uma pessoa, sua confirmação para Ana proíbe a associação X com as demais.",
    "trap": "Aplicar essa exclusão sem verificar se o enunciado exige tarefas distintas.",
    "newExample": "Ana, Beto e Carla exercem, sem repetição, funções de caixa, arquivo e protocolo. Ana está no protocolo; Beto não está no arquivo. Sobram caixa e arquivo para Beto e Carla, respectivamente. Logo Beto é caixa e Carla está no arquivo.",
    "challenge": "Se uma pessoa foi confirmada no protocolo, quais células da mesma coluna ficam disponíveis para outras pessoas?",
    "concept": "Em uma correspondência bijetiva, cada pessoa recebe um atributo único e cada atributo pertence a uma só pessoa.",
    "examTip": "Procure \"sem repetição\" e risque linha e coluna somente após confirmar uma associação exclusiva.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-001-02",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-001",
    "topic": "Quadros de associação entre pessoas e atributos",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Ana, Beto e Carla recebem cartões vermelho, verde e azul, sem repetição. Ana recebeu vermelho e Beto não recebeu azul. Associe 1.Ana 2.Beto 3.Carla às cores X)azul Y)vermelho Z)verde.",
    "options": [
      "1-Y, 2-Z, 3-X",
      "1-Y, 2-X, 3-Z",
      "1-X, 2-Z, 3-Y",
      "1-Z, 2-Y, 3-X"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Ana=vermelho (Y); Beto não pode azul nem vermelho, logo verde (Z); Carla recebe azul (X).",
      "Incorreta: Beto não recebeu azul, portanto não pode ser associado à coluna X.",
      "Incorreta: Ana recebeu vermelho, e não azul, contrariando a terceira associação.",
      "Incorreta: Ana não recebeu verde e Beto não recebeu vermelho, ao contrário do que afirma a opção."
    ],
    "explanation": "Ana=vermelho (Y); Beto não pode azul nem vermelho, logo verde (Z); Carla recebe azul (X).",
    "trap": "Ignorar a exclusividade da categoria depois de preencher uma correspondência.",
    "newExample": "Ana, Beto e Carla exercem, sem repetição, funções de caixa, arquivo e protocolo. Ana está no protocolo; Beto não está no arquivo. Sobram caixa e arquivo para Beto e Carla, respectivamente. Logo Beto é caixa e Carla está no arquivo.",
    "challenge": "Se uma pessoa foi confirmada no protocolo, quais células da mesma coluna ficam disponíveis para outras pessoas?",
    "concept": "Em uma correspondência bijetiva, cada pessoa recebe um atributo único e cada atributo pertence a uma só pessoa.",
    "examTip": "Procure \"sem repetição\" e risque linha e coluna somente após confirmar uma associação exclusiva.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-001-03",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-001",
    "topic": "Quadros de associação entre pessoas e atributos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Lia, Nilo e Rosa ocupam, sem repetição, os setores caixa, arquivo e protocolo. Lia não está no arquivo nem no protocolo; Nilo não está no arquivo. Em que setor trabalha Rosa?",
    "options": [
      "Caixa",
      "Protocolo",
      "Arquivo",
      "Não é possível determinar"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Caixa já foi atribuído a Lia e não pode ser repetido.",
      "Incorreta: Protocolo é o único setor viável para Nilo após atribuir caixa a Lia.",
      "Correta: Lia ocupa caixa por exclusão; restam arquivo e protocolo. Nilo não pode arquivo, logo ocupa protocolo, sobrando arquivo para Rosa.",
      "Incorreta: As pistas produzem exatamente uma distribuição, não uma indeterminação."
    ],
    "explanation": "Lia ocupa caixa por exclusão; restam arquivo e protocolo. Nilo não pode arquivo, logo ocupa protocolo, sobrando arquivo para Rosa.",
    "trap": "Ignorar a propagação de exclusões para outras linhas da tabela.",
    "newExample": "Ana, Beto e Carla exercem, sem repetição, funções de caixa, arquivo e protocolo. Ana está no protocolo; Beto não está no arquivo. Sobram caixa e arquivo para Beto e Carla, respectivamente. Logo Beto é caixa e Carla está no arquivo.",
    "challenge": "Se uma pessoa foi confirmada no protocolo, quais células da mesma coluna ficam disponíveis para outras pessoas?",
    "concept": "Em uma correspondência bijetiva, cada pessoa recebe um atributo único e cada atributo pertence a uma só pessoa.",
    "examTip": "Procure \"sem repetição\" e risque linha e coluna somente após confirmar uma associação exclusiva.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-001-04",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-001",
    "topic": "Quadros de associação entre pessoas e atributos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Quatro servidores A,B,C,D recebem uma tarefa distinta entre protocolo, arquivo, triagem e financeiro. A fica com protocolo; C, com arquivo; B não recebe financeiro; D não recebe triagem. Quem recebe financeiro?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A já recebeu protocolo e nenhuma tarefa pode ser repetida.",
      "Incorreta: B não recebe financeiro por uma pista explícita e, portanto, assume triagem.",
      "Incorreta: C já recebeu arquivo, de modo que não pode assumir outra tarefa distinta.",
      "Correta: Depois de fixar A=protocolo e C=arquivo, restam triagem e financeiro para B e D. B não pode financeiro, então B=triagem e D=financeiro."
    ],
    "explanation": "Depois de fixar A=protocolo e C=arquivo, restam triagem e financeiro para B e D. B não pode financeiro, então B=triagem e D=financeiro.",
    "trap": "Desconsiderar as tarefas já ocupadas por outras pessoas no quadro de associação.",
    "newExample": "Ana, Beto e Carla exercem, sem repetição, funções de caixa, arquivo e protocolo. Ana está no protocolo; Beto não está no arquivo. Sobram caixa e arquivo para Beto e Carla, respectivamente. Logo Beto é caixa e Carla está no arquivo.",
    "challenge": "Se uma pessoa foi confirmada no protocolo, quais células da mesma coluna ficam disponíveis para outras pessoas?",
    "concept": "Em uma correspondência bijetiva, cada pessoa recebe um atributo único e cada atributo pertence a uma só pessoa.",
    "examTip": "Procure \"sem repetição\" e risque linha e coluna somente após confirmar uma associação exclusiva.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-002-01",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-002",
    "topic": "Construção de tabelas de possibilidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma correspondência de pessoas com cores, se sobraram azul e verde como opções para B, é correto concluir que B necessariamente recebeu azul.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A presença de azul como possibilidade não exclui verde, por isso não existe atribuição única.",
      "Correta: Ter duas possibilidades distintas para B significa que nenhuma delas é obrigatória sem pista complementar."
    ],
    "explanation": "Ter duas possibilidades distintas para B significa que nenhuma delas é obrigatória sem pista complementar.",
    "trap": "Confundir uma alternativa possível com uma conclusão necessária.",
    "newExample": "A, B e C apresentam trabalhos em turnos manhã, tarde e noite, sem repetição. A não é manhã nem noite, logo A=tarde. C não é manhã, e tarde já foi usada; logo C=noite. Portanto B=manhã. A tabela mostra somente uma possibilidade por pessoa ao final.",
    "challenge": "Se para B restam as opções azul e verde, é correto afirmar que B certamente escolheu azul?",
    "concept": "Uma possibilidade não contradita continua em aberto; só a exclusão de todas as outras fixa uma resposta.",
    "examTip": "Ao preencher a grade, separe os fatos confirmados (✓) dos cenários ainda possíveis (?).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-002-02",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-002",
    "topic": "Construção de tabelas de possibilidades",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "A,B,C apresentarão trabalhos em segunda, terça e quarta, sem repetição. A apresenta na terça; B não apresenta na segunda. Julgue I. B apresenta na quarta. II. C apresenta na segunda. III. A apresenta na quarta. Qual é a sequência V/F?",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A ocupa terça, B não pode segunda nem terça e assume quarta; C ocupa segunda. As duas primeiras são verdadeiras e a última é falsa.",
      "Incorreta: A segunda também é verdadeira porque C fica com segunda após atribuir terça e quarta.",
      "Incorreta: A primeira é verdadeira e a terceira falsa, porque terça é o dia de A.",
      "Incorreta: A terceira afirmação é falsa: A já foi designada para terça-feira."
    ],
    "explanation": "A ocupa terça, B não pode segunda nem terça e assume quarta; C ocupa segunda. As duas primeiras são verdadeiras e a última é falsa.",
    "trap": "Esquecer que os dias são exclusivos quando se elimina opções na tabela.",
    "newExample": "A, B e C apresentam trabalhos em turnos manhã, tarde e noite, sem repetição. A não é manhã nem noite, logo A=tarde. C não é manhã, e tarde já foi usada; logo C=noite. Portanto B=manhã. A tabela mostra somente uma possibilidade por pessoa ao final.",
    "challenge": "Se para B restam as opções azul e verde, é correto afirmar que B certamente escolheu azul?",
    "concept": "Uma possibilidade não contradita continua em aberto; só a exclusão de todas as outras fixa uma resposta.",
    "examTip": "Ao preencher a grade, separe os fatos confirmados (✓) dos cenários ainda possíveis (?).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-002-03",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-002",
    "topic": "Construção de tabelas de possibilidades",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Mara, Nina e Olga farão avaliações, uma por dia, em terça, quarta e sexta. Mara fará na terça; Nina não fará na quarta; Olga não fará na sexta. Em que dia Olga fará a avaliação?",
    "options": [
      "Terça",
      "Sexta",
      "Quarta",
      "Não pode ser determinado"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Terça já pertence a Mara, e os dias não podem ser repetidos.",
      "Incorreta: Sexta será de Nina, já que Nina não pode quarta nem terça.",
      "Correta: Com terça ocupada por Mara, Nina só pode sexta, porque não faz quarta. Sobra quarta para Olga, coerentemente com a pista de que não faz sexta.",
      "Incorreta: A exclusividade e as restrições indicam uma única distribuição dos dias."
    ],
    "explanation": "Com terça ocupada por Mara, Nina só pode sexta, porque não faz quarta. Sobra quarta para Olga, coerentemente com a pista de que não faz sexta.",
    "trap": "Ignorar a eliminação conjunta de dias já atribuídos e dias proibidos.",
    "newExample": "A, B e C apresentam trabalhos em turnos manhã, tarde e noite, sem repetição. A não é manhã nem noite, logo A=tarde. C não é manhã, e tarde já foi usada; logo C=noite. Portanto B=manhã. A tabela mostra somente uma possibilidade por pessoa ao final.",
    "challenge": "Se para B restam as opções azul e verde, é correto afirmar que B certamente escolheu azul?",
    "concept": "Uma possibilidade não contradita continua em aberto; só a exclusão de todas as outras fixa uma resposta.",
    "examTip": "Ao preencher a grade, separe os fatos confirmados (✓) dos cenários ainda possíveis (?).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-002-04",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-002",
    "topic": "Construção de tabelas de possibilidades",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Ana, Beto e Caio usam, sem repetição, as cores vermelho, verde e azul. Sabe-se apenas que Ana não usa vermelho e Beto não usa verde. Quantas distribuições distintas satisfazem simultaneamente as duas pistas?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Faltaria contar a opção Ana verde, Beto azul, Caio vermelho.",
      "Correta: Há três permutações válidas: (Ana verde, Beto vermelho, Caio azul); (Ana verde, Beto azul, Caio vermelho); (Ana azul, Beto vermelho, Caio verde).",
      "Incorreta: Quatro inclui pelo menos uma distribuição proibida pela pista de Ana ou Beto.",
      "Incorreta: Há mais de um arranjo compatível; as pistas não identificam uma distribuição única."
    ],
    "explanation": "Há três permutações válidas: (Ana verde, Beto vermelho, Caio azul); (Ana verde, Beto azul, Caio vermelho); (Ana azul, Beto vermelho, Caio verde).",
    "trap": "Assumir uma atribuição única quando o quadro ainda admite vários casos.",
    "newExample": "A, B e C apresentam trabalhos em turnos manhã, tarde e noite, sem repetição. A não é manhã nem noite, logo A=tarde. C não é manhã, e tarde já foi usada; logo C=noite. Portanto B=manhã. A tabela mostra somente uma possibilidade por pessoa ao final.",
    "challenge": "Se para B restam as opções azul e verde, é correto afirmar que B certamente escolheu azul?",
    "concept": "Uma possibilidade não contradita continua em aberto; só a exclusão de todas as outras fixa uma resposta.",
    "examTip": "Ao preencher a grade, separe os fatos confirmados (✓) dos cenários ainda possíveis (?).",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-003-01",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-003",
    "topic": "Pistas negativas e exclusões",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se três cores distintas são vermelho, azul e verde, e uma pessoa não recebe azul nem verde, ela necessariamente recebe vermelho.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Azul e verde foram descartados e a lista contém somente essas três possibilidades; resta vermelho.",
      "Incorreta: A exclusão das outras duas cores deixa vermelho como a única categoria possível."
    ],
    "explanation": "Azul e verde foram descartados e a lista contém somente essas três possibilidades; resta vermelho.",
    "trap": "Concluir por exclusão quando existem outras cores não mencionadas, condição que aqui não ocorre.",
    "newExample": "Três pessoas, Lia, Mauro e Nara, usam cartões vermelho, azul e verde, um de cada cor. Lia não tem azul nem verde, então é vermelho. Mauro não tem verde, então é azul (vermelho já ocupado). Nara tem verde. A solução é única, e todas as pistas são satisfeitas.",
    "challenge": "Se há três cores possíveis, vermelho, azul e verde, e sabemos apenas que X não usa azul, qual cor X usa?",
    "concept": "Uma restrição negativa elimina combinações, mas não confirma automaticamente a alternativa restante se houver várias.",
    "examTip": "Depois de negar uma opção, conte quantas continuam possíveis; só conclua quando sobrar uma.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-003-02",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-003",
    "topic": "Pistas negativas e exclusões",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "A, B e C usam cartões azul, verde e vermelho, sem repetição. A não usa vermelho nem verde; B não usa vermelho. Complete: A=__ e B=__.",
    "options": [
      "verde; azul",
      "azul; verde",
      "azul; vermelho",
      "vermelho; verde"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A não pode verde, que foi expressamente excluído para essa pessoa.",
      "Correta: A não pode vermelho nem verde e fica com azul. B não pode vermelho e azul já foi ocupado, de modo que B fica com verde.",
      "Incorreta: B foi informado como não usuário do vermelho, de modo que a segunda lacuna é inválida.",
      "Incorreta: A foi explicitamente excluído da cor vermelha e por isso não pode recebê-la."
    ],
    "explanation": "A não pode vermelho nem verde e fica com azul. B não pode vermelho e azul já foi ocupado, de modo que B fica com verde.",
    "trap": "Atribuir a alguém uma cor que já foi eliminada por pista negativa.",
    "newExample": "Três pessoas, Lia, Mauro e Nara, usam cartões vermelho, azul e verde, um de cada cor. Lia não tem azul nem verde, então é vermelho. Mauro não tem verde, então é azul (vermelho já ocupado). Nara tem verde. A solução é única, e todas as pistas são satisfeitas.",
    "challenge": "Se há três cores possíveis, vermelho, azul e verde, e sabemos apenas que X não usa azul, qual cor X usa?",
    "concept": "Uma restrição negativa elimina combinações, mas não confirma automaticamente a alternativa restante se houver várias.",
    "examTip": "Depois de negar uma opção, conte quantas continuam possíveis; só conclua quando sobrar uma.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-003-03",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-003",
    "topic": "Pistas negativas e exclusões",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "A, B e C recebem cores distintas dentre vermelho, azul e verde. A não usa vermelho nem verde, e B não usa vermelho. Julgue: I. A usa azul. II. B usa vermelho. III. C usa vermelho. Quais são verdadeiras?",
    "options": [
      "Somente I",
      "Somente I e III",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A terceira também é verdadeira porque vermelho sobra para C.",
      "Correta: A só pode azul. B não pode vermelho e azul está ocupado, ficando verde. C recebe vermelho. Portanto I e III são verdadeiras.",
      "Incorreta: A segunda é falsa, já que B foi explicitamente excluído de vermelho.",
      "Incorreta: A segunda é falsa: a distribuição correta é A azul, B verde, C vermelho."
    ],
    "explanation": "A só pode azul. B não pode vermelho e azul está ocupado, ficando verde. C recebe vermelho. Portanto I e III são verdadeiras.",
    "trap": "Transformar uma negação explícita em associação positiva.",
    "newExample": "Três pessoas, Lia, Mauro e Nara, usam cartões vermelho, azul e verde, um de cada cor. Lia não tem azul nem verde, então é vermelho. Mauro não tem verde, então é azul (vermelho já ocupado). Nara tem verde. A solução é única, e todas as pistas são satisfeitas.",
    "challenge": "Se há três cores possíveis, vermelho, azul e verde, e sabemos apenas que X não usa azul, qual cor X usa?",
    "concept": "Uma restrição negativa elimina combinações, mas não confirma automaticamente a alternativa restante se houver várias.",
    "examTip": "Depois de negar uma opção, conte quantas continuam possíveis; só conclua quando sobrar uma.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-003-04",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-003",
    "topic": "Pistas negativas e exclusões",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Ana, Beto, Carla e Davi trabalham, cada um em um dia distinto: segunda, terça, quarta e quinta. Ana trabalha na segunda; Beto não trabalha na terça nem na quinta; Carla não trabalha na quarta; Davi não trabalha na quinta. Em que dia trabalha Carla?",
    "options": [
      "Terça",
      "Quarta",
      "Segunda",
      "Quinta"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Terça é ocupada por Davi, pois segunda e quarta já foram atribuídas e ele não pode quinta.",
      "Incorreta: Beto ocupa quarta pela exclusão de terça e quinta após segunda ser atribuída a Ana.",
      "Incorreta: Segunda já pertence a Ana e os dias foram declarados distintos.",
      "Correta: Ana=segunda; Beto não pode terça ou quinta e fica com quarta. Davi não pode quinta e ocupa terça; Carla recebe quinta."
    ],
    "explanation": "Ana=segunda; Beto não pode terça ou quinta e fica com quarta. Davi não pode quinta e ocupa terça; Carla recebe quinta.",
    "trap": "Esquecer que depois de determinar Beto na quarta, uma pista negativa de Davi determina terça.",
    "newExample": "Três pessoas, Lia, Mauro e Nara, usam cartões vermelho, azul e verde, um de cada cor. Lia não tem azul nem verde, então é vermelho. Mauro não tem verde, então é azul (vermelho já ocupado). Nara tem verde. A solução é única, e todas as pistas são satisfeitas.",
    "challenge": "Se há três cores possíveis, vermelho, azul e verde, e sabemos apenas que X não usa azul, qual cor X usa?",
    "concept": "Uma restrição negativa elimina combinações, mas não confirma automaticamente a alternativa restante se houver várias.",
    "examTip": "Depois de negar uma opção, conte quantas continuam possíveis; só conclua quando sobrar uma.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-004-01",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-004",
    "topic": "Dedução por implicações encadeadas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Das premissas P→Q e Q verdadeira, pode-se concluir necessariamente P verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A implicação não funciona como equivalência; Q verdadeiro não obriga P verdadeiro.",
      "Correta: A afirmação do consequente é falaciosa: Q pode ser verdadeira mesmo quando P é falsa, sem violar a condicional."
    ],
    "explanation": "A afirmação do consequente é falaciosa: Q pode ser verdadeira mesmo quando P é falsa, sem violar a condicional.",
    "trap": "Inverter uma condicional como se fosse um bicondicional.",
    "newExample": "Considere P=\"Ana é responsável pelo arquivo\", Q=\"Beto atende o balcão\" e R=\"Carla trabalha à tarde\". Sabemos P→Q e Q→R. Se Ana é responsável pelo arquivo, então Q é verdadeiro e, em seguida, R também; Carla trabalha à tarde. Sem saber P, a verdade de R não provaria P.",
    "challenge": "Se P→Q e Q→R e R é falso, o que podemos deduzir sobre P?",
    "concept": "O silogismo hipotético estabelece (P→Q) e (Q→R) portanto P→R.",
    "examTip": "Anote P→Q→R; confirme o antecedente antes de usar modus ponens, ou negue o consequente para modus tollens.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-004-02",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-004",
    "topic": "Dedução por implicações encadeadas",
    "type": "classica",
    "difficulty": "media",
    "stem": "São dadas as premissas P→Q e Q→R, além do fato de P ser verdadeira. Qual consequência é logicamente obrigatória?",
    "options": [
      "R é verdadeira.",
      "P é falsa.",
      "R é falsa.",
      "Não se pode concluir nada sobre Q."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: P verdadeira e P→Q obrigam Q verdadeira; Q verdadeira e Q→R obrigam R verdadeira pela cadeia de modus ponens.",
      "Incorreta: P é um dado verdadeiro do enunciado e não pode ser negado na conclusão.",
      "Incorreta: R falsa violaria a implicação Q→R com Q verdadeira.",
      "Incorreta: É possível concluir Q verdadeira diretamente da primeira condicional e de P verdadeira."
    ],
    "explanation": "P verdadeira e P→Q obrigam Q verdadeira; Q verdadeira e Q→R obrigam R verdadeira pela cadeia de modus ponens.",
    "trap": "Ignorar a propagação da verdade pelos antecedentes confirmados.",
    "newExample": "Considere P=\"Ana é responsável pelo arquivo\", Q=\"Beto atende o balcão\" e R=\"Carla trabalha à tarde\". Sabemos P→Q e Q→R. Se Ana é responsável pelo arquivo, então Q é verdadeiro e, em seguida, R também; Carla trabalha à tarde. Sem saber P, a verdade de R não provaria P.",
    "challenge": "Se P→Q e Q→R e R é falso, o que podemos deduzir sobre P?",
    "concept": "O silogismo hipotético estabelece (P→Q) e (Q→R) portanto P→R.",
    "examTip": "Anote P→Q→R; confirme o antecedente antes de usar modus ponens, ou negue o consequente para modus tollens.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-004-03",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-004",
    "topic": "Dedução por implicações encadeadas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. Modus ponens: P→Q e P. 2. Modus tollens: P→Q e ¬Q. 3. Afirmação do consequente: P→Q e Q. Às conclusões A)Inferir P é inválido B)Inferir Q é válido C)Inferir ¬P é válido.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Modus ponens conclui Q (B); modus tollens conclui ¬P (C); afirmar Q e concluir P é falácia (A).",
      "Incorreta: Modus ponens infere Q, não ¬P; e modus tollens infere ¬P, não Q.",
      "Incorreta: A afirmação do consequente é o argumento inválido, não a aplicação de modus tollens.",
      "Incorreta: Modus ponens é válido e não pertence à classe de afirmação inválida do consequente."
    ],
    "explanation": "Modus ponens conclui Q (B); modus tollens conclui ¬P (C); afirmar Q e concluir P é falácia (A).",
    "trap": "Trocar a direção das inferências válidas de cada regra lógica.",
    "newExample": "Considere P=\"Ana é responsável pelo arquivo\", Q=\"Beto atende o balcão\" e R=\"Carla trabalha à tarde\". Sabemos P→Q e Q→R. Se Ana é responsável pelo arquivo, então Q é verdadeiro e, em seguida, R também; Carla trabalha à tarde. Sem saber P, a verdade de R não provaria P.",
    "challenge": "Se P→Q e Q→R e R é falso, o que podemos deduzir sobre P?",
    "concept": "O silogismo hipotético estabelece (P→Q) e (Q→R) portanto P→R.",
    "examTip": "Anote P→Q→R; confirme o antecedente antes de usar modus ponens, ou negue o consequente para modus tollens.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-004-04",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-004",
    "topic": "Dedução por implicações encadeadas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "São dadas P→Q, Q→R e ¬R. Julgue: I. ¬Q é dedutível. II. ¬P é dedutível. III. P é dedutível. Qual a sequência V/F correta?",
    "options": [
      "V, F, F",
      "F, V, F",
      "V, V, V",
      "V, V, F"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A segunda é verdadeira porque ¬Q permite inferir ¬P pela primeira condicional.",
      "Incorreta: A primeira também é deduzida: R falso força Q falso pela segunda condicional.",
      "Incorreta: A terceira é falsa porque a cadeia obriga ¬P, não P.",
      "Correta: De Q→R e ¬R vem ¬Q; de P→Q e ¬Q vem ¬P, por duas aplicações de modus tollens. Logo III é falsa."
    ],
    "explanation": "De Q→R e ¬R vem ¬Q; de P→Q e ¬Q vem ¬P, por duas aplicações de modus tollens. Logo III é falsa.",
    "trap": "Concluir o antecedente P apesar da negação do consequente ao fim da cadeia.",
    "newExample": "Considere P=\"Ana é responsável pelo arquivo\", Q=\"Beto atende o balcão\" e R=\"Carla trabalha à tarde\". Sabemos P→Q e Q→R. Se Ana é responsável pelo arquivo, então Q é verdadeiro e, em seguida, R também; Carla trabalha à tarde. Sem saber P, a verdade de R não provaria P.",
    "challenge": "Se P→Q e Q→R e R é falso, o que podemos deduzir sobre P?",
    "concept": "O silogismo hipotético estabelece (P→Q) e (Q→R) portanto P→R.",
    "examTip": "Anote P→Q→R; confirme o antecedente antes de usar modus ponens, ou negue o consequente para modus tollens.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-005-01",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-005",
    "topic": "Problemas com múltiplas condições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando o enunciado exige uma associação única entre pessoas e atributos, uma solução deve satisfazer todas as pistas simultaneamente, não apenas a maioria.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cada pista funciona como restrição obrigatória; contrariar uma delas invalida a associação, ainda que outras sejam atendidas.",
      "Incorreta: Uma condição não satisfeita já basta para descartar o cenário proposto como solução."
    ],
    "explanation": "Cada pista funciona como restrição obrigatória; contrariar uma delas invalida a associação, ainda que outras sejam atendidas.",
    "trap": "Aceitar arranjo apenas parcialmente compatível com o conjunto de restrições.",
    "newExample": "Três pessoas A, B e C atendem, sem repetição, em segunda, terça e quarta. A atende na terça; B não atende na quarta; C não atende na segunda. Como terça já foi ocupada, B só pode atender na segunda; consequentemente C atende na quarta. As três condições foram usadas e a solução é única.",
    "challenge": "Se A trabalha na terça e B não trabalha na quarta, com dias distintos segunda, terça e quarta, que dia B ocupa?",
    "concept": "Um problema com várias categorias é uma satisfação de restrições: a solução deve atender a todas as regras.",
    "examTip": "Resolva primeiro as pistas diretas, depois faça eliminações na grade e confira todas as condições ao final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-005-02",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-005",
    "topic": "Problemas com múltiplas condições",
    "type": "classica",
    "difficulty": "media",
    "stem": "Ana, Beto e Caio trabalham, sem repetição, na segunda, terça e quarta. Ana trabalha na terça; Beto não trabalha na quarta. Qual é o dia de Caio?",
    "options": [
      "Segunda",
      "Terça",
      "Quarta",
      "Não é possível determinar"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Segunda já está ocupada por Beto após excluir terça e quarta para ele.",
      "Incorreta: Terça já foi atribuída a Ana, e os dias são distintos.",
      "Correta: Terça pertence a Ana. Beto não pode quarta e não pode terça já ocupada, ficando na segunda; Caio fica na quarta.",
      "Incorreta: As pistas e a exclusividade determinam uma distribuição única."
    ],
    "explanation": "Terça pertence a Ana. Beto não pode quarta e não pode terça já ocupada, ficando na segunda; Caio fica na quarta.",
    "trap": "Não propagar a pista negativa de Beto junto com o dia já ocupado por Ana.",
    "newExample": "Três pessoas A, B e C atendem, sem repetição, em segunda, terça e quarta. A atende na terça; B não atende na quarta; C não atende na segunda. Como terça já foi ocupada, B só pode atender na segunda; consequentemente C atende na quarta. As três condições foram usadas e a solução é única.",
    "challenge": "Se A trabalha na terça e B não trabalha na quarta, com dias distintos segunda, terça e quarta, que dia B ocupa?",
    "concept": "Um problema com várias categorias é uma satisfação de restrições: a solução deve atender a todas as regras.",
    "examTip": "Resolva primeiro as pistas diretas, depois faça eliminações na grade e confira todas as condições ao final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-005-03",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-005",
    "topic": "Problemas com múltiplas condições",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Ana, Beto e Caio usam, sem repetição, cartões vermelho, azul e verde. Ana tem vermelho; Beto não tem verde. Julgue: I. Ana tem vermelho. II. Beto tem verde. III. Caio tem verde. Quais afirmações são verdadeiras?",
    "options": [
      "Somente I",
      "Somente I e III",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A terceira também é verdadeira: Caio fica com a cor verde restante.",
      "Correta: Ana=vermelho, Beto não pode verde nem vermelho já usado, então é azul; Caio fica com verde. I e III são verdadeiras.",
      "Incorreta: A segunda é falsa, porque Beto não possui verde, conforme a pista.",
      "Incorreta: A segunda contraria diretamente a pista de que Beto não recebeu verde."
    ],
    "explanation": "Ana=vermelho, Beto não pode verde nem vermelho já usado, então é azul; Caio fica com verde. I e III são verdadeiras.",
    "trap": "Negligenciar uma pista negativa ao preencher a última linha da tabela.",
    "newExample": "Três pessoas A, B e C atendem, sem repetição, em segunda, terça e quarta. A atende na terça; B não atende na quarta; C não atende na segunda. Como terça já foi ocupada, B só pode atender na segunda; consequentemente C atende na quarta. As três condições foram usadas e a solução é única.",
    "challenge": "Se A trabalha na terça e B não trabalha na quarta, com dias distintos segunda, terça e quarta, que dia B ocupa?",
    "concept": "Um problema com várias categorias é uma satisfação de restrições: a solução deve atender a todas as regras.",
    "examTip": "Resolva primeiro as pistas diretas, depois faça eliminações na grade e confira todas as condições ao final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-10-005-04",
    "moduleId": "RAC-10",
    "subtopicId": "RAC-10-005",
    "topic": "Problemas com múltiplas condições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Quatro funcionários A,B,C,D trabalham, um por dia, de segunda a quinta. A atende na terça; B não atende na segunda nem na quinta; C não atende na quarta; D não atende na segunda. Qual é a distribuição?",
    "options": [
      "A terça, B quarta, C segunda, D quinta",
      "A terça, B quarta, C quinta, D segunda",
      "A terça, B segunda, C quinta, D quarta",
      "A quarta, B terça, C segunda, D quinta"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A=terça. B não pode segunda ou quinta e fica quarta. D não pode segunda e, com terça e quarta ocupadas, fica quinta; C recebe segunda.",
      "Incorreta: D foi explicitamente excluído da segunda-feira, portanto a distribuição viola uma pista.",
      "Incorreta: B foi explicitamente excluído da segunda-feira; não pode recebê-la.",
      "Incorreta: A foi fixado na terça-feira; a alternativa coloca A na quarta-feira."
    ],
    "explanation": "A=terça. B não pode segunda ou quinta e fica quarta. D não pode segunda e, com terça e quarta ocupadas, fica quinta; C recebe segunda.",
    "trap": "Escolher uma permutação que atende algumas restrições, mas contradiz ao menos uma pista.",
    "newExample": "Três pessoas A, B e C atendem, sem repetição, em segunda, terça e quarta. A atende na terça; B não atende na quarta; C não atende na segunda. Como terça já foi ocupada, B só pode atender na segunda; consequentemente C atende na quarta. As três condições foram usadas e a solução é única.",
    "challenge": "Se A trabalha na terça e B não trabalha na quarta, com dias distintos segunda, terça e quarta, que dia B ocupa?",
    "concept": "Um problema com várias categorias é uma satisfação de restrições: a solução deve atender a todas as regras.",
    "examTip": "Resolva primeiro as pistas diretas, depois faça eliminações na grade e confira todas as condições ao final.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
{
    "id": "Q-RAC-11-001-01",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-001",
    "topic": "Problemas de idades e relações entre quantidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ana tem hoje cinco anos a mais que Bruno. Daqui a oito anos, a diferença de idade entre eles será de treze anos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A diferença de cinco anos é constante; os oito anos mudam a idade de ambos, não a diferença.",
      "Correta: Oito anos são somados à idade de ambos. A diferença não aumenta: (B+5+8)−(B+8)=5 anos."
    ],
    "explanation": "Oito anos são somados à idade de ambos. A diferença não aumenta: (B+5+8)−(B+8)=5 anos.",
    "trap": "Confundir passagem do tempo com aumento da diferença de idades.",
    "newExample": "A soma das idades de Caio e Duda é 46; Caio tem oito anos a mais. Com Duda=x e Caio=x+8, temos 2x+8=46, de onde x=19 e Caio=27. Conferência: 19+27=46 e 27−19=8.",
    "challenge": "Há quatro anos, Marta tinha o triplo da idade de Nina; hoje somam 44. Quais são as idades atuais?",
    "concept": "Em problemas de idades, o tempo decorrido é adicionado ou subtraído igualmente de todas as idades; a diferença entre duas pessoas permanece constante.",
    "examTip": "Monte primeiro uma pequena tabela “hoje / antes / depois”. Não misture idades de épocas diferentes na mesma equação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-001-02",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-001",
    "topic": "Problemas de idades e relações entre quantidades",
    "type": "caso",
    "difficulty": "media",
    "stem": "Hoje, Caio e Duda somam 46 anos. Caio é oito anos mais velho que Duda. Quantos anos tem Duda?",
    "options": [
      "17 anos",
      "19 anos",
      "21 anos",
      "23 anos"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 17 exigiria Caio=25 e soma 42.",
      "Correta: Se Duda tem x, Caio tem x+8. Então 2x+8=46, x=19, e Caio tem 27. A soma e a diferença conferem.",
      "Incorreta: 21 exigiria Caio=29 e soma 50.",
      "Incorreta: 23 exigiria Caio=31 e soma 54."
    ],
    "explanation": "Se Duda tem x, Caio tem x+8. Então 2x+8=46, x=19, e Caio tem 27. A soma e a diferença conferem.",
    "trap": "Subtrair a diferença apenas uma vez antes de dividir a soma por dois.",
    "newExample": "A soma das idades de Caio e Duda é 46; Caio tem oito anos a mais. Com Duda=x e Caio=x+8, temos 2x+8=46, de onde x=19 e Caio=27. Conferência: 19+27=46 e 27−19=8.",
    "challenge": "Há quatro anos, Marta tinha o triplo da idade de Nina; hoje somam 44. Quais são as idades atuais?",
    "concept": "Em problemas de idades, o tempo decorrido é adicionado ou subtraído igualmente de todas as idades; a diferença entre duas pessoas permanece constante.",
    "examTip": "Monte primeiro uma pequena tabela “hoje / antes / depois”. Não misture idades de épocas diferentes na mesma equação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-001-03",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-001",
    "topic": "Problemas de idades e relações entre quantidades",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Lia tem hoje o dobro da idade de Rui. Daqui a seis anos, a soma das idades será 57. Analise: I. Rui tem hoje 15 anos. II. Lia tem hoje 30 anos. III. Daqui a seis anos, a diferença entre as idades será de 15 anos.",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A II e a III também decorrem de x=15.",
      "Incorreta: A III também é verdadeira, pois a diferença é constante.",
      "Incorreta: A I também é verdadeira, já que Rui tem 15 anos.",
      "Correta: Com Rui=x e Lia=2x, daqui a seis anos 3x+12=57, logo x=15 e 2x=30. A diferença é e continuará 15."
    ],
    "explanation": "Com Rui=x e Lia=2x, daqui a seis anos 3x+12=57, logo x=15 e 2x=30. A diferença é e continuará 15.",
    "trap": "Desprezar que ambas as pessoas envelhecem no mesmo intervalo de seis anos.",
    "newExample": "A soma das idades de Caio e Duda é 46; Caio tem oito anos a mais. Com Duda=x e Caio=x+8, temos 2x+8=46, de onde x=19 e Caio=27. Conferência: 19+27=46 e 27−19=8.",
    "challenge": "Há quatro anos, Marta tinha o triplo da idade de Nina; hoje somam 44. Quais são as idades atuais?",
    "concept": "Em problemas de idades, o tempo decorrido é adicionado ou subtraído igualmente de todas as idades; a diferença entre duas pessoas permanece constante.",
    "examTip": "Monte primeiro uma pequena tabela “hoje / antes / depois”. Não misture idades de épocas diferentes na mesma equação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-001-04",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-001",
    "topic": "Problemas de idades e relações entre quantidades",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Há quatro anos, Marta tinha o triplo da idade de Nina. Hoje as duas somam 44 anos. Qual é a idade atual de Marta?",
    "options": [
      "27 anos",
      "29 anos",
      "31 anos",
      "33 anos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 27 é a idade passada de Marta, não a atual.",
      "Incorreta: 29 não satisfaz simultaneamente a soma e a relação há quatro anos.",
      "Correta: M−4=3(N−4) implica M=3N−8. Como M+N=44, temos 4N=52, N=13 e M=31. Há quatro anos: 27 e 9.",
      "Incorreta: 33 implicaria Nina=11; há quatro anos 29 não é o triplo de 7."
    ],
    "explanation": "M−4=3(N−4) implica M=3N−8. Como M+N=44, temos 4N=52, N=13 e M=31. Há quatro anos: 27 e 9.",
    "trap": "Aplicar a relação de triplo às idades atuais, ignorando o instante “há quatro anos”.",
    "newExample": "A soma das idades de Caio e Duda é 46; Caio tem oito anos a mais. Com Duda=x e Caio=x+8, temos 2x+8=46, de onde x=19 e Caio=27. Conferência: 19+27=46 e 27−19=8.",
    "challenge": "Há quatro anos, Marta tinha o triplo da idade de Nina; hoje somam 44. Quais são as idades atuais?",
    "concept": "Em problemas de idades, o tempo decorrido é adicionado ou subtraído igualmente de todas as idades; a diferença entre duas pessoas permanece constante.",
    "examTip": "Monte primeiro uma pequena tabela “hoje / antes / depois”. Não misture idades de épocas diferentes na mesma equação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-002-01",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-002",
    "topic": "Sistemas simples de restrições e comparação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Existe um número inteiro x que satisfaz simultaneamente x>6 e x<7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Nenhum inteiro é estritamente maior que 6 e estritamente menor que 7.",
      "Correta: O intervalo aberto entre 6 e 7 não contém nenhum número inteiro."
    ],
    "explanation": "O intervalo aberto entre 6 e 7 não contém nenhum número inteiro.",
    "trap": "Ignorar que as desigualdades são estritas e que o domínio é inteiro.",
    "newExample": "Se A+B=30, B+C=26 e A+C=32, somando todas obtemos 2(A+B+C)=88 e A+B+C=44. Logo A=44−26=18, B=44−32=12 e C=44−30=14.",
    "challenge": "Por que conhecer apenas x+y=12 não basta para fixar x e y?",
    "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
    "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-002-02",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-002",
    "topic": "Sistemas simples de restrições e comparação",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Considere um inteiro x com 2<x<6. Julgue: I. x=3 é permitido. II. x=5 é permitido. III. x=6 é permitido. Assinale a sequência V/F.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, V",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Os inteiros que obedecem ao intervalo estrito são 3, 4 e 5. Logo as duas primeiras afirmações são V e a terceira é F.",
      "Incorreta: A igualdade x=5 é permitida, mas x=6 não é.",
      "Incorreta: x=3 é permitido e x=6 é excluído.",
      "Incorreta: O limite superior 6 é estritamente excluído."
    ],
    "explanation": "Os inteiros que obedecem ao intervalo estrito são 3, 4 e 5. Logo as duas primeiras afirmações são V e a terceira é F.",
    "trap": "Tratar x<6 como se incluísse x=6.",
    "newExample": "Se A+B=30, B+C=26 e A+C=32, somando todas obtemos 2(A+B+C)=88 e A+B+C=44. Logo A=44−26=18, B=44−32=12 e C=44−30=14.",
    "challenge": "Por que conhecer apenas x+y=12 não basta para fixar x e y?",
    "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
    "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-002-03",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-002",
    "topic": "Sistemas simples de restrições e comparação",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os sistemas: 1. x+y=12, x−y=4; 2. x+y=10, x−y=2; 3. x+y=14, x−y=6. Soluções: A. (8,4); B. (6,4); C. (10,4).",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-A"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Somando as equações de cada sistema obtemos 2x=16,12 e20. Assim x=8,6,10 e, substituindo, y=4 em todos.",
      "Incorreta: O sistema 1 tem x=8, não 6; o sistema 2 tem x=6.",
      "Incorreta: O sistema 2 tem x=6 e o 3 tem x=10.",
      "Incorreta: O sistema 1 tem x=8 e o 3 tem x=10, não o contrário."
    ],
    "explanation": "Somando as equações de cada sistema obtemos 2x=16,12 e20. Assim x=8,6,10 e, substituindo, y=4 em todos.",
    "trap": "Trocar a soma pela diferença e perder a correspondência dos pares.",
    "newExample": "Se A+B=30, B+C=26 e A+C=32, somando todas obtemos 2(A+B+C)=88 e A+B+C=44. Logo A=44−26=18, B=44−32=12 e C=44−30=14.",
    "challenge": "Por que conhecer apenas x+y=12 não basta para fixar x e y?",
    "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
    "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-002-04",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-002",
    "topic": "Sistemas simples de restrições e comparação",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três caixas têm quantidades A, B e C de peças. Sabe-se que A+B=30, B+C=26 e A+C=32. Qual é a única distribuição possível?",
    "options": [
      "A=16, B=14, C=12",
      "A=18, B=12, C=14",
      "A=20, B=10, C=16",
      "A=14, B=16, C=10"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A+C=28, mas o enunciado exige 32.",
      "Correta: A soma das três relações vale 88=2(A+B+C), então A+B+C=44. Portanto A=44−26=18, B=44−32=12 e C=44−30=14.",
      "Incorreta: A+B=30, mas B+C=26 e A+C=36 nessa opção.",
      "Incorreta: A+C=24, contradizendo o valor 32."
    ],
    "explanation": "A soma das três relações vale 88=2(A+B+C), então A+B+C=44. Portanto A=44−26=18, B=44−32=12 e C=44−30=14.",
    "trap": "Checar apenas uma das somas fornecidas e ignorar as outras duas.",
    "newExample": "Se A+B=30, B+C=26 e A+C=32, somando todas obtemos 2(A+B+C)=88 e A+B+C=44. Logo A=44−26=18, B=44−32=12 e C=44−30=14.",
    "challenge": "Por que conhecer apenas x+y=12 não basta para fixar x e y?",
    "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
    "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-003-01",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-003",
    "topic": "Problemas de proporções e repartições",
    "type": "ce",
    "difficulty": "media",
    "stem": "A divisão de 84 unidades em duas partes diretamente proporcionais a 2 e 5 produz parcelas 24 e 60.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A soma dos pesos é 7; cada peso representa 84/7=12. As partes são 2×12=24 e 5×12=60.",
      "Incorreta: As parcelas somam 84 e têm razão 24:60=2:5, portanto a afirmação é correta."
    ],
    "explanation": "A soma dos pesos é 7; cada peso representa 84/7=12. As partes são 2×12=24 e 5×12=60.",
    "trap": "Usar os pesos 2 e 5 como se fossem as próprias parcelas.",
    "newExample": "Dividir 240 inversamente aos tempos 2, 3 e 6 horas equivale aos pesos 1/2:1/3:1/6 = 3:2:1. São 6 pesos; a maior parte é 240×3/6=120, depois 80 e 40.",
    "challenge": "Como dividir 180 na razão direta 1:2:3?",
    "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
    "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-003-02",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-003",
    "topic": "Problemas de proporções e repartições",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma verba de 180 unidades será repartida diretamente na razão 1:2:3. A segunda parcela corresponde a ____ unidades.",
    "options": [
      "30",
      "45",
      "60",
      "90"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 30 corresponde à primeira parcela, de peso 1.",
      "Incorreta: 45 resulta de dividir o total por 4, não pela soma 6 dos pesos.",
      "Correta: Há seis pesos unitários, cada um valendo 180/6=30. A segunda parcela tem dois pesos: 60.",
      "Incorreta: 90 corresponde à terceira parcela, de peso 3."
    ],
    "explanation": "Há seis pesos unitários, cada um valendo 180/6=30. A segunda parcela tem dois pesos: 60.",
    "trap": "Esquecer que a soma dos pesos é 1+2+3=6.",
    "newExample": "Dividir 240 inversamente aos tempos 2, 3 e 6 horas equivale aos pesos 1/2:1/3:1/6 = 3:2:1. São 6 pesos; a maior parte é 240×3/6=120, depois 80 e 40.",
    "challenge": "Como dividir 180 na razão direta 1:2:3?",
    "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
    "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-003-03",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-003",
    "topic": "Problemas de proporções e repartições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma gratificação de 240 unidades deve ser repartida de modo inversamente proporcional aos tempos de 2, 3 e 6 horas de três equipes. Qual é a maior parcela?",
    "options": [
      "40",
      "80",
      "100",
      "120"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: 40 é a parcela da equipe que levou 6 horas.",
      "Incorreta: 80 é a parcela da equipe que levou 3 horas.",
      "Incorreta: 100 não corresponde a nenhum dos pesos inversos.",
      "Correta: Os pesos inversos são 1/2:1/3:1/6 = 3:2:1. São seis pesos, de modo que a maior parcela é 240×3/6=120."
    ],
    "explanation": "Os pesos inversos são 1/2:1/3:1/6 = 3:2:1. São seis pesos, de modo que a maior parcela é 240×3/6=120.",
    "trap": "Dividir diretamente pelos tempos em uma questão de proporcionalidade inversa.",
    "newExample": "Dividir 240 inversamente aos tempos 2, 3 e 6 horas equivale aos pesos 1/2:1/3:1/6 = 3:2:1. São 6 pesos; a maior parte é 240×3/6=120, depois 80 e 40.",
    "challenge": "Como dividir 180 na razão direta 1:2:3?",
    "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
    "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-003-04",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-003",
    "topic": "Problemas de proporções e repartições",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Dois setores consomem papel na razão inicial de 3 para 5. Após acrescentar 12 unidades ao primeiro e 4 ao segundo, os consumos se igualam. Qual era o consumo inicial conjunto?",
    "options": [
      "24 unidades",
      "28 unidades",
      "32 unidades",
      "40 unidades"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 24 pressupõe k=3, mas os consumos finais seriam 21 e 19.",
      "Incorreta: 28 pressupõe k=3,5, o que não satisfaz a igualdade.",
      "Correta: Escreva os consumos como 3k e 5k. Como 3k+12=5k+4, segue 2k=8 e k=4. O consumo inicial conjunto era 8k=32.",
      "Incorreta: 40 pressupõe k=5, produzindo consumos finais 27 e 29."
    ],
    "explanation": "Escreva os consumos como 3k e 5k. Como 3k+12=5k+4, segue 2k=8 e k=4. O consumo inicial conjunto era 8k=32.",
    "trap": "Aplicar a razão após os acréscimos em vez de modelar os consumos iniciais.",
    "newExample": "Dividir 240 inversamente aos tempos 2, 3 e 6 horas equivale aos pesos 1/2:1/3:1/6 = 3:2:1. São 6 pesos; a maior parte é 240×3/6=120, depois 80 e 40.",
    "challenge": "Como dividir 180 na razão direta 1:2:3?",
    "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
    "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-004-01",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-004",
    "topic": "Raciocínio reverso e operações inversas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao dobrar um número e subtrair 6, obtém-se 18. O número inicial é 12.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: 2×12−6=18; desfazendo: (18+6)/2=12.",
      "Incorreta: Somar 6 e dividir por 2 recupera o valor inicial 12; a afirmação está correta."
    ],
    "explanation": "Se x é o número inicial, o enunciado descreve a equação 2x−6=18. Somando 6 a ambos os lados, temos 2x=24; dividindo por 2, x=12. A conferência dá 2×12−6=18, confirmando que a afirmação é verdadeira.",
    "trap": "Esquecer de desfazer a subtração antes de desfazer a multiplicação.",
    "newExample": "Pense em n: subtraia 3, divida por 2 e adicione 7, obtendo 16. Desfaça: 16−7=9, 9×2=18 e 18+3=21. Confira: (21−3)/2+7=16.",
    "challenge": "De 4(x+5)−8=60, como recuperar x?",
    "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
    "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-004-02",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-004",
    "topic": "Raciocínio reverso e operações inversas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Ao triplicar um número natural e somar 7, obtém-se 34. Qual é esse número?",
    "options": [
      "7",
      "8",
      "9",
      "11"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 3×7+7=28, não 34.",
      "Incorreta: 3×8+7=31, não 34.",
      "Correta: Desfaça a última operação: 34−7=27. Depois divida por 3: 27/3=9.",
      "Incorreta: 3×11+7=40, não 34."
    ],
    "explanation": "Desfaça a última operação: 34−7=27. Depois divida por 3: 27/3=9.",
    "trap": "Dividir 34 por 3 antes de subtrair 7.",
    "newExample": "Pense em n: subtraia 3, divida por 2 e adicione 7, obtendo 16. Desfaça: 16−7=9, 9×2=18 e 18+3=21. Confira: (21−3)/2+7=16.",
    "challenge": "De 4(x+5)−8=60, como recuperar x?",
    "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
    "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-004-03",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-004",
    "topic": "Raciocínio reverso e operações inversas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Um número x foi aumentado em 5, multiplicado por 4 e reduzido em 8, resultando em 60. Julgue: I. x=12. II. A sequência inversa é somar 8, dividir por 4 e subtrair 5. III. Multiplicar x por 4 antes de somar 5 produziria o mesmo resultado.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A expressão é 4(x+5)−8=60; logo x=12. A inversão proposta em II está correta; a ordem em III troca 4x+20 por 4x+5.",
      "Incorreta: A ordem inversa da II está correta e a III é falsa.",
      "Incorreta: x=12, portanto a I é verdadeira.",
      "Incorreta: A distributividade mostra que 4(x+5) é diferente de 4x+5."
    ],
    "explanation": "A expressão é 4(x+5)−8=60; logo x=12. A inversão proposta em II está correta; a ordem em III troca 4x+20 por 4x+5.",
    "trap": "Achar que adição e multiplicação podem trocar livremente de ordem.",
    "newExample": "Pense em n: subtraia 3, divida por 2 e adicione 7, obtendo 16. Desfaça: 16−7=9, 9×2=18 e 18+3=21. Confira: (21−3)/2+7=16.",
    "challenge": "De 4(x+5)−8=60, como recuperar x?",
    "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
    "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-004-04",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-004",
    "topic": "Raciocínio reverso e operações inversas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma pessoa pensou em um número, subtraiu 3, dividiu o resultado por 2 e adicionou 7. O resultado final foi 16. Qual era o número inicial?",
    "options": [
      "19",
      "21",
      "23",
      "25"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: (19−3)/2+7=15, não 16.",
      "Correta: Parta de 16: subtraia 7, multiplique por 2 e some 3. Assim (16−7)×2+3=21.",
      "Incorreta: (23−3)/2+7=17, não 16.",
      "Incorreta: (25−3)/2+7=18, não 16."
    ],
    "explanation": "Parta de 16: subtraia 7, multiplique por 2 e some 3. Assim (16−7)×2+3=21.",
    "trap": "Reverter as operações na mesma ordem da ida, em vez da ordem contrária.",
    "newExample": "Pense em n: subtraia 3, divida por 2 e adicione 7, obtendo 16. Desfaça: 16−7=9, 9×2=18 e 18+3=21. Confira: (21−3)/2+7=16.",
    "challenge": "De 4(x+5)−8=60, como recuperar x?",
    "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
    "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-005-01",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-005",
    "topic": "Estratégias de casos e eliminação de alternativas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Para descartar uma alternativa em um problema de dedução, basta demonstrar que ela contraria uma condição necessária informada no enunciado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Uma resposta válida deve satisfazer todas as condições necessárias. A violação de uma delas exclui a alternativa.",
      "Incorreta: Uma violação de requisito necessário é suficiente para eliminar o candidato; não é preciso testar as demais condições."
    ],
    "explanation": "Uma resposta válida deve satisfazer todas as condições necessárias. A violação de uma delas exclui a alternativa.",
    "trap": "Confundir satisfação de algumas condições com satisfação de todas.",
    "newExample": "Procure x inteiro com 4<x<15, múltiplo de 3, x+y=20, x>y e y par. Os candidatos de x são 6,9,12; x>10 exige 12, e y=8 satisfaz a paridade. A dupla (12,8) é a única válida.",
    "challenge": "Qual a diferença entre “este caso é possível” e “este caso é o único possível”?",
    "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
    "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-005-02",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-005",
    "topic": "Estratégias de casos e eliminação de alternativas",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Considere um número inteiro par n com 2≤n≤5. Analise: I. n=2 é possível. II. n=4 é possível. III. n=5 é possível.",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O valor 4 também satisfaz as condições, então II é verdadeira.",
      "Correta: Os inteiros pares no intervalo fechado [2,5] são 2 e 4. O número 5 não é par.",
      "Incorreta: I também é verdadeira e III é falsa.",
      "Incorreta: III não é possível, pois 5 é ímpar."
    ],
    "explanation": "Os inteiros pares no intervalo fechado [2,5] são 2 e 4. O número 5 não é par.",
    "trap": "Confundir estar no intervalo com satisfazer também a condição de paridade.",
    "newExample": "Procure x inteiro com 4<x<15, múltiplo de 3, x+y=20, x>y e y par. Os candidatos de x são 6,9,12; x>10 exige 12, e y=8 satisfaz a paridade. A dupla (12,8) é a única válida.",
    "challenge": "Qual a diferença entre “este caso é possível” e “este caso é o único possível”?",
    "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
    "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-005-03",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-005",
    "topic": "Estratégias de casos e eliminação de alternativas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe estratégias de dedução aos procedimentos: 1. Enumeração exaustiva; 2. Refutação por contradição; 3. Verificação final. A. Conferir cada pista sobre a resposta. B. Listar sistematicamente os candidatos. C. Exibir uma condição violada.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Enumeração não é a verificação final de uma alternativa.",
      "Correta: Enumerar é listar possibilidades (B); refutar é achar uma pista incompatível (C); verificar é conferir todas as pistas sobre a conclusão (A).",
      "Incorreta: Uma contradição elimina uma alternativa, não a lista dos candidatos.",
      "Incorreta: Refutação e conferência final foram trocadas: C corresponde a 2 e A a 3."
    ],
    "explanation": "Enumerar é listar possibilidades (B); refutar é achar uma pista incompatível (C); verificar é conferir todas as pistas sobre a conclusão (A).",
    "trap": "Aplicar a verificação apenas antes de estabelecer a lista completa de casos.",
    "newExample": "Procure x inteiro com 4<x<15, múltiplo de 3, x+y=20, x>y e y par. Os candidatos de x são 6,9,12; x>10 exige 12, e y=8 satisfaz a paridade. A dupla (12,8) é a única válida.",
    "challenge": "Qual a diferença entre “este caso é possível” e “este caso é o único possível”?",
    "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
    "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-11-005-04",
    "moduleId": "RAC-11",
    "subtopicId": "RAC-11-005",
    "topic": "Estratégias de casos e eliminação de alternativas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Dois inteiros positivos x e y somam 20. Sabe-se que x>y, x é múltiplo de 3, 4<x<15 e y é par. Qual é a dupla possível?",
    "options": [
      "x=9, y=11",
      "x=12, y=8",
      "x=6, y=14",
      "x=15, y=5"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Embora a soma seja 20, x=9 não é maior que y=11.",
      "Correta: De x+y=20 e x>y vem x>10. Entre 11 e 14, o único múltiplo de 3 é 12; y=8 é par. Todas as pistas valem.",
      "Incorreta: x=6 não é maior que y=14.",
      "Incorreta: x=15 viola o limite estrito x<15, além de y ser ímpar."
    ],
    "explanation": "De x+y=20 e x>y vem x>10. Entre 11 e 14, o único múltiplo de 3 é 12; y=8 é par. Todas as pistas valem.",
    "trap": "Considerar uma opção válida por satisfazer só soma e divisibilidade.",
    "newExample": "Procure x inteiro com 4<x<15, múltiplo de 3, x+y=20, x>y e y par. Os candidatos de x são 6,9,12; x>10 exige 12, e y=8 satisfaz a paridade. A dupla (12,8) é a única válida.",
    "challenge": "Qual a diferença entre “este caso é possível” e “este caso é o único possível”?",
    "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
    "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-001-01",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-001",
    "topic": "Contagem por etapas e princípio multiplicativo",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao escolher uma entre três entradas e uma entre quatro sobremesas, existem sete refeições possíveis.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A soma 3+4=7 contaria alternativas exclusivas, mas a refeição exige uma entrada E uma sobremesa.",
      "Correta: São duas etapas cumulativas: 3 escolhas de entrada para cada uma das 4 sobremesas, totalizando 3×4=12 refeições."
    ],
    "explanation": "São duas etapas cumulativas: 3 escolhas de entrada para cada uma das 4 sobremesas, totalizando 3×4=12 refeições.",
    "trap": "Somar quantidades de etapas independentes em vez de multiplicá-las.",
    "newExample": "Uma senha usa duas letras distintas dentre A,B,C,D, seguidas de um número par entre 0,2,4. São 4×3×3=36 senhas, pois a segunda letra não pode repetir a primeira.",
    "challenge": "Quantas sequências de três algarismos distintos de 1 a 5 começam com algarismo par?",
    "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
    "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-001-02",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-001",
    "topic": "Contagem por etapas e princípio multiplicativo",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma pessoa possui duas camisas, três calças e dois pares de sapatos. Escolhendo uma peça de cada categoria, pode formar ____ combinações.",
    "options": [
      "7",
      "10",
      "12",
      "18"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 7 é a soma 2+3+2, mas as categorias são combinadas.",
      "Incorreta: 10 corresponde a 2×(3+2), agrupamento indevido.",
      "Correta: As três escolhas são realizadas em etapas: 2×3×2=12 combinações.",
      "Incorreta: 18 corresponde a 3×3×2 e supõe uma terceira camisa inexistente."
    ],
    "explanation": "As três escolhas são realizadas em etapas: 2×3×2=12 combinações.",
    "trap": "Somar as opções ou usar uma contagem errada em uma das etapas.",
    "newExample": "Uma senha usa duas letras distintas dentre A,B,C,D, seguidas de um número par entre 0,2,4. São 4×3×3=36 senhas, pois a segunda letra não pode repetir a primeira.",
    "challenge": "Quantas sequências de três algarismos distintos de 1 a 5 começam com algarismo par?",
    "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
    "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-001-03",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-001",
    "topic": "Contagem por etapas e princípio multiplicativo",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um código é formado por duas letras distintas, escolhidas entre A, B, C e D, seguidas de um algarismo par escolhido entre 0, 2 e 4. Quantos códigos são possíveis?",
    "options": [
      "24",
      "30",
      "36",
      "48"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 24 ignora uma das três escolhas possíveis do algarismo par.",
      "Incorreta: 30 não respeita o produto das escolhas 4×3×3.",
      "Correta: Há 4 escolhas para a primeira letra, 3 para a segunda (sem repetição) e 3 para o dígito final. Total: 4×3×3=36.",
      "Incorreta: 48 permite 4 escolhas para a segunda letra, contrariando a exigência de letras distintas."
    ],
    "explanation": "Há 4 escolhas para a primeira letra, 3 para a segunda (sem repetição) e 3 para o dígito final. Total: 4×3×3=36.",
    "trap": "Esquecer de reduzir o número de letras disponíveis na segunda posição.",
    "newExample": "Uma senha usa duas letras distintas dentre A,B,C,D, seguidas de um número par entre 0,2,4. São 4×3×3=36 senhas, pois a segunda letra não pode repetir a primeira.",
    "challenge": "Quantas sequências de três algarismos distintos de 1 a 5 começam com algarismo par?",
    "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
    "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-001-04",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-001",
    "topic": "Contagem por etapas e princípio multiplicativo",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma senha contém três algarismos distintos escolhidos entre 1, 2, 3, 4 e 5. O primeiro deve ser par. Quantas senhas são possíveis?",
    "options": [
      "18",
      "20",
      "24",
      "30"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 18 usa apenas três escolhas na segunda etapa, mas há quatro.",
      "Incorreta: 20 ignora que o terceiro algarismo não pode repetir os anteriores.",
      "Correta: O primeiro algarismo pode ser 2 ou 4 (2 opções); restam 4 opções para o segundo e 3 para o terceiro. Total 2×4×3=24.",
      "Incorreta: 30 contaria indevidamente cinco opções na etapa final."
    ],
    "explanation": "O primeiro algarismo pode ser 2 ou 4 (2 opções); restam 4 opções para o segundo e 3 para o terceiro. Total 2×4×3=24.",
    "trap": "Contar o primeiro algarismo como se qualquer um dos cinco fosse permitido.",
    "newExample": "Uma senha usa duas letras distintas dentre A,B,C,D, seguidas de um número par entre 0,2,4. São 4×3×3=36 senhas, pois a segunda letra não pode repetir a primeira.",
    "challenge": "Quantas sequências de três algarismos distintos de 1 a 5 começam com algarismo par?",
    "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
    "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-002-01",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-002",
    "topic": "Casos possíveis versus casos favoráveis",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao lançar um dado honesto, o evento “sair número maior que 4” possui três resultados favoráveis.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O número 4 não é maior que 4; contar {4,5,6} trocaria > por ≥.",
      "Correta: Os únicos resultados superiores a 4 são 5 e 6, portanto há dois casos favoráveis."
    ],
    "explanation": "Os únicos resultados superiores a 4 são 5 e 6, portanto há dois casos favoráveis.",
    "trap": "Confundir desigualdade estrita com inclusiva.",
    "newExample": "Sorteie um inteiro de 1 a 20. Múltiplos de 3: 6; múltiplos de 5: 4; de ambos: 1 (15). A união contém 6+4−1=9 números, logo P(múltiplo de 3 ou de 5)=9/20.",
    "challenge": "Entre 1 e 30, quantos números são divisíveis por 4 ou 6?",
    "concept": "No modelo equiprovável, probabilidade de um evento é número de casos favoráveis dividido pelo número de casos possíveis.",
    "examTip": "Liste casos favoráveis antes de dividir; em “ou” inclusivo, subtraia resultados contados duas vezes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-002-02",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-002",
    "topic": "Casos possíveis versus casos favoráveis",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma urna contém três fichas azuis, cinco vermelhas e duas verdes. Em um único sorteio equiprovável, qual é a chance de sair vermelha ou verde?",
    "options": [
      "1/2",
      "3/5",
      "7/10",
      "4/5"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 1/2 inclui apenas as cinco vermelhas e ignora as verdes.",
      "Incorreta: 3/5 corresponderia a seis favoráveis em dez, mas há sete.",
      "Correta: São cinco fichas vermelhas e duas verdes, totalizando sete casos favoráveis entre dez possíveis: 7/10.",
      "Incorreta: 4/5 inclui oito em dez e conta uma ficha a mais do que as sete favoráveis."
    ],
    "explanation": "São cinco fichas vermelhas e duas verdes, totalizando sete casos favoráveis entre dez possíveis: 7/10.",
    "trap": "Deixar de somar as duas cores favoráveis em um “ou” inclusivo.",
    "newExample": "Sorteie um inteiro de 1 a 20. Múltiplos de 3: 6; múltiplos de 5: 4; de ambos: 1 (15). A união contém 6+4−1=9 números, logo P(múltiplo de 3 ou de 5)=9/20.",
    "challenge": "Entre 1 e 30, quantos números são divisíveis por 4 ou 6?",
    "concept": "No modelo equiprovável, probabilidade de um evento é número de casos favoráveis dividido pelo número de casos possíveis.",
    "examTip": "Liste casos favoráveis antes de dividir; em “ou” inclusivo, subtraia resultados contados duas vezes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-002-03",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-002",
    "topic": "Casos possíveis versus casos favoráveis",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Um número inteiro é sorteado uniformemente entre 1 e 20. Analise: I. Há seis múltiplos de 3. II. Há quatro múltiplos de 5. III. Há nove números múltiplos de 3 ou de 5.",
    "options": [
      "Somente I e II",
      "Somente I e III",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A III também é correta após retirar a sobreposição no número 15.",
      "Incorreta: A II também é correta: há quatro múltiplos de 5.",
      "Incorreta: A I também é correta: há seis múltiplos de 3.",
      "Correta: Múltiplos de 3: 3,6,9,12,15,18 (6); de 5: 5,10,15,20 (4); interseção {15} (1), união 6+4−1=9."
    ],
    "explanation": "Múltiplos de 3: 3,6,9,12,15,18 (6); de 5: 5,10,15,20 (4); interseção {15} (1), união 6+4−1=9.",
    "trap": "Somar 6+4 sem subtrair o múltiplo comum 15.",
    "newExample": "Sorteie um inteiro de 1 a 20. Múltiplos de 3: 6; múltiplos de 5: 4; de ambos: 1 (15). A união contém 6+4−1=9 números, logo P(múltiplo de 3 ou de 5)=9/20.",
    "challenge": "Entre 1 e 30, quantos números são divisíveis por 4 ou 6?",
    "concept": "No modelo equiprovável, probabilidade de um evento é número de casos favoráveis dividido pelo número de casos possíveis.",
    "examTip": "Liste casos favoráveis antes de dividir; em “ou” inclusivo, subtraia resultados contados duas vezes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-002-04",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-002",
    "topic": "Casos possíveis versus casos favoráveis",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Sorteia-se uniformemente um inteiro entre 1 e 30, inclusive. Qual é a probabilidade de ele ser divisível por 4 ou por 6?",
    "options": [
      "1/5",
      "4/15",
      "1/3",
      "2/5"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 1/5 conta apenas seis dos dez resultados favoráveis.",
      "Incorreta: 4/15 equivale a oito de 30, omitindo dois casos válidos.",
      "Correta: Há 7 múltiplos de 4, 5 de 6 e 2 de ambos (12 e 24). Os favoráveis são 7+5−2=10 de 30, logo 1/3.",
      "Incorreta: 2/5 equivale a doze de 30 e conta 12 e 24 duas vezes."
    ],
    "explanation": "Há 7 múltiplos de 4, 5 de 6 e 2 de ambos (12 e 24). Os favoráveis são 7+5−2=10 de 30, logo 1/3.",
    "trap": "Contar os múltiplos comuns de 12 duas vezes.",
    "newExample": "Sorteie um inteiro de 1 a 20. Múltiplos de 3: 6; múltiplos de 5: 4; de ambos: 1 (15). A união contém 6+4−1=9 números, logo P(múltiplo de 3 ou de 5)=9/20.",
    "challenge": "Entre 1 e 30, quantos números são divisíveis por 4 ou 6?",
    "concept": "No modelo equiprovável, probabilidade de um evento é número de casos favoráveis dividido pelo número de casos possíveis.",
    "examTip": "Liste casos favoráveis antes de dividir; em “ou” inclusivo, subtraia resultados contados duas vezes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-003-01",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-003",
    "topic": "Contagem sem duplicação de possibilidades",
    "type": "ce",
    "difficulty": "media",
    "stem": "Entre quatro alunos distintos, há seis maneiras de escolher presidente e vice-presidente quando ninguém pode acumular os dois cargos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Seis seria o número de duplas sem atribuição de cargos; presidente e vice geram doze pares ordenados.",
      "Correta: São cargos diferentes: quatro escolhas para presidente e três para vice. Total 4×3=12, e a ordem importa."
    ],
    "explanation": "São cargos diferentes: quatro escolhas para presidente e três para vice. Total 4×3=12, e a ordem importa.",
    "trap": "Tratar dois cargos diferentes como uma dupla sem ordem.",
    "newExample": "Entre seis livros distintos, dois são de Matemática. Escolher três com pelo menos um desses dois: C(6,3)−C(4,3)=20−4=16 grupos, sem contar a ordem de escolha.",
    "challenge": "Cinco pessoas formam uma fila; duas pessoas específicas precisam estar juntas. Quantas ordens existem?",
    "concept": "Em seleção sem ordem, permutações dos mesmos escolhidos não criam novos resultados; em distribuição de cargos distintos, a ordem importa.",
    "examTip": "Antes de aplicar fórmula, pergunte se a ordem muda o resultado. Para “pelo menos um”, tente o evento complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-003-02",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-003",
    "topic": "Contagem sem duplicação de possibilidades",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe as contagens com quatro pessoas distintas: 1. Escolher uma dupla sem cargos; 2. Escolher presidente e vice; 3. Colocar todos em uma fila. A. 24; B. 6; C. 12.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Dupla sem ordem: C(4,2)=6 (B). Cargos diferentes: 4×3=12 (C). Fila: 4!=24 (A).",
      "Incorreta: Cargos exigem ordem, de modo que 2 corresponde a 12, não a 6.",
      "Incorreta: Uma fila de quatro pessoas tem 24, não 6; duplas sem cargos são seis.",
      "Incorreta: Presidente e vice geram 12, e a fila gera 24; os valores foram trocados."
    ],
    "explanation": "Dupla sem ordem: C(4,2)=6 (B). Cargos diferentes: 4×3=12 (C). Fila: 4!=24 (A).",
    "trap": "Confundir combinação, arranjo e permutação.",
    "newExample": "Entre seis livros distintos, dois são de Matemática. Escolher três com pelo menos um desses dois: C(6,3)−C(4,3)=20−4=16 grupos, sem contar a ordem de escolha.",
    "challenge": "Cinco pessoas formam uma fila; duas pessoas específicas precisam estar juntas. Quantas ordens existem?",
    "concept": "Em seleção sem ordem, permutações dos mesmos escolhidos não criam novos resultados; em distribuição de cargos distintos, a ordem importa.",
    "examTip": "Antes de aplicar fórmula, pergunte se a ordem muda o resultado. Para “pelo menos um”, tente o evento complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-003-03",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-003",
    "topic": "Contagem sem duplicação de possibilidades",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma biblioteca possui seis livros distintos, dos quais dois são de Matemática. Escolhem-se três livros, sem considerar a ordem. Quantas seleções contêm pelo menos um livro de Matemática?",
    "options": [
      "12",
      "15",
      "16",
      "20"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 12 omite algumas seleções com um ou dois livros de Matemática.",
      "Incorreta: 15 é C(6,2), mas o problema pede três livros.",
      "Correta: Total de trios: C(6,3)=20. Sem qualquer livro de Matemática: C(4,3)=4. Pelo menos um: 20−4=16.",
      "Incorreta: 20 inclui também os quatro trios sem nenhum livro de Matemática."
    ],
    "explanation": "Total de trios: C(6,3)=20. Sem qualquer livro de Matemática: C(4,3)=4. Pelo menos um: 20−4=16.",
    "trap": "Contar seleções com zero livro de Matemática como se fossem favoráveis.",
    "newExample": "Entre seis livros distintos, dois são de Matemática. Escolher três com pelo menos um desses dois: C(6,3)−C(4,3)=20−4=16 grupos, sem contar a ordem de escolha.",
    "challenge": "Cinco pessoas formam uma fila; duas pessoas específicas precisam estar juntas. Quantas ordens existem?",
    "concept": "Em seleção sem ordem, permutações dos mesmos escolhidos não criam novos resultados; em distribuição de cargos distintos, a ordem importa.",
    "examTip": "Antes de aplicar fórmula, pergunte se a ordem muda o resultado. Para “pelo menos um”, tente o evento complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-003-04",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-003",
    "topic": "Contagem sem duplicação de possibilidades",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Cinco pessoas distintas serão alinhadas em uma fila. Duas pessoas específicas precisam ficar juntas. Quantas filas podem ser formadas?",
    "options": [
      "24",
      "36",
      "48",
      "60"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 24 ignora a inversão interna das duas pessoas no bloco.",
      "Incorreta: 36 não corresponde à permutação de quatro unidades com duas ordens internas.",
      "Correta: Trate a dupla como um bloco: são quatro unidades em 4!=24 ordens. As duas pessoas do bloco trocam de lugar em 2!=2 formas: 24×2=48.",
      "Incorreta: 60 assume indevidamente que a dupla fica fixa em uma única posição."
    ],
    "explanation": "Trate a dupla como um bloco: são quatro unidades em 4!=24 ordens. As duas pessoas do bloco trocam de lugar em 2!=2 formas: 24×2=48.",
    "trap": "Esquecer a ordem interna das duas pessoas que devem permanecer juntas.",
    "newExample": "Entre seis livros distintos, dois são de Matemática. Escolher três com pelo menos um desses dois: C(6,3)−C(4,3)=20−4=16 grupos, sem contar a ordem de escolha.",
    "challenge": "Cinco pessoas formam uma fila; duas pessoas específicas precisam estar juntas. Quantas ordens existem?",
    "concept": "Em seleção sem ordem, permutações dos mesmos escolhidos não criam novos resultados; em distribuição de cargos distintos, a ordem importa.",
    "examTip": "Antes de aplicar fórmula, pergunte se a ordem muda o resultado. Para “pelo menos um”, tente o evento complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-004-01",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-004",
    "topic": "Probabilidade em sorteios hipotéticos",
    "type": "ce",
    "difficulty": "media",
    "stem": "De uma urna com três bolas vermelhas e duas azuis, retiram-se duas sem reposição. A probabilidade de ambas serem vermelhas é 3/10.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As probabilidades são 3/5 na primeira retirada e 2/4 na segunda. O produto 6/20 equivale a 3/10.",
      "Incorreta: A segunda retirada fica com duas vermelhas entre quatro bolas; 3/5×2/4=3/10, confirmando a afirmação."
    ],
    "explanation": "As probabilidades são 3/5 na primeira retirada e 2/4 na segunda. O produto 6/20 equivale a 3/10.",
    "trap": "Usar 3/5 também na segunda retirada, ignorando a ausência de reposição.",
    "newExample": "Com cinco bolas azuis e três vermelhas, sem reposição, P(primeira azul e segunda vermelha)=(5/8)×(3/7)=15/56. Já P(segunda vermelha | primeira azul)=3/7.",
    "challenge": "Com 3 vermelhas e 2 azuis, sem reposição, qual é P(duas vermelhas)?",
    "concept": "Sem reposição, os eventos sucessivos dependem da primeira retirada; com reposição, a composição inicial é restabelecida.",
    "examTip": "Desenhe uma árvore curta de eventos e atualize numerador e denominador a cada retirada quando não há reposição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-004-02",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-004",
    "topic": "Probabilidade em sorteios hipotéticos",
    "type": "vfseq",
    "difficulty": "media",
    "stem": "Uma urna tem duas bolas brancas e três pretas. Fazem-se duas retiradas COM reposição. Julgue: I. P(duas pretas)=9/25. II. P(branca e depois preta)=6/25. III. P(duas pretas)=6/20.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Com reposição, P(preta)=3/5 em ambas as retiradas: 9/25. P(branca depois preta)=2/5×3/5=6/25. A III usa 6/20 indevidamente.",
      "Incorreta: A II também é verdadeira, e a III é falsa.",
      "Incorreta: A I também é verdadeira e a III é falsa.",
      "Incorreta: A III só se pareceria com cálculo sem reposição, que não é o caso."
    ],
    "explanation": "Com reposição, P(preta)=3/5 em ambas as retiradas: 9/25. P(branca depois preta)=2/5×3/5=6/25. A III usa 6/20 indevidamente.",
    "trap": "Diminuir o total de bolas na segunda retirada mesmo quando houve reposição.",
    "newExample": "Com cinco bolas azuis e três vermelhas, sem reposição, P(primeira azul e segunda vermelha)=(5/8)×(3/7)=15/56. Já P(segunda vermelha | primeira azul)=3/7.",
    "challenge": "Com 3 vermelhas e 2 azuis, sem reposição, qual é P(duas vermelhas)?",
    "concept": "Sem reposição, os eventos sucessivos dependem da primeira retirada; com reposição, a composição inicial é restabelecida.",
    "examTip": "Desenhe uma árvore curta de eventos e atualize numerador e denominador a cada retirada quando não há reposição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-004-03",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-004",
    "topic": "Probabilidade em sorteios hipotéticos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma urna contém três bolas verdes e quatro azuis. São retiradas duas bolas SEM reposição. Qual é a probabilidade de obter exatamente uma bola verde?",
    "options": [
      "2/7",
      "3/7",
      "4/7",
      "5/7"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 2/7 conta apenas uma das duas ordens possíveis.",
      "Incorreta: 3/7 é a probabilidade da primeira verde, não de exatamente uma verde nas duas.",
      "Correta: Exatamente uma verde ocorre nas ordens verde-azul ou azul-verde. Cada ordem tem 3/7×4/6=2/7; as duas somam 4/7.",
      "Incorreta: 5/7 inclui casos em que ambas as bolas são da mesma cor."
    ],
    "explanation": "Exatamente uma verde ocorre nas ordens verde-azul ou azul-verde. Cada ordem tem 3/7×4/6=2/7; as duas somam 4/7.",
    "trap": "Desconsiderar a ordem azul-verde ao somar eventos exclusivos.",
    "newExample": "Com cinco bolas azuis e três vermelhas, sem reposição, P(primeira azul e segunda vermelha)=(5/8)×(3/7)=15/56. Já P(segunda vermelha | primeira azul)=3/7.",
    "challenge": "Com 3 vermelhas e 2 azuis, sem reposição, qual é P(duas vermelhas)?",
    "concept": "Sem reposição, os eventos sucessivos dependem da primeira retirada; com reposição, a composição inicial é restabelecida.",
    "examTip": "Desenhe uma árvore curta de eventos e atualize numerador e denominador a cada retirada quando não há reposição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-004-04",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-004",
    "topic": "Probabilidade em sorteios hipotéticos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Em uma urna com cinco bolas azuis e três vermelhas, retiram-se duas sem reposição. Qual é a probabilidade de a primeira ser azul E a segunda ser vermelha?",
    "options": [
      "3/8",
      "15/56",
      "3/7",
      "5/14"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 3/8 é a proporção inicial de vermelhas, não a probabilidade conjunta.",
      "Correta: P(azul primeiro)=5/8; depois restam sete bolas, sendo três vermelhas, então P(vermelha segundo | azul primeiro)=3/7. Produto 15/56.",
      "Incorreta: 3/7 é a probabilidade condicional da segunda vermelha, faltando a primeira azul.",
      "Incorreta: 5/14 não representa o produto 5/8×3/7."
    ],
    "explanation": "P(azul primeiro)=5/8; depois restam sete bolas, sendo três vermelhas, então P(vermelha segundo | azul primeiro)=3/7. Produto 15/56.",
    "trap": "Confundir probabilidade condicional com a probabilidade conjunta das duas etapas.",
    "newExample": "Com cinco bolas azuis e três vermelhas, sem reposição, P(primeira azul e segunda vermelha)=(5/8)×(3/7)=15/56. Já P(segunda vermelha | primeira azul)=3/7.",
    "challenge": "Com 3 vermelhas e 2 azuis, sem reposição, qual é P(duas vermelhas)?",
    "concept": "Sem reposição, os eventos sucessivos dependem da primeira retirada; com reposição, a composição inicial é restabelecida.",
    "examTip": "Desenhe uma árvore curta de eventos e atualize numerador e denominador a cada retirada quando não há reposição.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-005-01",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-005",
    "topic": "Problemas integrados com diagramas e tabelas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma turma, 23 alunos estudam A, 19 estudam B e 8 estudam ambas as disciplinas. Então 34 alunos estudam ao menos uma das duas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Pela inclusão-exclusão, |A∪B|=23+19−8=34 alunos.",
      "Incorreta: A região comum foi contada duas vezes ao somar 23+19 e precisa ser retirada uma vez: 34 alunos."
    ],
    "explanation": "Pela inclusão-exclusão, |A∪B|=23+19−8=34 alunos.",
    "trap": "Somar os totais sem descontar a interseção.",
    "newExample": "De 80 participantes, 47 preferem A, 38 preferem B e 12 não preferem nenhuma. A união tem 68; a interseção é 47+38−68=17. Apenas A são 47−17=30 pessoas.",
    "challenge": "Em 50 alunos, 28 fazem A, 25 fazem B e 11 fazem ambos. Quantos não fazem nenhum?",
    "concept": "Para dois conjuntos, |A∪B|=|A|+|B|−|A∩B|; o complementar contém os elementos fora da união.",
    "examTip": "Preencha primeiro a interseção; some as regiões para conferir o total e calcule “nenhum” pelo complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-005-02",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-005",
    "topic": "Problemas integrados com diagramas e tabelas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em uma turma de 50 estudantes, 28 participam do grupo A, 25 do B e 11 de ambos. Quantos não participam de nenhum dos dois grupos?",
    "options": [
      "5",
      "8",
      "11",
      "14"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: 5 subtrai 45 de 50, mas a união correta tem 42.",
      "Correta: A união tem 28+25−11=42 estudantes. Fora da união há 50−42=8 estudantes.",
      "Incorreta: 11 é o número da interseção, não o de quem não participa.",
      "Incorreta: 14 é o número exclusivo de B, pois 25−11=14."
    ],
    "explanation": "A união tem 28+25−11=42 estudantes. Fora da união há 50−42=8 estudantes.",
    "trap": "Confundir a região fora de ambos com a interseção ou a parte exclusiva.",
    "newExample": "De 80 participantes, 47 preferem A, 38 preferem B e 12 não preferem nenhuma. A união tem 68; a interseção é 47+38−68=17. Apenas A são 47−17=30 pessoas.",
    "challenge": "Em 50 alunos, 28 fazem A, 25 fazem B e 11 fazem ambos. Quantos não fazem nenhum?",
    "concept": "Para dois conjuntos, |A∪B|=|A|+|B|−|A∩B|; o complementar contém os elementos fora da união.",
    "examTip": "Preencha primeiro a interseção; some as regiões para conferir o total e calcule “nenhum” pelo complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-005-03",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-005",
    "topic": "Problemas integrados com diagramas e tabelas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Em uma pesquisa, |A|=35, |B|=29 e |A∩B|=14. Associe: 1. Apenas A; 2. Apenas B; 3. Ambos. A. 14; B. 21; C. 15.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Apenas A=35−14=21 (B); apenas B=29−14=15 (C); ambos=14 (A). A união contém 50 pessoas.",
      "Incorreta: As regiões exclusivas são 21 em A e 15 em B, não o inverso.",
      "Incorreta: Apenas B vale 15, não 14, que é a interseção.",
      "Incorreta: 14 é a região comum, e 21 é a parte exclusiva de A."
    ],
    "explanation": "Apenas A=35−14=21 (B); apenas B=29−14=15 (C); ambos=14 (A). A união contém 50 pessoas.",
    "trap": "Reutilizar o número de toda a região como se fosse a região exclusiva.",
    "newExample": "De 80 participantes, 47 preferem A, 38 preferem B e 12 não preferem nenhuma. A união tem 68; a interseção é 47+38−68=17. Apenas A são 47−17=30 pessoas.",
    "challenge": "Em 50 alunos, 28 fazem A, 25 fazem B e 11 fazem ambos. Quantos não fazem nenhum?",
    "concept": "Para dois conjuntos, |A∪B|=|A|+|B|−|A∩B|; o complementar contém os elementos fora da união.",
    "examTip": "Preencha primeiro a interseção; some as regiões para conferir o total e calcule “nenhum” pelo complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-12-005-04",
    "moduleId": "RAC-12",
    "subtopicId": "RAC-12-005",
    "topic": "Problemas integrados com diagramas e tabelas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma pesquisa com 80 pessoas, 47 preferem A, 38 preferem B e 12 não preferem nenhuma das duas opções. Quantas preferem APENAS A?",
    "options": [
      "17",
      "25",
      "30",
      "35"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 17 é a interseção, não a quantidade que prefere apenas A.",
      "Incorreta: 25 resulta de descontar 22, mas a interseção correta é 17.",
      "Correta: A união possui 80−12=68 pessoas. A interseção é 47+38−68=17. Preferem apenas A: 47−17=30.",
      "Incorreta: 35 pressupõe uma interseção de 12, confundindo a região “nenhuma” com “ambas”."
    ],
    "explanation": "A união possui 80−12=68 pessoas. A interseção é 47+38−68=17. Preferem apenas A: 47−17=30.",
    "trap": "Tomar “nenhuma” como interseção das preferências, em vez de complementar da união.",
    "newExample": "De 80 participantes, 47 preferem A, 38 preferem B e 12 não preferem nenhuma. A união tem 68; a interseção é 47+38−68=17. Apenas A são 47−17=30 pessoas.",
    "challenge": "Em 50 alunos, 28 fazem A, 25 fazem B e 11 fazem ambos. Quantos não fazem nenhum?",
    "concept": "Para dois conjuntos, |A∪B|=|A|+|B|−|A∩B|; o complementar contém os elementos fora da união.",
    "examTip": "Preencha primeiro a interseção; some as regiões para conferir o total e calcule “nenhum” pelo complementar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
{
    "id": "Q-RAC-13-001-01",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-001",
    "topic": "Necessidade e suficiência",
    "type": "ce",
    "difficulty": "media",
    "stem": "Da regra “Se um processo foi arquivado, então recebeu despacho”, conclui-se que receber despacho é condição suficiente para o arquivamento.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Incorreta: a condição suficiente é o arquivamento para o despacho, e não o contrário.",
      "Correta: A regra é A→D. Receber despacho é condição necessária ao arquivamento, não suficiente; D pode ser verdadeiro mesmo quando A é falso."
    ],
    "explanation": "A regra é A→D. Receber despacho é condição necessária ao arquivamento, não suficiente; D pode ser verdadeiro mesmo quando A é falso.",
    "trap": "Inverter a direção da implicação, confundindo necessário com suficiente.",
    "newExample": "“Um processo será arquivado somente se tiver despacho” representa A → D. Se não houve despacho, conclui-se que não foi arquivado (¬D → ¬A). O despacho, por si só, não demonstra arquivamento.",
    "challenge": "A regra “Se A, então B” autoriza concluir A quando B é verdadeiro? E o que permite concluir se B é falso?",
    "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
    "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-001-02",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-001",
    "topic": "Necessidade e suficiência",
    "type": "classica",
    "difficulty": "media",
    "stem": "Na regra “Se há autorização (A), então há registro (R)”, qual conclusão decorre necessariamente da ausência de registro?",
    "options": [
      "Não houve autorização",
      "Houve autorização",
      "Houve registro",
      "A autorização está pendente"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A→R é equivalente à contrapositiva ¬R→¬A. Sem registro, não pode ter ocorrido autorização sob essa regra.",
      "Incorreta: Ausência de registro é incompatível com autorização sob a regra.",
      "Incorreta: A alternativa repete algo que a hipótese já diz ser falso.",
      "Incorreta: A regra não fornece categoria “pendente”; apenas impede A sem R."
    ],
    "explanation": "A→R é equivalente à contrapositiva ¬R→¬A. Sem registro, não pode ter ocorrido autorização sob essa regra.",
    "trap": "Confundir contrapositiva válida com a conversão indevida R→A.",
    "newExample": "“Um processo será arquivado somente se tiver despacho” representa A → D. Se não houve despacho, conclui-se que não foi arquivado (¬D → ¬A). O despacho, por si só, não demonstra arquivamento.",
    "challenge": "A regra “Se A, então B” autoriza concluir A quando B é verdadeiro? E o que permite concluir se B é falso?",
    "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
    "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-001-03",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-001",
    "topic": "Necessidade e suficiência",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere p→q e q→r. Avalie: I. p é suficiente para r. II. r é necessária para p. III. r é suficiente para p.",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas I e II",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II também decorre de p→r.",
      "Incorreta: I também decorre de p→r.",
      "Correta: O encadeamento dá p→r. Assim p é suficiente para r, r é necessária para p, mas r não garante p.",
      "Incorreta: III é falsa: r pode ocorrer sem que p ocorra."
    ],
    "explanation": "O encadeamento dá p→r. Assim p é suficiente para r, r é necessária para p, mas r não garante p.",
    "trap": "Tratar o consequente do encadeamento como garantia do antecedente.",
    "newExample": "“Um processo será arquivado somente se tiver despacho” representa A → D. Se não houve despacho, conclui-se que não foi arquivado (¬D → ¬A). O despacho, por si só, não demonstra arquivamento.",
    "challenge": "A regra “Se A, então B” autoriza concluir A quando B é verdadeiro? E o que permite concluir se B é falso?",
    "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
    "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-001-04",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-001",
    "topic": "Necessidade e suficiência",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um edital diz: “Para receber a credencial é obrigatório ter concluído a capacitação.” Qual situação é incompatível com essa regra?",
    "options": [
      "Capacitação concluída e credencial concedida",
      "Capacitação concluída e credencial não concedida",
      "Capacitação não concluída e credencial concedida",
      "Capacitação não concluída e credencial não concedida"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O cumprimento da condição necessária é compatível com a credencial.",
      "Incorreta: Capacitação é necessária, mas pode não ser suficiente para a concessão.",
      "Correta: Se C é “credencial concedida” e T “capacitação concluída”, a obrigação é C→T. O único caso proibido é C verdadeiro e T falso.",
      "Incorreta: Não conceder a credencial quando falta capacitação é compatível com a regra."
    ],
    "explanation": "Se C é “credencial concedida” e T “capacitação concluída”, a obrigação é C→T. O único caso proibido é C verdadeiro e T falso.",
    "trap": "Ler “obrigatório” como se concluir a capacitação garantisse automaticamente a credencial.",
    "newExample": "“Um processo será arquivado somente se tiver despacho” representa A → D. Se não houve despacho, conclui-se que não foi arquivado (¬D → ¬A). O despacho, por si só, não demonstra arquivamento.",
    "challenge": "A regra “Se A, então B” autoriza concluir A quando B é verdadeiro? E o que permite concluir se B é falso?",
    "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
    "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-002-01",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-002",
    "topic": "Condições encadeadas e exceções",
    "type": "ce",
    "difficulty": "media",
    "stem": "Das regras “Se A, então B” e “Se B, então C”, sabendo que A é verdadeiro, segue-se necessariamente C.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: De A e A→B inferimos B; de B e B→C inferimos C. É a transitividade da implicação.",
      "Incorreta: Incorreta: o encadeamento das duas regras, junto de A, força B e depois C."
    ],
    "explanation": "De A e A→B inferimos B; de B e B→C inferimos C. É a transitividade da implicação.",
    "trap": "Ignorar a segunda etapa da cadeia por analisar cada condicional isoladamente.",
    "newExample": "Se o documento foi validado (V), ele entra na fila (F); se entra na fila, recebe protocolo (P). De V, deduz-se F e P. De P isoladamente não se prova V.",
    "challenge": "Se R→S, S→T e R é verdadeiro, o que se conclui? E se souber apenas T?",
    "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
    "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-002-02",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-002",
    "topic": "Condições encadeadas e exceções",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: “Se uma tarefa foi conferida, ela é encaminhada; se é encaminhada, recebe protocolo. Toda tarefa ______ recebe protocolo.”",
    "options": [
      "conferida",
      "protocolada",
      "não conferida",
      "pendente"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Conferida→Encaminhada e Encaminhada→Protocolada implicam Conferida→Protocolada.",
      "Incorreta: A conclusão torna-se tautológica e não identifica o antecedente da cadeia.",
      "Incorreta: Uma tarefa não conferida pode ou não receber protocolo; a regra não decide.",
      "Incorreta: Não foi dada nenhuma relação formal entre pendência e protocolo."
    ],
    "explanation": "Conferida→Encaminhada e Encaminhada→Protocolada implicam Conferida→Protocolada.",
    "trap": "Inverter a condição de partida do encadeamento.",
    "newExample": "Se o documento foi validado (V), ele entra na fila (F); se entra na fila, recebe protocolo (P). De V, deduz-se F e P. De P isoladamente não se prova V.",
    "challenge": "Se R→S, S→T e R é verdadeiro, o que se conclui? E se souber apenas T?",
    "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
    "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-002-03",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-002",
    "topic": "Condições encadeadas e exceções",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Uma regra determina: “Se a senha é válida E o usuário não está bloqueado, o acesso é permitido.” Avalie: I. Senha válida, sem bloqueio, permite concluir acesso. II. Senha válida, com bloqueio, permite concluir acesso. III. Acesso permitido permite concluir que a senha é válida.",
    "options": [
      "V, F, F",
      "V, V, F",
      "F, F, V",
      "V, F, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A regra é (V∧¬B)→P. Só em I o antecedente inteiro é verdadeiro; II tem B verdadeiro e III afirma indevidamente o consequente.",
      "Incorreta: II ignora a exigência de ausência de bloqueio.",
      "Incorreta: I é verdadeira porque satisfaz as duas condições.",
      "Incorreta: III converte P no antecedente sem premissa que autorize essa inversão."
    ],
    "explanation": "A regra é (V∧¬B)→P. Só em I o antecedente inteiro é verdadeiro; II tem B verdadeiro e III afirma indevidamente o consequente.",
    "trap": "Esquecer uma condição em antecedentes formados por conjunção.",
    "newExample": "Se o documento foi validado (V), ele entra na fila (F); se entra na fila, recebe protocolo (P). De V, deduz-se F e P. De P isoladamente não se prova V.",
    "challenge": "Se R→S, S→T e R é verdadeiro, o que se conclui? E se souber apenas T?",
    "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
    "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-002-04",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-002",
    "topic": "Condições encadeadas e exceções",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Regras: A→B, B→C e C→D. Sabe-se que D é falso. Qual é a única combinação possível dos valores de A, B e C?",
    "options": [
      "A=F, B=F, C=F",
      "A=F, B=V, C=F",
      "A=V, B=F, C=F",
      "A=F, B=F, C=V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Da falsidade de D e da contrapositiva de C→D segue ¬C; de ¬C e B→C segue ¬B; de ¬B e A→B segue ¬A. Portanto os três são falsos.",
      "Incorreta: B=V obrigaria C=V, violando B→C.",
      "Incorreta: A=V obrigaria B=V, violando A→B.",
      "Incorreta: C=V obrigaria D=V, violando C→D."
    ],
    "explanation": "Da falsidade de D e da contrapositiva de C→D segue ¬C; de ¬C e B→C segue ¬B; de ¬B e A→B segue ¬A. Portanto os três são falsos.",
    "trap": "Não aplicar a contrapositiva a todas as etapas da cadeia.",
    "newExample": "Se o documento foi validado (V), ele entra na fila (F); se entra na fila, recebe protocolo (P). De V, deduz-se F e P. De P isoladamente não se prova V.",
    "challenge": "Se R→S, S→T e R é verdadeiro, o que se conclui? E se souber apenas T?",
    "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
    "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-003-01",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-003",
    "topic": "Hipóteses incompatíveis e casos possíveis",
    "type": "ce",
    "difficulty": "media",
    "stem": "Duas hipóteses incompatíveis não podem ser simultaneamente falsas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Incorreta: é possível que nenhuma das hipóteses ocorra; incompatibilidade não significa exaustividade.",
      "Correta: Incompatibilidade impede que sejam ambas verdadeiras, mas ambas podem ser falsas se nenhuma ocorrer."
    ],
    "explanation": "Incompatibilidade impede que sejam ambas verdadeiras, mas ambas podem ser falsas se nenhuma ocorrer.",
    "trap": "Confundir exclusão mútua com exaustividade.",
    "newExample": "Considere H1: A∧B; H2: ¬A∧C. Se A=V, B=F e C=V, ambas as hipóteses são falsas. Portanto incompatibilidade não significa que uma delas necessariamente ocorra.",
    "challenge": "Duas hipóteses incompatíveis bastam para afirmar que uma delas é verdadeira?",
    "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
    "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-003-02",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-003",
    "topic": "Hipóteses incompatíveis e casos possíveis",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe as condições: 1. A ou B, ou ambos. 2. Exatamente um entre A e B. 3. Nem A nem B. Termos: X. disjunção inclusiva; Y. disjunção exclusiva; Z. nenhuma hipótese.",
    "options": [
      "1-X, 2-Y, 3-Z",
      "1-Y, 2-X, 3-Z",
      "1-X, 2-Z, 3-Y",
      "1-Z, 2-Y, 3-X"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Disjunção inclusiva admite V/V; a exclusiva exige valores opostos; “nenhum” é F/F.",
      "Incorreta: Troca inclusão por exclusão, que são condições distintas.",
      "Incorreta: Exatamente um não corresponde ao cenário nenhum.",
      "Incorreta: A opção “A ou B, ou ambos” não representa nenhuma hipótese."
    ],
    "explanation": "Disjunção inclusiva admite V/V; a exclusiva exige valores opostos; “nenhum” é F/F.",
    "trap": "Desconsiderar a palavra “ambos” ao interpretar a disjunção.",
    "newExample": "Considere H1: A∧B; H2: ¬A∧C. Se A=V, B=F e C=V, ambas as hipóteses são falsas. Portanto incompatibilidade não significa que uma delas necessariamente ocorra.",
    "challenge": "Duas hipóteses incompatíveis bastam para afirmar que uma delas é verdadeira?",
    "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
    "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-003-03",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-003",
    "topic": "Hipóteses incompatíveis e casos possíveis",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Se H1 exige A∧B e H2 exige ¬A∧C, analise: I. H1 e H2 não podem ser simultaneamente verdadeiras. II. É possível que ambas sejam falsas. III. Exatamente uma é necessariamente verdadeira.",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é possível quando B é falso e A verdadeiro.",
      "Correta: H1 exige A e H2 exige ¬A, por isso são incompatíveis. Com A=V e B=F, ambas são falsas. A III não decorre das premissas.",
      "Incorreta: I também é verdadeira, já que A e ¬A se excluem.",
      "Incorreta: III exige exaustividade, não fornecida."
    ],
    "explanation": "H1 exige A e H2 exige ¬A, por isso são incompatíveis. Com A=V e B=F, ambas são falsas. A III não decorre das premissas.",
    "trap": "Tratar as hipóteses incompatíveis como necessariamente exaustivas.",
    "newExample": "Considere H1: A∧B; H2: ¬A∧C. Se A=V, B=F e C=V, ambas as hipóteses são falsas. Portanto incompatibilidade não significa que uma delas necessariamente ocorra.",
    "challenge": "Duas hipóteses incompatíveis bastam para afirmar que uma delas é verdadeira?",
    "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
    "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-003-04",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-003",
    "topic": "Hipóteses incompatíveis e casos possíveis",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Três caixas A, B e C têm exatamente uma etiqueta correta. Etiquetas: A: “O prêmio está em A”; B: “O prêmio não está em A”; C: “O prêmio está em C”. Em qual caixa está o prêmio?",
    "options": [
      "A",
      "B",
      "C",
      "Não é possível determinar uma única caixa"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A é possível, mas B também satisfaz a exigência de uma etiqueta correta.",
      "Incorreta: B é possível, mas A também satisfaz a exigência de uma etiqueta correta.",
      "Incorreta: Com o prêmio em C, as etiquetas B e C seriam verdadeiras; seriam duas corretas.",
      "Correta: Se o prêmio está em A: A verdadeira, B e C falsas (uma correta). Se está em B: B verdadeira, A e C falsas (uma correta). Se está em C: B e C verdadeiras (duas corretas). Assim A e B são possíveis; não há posição única."
    ],
    "explanation": "Se o prêmio está em A: A verdadeira, B e C falsas (uma correta). Se está em B: B verdadeira, A e C falsas (uma correta). Se está em C: B e C verdadeiras (duas corretas). Assim A e B são possíveis; não há posição única.",
    "trap": "Assumir que “exatamente uma etiqueta correta” obriga uma localização única.",
    "newExample": "Considere H1: A∧B; H2: ¬A∧C. Se A=V, B=F e C=V, ambas as hipóteses são falsas. Portanto incompatibilidade não significa que uma delas necessariamente ocorra.",
    "challenge": "Duas hipóteses incompatíveis bastam para afirmar que uma delas é verdadeira?",
    "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
    "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-004-01",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-004",
    "topic": "Contradição e exclusão lógica",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se todos os integrantes de X pertencem a Y e nenhum integrante de Y pertence a Z, então X e Z não possuem elementos em comum.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: X⊆Y e Y∩Z=∅ implicam X∩Z=∅. Qualquer elemento de X∩Z pertenceria a Y∩Z, contrariando a premissa.",
      "Incorreta: Incorreta: a conclusão é uma aplicação válida de inclusão e disjunção entre conjuntos."
    ],
    "explanation": "X⊆Y e Y∩Z=∅ implicam X∩Z=∅. Qualquer elemento de X∩Z pertenceria a Y∩Z, contrariando a premissa.",
    "trap": "Desconsiderar que X está inteiramente contido no conjunto Y.",
    "newExample": "Todo servidor do grupo A possui credencial B. Ninguém com credencial B pertence ao grupo C. Suponha que alguém esteja em A e C: então estaria em B e, ao mesmo tempo, não em B. Logo A∩C é vazio.",
    "challenge": "De “todo A é B” e “nenhum B é C”, podemos concluir que algum A pertence a C?",
    "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
    "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-004-02",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-004",
    "topic": "Contradição e exclusão lógica",
    "type": "classica",
    "difficulty": "media",
    "stem": "Premissas: todos os técnicos do setor A usam crachá azul; ninguém com crachá azul entrou na sala C. O que é necessariamente verdadeiro?",
    "options": [
      "Nenhum técnico do setor A entrou na sala C",
      "Algum técnico do setor A entrou na sala C",
      "Todos os técnicos da empresa usam crachá azul",
      "Todos os visitantes da sala C são técnicos do setor A"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Quem é de A possui crachá azul; ninguém de crachá azul entrou em C. Portanto nenhum integrante de A entrou em C.",
      "Incorreta: Contraria a conclusão que decorre das duas premissas.",
      "Incorreta: A regra só trata do setor A, não de toda a empresa.",
      "Incorreta: Os visitantes de C não foram caracterizados como técnicos de A."
    ],
    "explanation": "Quem é de A possui crachá azul; ninguém de crachá azul entrou em C. Portanto nenhum integrante de A entrou em C.",
    "trap": "Universalizar a premissa para pessoas ou grupos não mencionados.",
    "newExample": "Todo servidor do grupo A possui credencial B. Ninguém com credencial B pertence ao grupo C. Suponha que alguém esteja em A e C: então estaria em B e, ao mesmo tempo, não em B. Logo A∩C é vazio.",
    "challenge": "De “todo A é B” e “nenhum B é C”, podemos concluir que algum A pertence a C?",
    "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
    "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-004-03",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-004",
    "topic": "Contradição e exclusão lógica",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Premissas: “Todo A é B” e “Nenhum B é C”. Analise: I. Algum A pode ser C sem violar as premissas. II. Se x está em A, x não está em C. III. A pode ser vazio.",
    "options": [
      "F, V, V",
      "V, V, F",
      "F, F, V",
      "F, V, F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A inclusão A⊆B e a exclusão B∩C=∅ impedem A∩C. A pode ser vazio, pois as universais não exigem existência.",
      "Incorreta: I violaria a regra “nenhum B é C”.",
      "Incorreta: II é verdadeira para todo x pertencente a A.",
      "Incorreta: III é possível porque a premissa universal não afirma existência."
    ],
    "explanation": "A inclusão A⊆B e a exclusão B∩C=∅ impedem A∩C. A pode ser vazio, pois as universais não exigem existência.",
    "trap": "Achar que uma frase universal obriga o conjunto mencionado a ter elementos.",
    "newExample": "Todo servidor do grupo A possui credencial B. Ninguém com credencial B pertence ao grupo C. Suponha que alguém esteja em A e C: então estaria em B e, ao mesmo tempo, não em B. Logo A∩C é vazio.",
    "challenge": "De “todo A é B” e “nenhum B é C”, podemos concluir que algum A pertence a C?",
    "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
    "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-004-04",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-004",
    "topic": "Contradição e exclusão lógica",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um candidato afirma: “Existe alguém em A e C”. Sabe-se que todo A é B e nenhum B é C. Qual é o erro formal nessa afirmação?",
    "options": [
      "Ela produz alguém simultaneamente em B e fora de B",
      "Ela prova que A é vazio",
      "Ela mostra que todo C é A",
      "Ela não contraria as premissas"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O suposto elemento em A está em B; como está em C, e nenhum B é C, não pode estar em B. A suposição gera B∧¬B.",
      "Incorreta: Não se prova que A seja vazio; só que A∩C é vazio.",
      "Incorreta: Nada permite concluir que C seja subconjunto de A.",
      "Incorreta: O candidato viola a exclusão de B com C."
    ],
    "explanation": "O suposto elemento em A está em B; como está em C, e nenhum B é C, não pode estar em B. A suposição gera B∧¬B.",
    "trap": "Confundir impossibilidade da interseção A∩C com impossibilidade de existir qualquer A.",
    "newExample": "Todo servidor do grupo A possui credencial B. Ninguém com credencial B pertence ao grupo C. Suponha que alguém esteja em A e C: então estaria em B e, ao mesmo tempo, não em B. Logo A∩C é vazio.",
    "challenge": "De “todo A é B” e “nenhum B é C”, podemos concluir que algum A pertence a C?",
    "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
    "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-005-01",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-005",
    "topic": "Problemas de verdadeiros e falsos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Se exatamente uma entre duas pessoas diz a verdade, basta verificar que a declaração de uma delas é verdadeira para concluir que a outra também é verdadeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Incorreta: com exatamente uma verdadeira, a outra precisa mentir.",
      "Correta: “Exatamente uma” significa que os valores são opostos. Se uma pessoa é verdadeira, a outra deve ser falsa."
    ],
    "explanation": "“Exatamente uma” significa que os valores são opostos. Se uma pessoa é verdadeira, a outra deve ser falsa.",
    "trap": "Desconsiderar a exclusividade imposta pelo enunciado.",
    "newExample": "Ana diz “Bruno mente”; Bruno diz “Nós dois dizemos a verdade”. Se Ana é verdadeira e Bruno falso, a fala de Ana é V e a de Bruno é F: cenário consistente. No cenário inverso, a fala de Ana seria falsa, o que indicaria Bruno verdadeiro, mas a fala de Bruno seria falsa porque Ana não é verdadeira; incoerente.",
    "challenge": "Duas pessoas dizem frases que permitem V/F e F/V sem contradição. É legítimo escolher um cenário?",
    "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
    "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-005-02",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-005",
    "topic": "Problemas de verdadeiros e falsos",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Exatamente uma das pessoas Ana e Beto diz a verdade. Avalie: I. Se Ana é verdadeira, Beto é falso. II. Se Beto é falso, Ana é verdadeira. III. Ambos podem ser falsos.",
    "options": [
      "Somente I",
      "Somente I e II",
      "Somente II e III",
      "I, II e III"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II também é consequência da exclusividade.",
      "Correta: Exatamente uma verdadeira admite apenas (V,F) ou (F,V). Assim I e II procedem; III viola a condição.",
      "Incorreta: I também decorre da condição “exatamente uma”.",
      "Incorreta: III corresponderia a (F,F), que não é permitido."
    ],
    "explanation": "Exatamente uma verdadeira admite apenas (V,F) ou (F,V). Assim I e II procedem; III viola a condição.",
    "trap": "Confundir “pelo menos uma” com “exatamente uma” ou “no máximo uma”.",
    "newExample": "Ana diz “Bruno mente”; Bruno diz “Nós dois dizemos a verdade”. Se Ana é verdadeira e Bruno falso, a fala de Ana é V e a de Bruno é F: cenário consistente. No cenário inverso, a fala de Ana seria falsa, o que indicaria Bruno verdadeiro, mas a fala de Bruno seria falsa porque Ana não é verdadeira; incoerente.",
    "challenge": "Duas pessoas dizem frases que permitem V/F e F/V sem contradição. É legítimo escolher um cenário?",
    "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
    "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-005-03",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-005",
    "topic": "Problemas de verdadeiros e falsos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Ana diz: “Beto mente”. Beto diz: “Nós dois dizemos a verdade”. Qual configuração é coerente com essas falas se cada pessoa sempre diz a verdade ou sempre mente?",
    "options": [
      "Ana verdadeira e Beto mentiroso",
      "Ana mentirosa e Beto verdadeiro",
      "Ambos verdadeiros",
      "Ambos mentirosos"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Se Ana diz a verdade, Beto mente; a fala “ambos verdadeiros” de Beto é falsa. Se Beto fosse verdadeiro, ele teria de acertar sobre ambos, o que tornaria Ana verdadeira e contradiz a fala dela.",
      "Incorreta: Se Beto fosse verdadeiro, sua declaração exigiria Ana verdadeira, que por sua vez diria que Beto mente.",
      "Incorreta: Ana diria falsamente que Beto mente se ambos fossem verdadeiros.",
      "Incorreta: Se ambos mentem, a fala de Ana “Beto mente” seria verdadeira, uma contradição."
    ],
    "explanation": "Se Ana diz a verdade, Beto mente; a fala “ambos verdadeiros” de Beto é falsa. Se Beto fosse verdadeiro, ele teria de acertar sobre ambos, o que tornaria Ana verdadeira e contradiz a fala dela.",
    "trap": "Avaliar apenas uma fala e ignorar se a outra é consistente com o perfil atribuído.",
    "newExample": "Ana diz “Bruno mente”; Bruno diz “Nós dois dizemos a verdade”. Se Ana é verdadeira e Bruno falso, a fala de Ana é V e a de Bruno é F: cenário consistente. No cenário inverso, a fala de Ana seria falsa, o que indicaria Bruno verdadeiro, mas a fala de Bruno seria falsa porque Ana não é verdadeira; incoerente.",
    "challenge": "Duas pessoas dizem frases que permitem V/F e F/V sem contradição. É legítimo escolher um cenário?",
    "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
    "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-13-005-04",
    "moduleId": "RAC-13",
    "subtopicId": "RAC-13-005",
    "topic": "Problemas de verdadeiros e falsos",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Clara afirma “Davi mente”. Davi afirma “Clara mente”. Admitindo que cada um sempre diz a verdade ou sempre mente, o que as duas falas permitem concluir?",
    "options": [
      "Somente Clara é verdadeira",
      "Somente Davi é verdadeiro",
      "Exatamente um é verdadeiro, mas não se sabe qual",
      "Ambos são verdadeiros"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Davi verdadeiro também satisfaz ambas as falas.",
      "Incorreta: Clara verdadeira também satisfaz ambas as falas.",
      "Correta: Se Clara diz a verdade, Davi mente e a fala de Davi é falsa. Se Clara mente, Davi diz a verdade e a fala de Davi é verdadeira. Ambas as configurações são coerentes.",
      "Incorreta: Se ambos fossem verdadeiros, as duas frases “o outro mente” seriam falsas."
    ],
    "explanation": "Se Clara diz a verdade, Davi mente e a fala de Davi é falsa. Se Clara mente, Davi diz a verdade e a fala de Davi é verdadeira. Ambas as configurações são coerentes.",
    "trap": "Confundir prova de exclusividade com prova da identidade do verdadeiro.",
    "newExample": "Ana diz “Bruno mente”; Bruno diz “Nós dois dizemos a verdade”. Se Ana é verdadeira e Bruno falso, a fala de Ana é V e a de Bruno é F: cenário consistente. No cenário inverso, a fala de Ana seria falsa, o que indicaria Bruno verdadeiro, mas a fala de Bruno seria falsa porque Ana não é verdadeira; incoerente.",
    "challenge": "Duas pessoas dizem frases que permitem V/F e F/V sem contradição. É legítimo escolher um cenário?",
    "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
    "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-001-01",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-001",
    "topic": "Padrões em figuras e transformações",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na sequência de setas ↑, →, ↓, ←, em que cada figura gira 90° no sentido horário, o próximo símbolo é ↑.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A rotação horária percorre cima, direita, baixo e esquerda; mais um giro retorna a cima.",
      "Incorreta: Incorreta: a sequência dá uma volta completa em quatro passos."
    ],
    "explanation": "A rotação horária percorre cima, direita, baixo e esquerda; mais um giro retorna a cima.",
    "trap": "Misturar giro horário e anti-horário ao visualizar a sequência.",
    "newExample": "As posições de uma marca em quatro cantos seguem superior esquerdo, superior direito, inferior direito e inferior esquerdo. Se a marca avança um canto por vez no sentido horário, o quinto será superior esquerdo.",
    "challenge": "Uma seta aponta para a esquerda; após giro de 180°, para onde aponta?",
    "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
    "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-001-02",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-001",
    "topic": "Padrões em figuras e transformações",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma marca passa pelos cantos de um quadrado na ordem superior esquerdo → superior direito → inferior direito → inferior esquerdo. Repetindo o mesmo movimento, qual é o próximo canto?",
    "options": [
      "Superior esquerdo",
      "Superior direito",
      "Inferior direito",
      "Inferior esquerdo"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Após completar os quatro cantos no sentido horário, o próximo passo retorna ao canto superior esquerdo.",
      "Incorreta: Esse é o segundo canto da sequência, não o quinto.",
      "Incorreta: Esse é o terceiro canto da sequência.",
      "Incorreta: Esse é o quarto canto, já ocupado imediatamente antes."
    ],
    "explanation": "Após completar os quatro cantos no sentido horário, o próximo passo retorna ao canto superior esquerdo.",
    "trap": "Confundir o último termo exibido com a posição seguinte do ciclo.",
    "newExample": "As posições de uma marca em quatro cantos seguem superior esquerdo, superior direito, inferior direito e inferior esquerdo. Se a marca avança um canto por vez no sentido horário, o quinto será superior esquerdo.",
    "challenge": "Uma seta aponta para a esquerda; após giro de 180°, para onde aponta?",
    "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
    "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-001-03",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-001",
    "topic": "Padrões em figuras e transformações",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Uma seta inicialmente aponta ↑. Ela recebe, na ordem, giro de 90° horário, giro de 180° e giro de 90° anti-horário. Julgue: I. A direção final é ↓. II. O efeito líquido é um giro de 180°. III. Se apenas as duas primeiras etapas fossem realizadas, ela apontaria ←.",
    "options": [
      "V, V, V",
      "V, F, V",
      "F, V, V",
      "V, V, F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: ↑→ (90° horário), →← (180°), ←↓ (90° anti-horário). O giro líquido é 90+180−90=180°, logo o destino é ↓. Após duas etapas, é ←.",
      "Incorreta: O efeito líquido também é 180°; a II é verdadeira.",
      "Incorreta: I é verdadeira: o giro final resulta em ↓.",
      "Incorreta: A III é verdadeira porque a seta aponta ← após as duas primeiras etapas."
    ],
    "explanation": "↑→ (90° horário), →← (180°), ←↓ (90° anti-horário). O giro líquido é 90+180−90=180°, logo o destino é ↓. Após duas etapas, é ←.",
    "trap": "Somar rotações sem considerar que o último giro ocorre no sentido contrário.",
    "newExample": "As posições de uma marca em quatro cantos seguem superior esquerdo, superior direito, inferior direito e inferior esquerdo. Se a marca avança um canto por vez no sentido horário, o quinto será superior esquerdo.",
    "challenge": "Uma seta aponta para a esquerda; após giro de 180°, para onde aponta?",
    "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
    "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-001-04",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-001",
    "topic": "Padrões em figuras e transformações",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma seta aponta inicialmente para a direita. A regra repetida é: girar 90° no sentido anti-horário e depois 180°. Depois de executar a regra duas vezes, para onde apontará?",
    "options": [
      "Direita",
      "Cima",
      "Esquerda",
      "Baixo"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Duas execuções não somam uma volta completa.",
      "Incorreta: Cima seria o resultado de um único giro anti-horário de 90°, não da regra inteira duas vezes.",
      "Correta: Cada execução equivale a giro de 270° anti-horário, isto é, 90° horário. Duas execuções giram 180°: direita torna-se esquerda.",
      "Incorreta: Baixo corresponde a giro de 90° horário apenas uma vez."
    ],
    "explanation": "Cada execução equivale a giro de 270° anti-horário, isto é, 90° horário. Duas execuções giram 180°: direita torna-se esquerda.",
    "trap": "Aplicar apenas a primeira operação de cada repetição e ignorar o giro de 180°.",
    "newExample": "As posições de uma marca em quatro cantos seguem superior esquerdo, superior direito, inferior direito e inferior esquerdo. Se a marca avança um canto por vez no sentido horário, o quinto será superior esquerdo.",
    "challenge": "Uma seta aponta para a esquerda; após giro de 180°, para onde aponta?",
    "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
    "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-002-01",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-002",
    "topic": "Simetria, rotação e reflexão básicas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao refletir o ponto (3,2) no eixo vertical de um plano cartesiano usual, obtém-se o ponto (3,−2).",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Incorreta: a reflexão vertical inverte a abscissa, não a ordenada.",
      "Correta: O espelho vertical troca o sinal de x e preserva y: (3,2)→(−3,2). (3,−2) seria reflexo no eixo horizontal."
    ],
    "explanation": "O espelho vertical troca o sinal de x e preserva y: (3,2)→(−3,2). (3,−2) seria reflexo no eixo horizontal.",
    "trap": "Trocar o eixo de simetria vertical pelo horizontal.",
    "newExample": "O ponto P=(4,−2), espelhado no eixo vertical, vai a (−4,−2). Girado 180° em torno da origem, vai a (−4,2). São transformações diferentes.",
    "challenge": "Qual é a imagem de (2,−5) por reflexão no eixo horizontal?",
    "concept": "Reflexão em relação ao eixo vertical troca (x,y) por (−x,y); rotação de 180° na origem troca (x,y) por (−x,−y).",
    "examTip": "Registre qual eixo e qual centro foram definidos: reflexões e rotações mudam conforme a referência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-002-02",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-002",
    "topic": "Simetria, rotação e reflexão básicas",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: a reflexão do ponto (−4,5) no eixo horizontal produz ______.",
    "options": [
      "(−4,−5)",
      "(4,5)",
      "(4,−5)",
      "(−5,−4)"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: No espelho horizontal, x é preservado e y troca de sinal: (−4,5)→(−4,−5).",
      "Incorreta: (4,5) é reflexo no eixo vertical.",
      "Incorreta: (4,−5) muda ambos os sinais, como uma meia-volta em torno da origem.",
      "Incorreta: Trocar a ordem das coordenadas não é uma reflexão no eixo horizontal."
    ],
    "explanation": "No espelho horizontal, x é preservado e y troca de sinal: (−4,5)→(−4,−5).",
    "trap": "Inverter a coordenada errada ao calcular o espelhamento.",
    "newExample": "O ponto P=(4,−2), espelhado no eixo vertical, vai a (−4,−2). Girado 180° em torno da origem, vai a (−4,2). São transformações diferentes.",
    "challenge": "Qual é a imagem de (2,−5) por reflexão no eixo horizontal?",
    "concept": "Reflexão em relação ao eixo vertical troca (x,y) por (−x,y); rotação de 180° na origem troca (x,y) por (−x,−y).",
    "examTip": "Registre qual eixo e qual centro foram definidos: reflexões e rotações mudam conforme a referência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-002-03",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-002",
    "topic": "Simetria, rotação e reflexão básicas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe as transformações do ponto P=(2,3): 1. Reflexão no eixo vertical. 2. Reflexão no eixo horizontal. 3. Rotação de 180° na origem. Resultados: A. (2,−3); B. (−2,−3); C. (−2,3).",
    "options": [
      "1-C, 2-A, 3-B",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Espelho vertical troca x; espelho horizontal troca y; giro de 180° troca ambos.",
      "Incorreta: Espelho vertical não preserva x nem troca apenas y.",
      "Incorreta: Giro de 180° troca ambos os sinais, não apenas x.",
      "Incorreta: Reflexão horizontal troca apenas y; trocar ambos seria giro de 180°."
    ],
    "explanation": "Espelho vertical troca x; espelho horizontal troca y; giro de 180° troca ambos.",
    "trap": "Confundir os efeitos das duas reflexões com a rotação de meia-volta.",
    "newExample": "O ponto P=(4,−2), espelhado no eixo vertical, vai a (−4,−2). Girado 180° em torno da origem, vai a (−4,2). São transformações diferentes.",
    "challenge": "Qual é a imagem de (2,−5) por reflexão no eixo horizontal?",
    "concept": "Reflexão em relação ao eixo vertical troca (x,y) por (−x,y); rotação de 180° na origem troca (x,y) por (−x,−y).",
    "examTip": "Registre qual eixo e qual centro foram definidos: reflexões e rotações mudam conforme a referência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-002-04",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-002",
    "topic": "Simetria, rotação e reflexão básicas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Um ponto P=(2,−5) é refletido no eixo vertical e, em seguida, girado 180° em torno da origem. Qual é sua posição final?",
    "options": [
      "(2,5)",
      "(−2,5)",
      "(2,−5)",
      "(−2,−5)"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Reflexão no eixo vertical: (2,−5)→(−2,−5). Rotação de 180°: (−2,−5)→(2,5).",
      "Incorreta: (−2,5) seria reflexão somente no eixo horizontal da posição inicial.",
      "Incorreta: (2,−5) é a posição de partida, sem efeito final.",
      "Incorreta: (−2,−5) é a posição intermediária, antes do giro."
    ],
    "explanation": "Reflexão no eixo vertical: (2,−5)→(−2,−5). Rotação de 180°: (−2,−5)→(2,5).",
    "trap": "Parar na transformação intermediária e esquecer a rotação final.",
    "newExample": "O ponto P=(4,−2), espelhado no eixo vertical, vai a (−4,−2). Girado 180° em torno da origem, vai a (−4,2). São transformações diferentes.",
    "challenge": "Qual é a imagem de (2,−5) por reflexão no eixo horizontal?",
    "concept": "Reflexão em relação ao eixo vertical troca (x,y) por (−x,y); rotação de 180° na origem troca (x,y) por (−x,−y).",
    "examTip": "Registre qual eixo e qual centro foram definidos: reflexões e rotações mudam conforme a referência.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-003-01",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-003",
    "topic": "Orientação espacial e trajetórias",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um percurso de 3 unidades ao norte e 4 ao leste termina a 5 unidades em linha reta da origem, embora a distância percorrida seja 7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O destino é (4,3), cuja distância à origem é √(4²+3²)=5; a soma dos trajetos feitos é 3+4=7.",
      "Incorreta: Incorreta: deslocamento direto e comprimento da rota são quantidades distintas."
    ],
    "explanation": "O destino é (4,3), cuja distância à origem é √(4²+3²)=5; a soma dos trajetos feitos é 3+4=7.",
    "trap": "Confundir a distância em linha reta com o comprimento da trajetória percorrida.",
    "newExample": "Saindo de (0,0), caminhe 5 leste, 2 sul, 3 oeste e 6 norte. Posição final: (5−3,−2+6)=(2,4). A distância percorrida foi 16 unidades.",
    "challenge": "Saindo da origem, ande 2 oeste, 5 norte e 1 leste. Qual a posição final?",
    "concept": "Deslocamentos no plano somam vetorialmente: leste +x, oeste −x, norte +y e sul −y.",
    "examTip": "Calcule x e y separadamente. Perguntas de distância percorrida e deslocamento não são equivalentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-003-02",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-003",
    "topic": "Orientação espacial e trajetórias",
    "type": "caso",
    "difficulty": "media",
    "stem": "Uma pessoa parte da origem, anda 5 unidades a leste, 2 ao sul, 3 a oeste e 6 ao norte. Qual a posição final, com leste +x e norte +y?",
    "options": [
      "(2,4)",
      "(8,4)",
      "(2,−4)",
      "(−2,4)"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Na horizontal, 5−3=2; na vertical, −2+6=4. Logo posição final (2,4).",
      "Incorreta: Somou leste com oeste em vez de subtrair.",
      "Incorreta: Considerou deslocamento norte como negativo.",
      "Incorreta: Inverteu o sinal do deslocamento horizontal."
    ],
    "explanation": "Na horizontal, 5−3=2; na vertical, −2+6=4. Logo posição final (2,4).",
    "trap": "Não fixar os sinais das direções antes de somar os movimentos.",
    "newExample": "Saindo de (0,0), caminhe 5 leste, 2 sul, 3 oeste e 6 norte. Posição final: (5−3,−2+6)=(2,4). A distância percorrida foi 16 unidades.",
    "challenge": "Saindo da origem, ande 2 oeste, 5 norte e 1 leste. Qual a posição final?",
    "concept": "Deslocamentos no plano somam vetorialmente: leste +x, oeste −x, norte +y e sul −y.",
    "examTip": "Calcule x e y separadamente. Perguntas de distância percorrida e deslocamento não são equivalentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-003-03",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-003",
    "topic": "Orientação espacial e trajetórias",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Uma pessoa está voltada para o norte. Vira 90° à direita, anda 2 unidades; vira 90° à esquerda, anda 3; vira 180°, anda 1. Analise: I. Termina em (2,2). II. A direção final é sul. III. Percorreu 6 unidades.",
    "options": [
      "V, V, V",
      "V, F, V",
      "F, V, V",
      "V, V, F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Direita desde norte aponta leste (+2,0); esquerda desde leste aponta norte (+0,3); meia-volta aponta sul (+0,−1). Resultado (2,2), direção sul, trajeto 2+3+1=6.",
      "Incorreta: A direção final é sul: a II também é verdadeira.",
      "Incorreta: A posição final é (2,2), então I é verdadeira.",
      "Incorreta: A III é verdadeira porque foram percorridas 2+3+1 unidades."
    ],
    "explanation": "Direita desde norte aponta leste (+2,0); esquerda desde leste aponta norte (+0,3); meia-volta aponta sul (+0,−1). Resultado (2,2), direção sul, trajeto 2+3+1=6.",
    "trap": "Interpretar direita/esquerda sempre em relação ao mapa, e não à direção atual da pessoa.",
    "newExample": "Saindo de (0,0), caminhe 5 leste, 2 sul, 3 oeste e 6 norte. Posição final: (5−3,−2+6)=(2,4). A distância percorrida foi 16 unidades.",
    "challenge": "Saindo da origem, ande 2 oeste, 5 norte e 1 leste. Qual a posição final?",
    "concept": "Deslocamentos no plano somam vetorialmente: leste +x, oeste −x, norte +y e sul −y.",
    "examTip": "Calcule x e y separadamente. Perguntas de distância percorrida e deslocamento não são equivalentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-003-04",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-003",
    "topic": "Orientação espacial e trajetórias",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Em uma malha, uma pessoa parte de (0,0), move-se 6 a leste, 4 ao norte, 2 a oeste e 1 ao sul. Qual é a distância em linha reta da posição final à origem?",
    "options": [
      "5 unidades",
      "7 unidades",
      "9 unidades",
      "13 unidades"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Posição final (6−2,4−1)=(4,3). A distância direta é √(4²+3²)=5 unidades.",
      "Incorreta: 7 não é a hipotenusa do triângulo 3-4-5.",
      "Incorreta: 9 é a soma das coordenadas 4 e 3 acrescida de 2, não distância direta.",
      "Incorreta: 13 é a distância percorrida 6+4+2+1, não o deslocamento direto."
    ],
    "explanation": "Posição final (6−2,4−1)=(4,3). A distância direta é √(4²+3²)=5 unidades.",
    "trap": "Usar o percurso total como se fosse a distância direta ao ponto inicial.",
    "newExample": "Saindo de (0,0), caminhe 5 leste, 2 sul, 3 oeste e 6 norte. Posição final: (5−3,−2+6)=(2,4). A distância percorrida foi 16 unidades.",
    "challenge": "Saindo da origem, ande 2 oeste, 5 norte e 1 leste. Qual a posição final?",
    "concept": "Deslocamentos no plano somam vetorialmente: leste +x, oeste −x, norte +y e sul −y.",
    "examTip": "Calcule x e y separadamente. Perguntas de distância percorrida e deslocamento não são equivalentes.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-004-01",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-004",
    "topic": "Grades, matrizes e posições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma grade indexada por (linha,coluna), mover uma célula para baixo altera o índice da coluna, mas não o da linha.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Incorreta: a posição (i,j) muda para (i+1,j) ao descer uma linha.",
      "Correta: Mover uma célula para baixo aumenta o índice da linha; a coluna permanece a mesma."
    ],
    "explanation": "Mover uma célula para baixo aumenta o índice da linha; a coluna permanece a mesma.",
    "trap": "Trocar os papéis dos índices de linha e coluna.",
    "newExample": "Em uma matriz 3×3 com a(i,j)=10i+j, a posição (3,2) contém 32. Da posição (1,2), um movimento uma linha abaixo e uma coluna à direita chega a (2,3).",
    "challenge": "Na regra a(i,j)=3i−j, qual é o valor na linha 2 e coluna 4?",
    "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
    "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-004-02",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-004",
    "topic": "Grades, matrizes e posições",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em uma matriz de três linhas e quatro colunas, o elemento na linha 2 e coluna 3 segue a regra a(i,j)=2i+j. Qual é seu valor?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 5 corresponde a somar 2+3 sem multiplicar i por 2.",
      "Incorreta: 6 corresponde a multiplicar os índices 2×3.",
      "Correta: Substituindo os índices, a(2,3)=2×2+3=7.",
      "Incorreta: 8 não resulta da expressão 2i+j com i=2 e j=3."
    ],
    "explanation": "Substituindo os índices, a(2,3)=2×2+3=7.",
    "trap": "Confundir endereço (2,3) com conteúdo a(2,3) da célula.",
    "newExample": "Em uma matriz 3×3 com a(i,j)=10i+j, a posição (3,2) contém 32. Da posição (1,2), um movimento uma linha abaixo e uma coluna à direita chega a (2,3).",
    "challenge": "Na regra a(i,j)=3i−j, qual é o valor na linha 2 e coluna 4?",
    "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
    "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-004-03",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-004",
    "topic": "Grades, matrizes e posições",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Numa matriz 3×3, associe: 1. célula um passo abaixo de (1,2); 2. célula uma coluna à esquerda de (3,3); 3. célula uma linha acima de (2,1). Resultados: A. (1,1); B. (2,2); C. (3,2).",
    "options": [
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Abaixo de (1,2) é (2,2); esquerda de (3,3) é (3,2); acima de (2,1) é (1,1).",
      "Incorreta: O movimento abaixo não reduz o índice da linha.",
      "Incorreta: Esquerda altera a coluna, não a linha.",
      "Incorreta: Acima de (2,1) resulta em (1,1), e não (3,2)."
    ],
    "explanation": "Abaixo de (1,2) é (2,2); esquerda de (3,3) é (3,2); acima de (2,1) é (1,1).",
    "trap": "Trocar linha com coluna em movimentos relativos.",
    "newExample": "Em uma matriz 3×3 com a(i,j)=10i+j, a posição (3,2) contém 32. Da posição (1,2), um movimento uma linha abaixo e uma coluna à direita chega a (2,3).",
    "challenge": "Na regra a(i,j)=3i−j, qual é o valor na linha 2 e coluna 4?",
    "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
    "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-004-04",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-004",
    "topic": "Grades, matrizes e posições",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Uma tabela 4×4 tem regra a(i,j)=3i−2j. Qual é a soma dos valores nas posições (2,3), (3,2) e (4,1)?",
    "options": [
      "10",
      "12",
      "15",
      "16"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 10 omite as duas primeiras células.",
      "Incorreta: 12 não soma 0+5+10 corretamente.",
      "Correta: a(2,3)=6−6=0, a(3,2)=9−4=5 e a(4,1)=12−2=10. A soma é 0+5+10=15.",
      "Incorreta: 16 excede a soma correta em uma unidade."
    ],
    "explanation": "a(2,3)=6−6=0, a(3,2)=9−4=5 e a(4,1)=12−2=10. A soma é 0+5+10=15.",
    "trap": "Aplicar a expressão por índice sem conferir a soma final.",
    "newExample": "Em uma matriz 3×3 com a(i,j)=10i+j, a posição (3,2) contém 32. Da posição (1,2), um movimento uma linha abaixo e uma coluna à direita chega a (2,3).",
    "challenge": "Na regra a(i,j)=3i−j, qual é o valor na linha 2 e coluna 4?",
    "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
    "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-005-01",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-005",
    "topic": "Interpretação de esquemas e fluxogramas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um teste lógico “x>10?”, a entrada x=10 deve seguir o ramo “não”.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O teste é estrito: 10>10 é falso; portanto segue-se o ramo negativo.",
      "Incorreta: Incorreta: o sinal > não inclui igualdade, ao contrário de ≥."
    ],
    "explanation": "O teste é estrito: 10>10 é falso; portanto segue-se o ramo negativo.",
    "trap": "Tratar maior que como maior ou igual.",
    "newExample": "Entrada x=7: se x é par, divida por 2; caso contrário, some 5. Depois multiplique por 3. Como 7 é ímpar, x passa a 12 e a saída é 36.",
    "challenge": "Entrada 8; se x≥8, faça x←x−3; senão x←2x. Qual a saída?",
    "concept": "Fluxogramas descrevem operações e decisões em ordem; cada condição determina qual ramo executar.",
    "examTip": "Anote o valor atualizado ao lado de cada bloco. Atenção a > versus ≥ e ao ramo verdadeiro/falso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-005-02",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-005",
    "topic": "Interpretação de esquemas e fluxogramas",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Um fluxograma recebe x=7; se x for par, divide por 2; caso contrário, soma 5; depois multiplica por 3. A saída é ______.",
    "options": [
      "21",
      "27",
      "36",
      "42"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: 21 é 7×3, ignorando o ramo de decisão.",
      "Incorreta: 27 não segue a soma e a multiplicação previstas.",
      "Correta: 7 é ímpar: x passa a 12 pela soma de 5; na etapa final 12×3=36.",
      "Incorreta: 42 corresponderia a 14×3, não ao caminho aplicável ao 7."
    ],
    "explanation": "7 é ímpar: x passa a 12 pela soma de 5; na etapa final 12×3=36.",
    "trap": "Executar a saída antes de processar o ramo condicional.",
    "newExample": "Entrada x=7: se x é par, divida por 2; caso contrário, some 5. Depois multiplique por 3. Como 7 é ímpar, x passa a 12 e a saída é 36.",
    "challenge": "Entrada 8; se x≥8, faça x←x−3; senão x←2x. Qual a saída?",
    "concept": "Fluxogramas descrevem operações e decisões em ordem; cada condição determina qual ramo executar.",
    "examTip": "Anote o valor atualizado ao lado de cada bloco. Atenção a > versus ≥ e ao ramo verdadeiro/falso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-005-03",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-005",
    "topic": "Interpretação de esquemas e fluxogramas",
    "type": "vfseq",
    "difficulty": "dificil",
    "stem": "Fluxograma: entrada x=8. Se x≥8, faça x←x−3; senão, x←2x. Depois, se x é ímpar, faça x←x+4; senão, x←x/2. Analise: I. Após o primeiro teste, x=5. II. Após o segundo, x=9. III. A saída é 4.",
    "options": [
      "V, V, F",
      "V, F, V",
      "F, V, F",
      "V, V, V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Como 8≥8, x=5. Sendo 5 ímpar, x=5+4=9. Logo I e II verdadeiras e III falsa.",
      "Incorreta: II é verdadeira, pois 5 é ímpar e recebe acréscimo 4.",
      "Incorreta: I é verdadeira, pois x começa em 8 e subtrai 3.",
      "Incorreta: A saída não é 4, e sim 9."
    ],
    "explanation": "Como 8≥8, x=5. Sendo 5 ímpar, x=5+4=9. Logo I e II verdadeiras e III falsa.",
    "trap": "Não usar o valor atualizado no segundo teste.",
    "newExample": "Entrada x=7: se x é par, divida por 2; caso contrário, some 5. Depois multiplique por 3. Como 7 é ímpar, x passa a 12 e a saída é 36.",
    "challenge": "Entrada 8; se x≥8, faça x←x−3; senão x←2x. Qual a saída?",
    "concept": "Fluxogramas descrevem operações e decisões em ordem; cada condição determina qual ramo executar.",
    "examTip": "Anote o valor atualizado ao lado de cada bloco. Atenção a > versus ≥ e ao ramo verdadeiro/falso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RAC-14-005-04",
    "moduleId": "RAC-14",
    "subtopicId": "RAC-14-005",
    "topic": "Interpretação de esquemas e fluxogramas",
    "type": "caso",
    "difficulty": "dificil",
    "stem": "Algoritmo: x começa em 2. Enquanto x<15, substitua x por 2x+1. Quando sair do laço, qual será o valor de x?",
    "options": [
      "11",
      "15",
      "21",
      "23"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: 11 ainda satisfaz x<15, logo o laço não termina nele.",
      "Incorreta: 15 nunca aparece na sequência gerada por 2x+1.",
      "Incorreta: 21 não é obtido ao aplicar 2×11+1.",
      "Correta: Iterações: x=2→5→11→23. Como 23≥15, o laço termina e a saída é 23."
    ],
    "explanation": "Iterações: x=2→5→11→23. Como 23≥15, o laço termina e a saída é 23.",
    "trap": "Parar antes de reavaliar a condição do laço após uma atualização.",
    "newExample": "Entrada x=7: se x é par, divida por 2; caso contrário, some 5. Depois multiplique por 3. Como 7 é ímpar, x passa a 12 e a saída é 36.",
    "challenge": "Entrada 8; se x≥8, faça x←x−3; senão x←2x. Qual a saída?",
    "concept": "Fluxogramas descrevem operações e decisões em ordem; cada condição determina qual ramo executar.",
    "examTip": "Anote o valor atualizado ao lado de cada bloco. Atenção a > versus ≥ e ao ramo verdadeiro/falso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
