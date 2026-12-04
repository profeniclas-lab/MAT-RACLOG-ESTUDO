/** Fases D13–D18 — aulas de RAC-01 a RAC-10 */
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
  },
  "RAC-07-001": {
    "objective": "Distinguir elemento, conjunto, subconjunto, conjunto vazio e relações ∈ e ⊆.",
    "concept": "A⊆B significa que cada elemento de A também pertence a B; A∈B significa que A é um elemento de B.",
    "explanation": "Um conjunto é uma coleção definida de elementos. Use ∈ quando a expressão à esquerda é tratada como elemento: 3∈{1,3,5}. Use ⊆ para comparar conjuntos: {1,3}⊆{1,3,5}. O conjunto vazio ∅ é subconjunto de todo conjunto; não confunda ∅⊆A com ∅∈A, pois o vazio só pertence a A se estiver listado como elemento. Um conjunto está sempre contido em si mesmo. Para provar A⊆B, verifique cada elemento de A; para refutar a inclusão basta um elemento de A que não esteja em B. Se A={1,2}, então {1} é um subconjunto, enquanto 1 é elemento; as duas afirmações usam relações diferentes. Em concursos, atenção especial às chaves: {3} é um conjunto, 3 é um número.",
    "example": "Considere A={2,4,6} e B={2,4,6,8}. Temos 4∈A, A⊆B, {4}⊆A e ∅⊆A. Já B⊆A é falso porque 8∈B e 8∉A. E {4}∈A é falso: A contém o número 4, não o conjunto unitário {4}.",
    "examTip": "Antes de decidir, olhe o objeto à esquerda: é elemento simples ou conjunto delimitado por chaves?",
    "summary": "Pertencimento usa ∈; inclusão usa ⊆. Um único contraexemplo derruba uma inclusão universal.",
    "reviewQuestion": "Em A={1,{2}}, qual afirmação sobre 2 e {2} é correta?",
    "reviewAnswer": "{2}∈A, mas 2∉A; o conjunto {2} é elemento explicitamente listado em A."
  },
  "RAC-07-002": {
    "objective": "Calcular união, interseção e diferença por enumeração e por condições lógicas.",
    "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
    "explanation": "A união reúne todos os elementos que pertencem a A ou a B, sem repetição. A interseção contém somente os comuns. A diferença A−B mantém elementos exclusivos de A; em geral A−B não é igual a B−A. A palavra OU em união é inclusiva: um elemento que está nos dois conjuntos pertence à união. É possível uma interseção vazia, quando os conjuntos são disjuntos. A união deve contar cada elemento apenas uma vez, mesmo quando aparece em ambas as listas. A propriedade comutativa vale para ∪ e ∩, mas não vale para diferença. Para representar por diagrama, marque primeiro a região comum e depois as partes exclusivas. Em provas, cuidado com o símbolo de diferença e com a falsa ideia de que a interseção reúne elementos de apenas um conjunto.",
    "example": "A={1,2,3,5}, B={3,4,5,6}. Então A∩B={3,5}; A∪B={1,2,3,4,5,6}; A−B={1,2}; B−A={4,6}. A união tem seis, e não oito elementos, pois os comuns não são duplicados.",
    "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
    "summary": "Interseção = E; união = OU inclusivo; diferença A−B = A e não B.",
    "reviewQuestion": "Se A={a,b,c} e B={b,d}, determine A−B e A∩B.",
    "reviewAnswer": "A−B={a,c} e A∩B={b}; b não entra na diferença por estar em ambos."
  },
  "RAC-07-003": {
    "objective": "Aplicar complemento relativo ao universo e leis de De Morgan para conjuntos.",
    "concept": "Se A⊆U, seu complementar Aᶜ contém os elementos de U que não pertencem a A.",
    "explanation": "Para encontrar o complemento é indispensável saber qual é o universo U. Se U={1,2,3,4,5} e A={1,3}, então Aᶜ={2,4,5}. Mudar o universo altera o complemento, ainda que A seja o mesmo. Um elemento fora de U não faz parte de Aᶜ. Valem A∪Aᶜ=U e A∩Aᶜ=∅. As leis de De Morgan conectam conjuntos e proposições: (A∪B)ᶜ=Aᶜ∩Bᶜ, enquanto (A∩B)ᶜ=Aᶜ∪Bᶜ, sempre relativos ao mesmo universo. Interpretar “não está em A OU não está em B” como complemento de uma união é um erro: o complemento de união exige não estar em nenhum deles. Em problemas de concursos, delimite o universo antes de preencher regiões ou negar propriedades.",
    "example": "Se U={1,2,3,4,5,6}, A={1,2,4} e B={2,3}, temos (A∪B)ᶜ={5,6}. Também Aᶜ={3,5,6} e Bᶜ={1,4,5,6}; a interseção Aᶜ∩Bᶜ={5,6} confirma De Morgan.",
    "examTip": "A primeira informação a identificar é o universo U; negue o pertencimento somente dentro dele.",
    "summary": "Complemento é relativo a U. Complemento da união é interseção dos complementos.",
    "reviewQuestion": "Com U={a,b,c,d} e A={a,c}, qual é Aᶜ?",
    "reviewAnswer": "Aᶜ={b,d}, porque são os dois elementos de U que não pertencem a A."
  },
  "RAC-07-004": {
    "objective": "Resolver contagens em diagramas com duas e três classes, evitando dupla contagem.",
    "concept": "Um diagrama de Venn com três classes possui oito regiões quando se inclui a área externa aos três conjuntos.",
    "explanation": "Diagramas de Venn organizam as combinações de pertencimento. Com duas classes, há A somente, B somente, ambos e nenhum. Com três classes, separe primeiro a região dos três conjuntos (A∩B∩C), depois cada interseção de exatamente dois, em seguida as regiões exclusivas e, finalmente, quem está fora da união. Uma contagem informada como “A e B” normalmente inclui os elementos que também estão em C, salvo indicação de exclusividade; por isso subtraia a interseção tripla ao encontrar “somente A e B”. A inclusão-exclusão para três conjuntos é |A∪B∪C|=|A|+|B|+|C|−|A∩B|−|A∩C|−|B∩C|+|A∩B∩C|. Verifique se a soma das sete regiões internas e da região externa é igual ao total pesquisado.",
    "example": "Numa pesquisa, |A∩B|=12 e |A∩B∩C|=5. A região somente A∩B, excluindo C, possui 12−5=7 pessoas. Se também existem 3 somente A, 4 somente B e 6 somente C, conte cada grupo apenas na região específica correspondente.",
    "examTip": "Comece pelo centro: o valor de A∩B∩C é retirado das interseções aos pares antes de completar o desenho.",
    "summary": "No Venn de três conjuntos, “A e B” pode incluir C; exatamente A e B exclui C.",
    "reviewQuestion": "Se 14 estão em A e B, incluindo 4 que também estão em C, quantos estão em exatamente A e B?",
    "reviewAnswer": "Dez pessoas: 14 da interseção A∩B menos 4 da interseção tripla."
  },
  "RAC-07-005": {
    "objective": "Resolver questões de quantificadores e contagem por inclusão-exclusão com universos finitos.",
    "concept": "Para dois conjuntos finitos, |A∪B|=|A|+|B|−|A∩B|.",
    "explanation": "Em pesquisas, “pelo menos uma opção” indica união, “ambas” indica interseção e “nenhuma” é o complemento da união dentro do total de entrevistados. Se uma instituição tem 60 pessoas, 35 usam sistema A, 28 usam B e 12 usam ambos, então 35+28−12=51 utilizam ao menos um e 60−51=9 não utilizam nenhum. Somente A: 35−12=23; somente B: 28−12=16; os quatro grupos somam 23+12+16+9=60. Quantificadores complementam a leitura: “todos A são B” significa A⊆B; “algum A não é B” pede pelo menos um elemento em A−B. Não confunda “exatamente um dos dois” com “pelo menos um”: exatamente um exclui a interseção. Teste sempre se a quantidade final cabe no universo fornecido.",
    "example": "Em uma turma de 50, 27 estudam inglês, 21 espanhol e 8 ambos. A união vale 27+21−8=40. Logo, dez não estudam nenhum dos dois; apenas inglês são 19 e apenas espanhol são 13.",
    "examTip": "Traduza palavras-chave: pelo menos um=união; ambos=interseção; nenhum=total menos união.",
    "summary": "Na soma das quantidades de A e B, os elementos comuns foram contados duas vezes.",
    "reviewQuestion": "Com 40 entrevistados, 22 em A, 15 em B e 7 em ambos, quantos não estão em nenhum?",
    "reviewAnswer": "Há 40−(22+15−7)=10 pessoas fora de ambos os conjuntos."
  },
  "RAC-08-001": {
    "objective": "Reconhecer progressões simples e padrões alternados, justificando a continuação.",
    "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
    "explanation": "Em questões de sequência, a primeira tentativa é observar diferenças e razões entre termos consecutivos. Entretanto, sequências alternadas intercalam duas leis de formação, de modo que a lista inteira pode parecer irregular. Separe 1º, 3º, 5º... e 2º, 4º, 6º...; cada lista pode seguir uma progressão aritmética ou geométrica. Exemplo: 2,10,4,20,6,30,... possui ímpares 2,4,6,... e pares 10,20,30,..., portanto o termo seguinte é 8. O fato de uma sequência admitir várias regras matemáticas artificiais não significa que elas sejam igualmente apropriadas em prova: prefira a regra simples, uniforme e explicitamente sustentada por todos os termos e pelas condições do enunciado. Sempre teste a hipótese contra toda a série e indique a posição do termo solicitado.",
    "example": "Considere 3, 20, 6, 18, 9, 16, 12, ... A subsequência de índices ímpares é 3,6,9,12, crescendo de 3 em 3; a de índices pares é 20,18,16,..., decrescendo de 2 em 2. O oitavo termo é 14.",
    "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
    "summary": "Separe ímpares/pares e encontre uma regra simples para cada grupo.",
    "reviewQuestion": "Complete 5, 30, 10, 25, 15, 20, 20, __ mantendo as duas regras.",
    "reviewAnswer": "O próximo termo é 15: as posições pares formam 30,25,20,15, decrescendo de 5 em 5."
  },
  "RAC-08-002": {
    "objective": "Identificar padrões aritméticos, geométricos e de segundas diferenças.",
    "concept": "Diferença a(n+1)−a(n) e razão a(n+1)/a(n) são testes diferentes de regularidade.",
    "explanation": "Uma progressão aritmética acrescenta sempre a mesma diferença; uma geométrica multiplica sempre pelo mesmo fator. A sequência 4,7,10,13 tem diferença 3; 3,6,12,24 tem razão 2. Algumas provas apresentam diferenças crescentes em progressão simples: 2,5,10,17,26 gera diferenças 3,5,7,9 e o próximo incremento 11, produzindo 37. Outra técnica consiste em comparar segundas diferenças: quando elas são constantes, uma regra quadrática simples pode explicar a série, mas exige verificação de todos os termos. Tome cuidado com termos zero, pois a divisão pode ser inválida, e não presuma razão constante a partir apenas dos dois primeiros termos. Se o enunciado informa a regra explicitamente, ela prevalece sobre qualquer padrão suposto.",
    "example": "Na sequência 1,4,9,16,25, as diferenças consecutivas são 3,5,7,9 e a próxima é 11; o sexto termo vale 36. Isso também corresponde a quadrados perfeitos 1²,2²,3²,..., reforçando a regra.",
    "examTip": "Calcule diferenças; depois razões; em seguida, diferenças das diferenças, sempre verificando tudo.",
    "summary": "Diferenças constantes sugerem PA; razões constantes sugerem PG; segundas diferenças revelam outros padrões.",
    "reviewQuestion": "Na série 2, 6, 12, 20, 30, qual é o próximo termo?",
    "reviewAnswer": "O próximo é 42: as diferenças 4,6,8,10 passam a 12."
  },
  "RAC-08-003": {
    "objective": "Resolver séries alfabéticas, codificações e padrões de símbolos com regras fornecidas.",
    "concept": "A posição ordinal das letras pode traduzir um padrão textual em sequência numérica.",
    "explanation": "Códigos de letras frequentemente usam as posições A=1, B=2,..., Z=26 no alfabeto latino de 26 letras sem acentos. Porém a regra deve ser definida ou inferível: séries podem usar apenas vogais, revezamento de letras ou deslocamentos crescentes. Na sequência B,D,G,K,P,... os índices 2,4,7,11,16 têm diferenças 2,3,4,5, exigindo diferença 6 para chegar ao índice 22, letra V. Em outras questões, números, símbolos e cores obedecem ciclos repetitivos; nesse caso o resto da divisão pelo comprimento do ciclo ajuda a identificar a posição. Verifique limites do alfabeto e eventual retorno ao início: não presuma automaticamente que depois de Z vem A sem essa condição. Para não criar ambiguidade, o enunciado pode fixar o alfabeto e informar explicitamente se há retorno cíclico.",
    "example": "Com A=1,...,Z=26 e sem reinício, a sequência C,F,J,O,... corresponde às posições 3,6,10,15 com saltos 3,4,5. O próximo salto 6 leva a posição 21, letra U.",
    "examTip": "Sempre escreva o índice numérico da letra; isso facilita detectar diferenças e verificar a regra.",
    "summary": "Sequências de letras pedem convenção explícita e teste da regularidade dos deslocamentos.",
    "reviewQuestion": "No alfabeto A=1 a Z=26, qual segue após A,C,F,J,O se os saltos crescem uma unidade?",
    "reviewAnswer": "Segue U: índices 1,3,6,10,15 recebem o salto 6 e passam a 21."
  },
  "RAC-08-004": {
    "objective": "Identificar relações estáveis em quadros, matrizes e tabelas numéricas de raciocínio.",
    "concept": "Matrizes lógicas são problemas de regularidade em que uma regra vincula entradas de linhas ou colunas.",
    "explanation": "Problemas com quadros podem relacionar primeiro e segundo números ao terceiro por soma, multiplicação, diferença, razão ou operação composta. Não escolha regra olhando apenas uma linha: teste-a em ao menos outra linha completa. Por exemplo, linhas (2,5,12) e (3,4,15) seguem a regra terceiro = primeiro×(segundo+1). A linha (4,6,?) produz 4×7=28. Se a mesma tabela também permitisse outra regra, a redação de um bom item deveria informar o vínculo ou fornecer linhas suficientes para torná-la inequívoca. Também podem aparecer quadrados mágicos, linhas com somas iguais e progressões por coluna. Desenhe uma pequena tabela ao resolver e mantenha o sentido esquerda-direita; inverter a ordem da subtração é um erro recorrente.",
    "example": "Quadro: linha 1 (2,3,8), linha 2 (4,2,12), linha 3 (5,4,?). A regra terceiro = primeiro×(segundo+1) dá 2×4=8, 4×3=12 e 5×5=25. Assim, o termo faltante é 25.",
    "examTip": "Valide a regra com todas as linhas conhecidas; destaque parênteses antes de calcular.",
    "summary": "Uma relação no quadro precisa explicar simultaneamente todas as linhas completas.",
    "reviewQuestion": "Se cada linha (a,b,c) satisfaz c=a×(b+1), calcule c para (6,3,c).",
    "reviewAnswer": "c=6×(3+1)=24; o acréscimo de 1 ocorre antes da multiplicação."
  },
  "RAC-08-005": {
    "objective": "Analisar hipóteses de padrões, testar regularidades e rejeitar alternativas por contraexemplo.",
    "concept": "Uma hipótese de padrão precisa ser coerente com todos os dados, não apenas com o último par.",
    "explanation": "Resolver uma sequência envolve formular uma regra, verificar sua aplicação termo a termo e só então prever a continuação. Uma simples coincidência nos dois últimos números não prova que o padrão está correto. Se o enunciado declara que os acréscimos formam números ímpares consecutivos, a sequência 1,4,9,16,25 segue com 36, não com um valor arbitrário que poderia ser obtido por uma fórmula inventada. Algumas sequências repetem blocos ou aplicam alternadamente duas operações, como ×2 e +3; outras usam diferenças que aumentam uniformemente. Em questões textuais, traduza a regra explicitamente antes de efetuar a conta. Nas alternativas, verifique qual mantém a invariância proposta e descarte as que ajustam apenas um trecho. Cuidado com generalizações excessivas: qualquer lista finita poderia ser interpolada por muitas fórmulas, por isso a adequação depende de simplicidade e das condições dadas.",
    "example": "Uma sequência começa em 2 e alterna as operações ×2 e +3. Obtemos 2→4→7→14→17→34. O termo seguinte será 37, porque após multiplicar por 2 deve-se acrescentar 3; 68 seria seguir repetindo ×2 e violar a alternância.",
    "examTip": "Identifique a regra, confira todos os passos e verifique se a alternativa mantém a mesma operação na posição correta.",
    "summary": "Padrão é uma hipótese que precisa sobreviver ao teste de todos os termos fornecidos.",
    "reviewQuestion": "Partindo de 3 e alternando +4 e ×2, quais são os próximos termos após 3,7,14,18,36?",
    "reviewAnswer": "O próximo termo é 40 (somar 4); o termo seguinte seria 80 (multiplicar por 2)."
  },
  "RAC-09-001": {
    "objective": "Construir uma ordem linear a partir de relações de maior, menor, antes e depois, distinguindo informação suficiente de insuficiente.",
    "concept": "Uma ordem linear coloca elementos em sequência e respeita todas as relações de precedência informadas.",
    "explanation": "Questões de ordenação costumam apresentar frases como \"Ana chegou antes de Bia\" e \"Caio chegou depois de Ana\". Represente as relações por símbolos de precedência, por exemplo A<B para significar que A está antes de B, e mantenha uma convenção única. A transitividade permite concluir A<C quando A<B e B<C. Entretanto, de A<B e A<C não se pode decidir, sem outra pista, quem veio primeiro entre B e C. Ordenações totais exigem comparar todos os pares de modo consistente; ordens parciais podem admitir várias listas. Ao usar rankings, defina se o primeiro colocado tem a maior nota ou ocupa a posição de número 1. Evite confundir \"antes\" com \"imediatamente antes\": a primeira relação permite elementos intermediários, enquanto a segunda não permite. No final, confira cada uma das frases originais contra a lista obtida.",
    "example": "Três participantes, Lia, Nilo e Rosa, tiveram notas distintas. Lia ficou à frente de Nilo, e Rosa ficou atrás de Nilo. Logo, a única classificação do primeiro ao último é Lia, Nilo, Rosa. Se a única pista fosse que Lia ficou à frente dos outros dois, haveria duas ordens possíveis para Nilo e Rosa.",
    "examTip": "Desenhe uma seta de precedência e só fixe posições quando as pistas realmente as determinarem.",
    "summary": "Transitividade ordena cadeias; ausência de comparação entre dois elementos mantém mais de uma possibilidade.",
    "reviewQuestion": "Se A está antes de B e B está antes de C, é possível que C esteja antes de A?",
    "reviewAnswer": "Não. A precede B, que precede C; a transitividade determina A antes de C."
  },
  "RAC-09-002": {
    "objective": "Resolver questões de vizinhança e posição relativa em linhas com orientação explicitada.",
    "concept": "Vizinhos ocupam posições consecutivas; a direção esquerda/direita deve ser definida pelo referencial.",
    "explanation": "Numa fila de cinco pessoas orientada da esquerda para a direita, enumere as posições 1, 2, 3, 4 e 5. A expressão \"P está à esquerda de Q\" impõe posição(P)<posição(Q), mas permite pessoas intermediárias. Já \"P está imediatamente à esquerda de Q\" exige posição(Q)=posição(P)+1. A expressão \"entre P e R\" pode significar qualquer posição interna; \"exatamente entre\" e \"vizinho de ambos\" podem exigir três posições consecutivas. Em disposições em mesa ou com pessoas voltadas para direções diferentes, a noção pessoal de esquerda pode mudar: é indispensável saber se o enunciado usa a esquerda de quem observa ou a esquerda de quem está sentado. Para evitar erro, rotule o referencial, fixe vizinhanças como blocos e não inverta o bloco sem respaldo nas pistas. Verifique se há solução única ou se só uma relação parcial foi demonstrada.",
    "example": "Cinco pessoas ocupam assentos numerados 1 a 5 da esquerda para a direita. B está em 3, A imediatamente à esquerda de B e C imediatamente à direita de B. Assim, A está em 2 e C em 4; a primeira e a quinta posições continuam livres para as outras duas pessoas.",
    "examTip": "Transforme \"imediatamente\" em diferença de posição igual a um e fixe a orientação da fila.",
    "summary": "Esquerda de = posição menor; imediatamente à esquerda = posição menor por exatamente uma unidade.",
    "reviewQuestion": "Em uma fila numerada, B está na posição 4. Onde fica A se está imediatamente à esquerda de B?",
    "reviewAnswer": "A ocupa a posição 3, pois a diferença entre os números dos dois lugares é exatamente uma unidade."
  },
  "RAC-09-003": {
    "objective": "Interpretar direções cardeais, giros e deslocamentos em trajetos descritos verbalmente.",
    "concept": "Norte, leste, sul e oeste formam um ciclo de quatro orientações; direita e esquerda dependem da direção atual.",
    "explanation": "Problemas de orientação exigem distinguir para onde a pessoa está voltada do local em que ela se encontra. Em uma rosa dos ventos convencional, girar 90 graus à direita a partir do norte leva ao leste; mais um giro à direita leva ao sul. Se uma pessoa caminha três unidades para leste e duas para norte, sua posição final é (3,2), mesmo que termine voltada para oeste após outro giro. Registre movimentos num plano: leste aumenta x, oeste diminui x, norte aumenta y e sul diminui y. Para deslocamentos ortogonais, a distância direta pode exigir Pitágoras, mas a distância efetivamente percorrida é a soma dos comprimentos dos trechos. Uma descrição \"vira à esquerda\" é relativa à orientação naquele instante, não ao lado esquerdo fixo do papel. Leia a última ação antes de responder se a questão pede posição, distância ou orientação.",
    "example": "Uma pessoa começa em (0,0) voltada para o norte. Anda 4 m, gira à direita, anda 3 m e gira à direita novamente, sem andar depois. Termina em (3,4), voltada para o sul; percorreu 7 m, embora esteja a 5 m do ponto inicial em linha reta.",
    "examTip": "Faça uma tabela com orientação antes do giro, orientação depois do giro e coordenadas após cada movimento.",
    "summary": "Giros alteram orientação; deslocamentos alteram posição. A distância percorrida não é sempre a distância em linha reta.",
    "reviewQuestion": "Voltado ao oeste, alguém gira 90 graus à esquerda. Para que direção passa a olhar?",
    "reviewAnswer": "Passa a olhar para o sul, pois o giro à esquerda a partir do oeste aponta para baixo no mapa convencional."
  },
  "RAC-09-004": {
    "objective": "Resolver posições, rankings e contagem de participantes em filas com índices corretos.",
    "concept": "Uma posição é inclusiva: quem ocupa a quinta posição tem quatro pessoas antes, não cinco.",
    "explanation": "Se alguém é o 4º de uma fila de dez, há três pessoas à sua frente e seis atrás. Contando por trás, essa pessoa é a 7ª, pois 4+7=11=10+1. De modo geral, frente+trás=total+1. Quando se conhecem as duas posições, o total é frente+trás−1, porque a pessoa central foi contada duas vezes. Em rankings de maior pontuação, defina se a ordem é decrescente; a 1ª posição normalmente indica a maior nota, e a posição contada de baixo depende do número de competidores. \"Entre A e B\" exclui os dois extremos: se A ocupa 3 e B ocupa 8, então existem 8−3−1=4 pessoas entre eles. Em concursos, as confusões principais são esquecer o +1 ao mudar de extremidade ou contar a própria pessoa duas vezes. Sempre teste a fórmula com uma fila pequena.",
    "example": "Maria está em 6º lugar a partir da frente e em 9º a partir de trás. A fila tem 6+9−1=14 pessoas. Existem cinco antes dela e oito depois; 5+1+8=14 confirma o cálculo.",
    "examTip": "Escreva F+T=N+1 antes de substituir números; para posições entre pessoas, subtraia também os extremos.",
    "summary": "Posições são contagens inclusivas: total=frente+trás−1 e pessoas entre índices i<j são j−i−1.",
    "reviewQuestion": "Uma pessoa é 7ª da frente e 5ª de trás. Quantas pessoas há ao todo?",
    "reviewAnswer": "Há 7+5−1=11 pessoas, pois a pessoa observada aparece nas duas contagens."
  },
  "RAC-09-005": {
    "objective": "Resolver ordenações com múltiplas condições e reconhecer quando a solução é única.",
    "concept": "Uma solução válida satisfaz simultaneamente todas as restrições, e unicidade requer excluir as demais disposições.",
    "explanation": "Problemas de ordenação combinam pistas positivas, negativas e de vizinhança. Comece desenhando vagas numeradas; fixe extremos, centros e posições fornecidas. Em seguida, transforme pares consecutivos em blocos orientados, como A-B quando A deve ficar imediatamente à esquerda de B. Restrições negativas, como \"C não ocupa a ponta\", servem para eliminar possibilidades. Se duas pistas determinam que D esteja depois de B e antes de E, represente B<D<E. Para confirmar a resposta, verifique cada restrição original, não apenas uma delas. Quando a posição não puder ser determinada, liste duas configurações distintas que satisfaçam todas as pistas: isso prova que não existe unicidade. Não assuma que pessoas de mesma categoria permanecem juntas, a menos que isso seja exigido. Em testes difíceis, uma tabela com colunas para cada posição evita saltos lógicos e ajuda a justificar eliminacões.",
    "example": "Quatro pessoas A, B, C e D ocupam quatro lugares. A fica na posição 1, B imediatamente à esquerda de C e D não pode ocupar a posição 4. As únicas vagas para o bloco B-C seriam 2-3 ou 3-4; a primeira deixaria D em 4, proibido. Logo B=3, C=4 e D=2. A ordem é A,D,B,C.",
    "examTip": "Teste primeiro os blocos e as posições proibidas; uma única pista negativa pode eliminar uma alternativa inteira.",
    "summary": "Restrições simultâneas são conjunções: cada pista deve ser verdadeira na disposição final.",
    "reviewQuestion": "Em quatro lugares, A está na ponta esquerda, B à esquerda imediata de C e D não está na ponta direita. Qual é a ordem?",
    "reviewAnswer": "A,D,B,C: o bloco B-C ocupa os lugares 3 e 4, porque 2 e 3 deixaria D na última posição."
  },
  "RAC-10-001": {
    "objective": "Montar quadros de dupla entrada para associações um a um entre pessoas e atributos.",
    "concept": "Em uma correspondência bijetiva, cada pessoa recebe um atributo único e cada atributo pertence a uma só pessoa.",
    "explanation": "Questões de associação apresentam pessoas, cores, cargos ou dias. Antes de deduzir, identifique se a relação é um para um: três pessoas com três funções distintas permitem uma única função por pessoa e vice-versa. Desenhe pessoas nas linhas e funções nas colunas; marque X para combinação proibida e ✓ para associação confirmada. Ao marcar ✓, risque as outras opções na mesma linha e na mesma coluna. Uma pista do tipo \"Ana não é técnica\" elimina apenas uma célula; sozinha, não indica qual função Ana exerce. Combine pistas até restar uma única célula possível por linha e coluna. A tabela não cria informações novas, apenas registra consequências das condições fornecidas. Em problemas com repetição permitida, eliminação de colunas deixa de ser válida; por isso nunca pressuponha exclusividade sem ler o enunciado.",
    "example": "Ana, Beto e Carla exercem, sem repetição, funções de caixa, arquivo e protocolo. Ana está no protocolo; Beto não está no arquivo. Sobram caixa e arquivo para Beto e Carla, respectivamente. Logo Beto é caixa e Carla está no arquivo.",
    "examTip": "Procure \"sem repetição\" e risque linha e coluna somente após confirmar uma associação exclusiva.",
    "summary": "Grade de associação é uma forma organizada de aplicar exclusões e de visualizar correspondências um a um.",
    "reviewQuestion": "Se uma pessoa foi confirmada no protocolo, quais células da mesma coluna ficam disponíveis para outras pessoas?",
    "reviewAnswer": "Nenhuma, quando o enunciado exige que cada função seja ocupada por uma pessoa diferente."
  },
  "RAC-10-002": {
    "objective": "Construir e atualizar tabelas de possibilidades sem tratar hipótese como conclusão.",
    "concept": "Uma possibilidade não contradita continua em aberto; só a exclusão de todas as outras fixa uma resposta.",
    "explanation": "Uma tabela de possibilidades começa com todas as combinações autorizadas e retira aquelas negadas por pistas. Se três estudantes têm três horários diferentes, há seis permutações iniciais, antes de considerar restrições. Cada pista pode reduzir esse número; é útil conservar os cenários ainda possíveis até que reste um único. Um X significa impossibilidade lógica, não mera preferência. Quando uma pessoa tem uma única opção na linha, confirme-a e elimine a opção nas outras linhas se a correspondência for exclusiva. Quando uma coluna tem uma única pessoa possível, a mesma dedução vale de forma recíproca. Se sobram dois cenários compatíveis, o problema não permite concluir uma associação única, mesmo que uma das opções pareça mais provável. Para validar, enumere sistematicamente todas as permutações que satisfazem as pistas. Não acrescente restrições implícitas que não aparecem no texto.",
    "example": "A, B e C apresentam trabalhos em turnos manhã, tarde e noite, sem repetição. A não é manhã nem noite, logo A=tarde. C não é manhã, e tarde já foi usada; logo C=noite. Portanto B=manhã. A tabela mostra somente uma possibilidade por pessoa ao final.",
    "examTip": "Ao preencher a grade, separe os fatos confirmados (✓) dos cenários ainda possíveis (?).",
    "summary": "Possibilidade ≠ certeza; só uma opção remanescente ou uma consequência demonstrada permite fixar a associação.",
    "reviewQuestion": "Se para B restam as opções azul e verde, é correto afirmar que B certamente escolheu azul?",
    "reviewAnswer": "Não. Sem pista adicional, azul e verde continuam possibilidades e nenhuma delas está demonstrada."
  },
  "RAC-10-003": {
    "objective": "Resolver deduções por pistas negativas e comprovar quando as exclusões tornam a solução única.",
    "concept": "Uma restrição negativa elimina combinações, mas não confirma automaticamente a alternativa restante se houver várias.",
    "explanation": "O fato de Bruno não trabalhar na terça-feira não implica que ele trabalhe na quarta, caso segunda e quinta também estejam disponíveis. Para extrair uma conclusão, é preciso cruzar todas as restrições. Imagine três pessoas A, B e C associadas a três cores distintas. A não usa azul nem verde, logo A usa vermelho. Se B não usa azul, então B usa verde, porque vermelho já está ocupado; C recebe azul. Repare que cada conclusão depende do conjunto completo de hipóteses, não de uma negação isolada. Em tabelas, ao descobrir um ✓ em uma linha, propague X para as outras opções dessa linha e para as células da mesma coluna quando as categorias não se repetem. Em provas, uma alternativa incorreta comum é transformar \"não é X\" em \"é Y\" sem descartar Z. Outra armadilha é interpretar \"nem X nem Y\" como escolha entre os dois; a expressão descarta ambos.",
    "example": "Três pessoas, Lia, Mauro e Nara, usam cartões vermelho, azul e verde, um de cada cor. Lia não tem azul nem verde, então é vermelho. Mauro não tem verde, então é azul (vermelho já ocupado). Nara tem verde. A solução é única, e todas as pistas são satisfeitas.",
    "examTip": "Depois de negar uma opção, conte quantas continuam possíveis; só conclua quando sobrar uma.",
    "summary": "Pistas negativas funcionam por eliminação progressiva; exclusão não significa confirmação automática.",
    "reviewQuestion": "Se há três cores possíveis, vermelho, azul e verde, e sabemos apenas que X não usa azul, qual cor X usa?",
    "reviewAnswer": "Não é possível decidir: vermelho e verde permanecem compatíveis com a única pista."
  },
  "RAC-10-004": {
    "objective": "Empregar implicações encadeadas para deduzir fatos e excluir hipóteses em problemas de associação.",
    "concept": "O silogismo hipotético estabelece (P→Q) e (Q→R) portanto P→R.",
    "explanation": "Em quebra-cabeças lógicos, uma pista pode desencadear outras. Se A recebe a pasta azul, então B recebe a verde; se B recebe a verde, então C trabalha no turno da manhã. Confirmado A com a pasta azul, deduza B verde e depois C manhã. O raciocínio é uma cadeia de modus ponens. Também é possível retroceder por modus tollens: se P→Q e Q é falso, então P deve ser falso. Mas de Q verdadeiro não se conclui P verdadeiro, porque a condicional pode ser satisfeita por outras causas. Quando houver condições simultâneas, liste o que cada uma exige e atualize a grade. Em argumentos de prova, observe se as afirmações são condicionais (\"se\") ou bicondicionais (\"se e somente se\"); somente nesta última é lícito usar a implicação nos dois sentidos. Deduzir exige respeitar a direção dos vínculos e checar incompatibilidades.",
    "example": "Considere P=\"Ana é responsável pelo arquivo\", Q=\"Beto atende o balcão\" e R=\"Carla trabalha à tarde\". Sabemos P→Q e Q→R. Se Ana é responsável pelo arquivo, então Q é verdadeiro e, em seguida, R também; Carla trabalha à tarde. Sem saber P, a verdade de R não provaria P.",
    "examTip": "Anote P→Q→R; confirme o antecedente antes de usar modus ponens, ou negue o consequente para modus tollens.",
    "summary": "A cadeia P→Q e Q→R autoriza P→R; não autoriza concluir P somente porque R é verdadeiro.",
    "reviewQuestion": "Se P→Q e Q→R e R é falso, o que podemos deduzir sobre P?",
    "reviewAnswer": "P é falso: de Q→R e ¬R, concluímos ¬Q; de P→Q e ¬Q, concluímos ¬P."
  },
  "RAC-10-005": {
    "objective": "Cruzar múltiplas condições de pessoas, turnos, setores e ordem de atendimento sem supor fatos omitidos.",
    "concept": "Um problema com várias categorias é uma satisfação de restrições: a solução deve atender a todas as regras.",
    "explanation": "Quando um enunciado combina pessoas, dias, setores e posições, use grades separadas para cada par de categorias e mantenha coerência entre elas. Fixe primeiro fatos diretos, como \"Clara atende na terça\"; depois negativas, como \"quem atende no setor de arquivo não trabalha na segunda\"; e, por último, relações condicionais, como \"se Bruno atende de manhã, então seu setor é protocolo\". Cada descoberta pode eliminar hipóteses em outras tabelas. Se categorias são exclusivas, não repita o mesmo dia ou setor entre pessoas. Uma conclusão só é obrigatória quando todas as soluções admissíveis concordam com ela. Para questões difíceis, faça uma tabela de cenários e busque um contraexemplo para testar respostas categóricas. Se duas distribuições satisfazem todas as pistas, a questão deve reconhecer a indeterminação. Não troque uma pista \"antes de\" por \"imediatamente antes\", nem uma condição de exclusão por atribuição.",
    "example": "Três pessoas A, B e C atendem, sem repetição, em segunda, terça e quarta. A atende na terça; B não atende na quarta; C não atende na segunda. Como terça já foi ocupada, B só pode atender na segunda; consequentemente C atende na quarta. As três condições foram usadas e a solução é única.",
    "examTip": "Resolva primeiro as pistas diretas, depois faça eliminações na grade e confira todas as condições ao final.",
    "summary": "Combinar condições requer consistência global; uma associação não pode contrariar nem uma pista.",
    "reviewQuestion": "Se A trabalha na terça e B não trabalha na quarta, com dias distintos segunda, terça e quarta, que dia B ocupa?",
    "reviewAnswer": "B ocupa segunda: terça é de A e quarta foi excluída para B; C fica na quarta."
  },
