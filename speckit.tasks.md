# BACKLOG DE TAREFAS: JS CRM

## 🟢 Fase 1: Fundação do Sistema (A Base Compartilhada)
- [ ] **Tarefa 1.1:** Estruturar o arquivo `db.js`. Criar as coleções em memória para `Clientes`, `Oportunidades`, `Negocios` e `Atividades`. Implementar os métodos stub `.getAll()`, `.search(q)` e `.stats()` preenchidos com dados fictícios (mock data) realistas em português para testes imediatos.
- [ ] **Tarefa 1.2:** Unificar o `estilos.css`. Isolar e documentar as variáveis de design tokens (`--bg-card`, `--border-color`, `--text-muted`, etc.) para garantir o suporte nativo a temas e o efeito de desfoque (`backdrop-filter`).
- [ ] **Tarefa 1.3:** Validar scripts globais auxiliares (`tema.js`, `menu.js`, `modals.js`). Garantir que o comportamento do clique fora do `#searchResults` e o colapso da `.sidebar` funcionem via delegação de eventos.

## 🔵 Fase 2: Telas Estruturais (Os Dados do Negócio)
- [ ] **Tarefa 2.1:** Construir a página `clientes.html`. Replicar a `.sidebar` e `.topbar` idênticas ao `CRM.html` (marcando o link Clientes como `.active`). Adicionar uma tabela Bootstrap responsiva (`.table-hover`) com paginação simulada e badges de status (`badge-active`, `badge-premium`). Incluir modal de cadastro que alimenta o `DB.Clientes`.
- [ ] **Tarefa 2.2:** Construir a página `oportunidades.html`. Criar a visualização de triagem de leads, exibindo as origens do contato (ex: WhatsApp, Site, Indicação). Integrar um formulário rápido para qualificação que permita promover uma oportunidade a "Negócio".

## 🟡 Fase 3: Telas Dinâmicas (A Operação Comercial)
- [ ] **Tarefa 3.1:** Construir a página `negocios.html`. Implementar a interface visual de pipeline estilo Kanban utilizando o sistema de Grid do Bootstrap 5. Desenvolver a lógica em JavaScript puro usando a API nativa de Drag and Drop do HTML5 para arrastar os cards de vendas entre as colunas, atualizando o status do negócio em tempo real.
- [ ] **Tarefa 3.2:** Construir a página `atividades.html`. Criar a listagem detalhada de tarefas dividida por abas (Tabs do Bootstrap) ou cards categorizados por tipo (`call`, `meeting`, `email`, `followup`), respeitando estritamente o mapeamento de ícones e cores estipulado.

## 🟣 Fase 4: Comunicação, Análise e Fechamento
- [ ] **Tarefa 4.1:** Construir a página `emails.html`. Criar um layout simulado de caixa de entrada/envio. Adicionar um seletor de templates de e-mail (ex: "Apresentação Comercial", "Aviso de Cobrança") que preenche automaticamente o corpo do texto baseado no cliente selecionado.
- [ ] **Tarefa 4.2:** Construir a página `relatorios.html`. Inicializar múltiplos blocos de `Chart.js` para exibir gráficos detalhados de performance: histórico de faturamento mensal, taxa de conversão de funil (ganhos vs perdidos) e motivos de perda.
- [ ] **Tarefa 4.3:** Construir a página `configuracoes.html`. Criar formulários de edição de perfil de usuário, campos para customizar o nome das etapas do funil de vendas e alternadores estéticos adicionais do painel.

## 🔴 Fase 5: Revisão Geral e QA Visual
- [ ] **Tarefa 5.1:** Homologar a busca global (`#globalSearch`). Navegar por todas as 8 páginas criadas e testar se a barra de busca localiza registros de todas as categorias do `DB` e se os links de redirecionamento funcionam perfeitamente de forma relativa.
- [ ] **Tarefa 5.2:** Auditar a consistência visual do Bootstrap. Garantir que nenhum elemento possua cores injetadas manualmente no código que quebrem o modo escuro/claro gerido pelas variáveis CSS.
