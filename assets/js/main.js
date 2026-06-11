(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const header = $('[data-header]');
  const progress = $('[data-progress]');
  const menuToggle = $('[data-menu-toggle]');
  const siteMenu = $('[data-site-menu]');
  const modal = $('[data-modal]');

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 20 || header.classList.contains('force-dark'));
  };

  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.max(0, Math.min(100, value))}%`;
  };

  window.addEventListener('scroll', () => {
    updateHeader();
    updateProgress();
  }, { passive: true });
  updateHeader();
  updateProgress();

  const openMenu = () => {
    if (!siteMenu || !menuToggle) return;
    siteMenu.classList.add('is-open');
    siteMenu.setAttribute('aria-hidden', 'false');
    menuToggle.classList.add('is-active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    if (!siteMenu || !menuToggle) return;
    siteMenu.classList.remove('is-open');
    siteMenu.setAttribute('aria-hidden', 'true');
    menuToggle.classList.remove('is-active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  menuToggle?.addEventListener('click', () => {
    siteMenu?.classList.contains('is-open') ? closeMenu() : openMenu();
  });

  $$('[data-menu-close]').forEach((item) => {
    item.addEventListener('click', () => closeMenu());
  });

  $$('[data-site-menu] a').forEach((link) => {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    const href = link.getAttribute('href')?.split('#')[0];
    if (href === current) link.classList.add('is-current');
    link.addEventListener('click', () => closeMenu());
  });

  const openModal = () => {
    if (!modal) return;
    closeMenu();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  $$('[data-modal-open]').forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    openModal();
  }));
  $$('[data-modal-close]').forEach((button) => button.addEventListener('click', closeModal));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeMenu();
    closeModal();
  });

  $$('.faq-q').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      item?.classList.toggle('is-open');
    });
  });

  $$('input[type="file"]').forEach((input) => {
    input.addEventListener('change', () => {
      const label = input.closest('label')?.querySelector('[data-file-label]');
      if (!label) return;
      label.textContent = input.files?.[0]?.name || 'Прикрепить проект или фото';
    });
  });

  $$('.js-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"], .btn');
      const oldText = button?.textContent;
      if (button) {
        button.textContent = 'Заявка отправлена';
        button.disabled = true;
      }
      setTimeout(() => {
        if (button) {
          button.textContent = oldText || 'Отправить';
          button.disabled = false;
        }
        closeModal();
      }, 1800);
    });
  });

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 8, 6) * 45}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