"RAC-11-001": {
    "objective": "Modelar idades atuais e futuras com uma variável e distinguir soma de diferença.",
    "concept": "Em problemas de idades, o tempo decorrido é adicionado ou subtraído igualmente de todas as idades; a diferença entre duas pessoas permanece constante.",
    "explanation": "Escolha uma variável para a idade de uma pessoa, como x, e represente a outra por x+7 se for sete anos mais velha. Daqui a t anos, terão x+t e x+7+t; a diferença continua 7. Já a soma cresce 2t, porque ambas envelhecem. Quando o enunciado diz “há quatro anos”, subtraia quatro de cada idade antes de construir a relação: a expressão “A tinha o triplo de B” fica A−4=3(B−4), não A=3B−4. Em uma equação, resolva a variável, substitua as idades encontradas nas condições originais e descarte soluções negativas ou impossíveis. A idade futura é um valor diferente da idade atual; mantenha as referências temporais explícitas ao longo do raciocínio.",
    "example": "A soma das idades de Caio e Duda é 46; Caio tem oito anos a mais. Com Duda=x e Caio=x+8, temos 2x+8=46, de onde x=19 e Caio=27. Conferência: 19+27=46 e 27−19=8.",
    "examTip": "Monte primeiro uma pequena tabela “hoje / antes / depois”. Não misture idades de épocas diferentes na mesma equação.",
    "summary": "Diferença de idades é constante; a soma cresce duas unidades por ano para duas pessoas. Use equações com datas coerentes.",
    "reviewQuestion": "Há quatro anos, Marta tinha o triplo da idade de Nina; hoje somam 44. Quais são as idades atuais?",
    "reviewAnswer": "Marta=31 e Nina=13. Há quatro anos tinham 27 e 9 anos; 27 é o triplo de 9, e hoje 31+13=44."
  },
  "RAC-11-002": {
    "objective": "Traduzir condições simultâneas em equações e inequações e testar a solução.",
    "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
    "explanation": "Comece listando as restrições do problema: por exemplo, x e y inteiros positivos, x>y, x+y=12 e x−y=4. A solução pode ser obtida por soma das equações, mas também é possível enumerar candidatos quando o domínio é pequeno. Na enumeração, nunca se esqueça de testar TODAS as condições; uma dupla que atende à soma pode violar a diferença. Para desigualdades estritas, o limite não é permitido: x<7 não inclui 7. Para números inteiros, um intervalo aparentemente contínuo pode admitir poucos candidatos. Uma solução única exige que exatamente um caso satisfaça as pistas. Se mais de um caso permanecer, o enunciado só autoriza uma resposta sobre possibilidade ou indeterminação, não a escolha arbitrária de um valor.",
    "example": "Se A+B=30, B+C=26 e A+C=32, somando todas obtemos 2(A+B+C)=88 e A+B+C=44. Logo A=44−26=18, B=44−32=12 e C=44−30=14.",
    "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
    "summary": "Restrições são simultâneas; um candidato válido deve obedecer a cada limite, equação e exigência de integralidade.",
    "reviewQuestion": "Por que conhecer apenas x+y=12 não basta para fixar x e y?",
    "reviewAnswer": "Há muitas duplas possíveis, como (8,4) e (7,5). É necessária outra condição independente para obter uma única solução."
  },
  "RAC-11-003": {
    "objective": "Resolver repartições diretas e inversas mediante pesos que totalizam o valor disponível.",
    "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
    "explanation": "Para repartir T diretamente em razão a:b:c, some os pesos W=a+b+c e calcule cada parcela como T×a/W, T×b/W e T×c/W. A soma deve ser exatamente T; essa é uma conferência indispensável. Quando a divisão é inversamente proporcional aos tempos t1,t2,t3, os pesos corretos são 1/t1, 1/t2 e 1/t3. Multiplique por um denominador comum para obter pesos inteiros equivalentes. Não confunda repartir em razão 2:5 com “dividir em 2 e depois em 5”; ambas as parcelas devem ter uma referência comum ao total. Em questões que alteram as cotas, monte uma equação com as novas parcelas e preserve a razão inicial. Antes de responder, verifique se as partes são não negativas e se a soma não mudou sem justificativa.",
    "example": "Dividir 240 inversamente aos tempos 2, 3 e 6 horas equivale aos pesos 1/2:1/3:1/6 = 3:2:1. São 6 pesos; a maior parte é 240×3/6=120, depois 80 e 40.",
    "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
    "summary": "Direta: peso original; inversa: peso recíproco. Cada cota é total vezes peso dividido pela soma dos pesos.",
    "reviewQuestion": "Como dividir 180 na razão direta 1:2:3?",
    "reviewAnswer": "As seis partes unitárias valem 30; as parcelas são 30, 60 e 90, somando 180."
  },
  "RAC-11-004": {
    "objective": "Aplicar operações inversas na ordem inversa e identificar etapas não comutativas.",
    "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
    "explanation": "Anote a sequência das operações e faça a recuperação de trás para frente. Se a transformação foi “somar 5, multiplicar por 4, subtrair 8”, a expressão direta é 4(x+5)−8, com parênteses essenciais. Se o resultado foi 60, a sequência reversa é 60+8=68, depois 68/4=17, por fim 17−5=12. Trocar a ordem altera o resultado porque, em geral, 4(x+5) não é o mesmo que 4x+5. Desfazer uma multiplicação por número não nulo implica dividir por esse número; desfazer uma divisão implica multiplicar. Nos problemas de várias etapas, escreva estados intermediários em coluna para não perder informação. Quando houver arredondamentos ou funções não inversíveis, o resultado inicial pode não ser único; esse cuidado deve ser indicado no enunciado.",
    "example": "Pense em n: subtraia 3, divida por 2 e adicione 7, obtendo 16. Desfaça: 16−7=9, 9×2=18 e 18+3=21. Confira: (21−3)/2+7=16.",
    "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
    "summary": "Operações inversas em ordem inversa: + desfaz −; × desfaz ÷. Confira aplicando novamente as operações diretas.",
    "reviewQuestion": "De 4(x+5)−8=60, como recuperar x?",
    "reviewAnswer": "Some 8, divida por 4 e subtraia 5: x=12. Substituição: 4(12+5)−8=60."
  },
  "RAC-11-005": {
    "objective": "Resolver problemas por casos, usar exclusões e reconhecer quando uma conclusão não é única.",
    "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
    "explanation": "A primeira etapa consiste em reescrever todas as pistas sem alterar conectivos e quantificadores. Quando as possibilidades são poucas, faça uma lista ordenada e marque o motivo de exclusão de cada caso. O fato de uma alternativa satisfazer três condições de quatro não basta: todas precisam valer. Use condições de paridade, divisibilidade e limites para encurtar a busca antes de testar somas e diferenças. Se duas opções obedecerem a tudo, não invente uma preferência; indique que a resposta não está determinada pelas pistas. Também é importante verificar se uma regra é necessária ou apenas suficiente: “se A, então B” elimina o caso A verdadeiro e B falso, mas não exige A quando B é verdadeiro. A conferência final deve reexecutar cada condição sobre o candidato escolhido.",
    "example": "Procure x inteiro com 4<x<15, múltiplo de 3, x+y=20, x>y e y par. Os candidatos de x são 6,9,12; x>10 exige 12, e y=8 satisfaz a paridade. A dupla (12,8) é a única válida.",
    "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
    "summary": "Elimine valores por condições necessárias e confira a unicidade; plausibilidade não equivale a dedução obrigatória.",
    "reviewQuestion": "Qual a diferença entre “este caso é possível” e “este caso é o único possível”?",
    "reviewAnswer": "Um caso possível satisfaz as pistas; um caso único exige provar que todos os demais casos foram eliminados."
  },
  "RAC-12-001": {
    "objective": "Escolher entre os princípios aditivo e multiplicativo e aplicar restrições simples.",
    "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
    "explanation": "Se uma tarefa pode ser feita pelo método A ou pelo método B, sem coincidência entre os casos, totalize por soma. Se é preciso executar uma escolha E depois outra F, conte por produto, desde que cada escolha de E permita o mesmo número de opções em F. Restrições alteram o número de possibilidades nas etapas: para selecionar três algarismos distintos dentre cinco, o primeiro admite cinco, o segundo quatro e o terceiro três, totalizando 60. Quando o primeiro deve ser par e os algarismos distintos vêm de {1,2,3,4,5}, existem duas escolhas para o primeiro, quatro para o segundo e três para o terceiro: 24 códigos. Não confunda lista de objetos com número de maneiras de usá-los. Se a ordem de escolha for irrelevante, a contagem bruta pode repetir cada grupo, o que deve ser corrigido mais adiante.",
    "example": "Uma senha usa duas letras distintas dentre A,B,C,D, seguidas de um número par entre 0,2,4. São 4×3×3=36 senhas, pois a segunda letra não pode repetir a primeira.",
    "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
    "summary": "Contagem por etapas multiplica quantidades disponíveis em cada etapa; escolhas alternativas exclusivas são somadas.",
    "reviewQuestion": "Quantas sequências de três algarismos distintos de 1 a 5 começam com algarismo par?",
    "reviewAnswer": "São 2×4×3=24 sequências: a primeira escolha é 2 ou 4; as demais não podem repetir algarismos."
  },
  "RAC-12-002": {
    "objective": "Determinar espaço amostral, evento favorável e probabilidade sem confundir contagens.",
    "concept": "No modelo equiprovável, probabilidade de um evento é número de casos favoráveis dividido pelo número de casos possíveis.",
    "explanation": "Defina primeiro o espaço amostral Ω: a lista de resultados possíveis em uma experiência. Depois descreva o evento A como subconjunto de Ω. Em um dado justo de seis faces, Ω={1,2,3,4,5,6} e “maior que 4” significa A={5,6}; P(A)=2/6=1/3. Se o enunciado fala em “divisível por 4 ou por 6”, é preciso retirar a duplicação da interseção ao contar os casos favoráveis. A divisão entre quantidades só fornece probabilidade pela regra clássica quando cada resultado elementar é equiprovável. Em outras situações, use os pesos informados em vez de contar possibilidades sem ponderação. Eventos impossíveis têm probabilidade zero; eventos certos têm probabilidade um. Escreva também o resultado em fração simplificada quando possível.",
    "example": "Sorteie um inteiro de 1 a 20. Múltiplos de 3: 6; múltiplos de 5: 4; de ambos: 1 (15). A união contém 6+4−1=9 números, logo P(múltiplo de 3 ou de 5)=9/20.",
    "examTip": "Liste casos favoráveis antes de dividir; em “ou” inclusivo, subtraia resultados contados duas vezes.",
    "summary": "P(A)=favoráveis/possíveis, desde que os casos sejam equiprováveis. Contar uma união exige corrigir interseções.",
    "reviewQuestion": "Entre 1 e 30, quantos números são divisíveis por 4 ou 6?",
    "reviewAnswer": "São 7+5−2=10: sete múltiplos de 4, cinco de 6 e dois de 12. A probabilidade é 10/30=1/3."
  },
  "RAC-12-003": {
    "objective": "Evitar duplicações e distinguir escolhas sem ordem de arranjos com ordem.",
    "concept": "Em seleção sem ordem, permutações dos mesmos escolhidos não criam novos resultados; em distribuição de cargos distintos, a ordem importa.",
    "explanation": "A pergunta central é: ao trocar dois elementos de posição, o resultado é considerado diferente? Na escolha de uma comissão de duas pessoas, {Ana, Bruno} e {Bruno, Ana} são o mesmo grupo; com quatro candidatos, há 4×3/2=6 duplas. Já para presidente e vice, Ana-presidente/Bruno-vice difere do inverso, totalizando 4×3=12 resultados. Para uma fila de cinco pessoas distintas, as 5!=120 ordens são diferentes. Quando duas pessoas devem ficar juntas, trate o par como um bloco: com cinco pessoas, o bloco e as outras três pessoas formam quatro unidades em 4! ordens; as duas pessoas do bloco podem trocar de posição em 2! maneiras, totalizando 48. Restrições como “pelo menos um especial” costumam ser resolvidas por complementar: total de escolhas menos escolhas sem especiais. Use essa contagem para evitar repetir um mesmo grupo sob ordens diferentes.",
    "example": "Entre seis livros distintos, dois são de Matemática. Escolher três com pelo menos um desses dois: C(6,3)−C(4,3)=20−4=16 grupos, sem contar a ordem de escolha.",
    "examTip": "Antes de aplicar fórmula, pergunte se a ordem muda o resultado. Para “pelo menos um”, tente o evento complementar.",
    "summary": "Ordem relevante: arranjos e filas. Ordem irrelevante: grupos; remova repetições dividindo pelas permutações internas.",
    "reviewQuestion": "Cinco pessoas formam uma fila; duas pessoas específicas precisam estar juntas. Quantas ordens existem?",
    "reviewAnswer": "São 4!×2!=24×2=48: considere o par um bloco e depois inverta sua ordem interna."
  },
  "RAC-12-004": {
    "objective": "Calcular probabilidades de retiradas com ou sem reposição e interpretar a ordem.",
    "concept": "Sem reposição, os eventos sucessivos dependem da primeira retirada; com reposição, a composição inicial é restabelecida.",
    "explanation": "Ao fazer sorteios sucessivos, identifique se o objeto volta à urna após cada extração. Com reposição, a composição permanece a mesma e, no modelo de retiradas independentes, multiplique as probabilidades constantes. Sem reposição, o total diminui após cada retirada; a contagem de cada cor também pode mudar. Para duas bolas vermelhas em uma urna com três vermelhas e duas azuis, a probabilidade é (3/5)×(2/4)=3/10. Para exatamente uma verde em duas retiradas de uma urna com três verdes e quatro azuis, há duas ordens: verde-azul e azul-verde; cada uma tem 3/7×4/6=2/7, somando 4/7. Probabilidade condicional é calculada após a informação do evento dado: se sabemos que a primeira bola foi azul, restam sete bolas, não oito. Não confunda “duas verdes” com “ao menos uma verde”.",
    "example": "Com cinco bolas azuis e três vermelhas, sem reposição, P(primeira azul e segunda vermelha)=(5/8)×(3/7)=15/56. Já P(segunda vermelha | primeira azul)=3/7.",
    "examTip": "Desenhe uma árvore curta de eventos e atualize numerador e denominador a cada retirada quando não há reposição.",
    "summary": "Com reposição, as probabilidades por etapa permanecem iguais; sem reposição, atualize a urna após cada evento.",
    "reviewQuestion": "Com 3 vermelhas e 2 azuis, sem reposição, qual é P(duas vermelhas)?",
    "reviewAnswer": "3/5×2/4=6/20=3/10. Depois da primeira vermelha restam duas vermelhas entre quatro bolas."
  },
  "RAC-12-005": {
    "objective": "Integrar diagramas de conjuntos, tabelas e contagem de casos em problemas de probabilidade.",
    "concept": "Para dois conjuntos, |A∪B|=|A|+|B|−|A∩B|; o complementar contém os elementos fora da união.",
    "explanation": "Comece preenchendo a região de interseção de um diagrama de Venn, depois as regiões exclusivas. Se A contém 23 alunos, B contém 19 e 8 pertencem aos dois, A somente tem 23−8=15, B somente tem 19−8=11, e a união é 15+8+11=34. Em uma turma de 40 alunos, seis não estudam nenhum dos dois. Use a fórmula |A∪B|=|A|+|B|−|A∩B| para validar a contagem e procure o complementar quando o problema informar “nenhum”. Em tabelas de frequências, cada indivíduo deve aparecer uma vez em cada classe apropriada e não deve ser contado duas vezes no total. Em problemas integrados com sorteios, o denominador da probabilidade é o número de pessoas elegíveis no espaço amostral indicado, não necessariamente o total que estudou ao menos uma disciplina.",
    "example": "De 80 participantes, 47 preferem A, 38 preferem B e 12 não preferem nenhuma. A união tem 68; a interseção é 47+38−68=17. Apenas A são 47−17=30 pessoas.",
    "examTip": "Preencha primeiro a interseção; some as regiões para conferir o total e calcule “nenhum” pelo complementar.",
    "summary": "Em diagramas, conte a interseção uma única vez. Apenas A = A−interseção; nenhum = total−união.",
    "reviewQuestion": "Em 50 alunos, 28 fazem A, 25 fazem B e 11 fazem ambos. Quantos não fazem nenhum?",
    "reviewAnswer": "A união tem 28+25−11=42 alunos; logo 50−42=8 alunos não participam de nenhum dos dois."
  },
