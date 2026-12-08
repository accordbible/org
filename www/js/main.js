document.addEventListener('DOMContentLoaded', () => {
  // 1. Bilingual Switcher (EN / 繁中)
  const langButtons = document.querySelectorAll('[data-set-lang]');
  const setLanguage = (lang) => {
    const normalized = lang === 'zh' ? 'zh' : 'en';
    document.body.setAttribute('data-lang', normalized);
    document.documentElement.setAttribute('lang', normalized === 'zh' ? 'zh-Hant' : 'en');
    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === normalized);
    });
    try {
      localStorage.setItem('accordbible_lang', normalized);
    } catch (_) {
      // Ignore storage restrictions
    }
  };

  let savedLang = 'en';
  try {
    const stored = localStorage.getItem('accordbible_lang');
    if (stored === 'zh' || stored === 'en') {
      savedLang = stored;
    }
  } catch (_) {
    // Ignore storage restrictions
  }
  setLanguage(savedLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-set-lang'));
    });
  });

  // 2. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Bible Resources & Datasets Filter Tabs
  const filterTabs = document.querySelectorAll('[data-filter]');
  const resourceCards = document.querySelectorAll('.resource-card[data-category]');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      resourceCards.forEach((card) => {
        const match = target === 'all' || card.getAttribute('data-category') === target;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // 4. Interactive Preface Reader Tabs
  const prefaceTabs = document.querySelectorAll('[data-preface]');
  const prefacePanels = document.querySelectorAll('.preface-panel');
  prefaceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-preface');
      prefaceTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      prefacePanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `preface-${target}`);
      });
    });
  });

  // 5. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }
});
