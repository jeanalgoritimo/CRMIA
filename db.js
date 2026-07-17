const DB = (() => {
  const toLower = value => String(value || '').toLowerCase();
  const getNextId = (collection) => Math.max(0, ...collection.map(item => item.id || 0)) + 1;

  const createStore = (items, searchFields = []) => ({
    data: [...items],
    getAll() {
      return [...this.data];
    },
    search(query) {
      const term = toLower(query).trim();
      if (!term) return this.getAll();
      return this.data.filter(item =>
        searchFields.some(field => toLower(item[field]).includes(term))
      );
    },
    stats() {
      const total = this.data.length;
      const byStatus = this.data.reduce((acc, item) => {
        const status = item.status || 'unknown';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {});
      const revenue = this.data.reduce((sum, item) => sum + Number(item.valor || 0), 0);
      return { total, byStatus, revenue };
    },
    save(record) {
      if (!record || typeof record !== 'object') return null;
      const item = { ...record };
      if (!item.id) {
        item.id = getNextId(this.data);
        this.data.push(item);
      } else {
        const index = this.data.findIndex(entry => entry.id === item.id);
        if (index >= 0) this.data[index] = item;
        else this.data.push(item);
      }
      return item;
    },
    delete(id) {
      const index = this.data.findIndex(item => item.id === id);
      if (index >= 0) this.data.splice(index, 1);
      return index >= 0;
    }
  });

  return {
    Clientes: createStore([
      { id: 1, nome: 'Gabriela Martins', email: 'gabriela@empresa.com', telefone: '(11) 99876-5432', status: 'active', segmento: 'Saúde', fonte: 'Indicação' },
      { id: 2, nome: 'Lucas Pereira', email: 'lucas@corp.com', telefone: '(21) 98765-4321', status: 'premium', segmento: 'Educação', fonte: 'WhatsApp' },
      { id: 3, nome: 'Mariana Silva', email: 'mariana@startup.com', telefone: '(31) 91234-5678', status: 'inactive', segmento: 'Finanças', fonte: 'Site' }
    ], ['nome', 'email', 'telefone', 'segmento', 'fonte']),
    Oportunidades: createStore([
      { id: 1, cliente: 'Gabriela Martins', tipo: 'Demo', origem: 'WhatsApp', valor: 4500, status: 'Qualificando', prioridade: 'Alta', criadoEm: '2026-07-10' },
      { id: 2, cliente: 'Lucas Pereira', tipo: 'Proposta', origem: 'Indicação', valor: 2350, status: 'Aguardando', prioridade: 'Média', criadoEm: '2026-07-12' },
      { id: 3, cliente: 'Mariana Silva', tipo: 'Discovery', origem: 'Site', valor: 980, status: 'Contato Inicial', prioridade: 'Baixa', criadoEm: '2026-07-15' }
    ], ['cliente', 'tipo', 'origem', 'status']),
    Negocios: createStore([
      { id: 1, cliente: 'Gabriela Martins', etapa: 'Prospecção', valor: 8200, status: 'open', eficiencia: '60%', previsao: '2026-08-12' },
      { id: 2, cliente: 'Lucas Pereira', etapa: 'Negociação', valor: 15400, status: 'open', eficiencia: '72%', previsao: '2026-08-22' },
      { id: 3, cliente: 'Mariana Silva', etapa: 'Proposta', valor: 6200, status: 'open', eficiencia: '48%', previsao: '2026-08-05' }
    ], ['cliente', 'etapa', 'status']),
    Atividades: createStore([
      { id: 1, tipo: 'call', titulo: 'Follow-up com Gabriela', cliente: 'Gabriela Martins', horario: '10:00', prazo: 'Hoje', status: 'Pendente' },
      { id: 2, tipo: 'meeting', titulo: 'Reunião de proposta com Lucas', cliente: 'Lucas Pereira', horario: '14:30', prazo: 'Hoje', status: 'Agendada' },
      { id: 3, tipo: 'email', titulo: 'Enviar contrato para Mariana', cliente: 'Mariana Silva', horario: '11:15', prazo: 'Amanhã', status: 'Pendente' },
      { id: 4, tipo: 'followup', titulo: 'Acompanhar retorno de proposta', cliente: 'Lucas Pereira', horario: '16:00', prazo: 'Amanhã', status: 'Pendente' }
    ], ['tipo', 'titulo', 'cliente', 'status'])
  };
})();
