/** Fase D13 — aulas completas RAC-01 e RAC-02. */
export const RAC_LESSONS = Object.freeze({
  "RAC-01-001": {
    "objective": "Distinguir proposição, sentença aberta, comando, pergunta e expressão com referência indefinida.",
    "concept": "Proposição é uma sentença declarativa com valor lógico determinado (V ou F); sentença aberta depende de uma variável sem valor especificado.",
    "explanation": "Na lógica clássica, somente uma declaração com sentido preciso e passível de avaliação de verdade ou falsidade constitui uma proposição. “6 é par” é proposição verdadeira; “9 é primo” é proposição falsa. “x é maior que 5” é sentença aberta enquanto x não for determinado; ao atribuir x=7, torna-se verdadeira. Perguntas, pedidos e exclamações não exprimem uma declaração avaliável como V ou F. Ter uma palavra como “não” não torna uma ordem em proposição. Em uma prova, distinga o conteúdo linguístico da forma lógica: uma afirmação falsa continua sendo proposição. Sentenças autorreferenciais paradoxais e expressões vagas não devem ser tratadas sem cautela como proposições clássicas bem definidas.",
    "example": "“O prazo é de 30 dias” é proposição caso o prazo esteja definido; “Qual é o prazo?” é pergunta; “n>10”, com n não especificado, é aberta.",
    "examTip": "A banca pode perguntar quantas frases são proposições: não conte perguntas, comandos nem sentenças abertas sem quantificação.",
    "summary": "Proposição declara algo V ou F. Aberta: falta valor de variável. Ordem e pergunta: não proposições.",
    "reviewQuestion": "A frase “Todo inteiro é racional” é proposição? E “y é racional”, sem definir y?",
    "reviewAnswer": "A primeira é proposição verdadeira, pois todo inteiro n=n/1. A segunda é sentença aberta dependente de y."
  },
  "RAC-01-002": {
    "objective": "Identificar proposições atômicas e compostas sem confundir conectivos lógicos com palavras comuns.",
    "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
    "explanation": "Uma proposição simples, ou atômica, é uma unidade de declaração representável por p, q etc. “O documento chegou” pode ser p. Quando unimos “O documento chegou” e “O despacho foi assinado” com “e”, “ou”, “se... então” ou “se e somente se”, obtemos uma proposição composta. A negação ¬p também é construída a partir de p, mas usa conectivo unário, de modo que a expressão resultante é composta no sentido formal. Não classifique pelo tamanho: uma frase longa pode representar um único predicado atômico. Também não trate todo “e” gramatical como operador proposicional: “João e Maria estudam” pode precisar ser reescrito como duas proposições para análise formal.",
    "example": "p = “O requerimento foi protocolado”; q = “A análise começou”. “p ∧ q” é composta; “¬p” é a negação da simples p.",
    "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
    "summary": "Simples: unidade declarativa. Composta: combinação por operador lógico, inclusive negação.",
    "reviewQuestion": "Se p = “A equipe chegou” e q = “A reunião começou”, “p ou q” é simples ou composta?",
    "reviewAnswer": "É composta, pois une duas proposições simples pelo conectivo lógico “ou”."
  },
  "RAC-01-003": {
    "objective": "Aplicar bivalência, não contradição e terceiro excluído sem confundir negação com incerteza.",
    "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
    "explanation": "O princípio da não contradição impede que p e sua negação sejam ambas verdadeiras no mesmo sentido, instante e condições. O princípio do terceiro excluído afirma que p ∨ ¬p é verdadeira, pois uma entre p e ¬p deve ser verdadeira. A bivalência estabelece dois valores possíveis de verdade para cada proposição. O desconhecimento do estudante sobre a verdade de p não cria um terceiro valor: saber ou não saber é questão epistêmica, não alteração do sistema formal. Atenção: uma proposição sobre uma situação em instantes diferentes pode mudar de valor sem violar a não contradição; a proibição vale para o mesmo contexto definido.",
    "example": "Se p=V, então ¬p=F, p∧¬p=F e p∨¬p=V. Se p=F, os resultados finais de contradição e terceiro excluído não mudam.",
    "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
    "summary": "p e ¬p possuem valores opostos. p∧¬p: contradição; p∨¬p: tautologia.",
    "reviewQuestion": "Se p é falsa, quanto valem ¬p e p∨¬p?",
    "reviewAnswer": "¬p é verdadeira e p∨¬p é verdadeira, porque a disjunção reúne F e V."
  },
  "RAC-01-004": {
    "objective": "Usar letras proposicionais e símbolos ¬, ∧, ∨, →, ↔ com escopo claro.",
    "concept": "Letras p,q,r identificam declarações; ¬ nega, ∧ conjuga, ∨ disjunge, → condiciona e ↔ indica bicondicional.",
    "explanation": "Simbolizar requer escolher uma declaração completa para cada letra e manter a mesma referência durante todo o problema. Para p = “O atendimento começou” e q = “Há servidor presente”, ¬p ∧ q significa que o atendimento não começou e há servidor presente. Os parênteses determinam o alcance da negação: ¬(p∧q) nega a conjunção inteira, enquanto ¬p∧q nega apenas p. A barra invertida não é operador proposicional padrão. Em enunciados em português, “não é verdade que ambos” equivale a ¬(p∧q), não a ¬p∧¬q; esta segunda expressão é mais forte. As letras não representam palavras soltas, mas proposições inteiras.",
    "example": "p=“A senha foi gerada”; q=“O boleto foi pago”. “Não é verdade que as duas coisas ocorreram” é ¬(p∧q).",
    "examTip": "Escreva primeiro p e q; depois localize escopo, conectivo principal e parênteses.",
    "summary": "¬p: não p. p∧q: p e q. p∨q: p ou q. p→q: se p, então q. p↔q: p sse q.",
    "reviewQuestion": "Diferencie ¬(p∨q) e ¬p∨q em palavras.",
    "reviewAnswer": "¬(p∨q) nega que ao menos uma ocorra; ¬p∨q afirma que p não ocorre ou q ocorre. São expressões distintas."
  },
  "RAC-01-005": {
    "objective": "Traduzir expressões com “e”, “ou”, “mas”, “somente se” e escopo sem criar ambiguidades.",
    "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
    "explanation": "Enunciados de concurso usam “mas”, “embora”, “contudo” para uma afirmação que, do ponto de vista verofuncional, frequentemente tem estrutura p∧q. O “ou” lógico padrão é inclusivo: basta uma, inclusive ambas. Quando o item diz “ou um ou outro, mas não ambos”, a condição é exclusiva. Uma frase como “Maria revisou e assinou” pode corresponder a duas ações, mas o contexto deve deixar claro quais proposições estão sendo representadas. Expressões temporais e causais nem sempre são redutíveis a simples conectivos sem informações adicionais. Verifique se a frase define referência, quantidade e negações: “nem p nem q” é ¬p∧¬q e, equivalentemente, ¬(p∨q). Evite inferir restrições implícitas do senso comum que não estão no enunciado.",
    "example": "“O processo foi recebido, mas não foi analisado” corresponde a p∧¬q, com p=“recebido” e q=“analisado”.",
    "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
    "summary": "Interprete a linguagem antes de simbolizar: “mas” funciona como conjunção; “nem... nem” nega ambos.",
    "reviewQuestion": "Traduza “Nem houve recurso nem houve recurso acolhido” com p e q.",
    "reviewAnswer": "Com p=“Houve recurso” e q=“Houve recurso acolhido”, a estrutura formal é ¬p∧¬q; no mundo real q implicaria p."
  },
  "RAC-02-001": {
    "objective": "Calcular valores da negação e da conjunção e distinguir ¬(p∧q) de ¬p∧¬q.",
    "concept": "¬p troca V↔F. p∧q só é V quando p=V e q=V. Pela lei de De Morgan, ¬(p∧q)=¬p∨¬q.",
    "explanation": "A negação atua sobre uma proposição ou fórmula inteira e inverte seu valor de verdade. A conjunção p∧q exige duas condições simultâneas: se qualquer componente é falso, o conjunto é falso. A negação de “p e q” é “não p ou não q”, e não “não p e não q”: basta que uma das condições não ocorra para derrubar a conjunção. Com p=V e q=F, p∧q=F, ¬q=V e ¬(p∧q)=V. Ao traduzir “não é verdade que ambos compareceram”, a negação alcança toda a conjunção. Não confunda p∧¬q com ¬(p∧q); são fórmulas diferentes. O “e” é comutativo no valor lógico: p∧q e q∧p são equivalentes.",
    "example": "Se p=“O protocolo foi aberto” e q=“O documento foi anexado”, a negação de “ambos ocorreram” é “o protocolo não foi aberto OU o documento não foi anexado”.",
    "examTip": "O conectivo “e” é falso quando pelo menos uma parcela é falsa; use De Morgan para negar a estrutura inteira.",
    "summary": "Conjunção: V somente em (V,V). ¬(p∧q)=¬p∨¬q.",
    "reviewQuestion": "Se p=F e q=V, calcule p∧q, ¬p e ¬(p∧q).",
    "reviewAnswer": "Como p é falsa e q é verdadeira, a conjunção p∧q é F, a negação ¬p é V e a negação de toda a conjunção ¬(p∧q) é V."
  },
  "RAC-02-002": {
    "objective": "Distinguir a disjunção inclusiva da exclusiva e avaliar todos os pares V/F.",
    "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
    "explanation": "Na linguagem lógica de concursos, “ou” simples costuma ser inclusivo e permite as duas situações verdadeiras simultaneamente. Para p∨q, as linhas (V,V), (V,F), (F,V) dão verdadeiro; (F,F) dá falso. Quando o enunciado diz “ou A ou B, mas não ambos”, a disjunção exclusiva p⊕q exige exatamente uma condição verdadeira e vale F em (V,V) e (F,F). A exclusiva também se expressa por (p∨q)∧¬(p∧q), fórmula útil para conferir tabelas. Não assuma exclusividade porque duas alternativas parecem contrárias no contexto: avalie a declaração tal como formalizada. A negação da disjunção inclusiva é ¬(p∨q)=¬p∧¬q; se nenhuma é verdadeira, ambas são falsas.",
    "example": "Se há duas formas de atendimento, A e B, p∨q permite que ambas estejam disponíveis; p⊕q informa que exatamente uma está disponível.",
    "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
    "summary": "Inclusiva: ao menos uma V. Exclusiva: exatamente uma V. ¬(p∨q)=¬p∧¬q.",
    "reviewQuestion": "Se p=V e q=F, quanto valem p∨q e p⊕q? E se ambas forem V?",
    "reviewAnswer": "Para (V,F), ambas dão V; para (V,V), inclusiva dá V e exclusiva dá F."
  },
  "RAC-02-003": {
    "objective": "Avaliar a condicional material, distinguir antecedente e consequente, e reconhecer suas equivalências.",
    "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
    "explanation": "“Se p, então q” considera p o antecedente e q o consequente. Uma condicional material só é refutada quando a condição inicial ocorre, mas o resultado prometido não: (V,F). Nas linhas (V,V), (F,V) e (F,F), a fórmula vale V pela definição verofuncional. Isso não afirma causalidade e não garante que p realmente aconteceu. A recíproca q→p não é equivalente em geral. Já a contrapositiva ¬q→¬p é equivalente a p→q. Dizer “p somente se q” também indica p→q: q é necessário para p. “p é condição suficiente para q” expressa p→q; “q é condição necessária para p” igualmente. Nunca transforme a condicional automaticamente em bicondicional.",
    "example": "Se p=“O candidato foi aprovado” e q=“A nota alcançou o mínimo”, p→q é falsa apenas se foi aprovado, mas a nota não alcançou o mínimo.",
    "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
    "summary": "Condicional p→q: falsa só em V,F; contrapositiva ¬q→¬p equivale a ela; recíproca não necessariamente.",
    "reviewQuestion": "A afirmação “Se p, então q” é verdadeira quando p=F e q=F? E se p=V e q=F?",
    "reviewAnswer": "É verdadeira com (F,F), mas falsa com (V,F), pela definição da condicional material."
  },
  "RAC-02-004": {
    "objective": "Calcular a bicondicional e compreender a dupla implicação.",
    "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
    "explanation": "A bicondicional afirma as duas direções da implicação: p é suficiente para q e q é suficiente para p. Sua tabela tem V nas linhas (V,V) e (F,F), e F nas linhas (V,F) e (F,V). A expressão “se e somente se” é mais forte que apenas “se”; não é correto concluir q→p a partir de p→q isoladamente. Se um número inteiro é par se e somente se é divisível por 2, ambas as direções valem. O bicondicional também aparece como “condição necessária e suficiente”. A negação de p↔q é verdadeira quando os valores diferem; portanto é equivalente à disjunção exclusiva p⊕q.",
    "example": "Se p=“n é par” e q=“n é múltiplo de 2” para n inteiro, p↔q é verdadeira. Se as duas avaliações forem falsas para n=3, a bicondicional continua verdadeira.",
    "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
    "summary": "Bicondicional V em V,V e F,F; F em V,F e F,V. p↔q equivale a (p→q)∧(q→p).",
    "reviewQuestion": "Se p=V e q=F, calcule p↔q, p→q e q→p.",
    "reviewAnswer": "A bicondicional p↔q é F porque os valores diferem; a implicação p→q é F na linha V,F; já q→p é V, pois antecedente q é F."
  },
  "RAC-02-005": {
    "objective": "Traduzir “se”, “somente se”, “é necessário”, “é suficiente”, “a menos que” e “nem... nem”.",
    "concept": "“A se B” representa B→A; “A somente se B” representa A→B; “A se e somente se B” representa A↔B.",
    "explanation": "Na tradução formal, a posição das palavras pode inverter a direção da seta. “A se B” significa: se B ocorre, A ocorre (B→A). “A somente se B” significa que B é necessário para A (A→B). “A se e somente se B” afirma as duas condições (A↔B). “A é suficiente para B” escreve-se A→B; “A é necessária para B” escreve-se B→A. “Nem A nem B” é ¬A∧¬B. A expressão “A a menos que B” pode ser reescrita em muitos enunciados como ¬B→A, equivalente a A∨B na lógica proposicional clássica, mas contextos normativos exigem ler o alcance da exceção. Antes de simbolizar, defina as duas declarações e destaque termos de necessidade, suficiência e exclusividade. Parênteses evitam troca entre “não (A e B)” e “não A e B”.",
    "example": "p=“o acesso foi concedido”; q=“há credencial válida”. “Acesso apenas se houver credencial” = p→q; “Acesso se houver credencial” = q→p.",
    "examTip": "“Somente se” indica a condição necessária depois da expressão; “se” isolado introduz a condição suficiente.",
    "summary": "A se B: B→A. A somente se B: A→B. A sse B: A↔B. Nem A nem B: ¬A∧¬B.",
    "reviewQuestion": "Se p é condição necessária para q, qual o símbolo correto?",
    "reviewAnswer": "q→p, pois q exige p para ocorrer; p é necessário, não necessariamente suficiente."
  }
});
