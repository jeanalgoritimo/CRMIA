# ESPECIFICAÇÃO FUNCIONAL: ECOSSISTEMA JS CRM

## 1. O Propósito (O "Porquê")
O objetivo deste sistema é eliminar o caos na gestão de vendas de pequenas e médias empresas, centralizando toda a jornada do cliente em um único local. O sistema resolve o problema de perda de prazos de acompanhamento (follow-up), falta de clareza no faturamento futuro e descentralização de contatos através de uma interface estritamente visual, fluida e intuitiva para o usuário final.

## 2. Escopo dos Módulos Core (O "O Quê")
A aplicação deve operar de forma integrada através de 8 visões principais, onde as ações realizadas em um módulo refletem imediatamente nos dados dos outros:

- **CRM.html (Dashboard Executivo):** Centraliza a saúde do negócio em tempo real. Exibe cartões de métricas rápidas de receita, volume de clientes e oportunidades em aberto. Inclui gráficos analíticos de distribuição de vendas e listas condensadas das próximas prioridades do dia e dos clientes que acabaram de entrar no sistema.
- **clientes.html (Gestão de Contatos):** Repositório central de inteligência dos clientes. Deve permitir a listagem, busca e filtragem rápida por perfil (Ativo, Inativo ou Premium). Funciona como a base de dados de onde todos os outros módulos extraem os nomes e informações de contato.
- **oportunidades.html (Funil de Qualificação):** Tela focada em triagem e descoberta de interesse. É onde os novos contatos (leads) são avaliados e preparados antes de virarem uma proposta financeira concreta.
- **atividades.html (Central de Compromissos):** O motor de produtividade do usuário. Organiza e lista tarefas divididas em 4 categorias críticas: ligações (calls), reuniões (meetings), e-mails (emails) e acompanhamentos (follow-ups), com indicação clara de horários e prazos.
- **negocios.html (Funil de Vendas Kanban):** A representação visual do dinheiro em caixa. Uma estrutura em colunas baseada em arrastar e soltar (Drag and Drop) que move propostas comerciais entre as etapas de Prospecção, Proposta, Negociação, Ganho ou Perdido, atualizando os valores financeiros instantaneamente.
- **emails.html (Histórico de Comunicação):** Uma caixa de ferramentas para centralizar e simular o envio de mensagens, permitindo o uso de templates pré-configurados para acelerar o contato com o cliente.
- **relatorios.html (Painel Analítico):** Focado em previsibilidade. Transforma os dados brutos de negócios fechados e perdidos em insights visuais sobre taxas de conversão da equipe e projeções de faturamento.
- **configuracoes.html (Central de Controle):** Onde o usuário customiza os parâmetros da conta, ajusta as etapas do seu funil de vendas e edita informações do seu perfil profissional.

## 3. Regras de Relacionamento e Fluxo de Dados
- **Interconectividade Total:** Se um novo negócio é criado em `negocios.html`, o cliente associado deve existir ou ser criado em `clientes.html`, a receita do período deve subir em `CRM.html`, e o gráfico de conversão deve se reajustar em `relatorios.html`.
- **Ação sem Atrito:** A criação de registros deve priorizar o uso de janelas modais flutuantes sobre a própria tela atual para evitar que o usuário perca o foco do seu fluxo de trabalho.
