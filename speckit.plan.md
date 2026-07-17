# PLANO DE IMPLEMENTAÇÃO TÉCNICA: JS CRM

## 1. Pilha de Tecnologias (Tech Stack)
- **Estrutura:** HTML5 semântico multi-página.
- **Estilização e Layout:** Bootstrap 5.3.3 (via CDN) + Bootstrap Icons 1.11.3 + `estilos.css` customizado para o design premium (blur, gradientes, variáveis de tema).
- **Lógica e Dinâmica:** Vanilla JavaScript moderno (ES6+) estruturado em múltiplos scripts complementares, sem empacotadores (No-Vite, No-Webpack).
- **Gráficos e Dashboards:** Chart.js (via CDN) inicializado diretamente nos contextos de canvas do HTML.

## 2. Arquitetura de Dados (State Management)
- **O Motor Central (`db.js`):** Um script centralizado que expõe um objeto global chamado `DB`. Este objeto gerencia coleções em memória para as seguintes entidades:
  - `DB.Clientes`
  - `DB.Oportunidades`
  - `DB.Negocios`
  - `DB.Atividades`
- **Padrão de API Local:** Cada coleção dentro de `DB` deve expor métodos síncronos padronizados de manipulação:
  - `.getAll()`: Retorna o array completo de registros.
  - `.search(query)`: Filtra registros por correspondência de strings (case-insensitive).
  - `.stats()`: Agrega e calcula totais, contagens por status e soma de receitas para consumo nos dashboards.
  - `.save(objeto)` / `.delete(id)`: Altera os dados no escopo de memória do cliente.

## 3. Divisão de Responsabilidades dos Scripts
Para evitar duplicidade e manter o código modular, o projeto é particionado em scripts de escopo único:
- `tema.js` / `tema-panel.js`: Gerenciam a injeção de variáveis CSS e alternância entre modos de cor (Dark/Light).
- `menu.js`: Controla o estado de abertura e recolhimento (collapse) da `.sidebar` através do botão `#toggleMenu`.
- `modals.js`: Concentra os disparos e interações dos modais Bootstrap de criação de registros de forma global.
- **Scripts de Página (Inline ou escopo local):** Cada arquivo HTML possui seu próprio bloco de script ao final para escutar os inputs da tela, acionar o objeto `DB` correspondente e atualizar os elementos específicos do DOM daquela página.

## 4. Padrões de Interface e Reutilização
- **Componentes Espelhados:** A estrutura do cabeçalho da `.sidebar` (com o link da logo `CRM.png`) e os elementos da `.topbar` (caixa de pesquisa inteligente e avatar) devem ser tratados como templates fixos que se repetem de maneira idêntica em todas as 8 páginas do sistema.
- **Intercepção de Eventos:** Toda manipulação de formulário deve utilizar `event.preventDefault()` para capturar os dados via JS, enviar ao objeto `DB`, invocar o reset do formulário e fechar o modal visualmente sem que ocorra o recarregamento total do navegador.
