document.addEventListener('DOMContentLoaded', () => {
  const toggleMenu = document.querySelector('#toggleMenu');
  const sidebar = document.querySelector('.sidebar');
  const body = document.body;
  const searchResults = document.querySelector('#searchResults');
  const globalSearch = document.querySelector('#globalSearch');

  if (toggleMenu && sidebar) {
    toggleMenu.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('show');
      body.classList.toggle('sidebar-open', isOpen);
    });
  }

  document.addEventListener('click', (event) => {
    if (searchResults && globalSearch && !searchResults.contains(event.target) && event.target !== globalSearch) {
      searchResults.style.display = 'none';
    }
  });

  if (globalSearch && searchResults) {
    globalSearch.addEventListener('focus', () => {
      searchResults.style.display = 'block';
    });
  }
});
