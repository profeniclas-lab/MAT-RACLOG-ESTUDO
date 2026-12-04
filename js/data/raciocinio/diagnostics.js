/** Fase D13 — diagnósticos RAC (um cartão para cada subtópico publicado). */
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
  ]
});
