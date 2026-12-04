/** Fases D13–D16 — diagnóstico de um cartão por subtópico RAC */
export const RAC_DIAGNOSTICS = Object.freeze({
  "RAC-01": [
    {
      "subtopicId": "RAC-01-001",
      "front": "Qual a diferença entre “x+2=5”, “3+2=5” e “Feche a porta!”? Quais podem receber V ou F?",
      "back": "“x+2=5” é aberta, pois depende do valor de x; “3+2=5” é fechada e verdadeira; “Feche a porta!” é ordem, não proposição."
    },
    {
      "subtopicId": "RAC-01-002",
      "front": "Em “Ana estuda e Bruno trabalha”, quantas proposições simples são combinadas? E “A biblioteca abre às oito”?",
      "back": "Na primeira há duas proposições, ligadas por “e”; é composta. A segunda é uma proposição simples, desde que tenha referência precisa."
    },
    {
      "subtopicId": "RAC-01-003",
      "front": "Uma mesma proposição p pode ser verdadeira e falsa simultaneamente, no mesmo sentido e sob as mesmas condições?",
      "back": "Não. Na lógica clássica, valem a não contradição e a bivalência: cada proposição tem V ou F, não ambos no mesmo contexto."
    },
    {
      "subtopicId": "RAC-01-004",
      "front": "Se p significa “O edital saiu” e q “As inscrições abriram”, como escrever “O edital não saiu e as inscrições abriram”?",
      "back": "¬p ∧ q. A negação incide somente em p; a conjunção liga ¬p a q."
    },
    {
      "subtopicId": "RAC-01-005",
      "front": "A frase “Joana assina o processo ou Carlos o revisa” necessariamente exclui a ocorrência das duas ações?",
      "back": "Não. Sem indicação explícita de exclusividade, a disjunção lógica “ou” é inclusiva: ambas podem ocorrer."
    }
  ],
  "RAC-02": [
    {
      "subtopicId": "RAC-02-001",
      "front": "Se p é verdadeira e q é falsa, qual o valor de “p e q”? E o valor de “não q”?",
      "back": "p∧q é F porque a conjunção exige ambas V; ¬q é V porque negação inverte o valor lógico."
    },
    {
      "subtopicId": "RAC-02-002",
      "front": "“p ou q” é verdadeira quando p e q são ambas verdadeiras? E “ou p ou q, mas não ambos”?",
      "back": "Na disjunção inclusiva, V∨V=V. Na exclusiva (p⊕q), V⊕V=F: exige exatamente uma verdadeira."
    },
    {
      "subtopicId": "RAC-02-003",
      "front": "Em p→q, qual é o único caso falso? “Se chove, então a rua molha” falha em que cenário?",
      "back": "p→q só é falsa quando p=V e q=F; nos demais casos é verdadeira na implicação material."
    },
    {
      "subtopicId": "RAC-02-004",
      "front": "Em “p se e somente se q”, p e q ambas falsas produzem V ou F?",
      "back": "Produzem V: p↔q é verdadeira quando p e q têm o mesmo valor, tanto V,V quanto F,F."
    },
    {
      "subtopicId": "RAC-02-005",
      "front": "Se p=“o cadastro está regular” e q=“o pagamento foi efetuado”, o que simboliza “pagamento somente se cadastro regular”?",
      "back": "q→p. Em “A somente se B”, B é condição necessária de A: A→B. A posição de “se” define a direção da implicação."
    }
  ],
  "RAC-03": [
    {
      "subtopicId": "RAC-03-001",
      "front": "Quantas linhas há na tabela de p e q? Quando p∧q e p→q são falsas?",
      "back": "Há 2²=4 linhas. p∧q só é V em V,V; p→q só é F quando p=V e q=F."
    },
    {
      "subtopicId": "RAC-03-002",
      "front": "Quantas linhas há para p,q,r? Por que não são apenas seis?",
      "back": "O total é 2³=8 linhas: cada uma das três proposições admite duas atribuições independentes, que se multiplicam."
    },
    {
      "subtopicId": "RAC-03-003",
      "front": "Como classificar p∨¬p, p∧¬p e p→q ao comparar todas as linhas?",
      "back": "p∨¬p é tautologia (sempre V); p∧¬p é contradição (sempre F); p→q é contingência (tem V e F)."
    },
    {
      "subtopicId": "RAC-03-004",
      "front": "Com p=F e q=V, ¬(p∧q) tem o mesmo valor de ¬p∧q? Justifique.",
      "back": "Ambas são V nessa atribuição, mas não são equivalentes em geral; para p=F,q=F, a primeira é V e a segunda é F."
    },
    {
      "subtopicId": "RAC-03-005",
      "front": "Se (p→q)∧p é verdadeira, o que se pode concluir sobre q?",
      "back": "q é verdadeira: p=V pela conjunção, e a condicional só permanece verdadeira com q=V."
    }
  ],
  "RAC-04": [
    {
      "subtopicId": "RAC-04-001",
      "front": "Qual é a equivalência de ¬¬p? Como negar corretamente a fórmula p∨q?",
      "back": "¬¬p equivale a p. A negação de p∨q é ¬p∧¬q: ambas precisam ser falsas."
    },
    {
      "subtopicId": "RAC-04-002",
      "front": "Qual fórmula com OU equivale a p→q? Por que p∨q não serve?",
      "back": "p→q equivale a ¬p∨q; p∨q falha, por exemplo, quando p=V e q=F."
    },
    {
      "subtopicId": "RAC-04-003",
      "front": "Qual condicional é equivalente a p→q: q→p, ¬p→¬q ou ¬q→¬p?",
      "back": "A equivalente é ¬q→¬p, chamada contrapositiva; a recíproca e a inversa não são equivalentes em geral."
    },
    {
      "subtopicId": "RAC-04-004",
      "front": "Quais duas condicionais equivalem, juntas, à bicondicional p↔q?",
      "back": "A bicondicional equivale a (p→q)∧(q→p) e é verdadeira exatamente quando os valores de p e q coincidem."
    },
    {
      "subtopicId": "RAC-04-005",
      "front": "Por que p∨(p∧q) pode ser simplificada para p? A resposta depende de q?",
      "back": "Pela absorção, p∨(p∧q)≡p; se p é V, toda a expressão é V; se p é F, ambos os termos são F."
    }
  ],
  "RAC-05": [
    {
      "subtopicId": "RAC-05-001",
      "front": "Qual é a negação lógica de “Ana conferiu o processo e Bruno assinou o despacho”?",
      "back": "“Ana não conferiu o processo OU Bruno não assinou o despacho”; basta falhar uma das duas condições."
    },
    {
      "subtopicId": "RAC-05-002",
      "front": "Como negar “se o requerimento está completo, então será analisado”?",
      "back": "É afirmar: “o requerimento está completo E não será analisado”, ou seja, p∧¬q."
    },
    {
      "subtopicId": "RAC-05-003",
      "front": "Qual é a diferença entre “para todo x, P(x)” e “existe x tal que P(x)”?",
      "back": "O universal exige que todos os elementos satisfaçam P; o existencial exige pelo menos um elemento."
    },
    {
      "subtopicId": "RAC-05-004",
      "front": "Como negar “todos os servidores concluíram o treinamento”?",
      "back": "“Pelo menos um servidor não concluiu o treinamento”; não é “nenhum servidor concluiu”."
    },
    {
      "subtopicId": "RAC-05-005",
      "front": "Se a afirmativa “todos A são B” é falsa, o que se pode concluir com segurança?",
      "back": "Existe ao menos um elemento A que não é B; não se pode concluir que nenhum A é B."
    }
  ],
  "RAC-06": [
    {
      "subtopicId": "RAC-06-001",
      "front": "Qual é a diferença entre uma premissa e uma conclusão num argumento?",
      "back": "Premissas são afirmações usadas como razões; conclusão é a afirmação que se pretende sustentar."
    },
    {
      "subtopicId": "RAC-06-002",
      "front": "Um argumento pode ser válido mesmo que suas premissas sejam falsas na realidade?",
      "back": "Sim. Validade diz respeito à forma: não pode haver premissas todas verdadeiras e conclusão falsa."
    },
    {
      "subtopicId": "RAC-06-003",
      "front": "Quais são as duas regras válidas: p→q e p; ou p→q e ¬q?",
      "back": "Ambas. A primeira conclui q (modus ponens); a segunda conclui ¬p (modus tollens)."
    },
    {
      "subtopicId": "RAC-06-004",
      "front": "Por que “p→q; q; logo p” não é uma inferência necessariamente válida?",
      "back": "Porque q pode ser verdadeira mesmo quando p é falsa; isso é afirmação do consequente."
    },
    {
      "subtopicId": "RAC-06-005",
      "front": "O que precisa acontecer para demonstrar que um argumento dedutivo é inválido?",
      "back": "Encontrar uma atribuição com todas as premissas verdadeiras e conclusão falsa."
    }
  ],
  "RAC-07": [
    {
      "subtopicId": "RAC-07-001",
      "front": "Qual a diferença entre pertencer a um conjunto e estar contido nele?",
      "back": "Pertencimento relaciona elemento e conjunto (x∈A); inclusão relaciona conjuntos (A⊆B)."
    },
    {
      "subtopicId": "RAC-07-002",
      "front": "Quando um elemento pertence a A∩B e quando pertence a A∪B?",
      "back": "A∩B exige pertencer aos dois; A∪B admite pertencer a pelo menos um. A−B exige A e não B."
    },
    {
      "subtopicId": "RAC-07-003",
      "front": "De que depende o complementar de um conjunto A?",
      "back": "Depende do universo U: Aᶜ=U−A. Sem definir U, não se determina o complemento."
    },
    {
      "subtopicId": "RAC-07-004",
      "front": "Como representar corretamente três conjuntos num diagrama de Venn?",
      "back": "Preencha a interseção tripla primeiro; depois as interseções exclusivas de dois; por fim as regiões únicas."
    },
    {
      "subtopicId": "RAC-07-005",
      "front": "Qual fórmula conta pessoas que pertencem a A ou a B?",
      "back": "|A∪B|=|A|+|B|−|A∩B|; a interseção deve ser subtraída para não contar duas vezes."
    }
  ],
  "RAC-08": [
    {
      "subtopicId": "RAC-08-001",
      "front": "Como identificar uma sequência que alterna duas regras?",
      "back": "Separe as posições ímpares e pares; cada subsequência pode ter sua própria progressão."
    },
    {
      "subtopicId": "RAC-08-002",
      "front": "O que distingue sequência por diferenças da sequência por razões?",
      "back": "Diferenças constantes indicam PA; razões constantes (não nulas) indicam PG, quando isso vale para todos os termos."
    },
    {
      "subtopicId": "RAC-08-003",
      "front": "Como interpretar padrões de letras em questões de raciocínio lógico?",
      "back": "Converta as letras em posições explícitas de um alfabeto previamente definido e confira saltos ou alternância."
    },
    {
      "subtopicId": "RAC-08-004",
      "front": "Como encontrar um valor faltante em uma matriz de números?",
      "back": "Procure uma operação que funcione em todas as linhas ou colunas completas e aplique-a à lacuna."
    },
    {
      "subtopicId": "RAC-08-005",
      "front": "Como escolher a continuação mais consistente de uma sequência em concurso?",
      "back": "Prefira a regra simples que explica todos os termos, respeitando qualquer condição expressa no enunciado."
    }
  ]
});
