/** Fases D13–D18 — um cartão de diagnóstico por subtópico RAC */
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
  ],
  "RAC-09": [
    {
      "subtopicId": "RAC-09-001",
      "front": "Como organizar uma classificação de pessoas quando são dadas comparações duas a duas?",
      "back": "Converta cada comparação em uma relação de precedência e reúna as restrições; não invente posições não determinadas."
    },
    {
      "subtopicId": "RAC-09-002",
      "front": "Qual a diferença entre estar à esquerda de alguém e estar imediatamente à esquerda?",
      "back": "Estar à esquerda apenas indica uma ordem relativa; imediatamente à esquerda exige posições consecutivas."
    },
    {
      "subtopicId": "RAC-09-003",
      "front": "Como determinar o sentido final de alguém após vários giros de 90 graus?",
      "back": "Acompanhe a orientação após cada giro e só então aplique os deslocamentos; sentido e posição são informações diferentes."
    },
    {
      "subtopicId": "RAC-09-004",
      "front": "Como converter a posição contada da frente para a posição contada de trás em uma fila?",
      "back": "Em uma fila de n pessoas, posição da frente + posição de trás = n+1, contando a mesma pessoa das duas extremidades."
    },
    {
      "subtopicId": "RAC-09-005",
      "front": "Qual é o procedimento para combinar várias restrições de posição sem adivinhar?",
      "back": "Enumere vagas, registre posições fixas, una vizinhos em blocos e descarte cada disposição que contrarie uma pista."
    }
  ],
  "RAC-10": [
    {
      "subtopicId": "RAC-10-001",
      "front": "Como usar uma grade para relacionar pessoas e atributos de forma exclusiva?",
      "back": "Marque possíveis e impossíveis nas interseções e elimine os demais atributos quando confirmar uma correspondência exclusiva."
    },
    {
      "subtopicId": "RAC-10-002",
      "front": "O que significa uma tabela de possibilidades ainda ter duas opções para a mesma pessoa?",
      "back": "Que a associação ainda não está determinada; é preciso combinar outras pistas ou testar casos compatíveis."
    },
    {
      "subtopicId": "RAC-10-003",
      "front": "Como uma pista negativa pode determinar um atributo por exclusão?",
      "back": "Risque a combinação negada e combine a exclusão com as outras linhas e colunas até restar uma única opção."
    },
    {
      "subtopicId": "RAC-10-004",
      "front": "Como extrair uma conclusão quando várias implicações formam uma cadeia?",
      "back": "Aplique transitividade: de P→Q e Q→R, deduza P→R; não inverta setas sem equivalência."
    },
    {
      "subtopicId": "RAC-10-005",
      "front": "Qual é a melhor forma de resolver associações com ordem, categorias e condições negativas juntas?",
      "back": "Separe as dimensões em tabelas, registre cada pista sem perda de informação e valide a combinação final contra todas elas."
    }
  ],
"RAC-11": [
    {
      "subtopicId": "RAC-11-001",
      "front": "Se duas pessoas têm hoje idades com diferença de 7 anos, o que acontece com essa diferença daqui a 10 anos?",
      "back": "Permanece 7 anos. Somar o mesmo intervalo às duas idades muda a soma, mas não a diferença."
    },
    {
      "subtopicId": "RAC-11-002",
      "front": "Se x e y são inteiros positivos com x+y=12 e x−y=4, quais são os seus valores?",
      "back": "x=8 e y=4. Some as equações para obter 2x=16 e então recupere y=4."
    },
    {
      "subtopicId": "RAC-11-003",
      "front": "Uma repartição de 84 em partes diretamente proporcionais a 2 e 5 gera quais duas parcelas?",
      "back": "24 e 60: 2+5=7 partes, cada parte vale 84/7=12; logo 2×12 e 5×12. A soma das cotas deve resultar em 84."
    },
    {
      "subtopicId": "RAC-11-004",
      "front": "Se um número foi aumentado em 5, multiplicado por 4 e depois reduzido em 8, que operações desfazem o processo?",
      "back": "Na ordem inversa: somar 8, dividir por 4 e subtrair 5; depois confira refazendo a sequência original."
    },
    {
      "subtopicId": "RAC-11-005",
      "front": "Um candidato satisfaz quatro regras de um problema, mas contradiz a quinta. Ele pode ser a resposta?",
      "back": "Não. Uma única condição necessária violada já elimina a alternativa, ainda que ela atenda às demais."
    }
  ],
  "RAC-12": [
    {
      "subtopicId": "RAC-12-001",
      "front": "Três entradas e quatro sobremesas, escolhendo uma de cada: contam-se 3+4 ou 3×4 cardápios?",
      "back": "São 3×4=12 combinações; as etapas são sucessivas e ambas precisam acontecer."
    },
    {
      "subtopicId": "RAC-12-002",
      "front": "Em um dado honesto, quais são os resultados favoráveis ao evento “número maior que 4”?",
      "back": "São 5 e 6: dois resultados dentre os seis equiprováveis. O valor 4 não entra porque a desigualdade é estrita."
    },
    {
      "subtopicId": "RAC-12-003",
      "front": "Ao escolher duas pessoas dentre quatro, como distinguir uma dupla sem cargos de presidente e vice?",
      "back": "Dupla sem cargos: 6 possibilidades. Presidente e vice: 12, pois trocar os cargos gera resultado diferente."
    },
    {
      "subtopicId": "RAC-12-004",
      "front": "Ao retirar duas bolas sem reposição, a composição da urna permanece igual depois da primeira retirada?",
      "back": "Não. A primeira retirada reduz o total em uma bola e também a cor retirada, alterando a probabilidade da segunda."
    },
    {
      "subtopicId": "RAC-12-005",
      "front": "Em uma turma, 23 alunos estudam A, 19 estudam B e 8 estudam ambas. Quantos estudam ao menos uma?",
      "back": "São 23+19−8=34. A interseção foi contada duas vezes e precisa ser subtraída uma vez."
    }
  ],
