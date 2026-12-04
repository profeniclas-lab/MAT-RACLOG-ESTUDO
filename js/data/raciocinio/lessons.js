/** Fases D13–D15 — aulas RAC-01 a RAC-06 */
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
  },
  "RAC-03-001": {
    "objective": "Montar tabelas de duas variáveis, incluindo colunas intermediárias e a ordem das linhas.",
    "concept": "Para n proposições independentes existem 2^n atribuições de V/F; duas variáveis geram quatro linhas.",
    "explanation": "Monte primeiro as colunas de p e q, por exemplo (V,V), (V,F), (F,V), (F,F). A seguir, crie uma coluna para cada subexpressão antes da fórmula principal. Na linha (V,F), p∧q é F porque a conjunção exige dois V; a implicação p→q é F porque antecedente V e consequente F a refutam. Em (F,V) a implicação é V; não se deve confundir implicação material com relação de causa. A ordem das quatro linhas pode variar, contanto que todas as atribuições apareçam exatamente uma vez. Usar essa ordem organizada evita omitir casos e facilita conferir alternativas de concurso.",
    "example": "Tabela de p∨¬q: nas linhas (V,V), (V,F), (F,V), (F,F), ¬q vale F,V,F,V; logo p∨¬q vale V,V,F,V. A terceira linha é a única falsa.",
    "examTip": "Calcule primeiro as negações, depois os conectivos; confira se todas as quatro combinações foram listadas.",
    "summary": "Duas variáveis geram quatro linhas. Cada coluna representa uma operação lógica já avaliada.",
    "reviewQuestion": "Complete p∧¬q para (V,V), (V,F), (F,V), (F,F) e explique a única linha verdadeira.",
    "reviewAnswer": "A sequência é F, V, F, F. Somente com p=V e q=F temos simultaneamente p verdadeira e ¬q verdadeira."
  },
  "RAC-03-002": {
    "objective": "Construir oito linhas para três variáveis e calcular fórmulas com colunas auxiliares.",
    "concept": "Se n proposições distintas forem independentes, a tabela-verdade completa contém 2^n linhas.",
    "explanation": "Para três variáveis, mantenha p fixo por quatro linhas, q por dois blocos de duas e alterne r em cada linha; assim obtenha VVV, VVF, VFV, VFF, FVV, FVF, FFV, FFF. O número de linhas segue o princípio multiplicativo: duas possibilidades para p, duas para q, duas para r, portanto 2×2×2=8. Para avaliar (p∨q)∧r, calcule p∨q primeiro, depois compare com a coluna r. A expressão é V exatamente quando r=V e ao menos uma entre p e q é V, resultando em três linhas verdadeiras. Não conte variáveis repetidas como distintas: p∨p ainda depende de uma só variável.",
    "example": "Para (p∨q)∧r, as linhas verdadeiras são (V,V,V), (V,F,V) e (F,V,V); (F,F,V) falha porque p∨q é F.",
    "examTip": "Faça a tabela completa em ordem padronizada e confira a quantidade de V/F da coluna final.",
    "summary": "Três proposições distintas: oito atribuições; quatro: dezesseis. Repetição de letra não cria variável nova.",
    "reviewQuestion": "Em uma tabela de p,q,r, quantas linhas tornam p∧(q∨r) verdadeira?",
    "reviewAnswer": "Três linhas: p deve ser V; dentre as quatro combinações q,r, apenas (F,F) torna q∨r falsa, restando três."
  },
  "RAC-03-003": {
    "objective": "Classificar fórmulas pelo conjunto de resultados da coluna final, não por impressão semântica.",
    "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
    "explanation": "A classificação lógica exige olhar todas as atribuições possíveis. O terceiro excluído p∨¬p é V tanto com p=V como com p=F; é tautologia. A conjunção p∧¬p nunca pode valer V; é contradição. A fórmula p→q é falsa somente em (V,F) e verdadeira nas outras três linhas; por isso, contingente. Observe que uma proposição pode estar de fato verdadeira no mundo e ainda ser contingente: a classificação é sobre a estrutura formal e os valores possíveis, não sobre um exemplo ocorrido. Se uma coluna tem seis V e dois F em oito linhas, isso basta para ser contingência.",
    "example": "A fórmula (p∧q)∨¬(p∧q) é tautologia por ter forma A∨¬A. Já (p∨q)∧¬(p∨q) é contradição por ter forma A∧¬A.",
    "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
    "summary": "Todos V: tautologia. Todos F: contradição. V e F: contingência. Classifique pela coluna final.",
    "reviewQuestion": "Uma fórmula com oito linhas, das quais sete são V e uma é F, recebe qual classificação?",
    "reviewAnswer": "É contingência, pois combina pelo menos um resultado verdadeiro com pelo menos um falso; não é tautologia."
  },
  "RAC-03-004": {
    "objective": "Identificar conectivo principal e usar parênteses em fórmulas com negação, conjunção e disjunção.",
    "concept": "Parênteses delimitam o escopo; uma negação de subexpressão não equivale necessariamente à negação de um único termo.",
    "explanation": "Na expressão ¬(p∧q), a negação incide sobre o bloco inteiro. Em (¬p)∧q, a negação incide apenas em p e a conjunção exige q. A ordem usual de operações na lógica proposicional, quando explicitada, costuma pôr ¬ antes de ∧, depois ∨, depois → e ↔, mas não se deve depender de uma convenção editorial ambígua em provas: parênteses resolvem o escopo. Monte colunas auxiliares para ¬p, p∧q, ¬(p∧q) e (¬p)∧q. Compare as linhas (F,F): a primeira fórmula vale V, e a segunda F; logo não são equivalentes mesmo que coincidam em outras linhas. Quando uma questão mistura mais de dois conectivos sem parênteses, identifique a convenção declarada pela banca.",
    "example": "Com p=F, q=F, temos p∧q=F e ¬(p∧q)=V; já ¬p∧q=V∧F=F, demonstrando a diferença do escopo, mesmo com a negação presente em ambas.",
    "examTip": "Leia de dentro para fora; reescreva a fórmula com parênteses completos antes de montar a tabela.",
    "summary": "Parênteses determinam o agrupamento. Negar uma conjunção não é negar só a primeira parcela.",
    "reviewQuestion": "Compare p∨(q∧r) e (p∨q)∧r quando p=V, q=F, r=F.",
    "reviewAnswer": "p∨(q∧r)=V∨F=V, mas (p∨q)∧r=(V∨F)∧F=F. Os parênteses mudam a estrutura."
  },
  "RAC-03-005": {
    "objective": "Resolver questões por identificação de linhas admissíveis, eliminando alternativas incorretas.",
    "concept": "Uma conjunção é verdadeira somente se cada fator for verdadeiro; use restrições para reduzir as linhas candidatas.",
    "explanation": "Em um problema que afirma (p→q)∧p=V, o segundo fator obriga p=V. Para p→q também ser V nessa condição, q deve ser V. Essa técnica é mais rápida do que preencher a tabela inteira, mas funciona porque aplica exatamente as regras dos conectivos. Em problemas com três variáveis, comece pelas informações mais restritivas: um fator de conjunção verdadeiro fixa valores, enquanto uma disjunção falsa exige que todas as parcelas sejam falsas. Para verificar uma alternativa, substitua os valores na fórmula original; não aceite conclusões por mera plausibilidade do texto. Cuidado: de p→q e q não se conclui necessariamente p; isso é a falácia da afirmação do consequente.",
    "example": "Se [(p∨q)∧¬p] é V, então p=F e p∨q=V; consequentemente q=V. A checagem direta na fórmula original dá (F∨V)∧V=V, sem linhas omitidas.",
    "examTip": "Elimine linhas impossíveis começando pelos conectivos mais restritivos e valide a combinação restante.",
    "summary": "Resolução por restrições é uma tabela-verdade abreviada: use a definição de cada operador.",
    "reviewQuestion": "Se ¬(p∨q) é verdadeira, qual valor p e q devem assumir?",
    "reviewAnswer": "Ambas devem ser falsas. A disjunção p∨q só é F em (F,F); sua negação é então verdadeira."
  },
  "RAC-04-001": {
    "objective": "Empregar dupla negação e as leis de De Morgan com escopo correto.",
    "concept": "Dupla negação: ¬¬p≡p. De Morgan: ¬(p∧q)≡¬p∨¬q e ¬(p∨q)≡¬p∧¬q.",
    "explanation": "Negar uma negação devolve o valor original: se p=V, ¬p=F e ¬¬p=V; se p=F, o resultado é F. As leis de De Morgan mudam o conectivo ao distribuir a negação sobre uma expressão composta. A negação de “p e q” exige “não p ou não q”, pois basta falhar uma condição. A negação de “p ou q” exige “não p e não q”, porque nenhuma pode ocorrer. Ao aplicar a lei em três fatores, ¬(p∧q∧r)=¬p∨¬q∨¬r. Evite distribuir a negação sem trocar o operador ou remover parênteses fora de hora: ¬(p∨q) não equivale a ¬p∨¬q. Uma tabela completa confirma a equivalência para todas as atribuições.",
    "example": "Para p=V,q=F, ¬(p∧q)=V e ¬p∨¬q=F∨V=V. Para p=V,q=V, as duas fórmulas valem F, confirmando a equivalência em linhas distintas.",
    "examTip": "Ao negar um bloco com E, troque por OU; ao negar um bloco com OU, troque por E.",
    "summary": "¬¬p=p; ¬(p∧q)=¬p∨¬q; ¬(p∨q)=¬p∧¬q.",
    "reviewQuestion": "Negue corretamente a expressão (p∧q)∨r usando apenas negações simples.",
    "reviewAnswer": "¬[(p∧q)∨r]=¬(p∧q)∧¬r=(¬p∨¬q)∧¬r. Primeiro negamos o OU externo, depois o E interno."
  },
  "RAC-04-002": {
    "objective": "Transformar implicação material em disjunção e localizar a sua única linha falsa.",
    "concept": "A condicional material é equivalente à disjunção ¬p∨q e à negação ¬(p∧¬q).",
    "explanation": "A implicação “se p, então q” só é falsa quando p=V e q=F. A expressão ¬p∨q tem precisamente a mesma tabela: quando p é verdadeira, ¬p é falsa e o resultado depende de q; quando p é falsa, ¬p é verdadeira e toda a disjunção é verdadeira. Outra forma é ¬(p∧¬q): a condicional nega a ocorrência simultânea de antecedente verdadeiro e consequente falso. Não confunda p→q com p∨q nem com q→p, porque as tabelas divergem. Esse fato também explica por que a condicional com antecedente falso é considerada verdadeira na lógica proposicional material. Em concurso, teste sempre a linha (V,F), a única refutadora.",
    "example": "Com p=V e q=F: p→q=F; ¬p∨q=F∨F=F; ¬(p∧¬q)=¬(V∧V)=F. As três expressões coincidem nesta linha e em todas as demais da tabela-verdade.",
    "examTip": "Uma implicação pode ser reescrita em OU: negue o antecedente e mantenha o consequente.",
    "summary": "p→q ≡ ¬p∨q ≡ ¬(p∧¬q). Essas três formas têm a mesma tabela-verdade.",
    "reviewQuestion": "Reescreva a condição “Se o processo foi recebido, então houve protocolo” usando OU.",
    "reviewAnswer": "Definindo p=“processo recebido” e q=“houve protocolo”, a condição equivale a “não p ou q”."
  },
  "RAC-04-003": {
    "objective": "Reconhecer contrapositiva, recíproca e inversa por suas tabelas-verdade.",
    "concept": "A contrapositiva de p→q é ¬q→¬p; recíproca q→p; inversa ¬p→¬q.",
    "explanation": "Comece distinguindo as transformações: a recíproca troca antecedente e consequente (q→p); a inversa nega ambos (¬p→¬q); a contrapositiva troca a ordem e nega ambos (¬q→¬p). Somente a contrapositiva preserva sempre a tabela da implicação original. Demonstre usando a forma disjuntiva: ¬q→¬p equivale a ¬(¬q)∨¬p, isto é q∨¬p, que por comutatividade é ¬p∨q. A recíproca pode divergir: com p=V,q=F, p→q=F, mas q→p=V. Curiosamente recíproca e inversa são equivalentes entre si, mas não necessariamente à original. A banca costuma confundir essas três expressões.",
    "example": "Se “se aprovado, então inscrito” é p→q, a contrapositiva é “se não inscrito, então não aprovado”. Não é “se inscrito, aprovado”.",
    "examTip": "A contrapositiva troca e nega os dois termos; trocar apenas é recíproca e negar apenas é inversa.",
    "summary": "p→q ≡ ¬q→¬p. A recíproca q→p e a inversa ¬p→¬q não preservam a original em geral.",
    "reviewQuestion": "Para p=F e q=V, compare p→q com q→p e a contrapositiva ¬q→¬p.",
    "reviewAnswer": "p→q é V; q→p é F; ¬q→¬p é V, confirmando a equivalência da contrapositiva e a diferença da recíproca."
  },
  "RAC-04-004": {
    "objective": "Transformar bicondicional em dupla implicação ou em conjunção de concordâncias.",
    "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
    "explanation": "Uma bicondicional exige ida e volta: p deve implicar q e q deve implicar p. Por isso, a expressão (p→q)∧(q→p) reproduz sua tabela. Quando p e q são ambas verdadeiras, a bicondicional é verdadeira; quando ambas são falsas, também é verdadeira. A fórmula (p∧q)∨(¬p∧¬q) descreve exatamente esses dois cenários. A negação da bicondicional é o OU exclusivo: (p∧¬q)∨(¬p∧q), pois deve haver discordância de valores. Não substitua bicondicional por uma única implicação. Para demonstrar equivalência, avalie as quatro linhas V,V; V,F; F,V; F,F ou simplifique com as leis booleanas.",
    "example": "Com p=F,q=F, p↔q=V; p→q e q→p também valem V. Já p∧q=F, porém ¬p∧¬q=V, mantendo a equivalência.",
    "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
    "summary": "Bicondicional: dois valores iguais. Dupla implicação: (p→q)∧(q→p). Também equivale a concordância.",
    "reviewQuestion": "Qual é a negação de p↔q usando apenas E, OU e NÃO?",
    "reviewAnswer": "(p∧¬q)∨(¬p∧q): a negação é verdadeira quando apenas uma das proposições é verdadeira."
  },
  "RAC-04-005": {
    "objective": "Simplificar expressões por absorção, distributividade, identidade e idempotência.",
    "concept": "Leis úteis: p∨(p∧q)≡p; p∧(p∨q)≡p; p∨p≡p; p∧V≡p; p∨F≡p.",
    "explanation": "As leis de álgebra booleana reduzem fórmulas sem mudar seus valores de verdade. A absorção p∨(p∧q)=p vale porque o segundo termo nunca acrescenta uma possibilidade verdadeira quando p já é falsa. A dual p∧(p∨q)=p também vale. A distributividade permite p∧(q∨r)≡(p∧q)∨(p∧r); comutações e associações reorganizam operadores iguais. A lei do complemento afirma p∨¬p=V e p∧¬p=F; a identidade afirma p∧V=p e p∨F=p. Cuidado: p∨(q∧r) não equivale, em geral, a (p∨q)∧r. Uma simplificação está correta apenas quando a tabela final coincide em todas as linhas.",
    "example": "Simplifique (p∧q)∨(p∧¬q)=p∧(q∨¬q)=p∧V=p. A expressão independe de q porque q∨¬q é tautologia.",
    "examTip": "Use uma lei por etapa e, em caso de dúvida, compare as tabelas-verdade das fórmulas originais e reduzidas.",
    "summary": "Absorção reduz redundâncias; distributividade fatoriza; complemento gera V ou F constantes.",
    "reviewQuestion": "Simplifique (p∨q)∧(p∨¬q) e justifique pela distributividade.",
    "reviewAnswer": "(p∨q)∧(p∨¬q)=p∨(q∧¬q)=p∨F=p, pois q∧¬q é sempre falso."
  },
  "RAC-05-001": {
    "objective": "Negar proposições compostas com E e OU, inclusive frases administrativas contextualizadas.",
    "concept": "Leis de De Morgan: ¬(p∧q)≡¬p∨¬q; ¬(p∨q)≡¬p∧¬q.",
    "explanation": "Uma conjunção afirma que duas situações ocorrem juntas. Negá-la exige negar pelo menos uma delas, não necessariamente ambas: ¬(p∧q) é ¬p∨¬q. Já uma disjunção inclusiva admite p, q ou ambos; para negá-la é preciso que nenhuma ocorra: ¬(p∨q) é ¬p∧¬q. A língua natural costuma esconder o escopo da negação, por isso delimite a frase inteira antes de transformá-la. “Não é verdade que o protocolo chegou ou foi registrado” equivale a “o protocolo não chegou e não foi registrado”. Para conferir, experimente uma linha com p=V e q=F: ¬(p∧q) é V, mas ¬p∧¬q é F. Esse contraexemplo evidencia a troca indevida de E por E.",
    "example": "Se p=“o ofício foi encaminhado” e q=“o aviso foi publicado”, negar “p ou q” resulta em “o ofício não foi encaminhado E o aviso não foi publicado”. Com p=F e q=V, a disjunção é V e sua negação é F.",
    "examTip": "Ao negar E, use OU; ao negar OU, use E. Só negue os componentes abrangidos pelos parênteses.",
    "summary": "A negação muda cada componente e inverte E/OU; o escopo delimita o que é negado.",
    "reviewQuestion": "Negue: “O documento foi rubricado OU o formulário foi validado”.",
    "reviewAnswer": "O documento não foi rubricado E o formulário não foi validado; ambos devem falhar para a disjunção ser falsa."
  },
  "RAC-05-002": {
    "objective": "Aplicar negação correta da implicação e da bicondicional, distinguindo-as da contrapositiva.",
    "concept": "¬(p→q)≡p∧¬q; ¬(p↔q)≡(p∧¬q)∨(¬p∧q).",
    "explanation": "A condicional p→q é falsa somente quando o antecedente p é verdadeiro e o consequente q é falso. Logo sua negação é p∧¬q, uma conjunção, e não outra implicação. Não confunda negar com contrapôr: ¬q→¬p é equivalente à condicional original, não sua negação. A bicondicional p↔q exige concordância entre os valores de p e q; negá-la significa que eles diferem, obtendo o OU exclusivo (p∧¬q)∨(¬p∧q). Para frases administrativas, atribua p e q antes de escolher a alternativa; as palavras “se”, “então”, “se e somente se” delimitam estruturas diferentes. Verifique o caso p=V,q=F: a condicional falha e sua negação é verdadeira, enquanto a bicondicional também falha e sua negação é verdadeira.",
    "example": "A norma “Se há protocolo (p), então existe recibo (q)” é negada pelo cenário em que há protocolo mas não existe recibo. Já “o sistema abre se e somente se a senha é válida” é negado quando um desses estados ocorre sem o outro.",
    "examTip": "Negar “se p, então q” é p E não q. Negar “p se e somente se q” é fazer p e q discordarem.",
    "summary": "Condicional negada: p∧¬q. Bicondicional negada: p⊕q, isto é, valores diferentes.",
    "reviewQuestion": "A negação de p↔q é verdadeira se p=F e q=V? Justifique.",
    "reviewAnswer": "Sim. F↔V é falsa pela discordância, então sua negação é verdadeira; também satisfaz ¬p∧q."
  },
  "RAC-05-003": {
    "objective": "Interpretar os símbolos ∀ e ∃ sobre domínio explícito e reconhecer contraexemplos.",
    "concept": "∀x P(x): todos satisfazem P. ∃x P(x): há ao menos um. O domínio é essencial.",
    "explanation": "O quantificador universal ∀ significa “para todo elemento do domínio”; para provar a afirmação, é preciso considerar todos os elementos permitidos, embora uma regra geral possa simplificar a prova. Uma única exceção basta para refutá-la. O quantificador existencial ∃ significa “existe pelo menos um”; um único exemplo concreto prova sua verdade, e não exige unicidade. O domínio transforma a interpretação: “todo x é positivo” é falso nos inteiros, mas pode ser verdadeiro no conjunto dos naturais positivos. Dizer “existe” não significa “existe exatamente um”. Em concursos, identifique o universo de pessoas, documentos ou números antes de traduzir “todos”, “algum” e “há”. O erro recorrente é tratar um exemplo como prova universal ou uma exceção como negação do existencial.",
    "example": "No conjunto {2,4,6}, ∀x (x é par) é verdadeira. ∃x (x é maior que 5) também é verdadeira, pois x=6. A afirmação ∀x (x é maior que 5) é falsa, porque 2 e 4 são contraexemplos.",
    "examTip": "Um exemplo confirma “algum”; um contraexemplo derruba “todo”. Sempre declare o domínio.",
    "summary": "∀ exige todos os elementos; ∃ exige pelo menos um; quantificadores são relativos ao domínio.",
    "reviewQuestion": "Se o domínio é {1,2,3}, avalie ∃x(x>2) e ∀x(x>2).",
    "reviewAnswer": "∃ é verdadeira porque x=3 funciona; ∀ é falsa porque x=1 e x=2 não satisfazem x>2."
  },
  "RAC-05-004": {
    "objective": "Negar quantificadores com troca entre universal e existencial e negação do predicado.",
    "concept": "¬∀x P(x)≡∃x ¬P(x); ¬∃x P(x)≡∀x ¬P(x).",
    "explanation": "A negação de “todos os elementos têm propriedade P” precisa apenas de um elemento sem a propriedade. Em símbolos, ¬∀x P(x) equivale a ∃x ¬P(x). Para negar “algum elemento tem P”, é preciso garantir que nenhum tenha P: ¬∃x P(x) equivale a ∀x ¬P(x). “Nenhum elemento tem P” é outra forma de ∀x ¬P(x); sua negação é “algum elemento tem P”. A expressão “algum” em lógica significa ao menos um, podendo ser todos. É inadequado negar “todos compareceram” por “ninguém compareceu”, pois pode haver comparecimento parcial. Para comprovar, considere um grupo de três pessoas: duas comparecem, uma não; a afirmação universal é falsa, e sua negação existencial é verdadeira, embora “ninguém compareceu” seja falso.",
    "example": "Num grupo de cinco candidaturas, quatro foram deferidas e uma indeferida: “todas foram deferidas” é falsa; “ao menos uma não foi deferida” é verdadeira; “nenhuma foi deferida” é falsa. Isso distingue negação lógica de oposição exagerada.",
    "examTip": "Para negar “todo”, escreva “existe ao menos um que não”. Para negar “algum”, escreva “nenhum”.",
    "summary": "Negar ∀ troca por ∃ e nega P; negar ∃ troca por ∀ e nega P.",
    "reviewQuestion": "Qual é a negação de “nenhum documento tem assinatura digital”?",
    "reviewAnswer": "“Pelo menos um documento tem assinatura digital”, pois negar “nenhum P” equivale a “algum P”."
  },
  "RAC-05-005": {
    "objective": "Resolver enunciados de concursos com negações aninhadas e quantificadores contextuais.",
    "concept": "Traduza frases para fórmulas, delimite o alcance de NÃO e negue a estrutura externa.",
    "explanation": "Questões de concursos frequentemente apresentam frases longas como “não é verdade que todos os relatórios foram assinados ou arquivados”. Antes de negar, identifique o que está sob o NÃO e quais operadores ligam os blocos. Se a frase base é “todos os relatórios têm assinatura ou registro”, a negação é “existe relatório sem assinatura e sem registro”: a negação troca ∀ por ∃, transforma OU em E e nega ambos os predicados. Em estruturas como ¬¬P, a dupla negação devolve P; negar uma condicional gera antecedente verdadeiro e consequente falso. Evite retirar o NÃO apenas verbalmente: aplique as equivalências por camadas e confira um cenário concreto que satisfaça a negação sem satisfazer a frase original. Expressões “pelo menos um” e “exatamente um” não são sinônimas.",
    "example": "Se “Todo relatório tem data OU número” é falso, há pelo menos um relatório sem data E sem número. É suficiente imaginar apenas esse relatório para invalidar a frase universal, mesmo que os outros relatórios estejam completos.",
    "examTip": "Identifique o quantificador externo, aplique a negação ao predicado composto e confira um contraexemplo.",
    "summary": "Negações combinadas pedem três passos: domínio, escopo e transformação lógica, sem exagerar conclusões.",
    "reviewQuestion": "Negue “Todos os processos estão abertos OU concluídos”.",
    "reviewAnswer": "Existe pelo menos um processo que não está aberto E não está concluído; é a negação correta do OU dentro do universal."
  },
  "RAC-06-001": {
    "objective": "Identificar premissas, conclusão, indicadores textuais e forma abstrata do argumento.",
    "concept": "Argumento: conjunto de premissas apresentadas para justificar uma conclusão.",
    "explanation": "Na lógica dedutiva, um argumento é organizado em premissas e conclusão. As premissas são as afirmações tomadas como ponto de partida, mesmo quando uma delas é factualmente falsa; a conclusão é a proposição que se pretende derivar. Palavras como “logo”, “portanto” e “assim” frequentemente introduzem conclusão; “pois”, “porque” e “dado que” podem introduzir premissas, mas a posição no texto não determina a função de cada frase. A estrutura deve ser reconhecida pelo papel inferencial, não pelo assunto. Exemplo formal: p→q; p; portanto q. Uma narrativa pode misturar observações, justificativas e conclusão, exigindo separar o que é dado do que é inferido. Nem toda sequência de frases é um argumento: uma lista descritiva sem conclusão defendida não apresenta inferência.",
    "example": "“Se o prazo terminou, o protocolo foi fechado. O prazo terminou. Logo, o protocolo foi fechado.” A primeira e a segunda frases são premissas; a terceira é conclusão. Abstraindo, obtemos p→q; p; ∴q.",
    "examTip": "Sublinhe “portanto” e “pois”, mas confirme o papel lógico de cada sentença na inferência.",
    "summary": "Premissa fornece razão; conclusão é a tese inferida. Símbolos ajudam a enxergar a forma.",
    "reviewQuestion": "Identifique a conclusão em: “Todo parecer aprovado foi revisado; este parecer foi aprovado; portanto foi revisado”.",
    "reviewAnswer": "A conclusão é “este parecer foi revisado”; as duas afirmações anteriores funcionam como premissas."
  },
  "RAC-06-002": {
    "objective": "Distinguir validade dedutiva, verdade factual das proposições e solidez do argumento.",
    "concept": "Validade é preservação necessária de verdade: premissas verdadeiras implicam conclusão verdadeira.",
    "explanation": "Um argumento dedutivo é válido quando não existe situação em que todas as suas premissas são verdadeiras e sua conclusão é falsa. Isso não garante que suas premissas são verdadeiras no mundo real. Por exemplo: “Todos os peixes voam; sardinha é peixe; logo sardinha voa” possui forma válida de aplicação de uma regra universal, ainda que a primeira premissa seja factualmente falsa. Um argumento sólido combina validade com premissas verdadeiras; assim a conclusão também será verdadeira. Um argumento inválido pode ter conclusão verdadeira por acaso, o que não conserta a forma. Para examinar validade, substitua o conteúdo por letras e busque contraexemplo simultâneo às premissas. Cuidado: a verdade isolada da conclusão não prova validade, e a falsidade de uma premissa não prova invalidade.",
    "example": "Premissas: “Todo X é Y” e “a pertence a X”. Conclusão: “a pertence a Y”. A forma é válida para qualquer interpretação de X e Y: se as duas premissas forem verdadeiras, a conclusão necessariamente o será.",
    "examTip": "Validade pergunta “poderiam as premissas ser V e a conclusão F?”; factualidade pergunta o que ocorre no mundo.",
    "summary": "Validade não significa premissas verdadeiras. Solidez exige forma válida e premissas verdadeiras.",
    "reviewQuestion": "Se um argumento válido tem todas as premissas verdadeiras, a conclusão pode ser falsa?",
    "reviewAnswer": "Não. Isso contradiz a definição de validade dedutiva: esse conjunto de valores seria um contraexemplo impossível."
  },
  "RAC-06-003": {
    "objective": "Aplicar modus ponens e modus tollens a problemas com condicionais.",
    "concept": "Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ¬q ⊢ ¬p.",
    "explanation": "O modus ponens aplica uma condição suficiente: se p implica q e p ocorre, então q deve ocorrer. O modus tollens usa a contrapositiva: se p implica q e q não ocorre, p tampouco pode ter ocorrido. As duas inferências são válidas, isto é, não existem valores que tornem todas as premissas verdadeiras e a conclusão falsa. Em linguagem natural, não inverta a seta. De “se o relatório foi protocolado, então recebeu número” e “recebeu número”, não se pode concluir que foi protocolado: pode ter recebido número por outro caminho. Da mesma forma, “não foi protocolado” não garante que “não recebeu número”. Para resolver, escreva p e q, identifique a premissa adicional e escolha a regra correspondente.",
    "example": "Se p significa “sistema acessado” e q “login registrado”, de p→q e p concluímos q por modus ponens. De p→q e ¬q concluímos ¬p por modus tollens: sem registro não houve acesso que satisfizesse a regra.",
    "examTip": "Antecedente afirmado permite concluir consequente; consequente negado permite negar antecedente.",
    "summary": "Ponens: p→q e p dão q. Tollens: p→q e ¬q dão ¬p.",
    "reviewQuestion": "De p→q e ¬q, qual conclusão é válida e como ela se chama?",
    "reviewAnswer": "Concluímos ¬p, por modus tollens, porque p=V tornaria q necessariamente verdadeira."
  },
  "RAC-06-004": {
    "objective": "Reconhecer as duas falácias condicionais comuns e construir contraexemplos.",
    "concept": "Afirmação do consequente: p→q, q ⊬ p. Negação do antecedente: p→q, ¬p ⊬ ¬q.",
    "explanation": "A implicação p→q só proíbe a linha p=V, q=F. Ela permite p=F, q=V: por isso conhecer q=V não obriga p=V, e conhecer p=F não obriga q=F. O raciocínio “se o documento foi assinado, então foi arquivado; foi arquivado; logo foi assinado” é inválido, pois o documento pode ter sido arquivado sem assinatura. A segunda falácia aparece em “não foi assinado; logo não foi arquivado”, que também falha pelo mesmo par F,V. Essas inferências confundem condição suficiente com necessária. Na prova, compare a estrutura oferecida com ponens e tollens; uma inferência aparentemente plausível sobre fatos cotidianos pode continuar inválida do ponto de vista dedutivo.",
    "example": "Escolha p=F e q=V. A premissa p→q é V. Na afirmação do consequente, q é V mas a conclusão p é F. Na negação do antecedente, ¬p é V mas a conclusão ¬q é F. Um único par refuta as duas formas.",
    "examTip": "Para refutar uma inferência, mantenha as premissas verdadeiras e faça a conclusão falsa.",
    "summary": "Não conclua p a partir de q; não conclua ¬q a partir de ¬p, mesmo com p→q.",
    "reviewQuestion": "Qual par p,q refuta as duas falácias usuais relacionadas a p→q?",
    "reviewAnswer": "p=F e q=V: a implicação e a premissa adicional valem V, mas ambas as conclusões falham."
  },
  "RAC-06-005": {
    "objective": "Testar validade com atribuições de verdade e reconhecer argumentos inválidos por um contraexemplo.",
    "concept": "Contraexemplo de validade = premissas todas V e conclusão F na mesma atribuição.",
    "explanation": "Para testar formalmente um argumento, identifique as premissas P1,P2,... e a conclusão C. Procure uma linha em que P1∧P2∧... seja V e C seja F. Se existir ao menos uma, o argumento é inválido. Se não existir nenhuma linha assim, o argumento é válido. É possível escrever a fórmula (P1∧P2∧...)→C: sua tautologicidade corresponde à validade do argumento. Um contraexemplo não é simplesmente uma premissa falsa, nem uma conclusão falsa isoladamente: é a combinação simultânea. Para três variáveis há oito atribuições; restrições das premissas podem reduzir o trabalho. Por exemplo, de p∨q e ¬p conclui-se q validamente, pois a primeira exige q=V quando p=F. Esse método é equivalente à resolução por tabelas-verdade, porém permite eliminar linhas incompatíveis com as premissas.",
    "example": "Argumento: p∨q; ¬p; logo q. Se ¬p=V, então p=F; para p∨q=V é preciso q=V. Não existe linha com premissas V e conclusão q=F, portanto a forma é válida. Já p→q; q; logo p falha com p=F,q=V.",
    "examTip": "Busque V em todas as premissas e F na conclusão; se não conseguir, explique por que é impossível.",
    "summary": "Um único contraexemplo prova invalidade; validade exige ausência de contraexemplos.",
    "reviewQuestion": "Teste p∨q e ¬p, concluindo q: essa inferência é válida?",
    "reviewAnswer": "Sim. Com ¬p verdadeira temos p falsa; para p∨q permanecer verdadeira, q precisa ser verdadeira."
  }
});
