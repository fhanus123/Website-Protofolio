const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function getSavedTheme() {
  try {
    return localStorage.getItem('portfolio-theme');
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  const iconName = theme === 'dark' ? 'light_mode' : 'dark_mode';
  themeToggle.innerHTML = `<span class="material-symbols-rounded" aria-hidden="true">${iconName}</span>`;
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(getSavedTheme() || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  const toggleRect = themeToggle.getBoundingClientRect();
  const originX = toggleRect.left + toggleRect.width / 2;
  const originY = toggleRect.top + toggleRect.height / 2;
  const radius = Math.hypot(
    Math.max(originX, window.innerWidth - originX),
    Math.max(originY, window.innerHeight - originY)
  );

  root.style.setProperty('--theme-x', `${originX}px`);
  root.style.setProperty('--theme-y', `${originY}px`);
  root.style.setProperty('--theme-radius', `${radius}px`);

  const changeTheme = () => {
    applyTheme(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      /* abaikan kalau penyimpanan diblokir */
    }
  };

  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(changeTheme);
  } else {
    changeTheme();
  }
});


const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

function setMenu(open) {
  navMenu.classList.toggle('show-menu', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
  setMenu(!navMenu.classList.contains('show-menu'));
});

// Tutup menu otomatis saat link diklik
navLinks.forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

const sections = document.querySelectorAll('main section[id]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

const revealTargets = document.querySelectorAll(
  '.card, .code-card, .hero-content'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));