"RAC-13": [
    {
      "subtopicId": "RAC-13-001",
      "front": "Na regra “se o pedido foi deferido, então recebeu parecer”, o parecer é condição necessária ou suficiente para o deferimento?",
      "back": "O parecer é necessário para o deferimento. O deferimento é suficiente para concluir que houve parecer, mas parecer não garante deferimento."
    },
    {
      "subtopicId": "RAC-13-002",
      "front": "Se A implica B e B implica C, qual conclusão é autorizada quando A ocorre?",
      "back": "Conclui-se C por encadeamento: A → B, B → C e A permitem deduzir B e depois C."
    },
    {
      "subtopicId": "RAC-13-003",
      "front": "Se uma hipótese exige p verdadeiro e outra exige p falso no mesmo contexto, ambas podem valer?",
      "back": "Não. p e ¬p são incompatíveis no mesmo contexto; podemos excluir pelo menos uma das hipóteses."
    },
    {
      "subtopicId": "RAC-13-004",
      "front": "Se assumir p conduz a uma contradição com premissas verdadeiras, o que se deduz sobre p?",
      "back": "Deduz-se ¬p. A suposição p é rejeitada porque, com as premissas, gera um caso logicamente impossível."
    },
    {
      "subtopicId": "RAC-13-005",
      "front": "Se exatamente uma entre duas pessoas diz a verdade, por que não basta escolher o relato que parece plausível?",
      "back": "Porque a plausibilidade não garante consistência: é preciso testar as duas atribuições possíveis e checar as falas."
    }
  ],
  "RAC-14": [
    {
      "subtopicId": "RAC-14-001",
      "front": "Na sequência de setas ↑, →, ↓, ←, qual símbolo vem a seguir se cada seta gira 90° no sentido horário?",
      "back": "↑. Depois de ←, mais 90° no sentido horário retorna à seta voltada para cima."
    },
    {
      "subtopicId": "RAC-14-002",
      "front": "Uma figura com eixo de simetria vertical tem seu lado esquerdo refletido: o que ocorre à distância ao eixo?",
      "back": "A distância ao eixo é preservada; um ponto a 2 unidades à esquerda aparece a 2 unidades à direita."
    },
    {
      "subtopicId": "RAC-14-003",
      "front": "Ao caminhar 3 quadras ao norte e 4 a leste, qual é o deslocamento direto desde a origem?",
      "back": "A distância em linha reta é 5 quadras pelo teorema de Pitágoras; o percurso feito totaliza 7 quadras."
    },
    {
      "subtopicId": "RAC-14-004",
      "front": "Em uma matriz de 3 linhas e 4 colunas, a posição (2,3) indica qual célula se usamos (linha,coluna)?",
      "back": "Indica a segunda linha e a terceira coluna. A ordem do par precisa ser definida antes de localizar o elemento."
    },
    {
      "subtopicId": "RAC-14-005",
      "front": "Em um fluxograma, um losango pergunta “valor > 10?”. Para valor igual a 10, qual ramo deve ser seguido?",
      "back": "Segue-se o ramo “não”, pois 10 não é maior que 10. A igualdade não satisfaz uma comparação estrita."
    }
  ]
});
