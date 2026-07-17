# PROJETO: JS CRM - Inteligência Executiva

## 1. Princípios de Qualidade de Código (Code Quality)
- **Vanilla JS Moderno:** Todo o código lógico deve ser escrito em JavaScript puro (ES6+), modular e limpo. Evitar frameworks (React/Vue) ou JQuery.
- **Acoplamento com Objeto Global `DB`:** O agente deve obrigatoriamente consumir e alimentar o banco de dados em memória simulado no arquivo `db.js`. Toda mutação de dados (create, read, update, delete) deve usar as assinaturas deste objeto (ex: `DB.Clientes.stats()`, `DB.Clientes.search()`).
- **Nomenclatura Semântica:** Funções de conversão visual e tratamento devem seguir o padrão CamelCase pré-estabelecido (ex: `tipoIcon()`, `tipoColor()`, `statusBadge()`).

## 2. Consistência da Experiência do Usuário (UX/UI Consistency)
- **Padrão de Interface Multi-página:** Todas as sub-páginas criadas ou alteradas devem herdar a estrutura exata e idêntica de duas áreas globais da página principal (`CRM.html`):
  1. `.sidebar`: Menu lateral de navegação contendo os links com ícones para: `CRM.html`, `clientes.html`, `oportunidades.html`, `atividades.html`, `negocios.html`, `emails.html`, `relatorios.html`, e `configuracoes.html`. A classe `.active` deve ser aplicada dinamicamente ao link correspondente à página atual.
  2. `.topbar`: Barra superior contendo a caixa de busca inteligente `#globalSearch`, o container absoluto `#searchResults`, botão de menu `#toggleMenu`, botão de atalho rápido de adição, sino de notificações e avatar do usuário.
- **Visual Premium & Design Tokens:** Respeitar estritamente o uso de variáveis CSS para o controle de temas (ex: `var(--bg-card)`, `var(--border-color)`, `var(--text-muted)`). Layouts novos devem adotar sombras profundas, cantos arredondados (`rounded-3` ou `border-radius: 18px`) e efeitos de desfoque (`backdrop-filter: blur(16px)`).
- **Semântica de Badges e Status:**
  - Clientes: `badge-active` (Ativo), `badge-inactive` (Inativo), `badge-premium` (Premium).
  - Atividades: `call` (telephone/bg-soft-green), `meeting` (calendar-event/bg-soft-blue), `email` (envelope/bg-soft-purple), `followup` (arrow-repeat/bg-soft-orange).

## 3. Requisitos de Performance e Interface (Performance)
- **Renderização Assíncrona e Sem Recarregamento:** Submissões de formulários, aberturas de modais (geridos por `modals.js`) e filtros de tabelas devem interceptar eventos padrões usando `event.preventDefault()` para manipular o DOM em tempo real, garantindo transições instantâneas para o usuário.
- **Gráficos Leves:** Gráficos no painel de controle e relatórios devem ser acoplados estritamente à biblioteca `Chart.js`, otimizando a re-renderização apenas quando os dados do `DB` mudarem.

## 4. Padrões de Teste e Validação (Testing Standards)
- **Mocking de Dados:** Como a aplicação roda no cliente de forma estática, o agente deve implementar testes visuais ou validações de console (`console.log`) simulando retornos bem-sucedidos ou falhas de validação de formulários.
- **Garantia de Estado Base:** Funções de reset de formulário (`this.reset()`) e feedback visual de alertas (`.alert-success`) devem ser verificadas para assegurar que a tela retorne ao estado limpo após a captura de dados.
