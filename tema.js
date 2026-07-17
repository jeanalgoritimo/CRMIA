document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeSwitch = document.querySelector('#themeSwitch');
  const activeTheme = localStorage.getItem('crmTheme') || 'dark';

  const themeMap = {
    dark: {
      '--bg-base': '#111827',
      '--bg-surface': 'rgba(15, 23, 42, 0.88)',
      '--bg-card': 'rgba(30, 41, 59, 0.92)',
      '--text-primary': '#f8fafc',
      '--text-secondary': '#cbd5e1',
      '--text-muted': '#94a3b8',
      '--border-color': 'rgba(148, 163, 184, 0.18)'
    },
    light: {
      '--bg-base': '#f8fafc',
      '--bg-surface': 'rgba(255, 255, 255, 0.92)',
      '--bg-card': 'rgba(255, 255, 255, 0.82)',
      '--text-primary': '#0f172a',
      '--text-secondary': '#334155',
      '--text-muted': '#64748b',
      '--border-color': 'rgba(148, 163, 184, 0.28)'
    }
  };

  const applyTheme = (mode) => {
    const values = themeMap[mode] || themeMap.dark;
    Object.entries(values).forEach(([key, value]) => root.style.setProperty(key, value));
    if (mode === 'light') document.body.classList.add('light-mode');
    else document.body.classList.remove('light-mode');
    if (themeSwitch) themeSwitch.checked = mode === 'light';
    localStorage.setItem('crmTheme', mode);
  };

  applyTheme(activeTheme);

  if (themeSwitch) {
    themeSwitch.addEventListener('change', (event) => {
      applyTheme(event.target.checked ? 'light' : 'dark');
    });
  }
});
