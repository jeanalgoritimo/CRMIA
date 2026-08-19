CRMIA — CRM Executivo







CRM executivo responsivo criado com HTML5, CSS3 e JavaScript puro. O projeto reúne clientes, oportunidades, atividades, negócios, comunicações e indicadores em uma interface única, com foco em pequenas e médias equipes comerciais.

Status: protótipo front-end para demonstração e evolução. Não possui backend, autenticação, banco de dados permanente ou integração real com serviços de inteligência artificial.

Visão geral

O CRMIA foi desenvolvido para reduzir informações espalhadas e dar uma visão simples da jornada comercial. A aplicação oferece um dashboard executivo, busca global, formulários de cadastro, funil visual, relatórios e personalização do tema.

Principais recursos

Dashboard com indicadores de clientes, oportunidades, pipeline e receita projetada;

gestão de clientes com cadastro, validação e paginação;

qualificação de oportunidades por origem, tipo, status, prioridade e valor;

agenda de atividades e acompanhamentos comerciais;

quadro de negócios organizado por etapas do funil;

busca global entre clientes, oportunidades, negócios e atividades;

modelos de e-mail com histórico de envios simulados;

relatórios gráficos de faturamento, conversão e motivos de perda;

configuração de perfil, etapas do funil e tema claro/escuro;

layout responsivo construído com Bootstrap 5.3 e Bootstrap Icons.

Módulos

Módulo

Arquivo

O que entrega

Dashboard

CRM.html

KPIs, prioridades, clientes recentes e gráfico do pipeline

Clientes

clientes.html

Listagem, cadastro, validação, status e paginação

Oportunidades

oportunidades.html

Qualificação de leads e conversão para negócio

Atividades

atividades.html

Registro de ligações, reuniões, e-mails e follow-ups

Negócios

negocios.html

Acompanhamento do pipeline comercial em formato Kanban

E-mails

emails.html

Templates e simulação local de comunicação com clientes

Relatórios

relatorios.html

Gráficos de faturamento, conversão e perdas

Configurações

configuracoes.html

Perfil, etapas personalizadas do funil e preferência de tema

Tecnologias utilizadas

Tecnologia

Finalidade

HTML5

Estrutura semântica das páginas

CSS3

Identidade visual, responsividade e temas

JavaScript

Regras da interface, cadastros, busca e indicadores

Bootstrap 5.3.3

Componentes, formulários, grid e modais

Bootstrap Icons 1.11.3

Ícones da interface

Chart.js

Gráficos do dashboard e dos relatórios

Web Storage

Preferências de tema e configurações locais

Como a aplicação funciona

flowchart TD
    U["Usuário"] --> P["Páginas HTML"]
    P --> J["Módulos JavaScript"]
    J --> D["DB em memória"]
    J --> L["localStorage"]
    D --> V["Tabelas, Kanban e indicadores"]
    L --> C["Tema e configurações"]
    V --> G["Gráficos Chart.js"]

O arquivo db.js disponibiliza coleções em memória para clientes, oportunidades, negócios e atividades. Cada coleção possui operações de consulta, busca, estatísticas, inclusão, atualização e exclusão. Os demais scripts compartilham responsabilidades:

app.js: navegação ativa, busca global e indicadores;

menu.js: comportamento do menu responsivo e da busca;

modals.js: abertura, fechamento e limpeza de formulários;

tema.js: tema claro/escuro e preferência armazenada no navegador;

estilos.css: componentes visuais e responsividade.

Executando localmente

Opção 1 — abrir diretamente

Clone o repositório:

git clone https://github.com/jeanalgoritimo/CRMIA.git

Entre na pasta:

cd CRMIA

Abra o arquivo CRM.html no navegador.

Opção 2 — servidor local recomendado

Com Python instalado, execute:

python -m http.server 5500

Depois acesse:

http://localhost:5500/CRM.html

Também é possível utilizar a extensão Live Server no Visual Studio Code.

Estrutura do projeto

CRMIA/
├── CRM.html                 # Dashboard principal
├── clientes.html            # Gestão de clientes
├── oportunidades.html       # Qualificação de oportunidades
├── atividades.html          # Agenda comercial
├── negocios.html            # Pipeline de negócios
├── emails.html              # Comunicação simulada
├── relatorios.html          # Indicadores analíticos
├── configuracoes.html       # Perfil, funil e tema
├── estilos.css              # Estilos compartilhados
├── db.js                    # Dados e operações em memória
├── app.js                   # Comportamentos globais
├── menu.js                  # Menu responsivo
├── modals.js                # Gerenciamento de modais
├── tema.js                  # Alternância de tema
├── speckit.constitution.md  # Princípios do projeto
├── speckit.specify.md       # Especificação funcional
├── speckit.plan.md          # Plano de implementação
└── speckit.tasks.md         # Tarefas de desenvolvimento

Metodologia de desenvolvimento

O repositório inclui artefatos do Spec-Kit, uma abordagem orientada por especificação. Antes da implementação, o projeto registra:

princípios e limites técnicos;

problema de negócio e requisitos funcionais;

plano de implementação;

tarefas executáveis e critérios de validação.

Essa organização facilita revisão, manutenção e evolução do protótipo para uma solução de produção.

Persistência dos dados

Na versão atual:

clientes, oportunidades, negócios e atividades permanecem apenas na memória da página;

ao atualizar ou fechar a página, alterações nesses cadastros são perdidas;

tema, perfil e configuração do funil utilizam localStorage do navegador;

o histórico de e-mails também é apenas uma simulação local da sessão.

Para inspecionar ou limpar as preferências salvas, abra as ferramentas do desenvolvedor do navegador e acesse Application → Local Storage.

Limitações atuais

Não há API ou servidor de aplicação;

não há autenticação nem controle de permissões;

não há persistência compartilhada entre dispositivos ou usuários;

os gráficos utilizam dados de demonstração ou cálculos locais;

os e-mails não são enviados de verdade;

o projeto ainda não consome um modelo de IA;

não há suíte automatizada de testes ou pipeline de CI/CD.

Próximas evoluções

Criar uma API para centralizar as regras de negócio;

integrar banco de dados persistente;

adicionar autenticação, perfis e permissões;

persistir movimentações do Kanban e histórico comercial;

integrar envio real de e-mails e notificações;

aplicar IA em resumos, priorização de leads e sugestões de follow-up;

adicionar validação, tratamento de erros e auditoria;

criar testes unitários, de integração e interface;

configurar CI/CD e ambiente de produção;

publicar uma versão demonstrativa no GitHub Pages.

Segurança e privacidade

Este projeto deve ser usado com dados fictícios enquanto permanecer somente no front-end. localStorage não é adequado para armazenar credenciais ou informações pessoais sensíveis.

Antes de disponibilizar o CRM em produção, recomenda-se:

autenticação e autorização no servidor;

validação e sanitização de todas as entradas para reduzir riscos de XSS;

criptografia em trânsito e proteção dos dados persistidos;

política de retenção, consentimento e atendimento à LGPD;

segredos e chaves de API mantidos exclusivamente no backend.

Publicação no GitHub Pages

Por ser um projeto estático, ele pode ser hospedado no GitHub Pages. Para que a página inicial seja aberta automaticamente, renomeie CRM.html para index.html e revise os links que apontam para o arquivo original. Depois, em Settings → Pages, selecione a branch main e a pasta raiz.

Autor

Desenvolvido por Jean.

GitHub: @jeanalgoritimo

Repositório: jeanalgoritimo/CRMIA