"RAC-13-001": {
    "objective": "Distinguir condição necessária de suficiente e converter hipóteses para a forma p → q.",
    "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
    "explanation": "Considere p como “o pedido foi deferido” e q como “houve parecer”. A regra p → q determina que todo deferimento é acompanhado de parecer. Assim, basta saber p para deduzir q: p é suficiente para q. Já q é necessário para p, pois p não pode ocorrer sem q. No entanto, de q não se deduz p; esse erro é chamado afirmação do consequente. A contrapositiva ¬q → ¬p é logicamente equivalente à regra original. Não confunda a condição necessária com uma garantia de resultado: ser maior de idade pode ser necessário para um ato, mas isoladamente não ser suficiente. Ao traduzir “somente se”, a expressão anterior ao termo é o antecedente: “p somente se q” torna-se p → q. Em qualquer questão, identifique qual ocorrência a regra garante e quais casos ela não resolve.",
    "example": "“Um processo será arquivado somente se tiver despacho” representa A → D. Se não houve despacho, conclui-se que não foi arquivado (¬D → ¬A). O despacho, por si só, não demonstra arquivamento.",
    "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
    "summary": "p suficiente para q; q necessário para p. Contrapositiva ¬q→¬p é válida; conversão q→p pode não ser.",
    "reviewQuestion": "A regra “Se A, então B” autoriza concluir A quando B é verdadeiro? E o que permite concluir se B é falso?",
    "reviewAnswer": "Não autoriza concluir A a partir de B. Se B é falso, a contrapositiva permite concluir que A é falso."
  },
  "RAC-13-002": {
    "objective": "Encadear condicionais e tratar exceções explícitas sem extrapolar a consequência.",
    "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
    "explanation": "Regras condicionais podem formar uma cadeia: se A então B, e se B então C, então A implica C. Esse raciocínio não equivale a C implicar A; o retorno precisaria ser dado separadamente. Analise regras com exceção identificando onde a exceção incide. Por exemplo, “se há credencial válida e não há bloqueio, o acesso é permitido” pode ser formalizada como (V∧¬B)→P. Saber apenas V não basta quando a ausência de bloqueio é uma condição adicional. Também é diferente dizer “o acesso somente se houver credencial”: nesse caso P→V. Se o enunciado afirma uma regra com exceção, não descarte o antecedente automaticamente; reescreva com as condições. Uma hipótese excepcional pode impedir que se aplique uma regra, mas não demonstra a falsidade do consequente por si só. Examine os conectivos e a direção de cada seta antes de encadear conclusões.",
    "example": "Se o documento foi validado (V), ele entra na fila (F); se entra na fila, recebe protocolo (P). De V, deduz-se F e P. De P isoladamente não se prova V.",
    "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
    "summary": "A→B e B→C implicam A→C. Falhar uma condição do antecedente impede uma dedução, mas não prova o contrário.",
    "reviewQuestion": "Se R→S, S→T e R é verdadeiro, o que se conclui? E se souber apenas T?",
    "reviewAnswer": "De R obtemos S e T. De T, isoladamente, não concluímos S nem R, pois a implicação inversa não foi dada."
  },
  "RAC-13-003": {
    "objective": "Identificar hipóteses incompatíveis, enumerar casos e não deduzir unicidade sem prova.",
    "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
    "explanation": "Ao trabalhar com alternativas, represente cada hipótese por suas exigências concretas. A hipótese H1 pode exigir p∧q e H2 exigir ¬p∧r; não podem valer ao mesmo tempo, pois p e ¬p se opõem. Isso, contudo, não garante que exatamente uma delas seja verdadeira: ambas podem ser falsas se uma terceira condição impedir cada uma. Um enunciado que diz “exatamente uma é verdadeira” adiciona uma restrição independente, e ela deve ser usada. Para problemas pequenos, faça uma tabela com combinações possíveis e elimine as que violam pistas. Em lógica proposicional, use valores V e F para proposições atômicas e determine cada fórmula composta. Para encontrar uma solução única, é preciso demonstrar que todas as demais atribuições falham; encontrar uma atribuição consistente só prova possibilidade. Cuidado com “pelo menos uma” (uma ou mais) e “exatamente uma” (uma e não a outra).",
    "example": "Considere H1: A∧B; H2: ¬A∧C. Se A=V, B=F e C=V, ambas as hipóteses são falsas. Portanto incompatibilidade não significa que uma delas necessariamente ocorra.",
    "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
    "summary": "p e ¬p não podem ocorrer juntos; hipóteses mutuamente excludentes podem, ainda assim, ser todas falsas.",
    "reviewQuestion": "Duas hipóteses incompatíveis bastam para afirmar que uma delas é verdadeira?",
    "reviewAnswer": "Não. Incompatibilidade impede simultaneidade, mas para garantir que uma ocorra é necessária condição de exaustividade."
  },
  "RAC-13-004": {
    "objective": "Aplicar prova por contradição e eliminação lógica sem confundir impossibilidade com mera improbabilidade.",
    "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
    "explanation": "A prova por contradição começa supondo provisoriamente a negação do que se deseja demonstrar. Se a suposição, combinada com premissas aceitas, leva a q∧¬q, a suposição deve ser falsa. Em exercícios, a técnica também serve para eliminar alternativas: se uma opção exige A e não A ao mesmo tempo, ela é inconsistente. Não confunda contradição formal com informação surpreendente ou pouco provável; só existe contradição quando há incompatibilidade lógica no mesmo contexto. Outro cuidado é não inventar premissas externas ao texto. Se o enunciado diz “todo X é Y” e “nenhum Y é Z”, supor que um objeto seja X e Z obriga o objeto a ser Y e não Y. Daí se deduz que nenhum X é Z. Registre cada passo para identificar onde foi usada a premissa universal e onde surgiu a impossibilidade.",
    "example": "Todo servidor do grupo A possui credencial B. Ninguém com credencial B pertence ao grupo C. Suponha que alguém esteja em A e C: então estaria em B e, ao mesmo tempo, não em B. Logo A∩C é vazio.",
    "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
    "summary": "Suponha o oposto, combine com as premissas e procure q∧¬q. A impossibilidade rejeita a suposição.",
    "reviewQuestion": "De “todo A é B” e “nenhum B é C”, podemos concluir que algum A pertence a C?",
    "reviewAnswer": "Não. A conclusão correta é que nenhum A pertence a C; qualquer A em C geraria uma contradição."
  },
  "RAC-13-005": {
    "objective": "Resolver problemas de verdadeiros e mentirosos testando todos os cenários autorizados.",
    "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
    "explanation": "Problemas de testemunhos e personagens exigem separar a pessoa que fala da proposição afirmada. Se alguém afirma “Bruno mente”, avalie se a frase é verdadeira de acordo com a hipótese do tipo de Bruno. Quando há exatamente um verdadeiro, os únicos perfis possíveis são (V,F) e (F,V). Teste cada perfil: em cada cenário, a declaração atribuída a alguém verdadeiro deve ser V, e a de alguém falso deve ser F. Uma configuração só é válida se todas as declarações forem coerentes ao mesmo tempo. Se ambas as hipóteses falharem, o problema é inconsistente com as condições dadas; se ambas funcionarem, não há determinação única. Tome cuidado com frases “ambos mentimos”: elas podem tornar um cenário impossível. Não use intuições sobre honestidade ou caráter; a questão é estritamente formal e depende apenas do valor das frases fornecidas.",
    "example": "Ana diz “Bruno mente”; Bruno diz “Nós dois dizemos a verdade”. Se Ana é verdadeira e Bruno falso, a fala de Ana é V e a de Bruno é F: cenário consistente. No cenário inverso, a fala de Ana seria falsa, o que indicaria Bruno verdadeiro, mas a fala de Bruno seria falsa porque Ana não é verdadeira; incoerente.",
    "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
    "summary": "Teste V/F e F/V quando há exatamente um verdadeiro. Verifique a veracidade efetiva de cada fala.",
    "reviewQuestion": "Duas pessoas dizem frases que permitem V/F e F/V sem contradição. É legítimo escolher um cenário?",
    "reviewAnswer": "Não. Se os dois cenários satisfazem todas as falas e regras, a informação é insuficiente para determinar o verdadeiro."
  },
  "RAC-14-001": {
    "objective": "Identificar transformações por regra explícita e distinguir rotação de troca aleatória de símbolos.",
    "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
    "explanation": "Em questões de figuras, observe separadamente forma, orientação, posição, cor e quantidade de elementos. Uma sequência de setas pode mudar apenas a orientação, girando 90° a cada passo: cima, direita, baixo, esquerda e novamente cima. Para um padrão geométrico, não conclua a regra a partir de um único par de termos quando várias regras seriam compatíveis; exija que a regra seja declarada ou dedutível sem ambiguidades do conjunto de figuras. Em representações textuais, considere a convenção fixada: o sentido horário segue cima→direita→baixo→esquerda. Uma translação desloca a figura sem girá-la; uma reflexão inverte a orientação de espelho. Em problemas com dois atributos, como forma e preenchimento, acompanhe cada atributo em uma tabela para evitar confusões.",
    "example": "As posições de uma marca em quatro cantos seguem superior esquerdo, superior direito, inferior direito e inferior esquerdo. Se a marca avança um canto por vez no sentido horário, o quinto será superior esquerdo.",
    "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
    "summary": "Rotação muda a orientação; translação muda a posição; reflexão produz imagem especular. Verifique todos os passos.",
    "reviewQuestion": "Uma seta aponta para a esquerda; após giro de 180°, para onde aponta?",
    "reviewAnswer": "Para a direita. Um giro de meia-volta inverte a direção da seta sem mudar sua forma."
  },
  "RAC-14-002": {
    "objective": "Reconhecer reflexões e rotações, determinando coordenadas com eixos especificados.",
    "concept": "Reflexão em relação ao eixo vertical troca (x,y) por (−x,y); rotação de 180° na origem troca (x,y) por (−x,−y).",
    "explanation": "Use um plano cartesiano com origem e eixos declarados. No espelhamento pelo eixo vertical, a abscissa troca de sinal enquanto a ordenada se mantém: (3,2) torna-se (−3,2). Pelo eixo horizontal, é a ordenada que troca de sinal: (3,2) torna-se (3,−2). Um giro de 180° em torno da origem muda ambos os sinais: (3,2) torna-se (−3,−2). Rotação de 90° no sentido anti-horário transforma (x,y) em (−y,x); no sentido horário, em (y,−x). Esses resultados pressupõem o sistema usual de eixos. A reflexão inverte a orientação de uma forma assimétrica; a rotação preserva sua orientação relativa no plano. Para decidir se existe eixo de simetria, teste se cada ponto da figura tem um correspondente à mesma distância do eixo.",
    "example": "O ponto P=(4,−2), espelhado no eixo vertical, vai a (−4,−2). Girado 180° em torno da origem, vai a (−4,2). São transformações diferentes.",
    "examTip": "Registre qual eixo e qual centro foram definidos: reflexões e rotações mudam conforme a referência.",
    "summary": "Espelho vertical: x muda de sinal; horizontal: y muda de sinal. Giro de 180°: ambos mudam.",
    "reviewQuestion": "Qual é a imagem de (2,−5) por reflexão no eixo horizontal?",
    "reviewAnswer": "É (2,5), pois a reflexão horizontal preserva x e inverte o sinal de y."
  },
  "RAC-14-003": {
    "objective": "Rastrear posição, direção e deslocamento em trajetórias orientadas com referência definida.",
    "concept": "Deslocamentos no plano somam vetorialmente: leste +x, oeste −x, norte +y e sul −y.",
    "explanation": "Adote uma referência fixa: leste aumenta x e norte aumenta y. Para acompanhar um percurso, comece em (0,0) e aplique cada etapa; mover 4 leste e 3 norte resulta em (4,3). A distância percorrida ao longo do trajeto pode ser 7, enquanto o deslocamento direto da origem ao destino tem módulo √(4²+3²)=5. A orientação do viajante também importa: se alguém está voltado para o norte, virar à direita aponta para o leste; se está voltado ao sul, virar à direita aponta para o oeste. Em questões de retornos, movimentos opostos se cancelam na coordenada, mesmo que adicionem distância percorrida. Para problemas em grade, diferencie “andar uma casa” de “mover uma quadra” conforme o enunciado. Esboce uma tabela de passos com posição atual e direção do olhar para evitar trocas.",
    "example": "Saindo de (0,0), caminhe 5 leste, 2 sul, 3 oeste e 6 norte. Posição final: (5−3,−2+6)=(2,4). A distância percorrida foi 16 unidades.",
    "examTip": "Calcule x e y separadamente. Perguntas de distância percorrida e deslocamento não são equivalentes.",
    "summary": "Leste/oeste alteram x; norte/sul alteram y. Posição final é a soma algébrica dos passos.",
    "reviewQuestion": "Saindo da origem, ande 2 oeste, 5 norte e 1 leste. Qual a posição final?",
    "reviewAnswer": "A posição final é (−1,5). Na horizontal: −2+1=−1; na vertical: +5."
  },
  "RAC-14-004": {
    "objective": "Localizar elementos em grades e identificar regras envolvendo índices de linhas e colunas.",
    "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
    "explanation": "Uma grade organizada em linhas e colunas permite localizar símbolos sem desenho, desde que o enunciado declare o tamanho, a numeração e a orientação. Em uma grade de três linhas e quatro colunas, com índices iniciados em 1, (2,3) fica na segunda linha e terceira coluna. Para regras numéricas, expresse o valor em função dos índices: se a(i,j)=2i+j, então a(2,3)=7. Não confunda a coordenada do elemento com seu conteúdo. Quando há deslocamentos, caminhar uma linha para baixo acrescenta 1 a i, enquanto uma coluna para a direita acrescenta 1 a j. Bordas limitam movimentos possíveis; não suponha que a grade seja circular, exceto se isso for declarado. Se a grade contém símbolos dispostos conforme uma regra de preenchimento, leia linha por linha ou coluna por coluna de acordo com a instrução para não inverter a sequência.",
    "example": "Em uma matriz 3×3 com a(i,j)=10i+j, a posição (3,2) contém 32. Da posição (1,2), um movimento uma linha abaixo e uma coluna à direita chega a (2,3).",
    "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
    "summary": "Linha primeiro, coluna depois quando indicado. O valor de uma célula é dado pela regra, não por seu endereço.",
    "reviewQuestion": "Na regra a(i,j)=3i−j, qual é o valor na linha 2 e coluna 4?",
    "reviewAnswer": "3×2−4=2. Os índices são i=2 e j=4, portanto a(2,4)=2."
  },
  "RAC-14-005": {
    "objective": "Interpretar decisões e acompanhar variáveis em fluxogramas com entradas e saídas definidas.",
    "concept": "Fluxogramas descrevem operações e decisões em ordem; cada condição determina qual ramo executar.",
    "explanation": "Para interpretar um esquema de processamento, identifique o valor de entrada, as operações e o teste de decisão. Em um losango com “x>10?”, o ramo sim é seguido apenas por x maior que 10; para x=10 a condição é falsa. Uma atribuição altera o estado da variável: se a etapa diz “x ← x+3”, substitua o valor anterior pelo novo, não some novamente em outras etapas sem instrução. Quando existem bifurcações, acompanhe somente o caminho cujas condições são satisfeitas. Um laço repete etapas enquanto determinada condição vale; para resolvê-lo, registre uma tabela por iteração e verifique se há condição de parada. Não inverta o sentido de setas ou confunda “x recebe x+1” com igualdade matemática permanente. Em um quadro de instruções, diferencie operações sequenciais e testes que apenas direcionam o fluxo.",
    "example": "Entrada x=7: se x é par, divida por 2; caso contrário, some 5. Depois multiplique por 3. Como 7 é ímpar, x passa a 12 e a saída é 36.",
    "examTip": "Anote o valor atualizado ao lado de cada bloco. Atenção a > versus ≥ e ao ramo verdadeiro/falso.",
    "summary": "Siga as setas, teste a condição com o valor atual e atualize variáveis em cada atribuição.",
    "reviewQuestion": "Entrada 8; se x≥8, faça x←x−3; senão x←2x. Qual a saída?",
    "reviewAnswer": "Como 8≥8, aplica-se o primeiro ramo: x=8−3=5. A saída é 5."
  }
});
