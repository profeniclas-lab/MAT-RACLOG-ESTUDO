# Fase B — Relatório técnico de isolamento

- **Repositório destino:** `profeniclas-lab/MAT-RACLOG-ESTUDO`.
- **Branch auditada:** `nova-arquitetura`.
- **Commit de base:** `2b5f963be5fc71a9e6b5f91a78e599a3c29dcac8`.
- **Repositório PT-ESTUDO:** somente referência. Nenhuma modificação ou commit realizados.
- **Estratégia:** ZIP incremental contendo arquivos completos novos/modificados, preservando arquivos não mencionados.

## Contratos e isolamento

| Item | Valor final |
|---|---|
| `APP_ID` | `mat-raclog-estudo` |
| `STORAGE_KEY` | `matRaclogEstudo.v1.state` |
| `THEME_KEY` | `matRaclogEstudo.ui.theme` |
| `BACKUP_FORMAT` | `mat-raclog-estudo-progress-backup` |
| `RECOVERY_KEY` | `matRaclogEstudo.v1.state.preRestoreRecovery` |
| Drive folder | `MAT-RACLOG-ESTUDO` |
| Drive file | `MAT-RACLOG-ESTUDO-progresso.json` |
| OAuth | Reutiliza o Client ID público do PT-ESTUDO (conforme pedido do usuário) |

- Os módulos e subtópicos graváveis precisam usar `MAT` ou `RAC`.
- O histórico de questões só aceita IDs que constam do catálogo ativo MAT/RAC. Isso inclui a validação de IDs como `Q-REAL-...`, que não identificam a matéria apenas pelo prefixo.
- O validador não rejeita uma nota livre por mencionar códigos antigos, mas rejeita referências estruturadas de outras disciplinas.
- O `schemaVersion` continua `3` para preservar a estrutura de estado existente. A identidade é validada separadamente.
- A exportação/restauração aceita somente envelopes com o formato, a chave, o esquema e o `appId` corretos.
- O Google Drive usa o arquivo e pasta do MAT-RACLOG e valida o envelope antes de substituir dados remotos existentes.
- Nenhuma migração automática de progresso antigo é executada.

## Transição curricular

O catálogo da cópia original é de Português e Redação Oficial. Até que a **Fase C** substitua o catálogo completo por `MAT`/`RAC`, o aplicativo mantém interface e motor, mas mostra um bloqueio de atividades pedagógicas e deixa disponíveis as páginas Configurações/Sobre. Essa trava evita armazenar respostas de Português com a identidade MAT-RACLOG. Arquivos pedagógicos herdados não são excluídos na Fase B.

## Validação

- Testes isolados da Fase B: **11 aprovados de 11**.
- Teste de inicialização headless: abre o aviso transitório e somente consulta a chave do MAT-RACLOG.
- Teste de restauração: gera cópia de recuperação exclusiva, sem escrita em chaves simuladas de outros aplicativos.
- Teste da configuração OAuth: mesmo Client ID, novos nomes da pasta e arquivo.
- Inspeção estática das importações: **199 arquivos JS, 352 vínculos relativos, nenhum caminho ausente** na cópia examinada.
- Integridade visual: arquivos CSS preservados, nenhuma alteração da paleta/estrutura de navegação realizada.
- Homologação em navegador real / login Google / sincronização entre aparelhos: **pendente de teste manual**.
- Suíte herdada de Português: não utilizada para aprovar esta fase. Um teste de banco de questões falhou tanto na cópia original como na cópia de trabalho; portanto, é preexistente e não foi introduzido por esta mudança.

## Critério de passagem à Fase C

Substituir o catálogo completo, incluindo os módulos ainda pendentes e seus subtópicos/pré-requisitos, por identificadores `MAT`/`RAC`; só então a trava curricular se desligará. A Fase C deverá preservar os mesmos contratos de dados, sem renomear a chave ou redefinir o esquema desnecessariamente.
