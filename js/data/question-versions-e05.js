/** Fase E05 — revisão de ambiguidade/alternativas. Chaves apontam para o ID
 * imediatamente anterior. O arquivo de substituições E04 continua imutável. */
const v2=(previousId,changes)=>Object.freeze({
 id:previousId+'-V2',version:2,previousId,...changes,
 ...(changes.options?{options:Object.freeze(changes.options)}:{}),
 ...(changes.optionComments?{optionComments:Object.freeze(changes.optionComments)}:{})
});
export const QUESTION_REVISIONS_E05=Object.freeze({
 'Q-MAT-19-001-04':v2('Q-MAT-19-001-04',{
  stem:'Duas retas paralelas são cortadas por uma transversal. Um ângulo interno agudo mede 58°. I. Seu alterno interno mede 58°. II. Seu adjacente linear mede 122°. III. Seu complemento mede 32°. Assinale quais afirmações são verdadeiras.'
 }),
 'Q-MAT-24-001-03':v2('Q-MAT-24-001-03',{
  stem:'Uma identificação contém duas letras distintas escolhidas entre A, B e C, seguidas de um dígito de 0 a 4. A ordem das letras importa: AB e BA produzem identificações diferentes. Quantas identificações são possíveis?',
  optionComments:[
   'Incorreta: 15 contaria apenas os três pares de letras sem distinguir AB de BA, multiplicados pelos cinco dígitos.',
   'Incorreta: 25 corresponderia a cinco opções em duas etapas, não às restrições dadas.',
   'Correta: Primeira letra: 3 opções; segunda distinta: 2; dígito de 0 a 4: 5. Total=3×2×5=30.',
   'Incorreta: 45 contaria três possibilidades para a segunda letra, permitindo repetição indevida.'
  ]
 }),
 'Q-RAC-01-004-02':v2('Q-RAC-01-004-02',{
  options:['¬(p∧q)','¬p∧q','p∧¬q','¬p∨q'],
  optionComments:[
   'Incorreta: ¬(p∧q) significa que não ocorreram ambas, o que é mais amplo.',
   'Correta: O “não” atinge somente p, e a palavra “e” une a negação de p com q: ¬p∧q.',
   'Incorreta: p∧¬q nega as inscrições, e não a publicação do edital.',
   'Incorreta: ¬p∨q também é verdadeira quando p e q são ambas verdadeiras; o enunciado exige p falsa e q verdadeira.'
  ]
 }),
 'Q-RAC-01-005-02':v2('Q-RAC-01-005-02',{
  options:['¬p∨¬q','¬p∧¬q','¬p∧q','p∨q'],
  optionComments:[
   'Incorreta: ¬p∨¬q permite que uma das situações aconteça.',
   'Correta: “Nem... nem” exige ausência das duas situações: não p E não q, isto é ¬p∧¬q.',
   'Incorreta: ¬p∧q exige ausência de recurso, mas afirma que houve impugnação.',
   'Incorreta: p∨q afirma ao menos uma ocorrência, o contrário do enunciado.'
  ]
 }),
 'Q-RAC-04-004-03':v2('Q-RAC-04-004-03',{
  options:['(p∧q)∨(¬p∧¬q)','(p∧¬q)∨(¬p∧q)','p∨q','p∧q'],
  optionComments:[
   'Incorreta: Esta expressão descreve concordância e equivale à bicondicional positiva.',
   'Correta: A negação do bicondicional exige valores diferentes: p verdadeira e q falsa ou vice-versa.',
   'Incorreta: A disjunção inclusiva também é verdadeira na linha V,V; a negação da bicondicional é falsa nessa linha.',
   'Incorreta: A conjunção é V apenas em V,V; a negação deve ser V em V,F e F,V.'
  ]
 }),
 'Q-RAC-05-002-04':v2('Q-RAC-05-002-04',{
  stem:'A regra é “O cadastro será liberado se e somente se a documentação estiver válida”. Em quais condições, exatamente, a negação lógica dessa regra é verdadeira?',
  options:[
   'O cadastro está liberado e a documentação válida.',
   'O cadastro não está liberado e a documentação inválida.',
   'Apenas uma das condições é verdadeira: liberação do cadastro ou validade da documentação.',
   'Pelo menos uma das condições é verdadeira, admitindo que ambas sejam verdadeiras.'
  ],
  explanation:'A negação da bicondicional é uma disjunção exclusiva: VF ou FV tornam a regra original falsa; VV e FF tornam a regra original verdadeira.',
  optionComments:[
   'Incorreta: No cenário VV, a bicondicional original é verdadeira; sua negação é falsa.',
   'Incorreta: No cenário FF, a bicondicional original também é verdadeira; sua negação é falsa.',
   'Correta: Exatamente um dos valores é verdadeiro, isto é, VF ou FV; nesses dois cenários a bicondicional é falsa.',
   'Incorreta: A disjunção inclusiva inclui VV, caso em que a regra original é verdadeira e sua negação é falsa.'
  ]
 }),
 'Q-RAC-09-003-04':v2('Q-RAC-09-003-04',{
  stem:'Uma pessoa começa em (0,0), com leste no sentido +x e norte no sentido +y, olhando para sul. Vira 90° à esquerda e anda 2 m; vira 90° à direita e anda 1 m. Avalie: I. Termina voltada para sul. II. Termina em (2,−1). III. Percorreu √5 metros. Quais são verdadeiras?'
 }),
 'Q-RAC-13-002-02':v2('Q-RAC-13-002-02',{
  options:['conferida','não encaminhada','não conferida','pendente'],
  optionComments:[
   'Correta: Conferida→Encaminhada e Encaminhada→Protocolada implicam Conferida→Protocolada.',
   'Incorreta: Não ser encaminhada não obriga receber protocolo; a regra dada não é uma bicondicional.',
   'Incorreta: Uma tarefa não conferida pode ou não receber protocolo; a regra não decide.',
   'Incorreta: Não foi dada nenhuma relação formal entre pendência e protocolo.'
  ]
 }),
 'Q-RAC-14-003-03':v2('Q-RAC-14-003-03',{
  stem:'Uma pessoa parte da origem (0,0), com leste no sentido +x e norte no sentido +y, voltada para o norte. Vira 90° à direita, anda 2 unidades; vira 90° à esquerda, anda 3; vira 180°, anda 1. Analise: I. Termina em (2,2). II. A direção final é sul. III. Percorreu 6 unidades.'
 })
});
