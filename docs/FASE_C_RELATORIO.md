# MAT-RACLOG-ESTUDO — Relatório da Fase C

## Escopo

- Referência inicial: branch `nova-arquitetura`, commit auditado `c716150dccb8492263410bad89c89f23c6bd980b` (Fase B incorporada).
- Catálogo planejado: **38 módulos** — **24 Matemática** e **14 Raciocínio Lógico**.
- Subtópicos planejados: **190**.
- Módulos publicados: **0**. Todos `em_preparacao`, até Fase D.
- Camada ativa não importa Português nem Redação Oficial.
- Código legado continua no repositório por preservação; não está referenciado pelos agregadores ativos.
- Identidades de progresso, OAuth, formato e diretórios de backup permanecem inalteradas em relação à Fase B.

## Decisões de segurança

1. `CURRICULUM_READY` libera somente a interface da matriz curricular quando o catálogo MAT/RAC é válido.
2. `isPublishedModuleReady` impede a liberação de módulo sem diagnóstico, aulas e questões consistentes.
3. Até o conteúdo ser produzido, `MODULES=[]` e `PENDING_MODULES` contém os 38 módulos planejados.
4. Revisão, desempenho, simulado, Banco e Jornada não recebem questões fictícias nem relatórios artificiais.
5. Os arquivos `js/data/portugues/*` e `content/*` permanecem inalterados; não são importados pelo motor efetivo.

## Limites

- Esta fase **não cria** aulas, diagnósticos, questões autorais ou reais.
- Alguns testes históricos da disciplina Português continuam no repositório para fins de arquivo e não devem ser usados como suíte de homologação MAT/RAC.
- A suíte específica será `node --test tests/mat-fase-b-isolamento.test.mjs tests/mat-fase-c-catalogo.test.mjs`.
- Testes reais do Google Drive e testes visuais em navegadores exigem homologação após publicação.

## Validação executada nesta entrega

- `node --test tests/mat-fase-b-isolamento.test.mjs tests/mat-fase-c-catalogo.test.mjs`: **24 testes aprovados**, 0 falhas.
- `node --check`: **23 arquivos JavaScript e módulos de teste**, sem erros de sintaxe.
- Checagem estática do grafo de importações ativo: nenhum arquivo de `js/data/portugues/` alcançado.
- Renderização das funções de Dashboard, Módulos, Banco, Simulados, Flashcards e Estatísticas em ambiente de teste: aprovada.
- **Teste gráfico por navegador real: não concluído**; a navegação automatizada foi bloqueada por restrição de rede deste ambiente. Homologar no GitHub Pages após instalar.
- **OAuth Google Drive: não testado com conta real**; identidade e configuração da Fase B não foram alteradas.
