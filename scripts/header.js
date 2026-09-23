// scripts/header.js - Header navigation, live search, and Stadium trigger
(function() {
  const dropdown = document.getElementById('classic-dropdown');
  if (dropdown) {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const list = dropdown.querySelector('.dropdown-list');
    const items = Array.from(list.querySelectorAll('li'));

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    items.forEach(it => {
      it.addEventListener('click', () => {
        const href = it.getAttribute('data-href');
        if (href) {
          document.body.classList.add('page-exit');
          requestAnimationFrame(() => document.body.classList.add('page-exit-active'));
          setTimeout(() => { window.location.href = href; }, 240);
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) dropdown.classList.remove('open');
    });
  }

  // Live Page Search Filter
  const searchInput = document.getElementById('headerSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll('.pokemon-card');
      cards.forEach(card => {
        const name = card.getAttribute('data-name') || '';
        if (name.includes(q)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Stadium Arena Button
  const btnArena = document.getElementById('btnLaunchArena');
  if (btnArena) {
    btnArena.addEventListener('click', () => {
      if (window.startStadiumBattle) window.startStadiumBattle();
    });
  }

  // Page Entry Animation
  document.body.classList.add('page-enter');
  requestAnimationFrame(() => {
    document.body.classList.add('page-enter-active');
    setTimeout(() => {
      document.body.classList.remove('page-enter');
      document.body.classList.remove('page-enter-active');
    }, 240);
  });
})();
