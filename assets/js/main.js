(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const header = $('[data-header]');
  const progress = $('[data-progress]');
  const menuToggle = $('[data-menu-toggle]');
  const mobileMenu = $('[data-mobile-menu]');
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

  menuToggle?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('is-open');
  });

  $$('[data-mobile-menu] a').forEach((link) => {
    link.addEventListener('click', () => mobileMenu?.classList.remove('is-open'));
  });

  const openModal = () => {
    if (!modal) return;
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

  $$('[data-modal-open]').forEach((button) => button.addEventListener('click', (event) => { event.preventDefault(); openModal(); }));
  $$('[data-modal-close]').forEach((button) => button.addEventListener('click', closeModal));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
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

  $$('.nav-drop > .nav__item').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (window.matchMedia('(hover: none)').matches) return;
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
