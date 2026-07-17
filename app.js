document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'CRM.html';
  document.querySelectorAll('.sidebar .nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });

  const searchInput = document.querySelector('#globalSearch');
  const resultsContainer = document.querySelector('#searchResults');

  const createResultItem = (item, type, page) => {
    const label = item.nome || item.cliente || item.titulo || item.tipo || 'Registro';
    const subtitle = item.status || item.origem || item.valor || item.prazo || '';
    return `<div class="search-result-item" data-page="${page}">
      <strong>${type}</strong> — ${label}
      <div class="text-muted small">${subtitle}</div>
    </div>`;
  };

  const renderResults = (html) => {
    if (!resultsContainer) return;
    resultsContainer.innerHTML = html || '<div class="search-result-item text-muted">Nenhum resultado encontrado</div>';
    resultsContainer.style.display = html ? 'block' : 'none';
  };

  const performSearch = (query) => {
    if (!searchInput || !resultsContainer) return;
    const term = String(query || '').trim();
    if (!term) {
      resultsContainer.style.display = 'none';
      return;
    }

    const clientes = DB.Clientes.search(term).slice(0, 3).map(item => createResultItem(item, 'Cliente', 'clientes.html'));
    const oportunidades = DB.Oportunidades.search(term).slice(0, 3).map(item => createResultItem(item, 'Oportunidade', 'oportunidades.html'));
    const negocios = DB.Negocios.search(term).slice(0, 3).map(item => createResultItem(item, 'Negócio', 'negocios.html'));
    const atividades = DB.Atividades.search(term).slice(0, 3).map(item => createResultItem(item, 'Atividade', 'atividades.html'));
    const html = [...clientes, ...oportunidades, ...negocios, ...atividades].join('') || '';
    renderResults(html);
  };

  if (searchInput) {
    searchInput.addEventListener('input', (event) => performSearch(event.target.value));
    searchInput.addEventListener('focus', (event) => performSearch(event.target.value));
  }

  if (resultsContainer) {
    resultsContainer.addEventListener('click', (event) => {
      const item = event.target.closest('.search-result-item');
      if (!item) return;
      const page = item.dataset.page;
      if (page) window.location.href = page;
    });
  }
});
