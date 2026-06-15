(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const trackEvent = (event, details = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...details });
  };

  const header = $('[data-header]');
  const progress = $('[data-progress]');
  const menuToggle = $('[data-menu-toggle]');
  const siteMenu = $('[data-site-menu]');
  const modal = $('[data-modal]');
  let lastFocused = null;

  const updateBodyLock = () => {
    const locked = siteMenu?.classList.contains('is-open') || modal?.classList.contains('is-open');
    document.body.style.overflow = locked ? 'hidden' : '';
  };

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

  const focusFirst = (scope) => {
    const target = $('button:not([disabled]), a[href], input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])', scope);
    target?.focus({ preventScroll: true });
  };

  const openMenu = () => {
    if (!siteMenu || !menuToggle) return;
    lastFocused = document.activeElement;
    siteMenu.classList.add('is-open');
    siteMenu.setAttribute('aria-hidden', 'false');
    menuToggle.classList.add('is-active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    updateBodyLock();
    requestAnimationFrame(() => focusFirst(siteMenu));
  };

  const closeMenu = (restoreFocus = true) => {
    if (!siteMenu || !menuToggle) return;
    siteMenu.classList.remove('is-open');
    siteMenu.setAttribute('aria-hidden', 'true');
    menuToggle.classList.remove('is-active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    updateBodyLock();
    if (restoreFocus) lastFocused?.focus?.({ preventScroll: true });
  };

  menuToggle?.addEventListener('click', () => {
    siteMenu?.classList.contains('is-open') ? closeMenu() : openMenu();
  });
  $$('[data-menu-close]').forEach((item) => item.addEventListener('click', () => closeMenu()));
  $$('[data-site-menu] a').forEach((link) => {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    const href = link.getAttribute('href')?.split('#')[0];
    if (href === current) link.classList.add('is-current');
    link.addEventListener('click', () => closeMenu(false));
  });

  // Close the full-screen menu when the user clicks outside its desktop panel.
  // The same behavior also works on touch devices and complements the overlay button.
  siteMenu?.addEventListener('pointerdown', (event) => {
    if (!siteMenu.classList.contains('is-open')) return;
    const dialog = $('.site-menu__dialog', siteMenu);
    if (dialog?.contains(event.target) || menuToggle?.contains(event.target)) return;
    closeMenu();
  });

  const openModal = () => {
    if (!modal) return;
    lastFocused = document.activeElement;
    closeMenu(false);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    updateBodyLock();
    requestAnimationFrame(() => focusFirst(modal));
  };

  const closeModal = (restoreFocus = true) => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    updateBodyLock();
    if (restoreFocus) lastFocused?.focus?.({ preventScroll: true });
  };

  $$('[data-modal-open]').forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    openModal();
  }));
  $$('[data-modal-close]').forEach((button) => button.addEventListener('click', () => closeModal()));

  const trapFocus = (event, scope) => {
    if (event.key !== 'Tab' || !scope) return;
    const items = $$('button:not([disabled]), a[href], input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', scope)
      .filter((item) => item.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal?.classList.contains('is-open')) closeModal();
      else if (siteMenu?.classList.contains('is-open')) closeMenu();
      return;
    }
    if (modal?.classList.contains('is-open')) trapFocus(event, modal);
    else if (siteMenu?.classList.contains('is-open')) trapFocus(event, siteMenu);
  });

  $$('.faq-q').forEach((button, index) => {
    const item = button.closest('.faq-item');
    const answer = $('.faq-a', item);
    const answerId = answer?.id || `faq-answer-${index + 1}`;
    if (answer) answer.id = answerId;
    button.setAttribute('aria-controls', answerId);
    button.setAttribute('aria-expanded', item?.classList.contains('is-open') ? 'true' : 'false');
    answer?.setAttribute('aria-hidden', item?.classList.contains('is-open') ? 'false' : 'true');
    button.addEventListener('click', () => {
      const open = item?.classList.toggle('is-open') || false;
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      answer?.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  });

  $$('input[type="file"]').forEach((input) => {
    input.addEventListener('change', () => {
      const label = input.closest('label')?.querySelector('[data-file-label]');
      if (!label) return;
      const files = [...(input.files || [])];
      label.textContent = files.length ? (files.length === 1 ? files[0].name : `Выбрано файлов: ${files.length}`) : 'Прикрепить проект или фото';
    });
  });

  const formatPhone = (value) => {
    let digits = value.replace(/\D/g, '').slice(0, 11);
    if (!digits) return '';
    if (digits[0] === '8') digits = `7${digits.slice(1)}`;
    if (digits[0] !== '7') digits = `7${digits}`.slice(0, 11);
    let result = '+7';
    if (digits.length > 1) result += ` (${digits.slice(1, 4)}`;
    if (digits.length >= 4) result += ')';
    if (digits.length > 4) result += ` ${digits.slice(4, 7)}`;
    if (digits.length > 7) result += `-${digits.slice(7, 9)}`;
    if (digits.length > 9) result += `-${digits.slice(9, 11)}`;
    return result;
  };

  $$('input[type="tel"]').forEach((input) => {
    input.addEventListener('input', () => {
      input.value = formatPhone(input.value);
    });
  });

  const CALCULATOR = {
    services: {
      installation: { title: 'Монтаж кровельной системы', base: 1850, minimum: 90000, productivity: 70 },
      repair: { title: 'Ремонт кровли', base: 650, minimum: 35000, productivity: 110 },
      waterproofing: { title: 'Гидроизоляция', base: 350, minimum: 25000, productivity: 140 },
      dismantling: { title: 'Демонтаж покрытия', base: 450, minimum: 30000, productivity: 160 }
    },
    roofs: {
      flat: { title: 'Плоская кровля', factor: 1 },
      membrane: { title: 'Мембранная кровля', factor: 1.08 },
      soft: { title: 'Мягкая / наплавляемая кровля', factor: 1.12 },
      pitched: { title: 'Скатная кровля', factor: 1.28 }
    },
    packages: {
      basic: { title: 'Базовая комплектация', factor: 0.9 },
      standard: { title: 'Стандартная комплектация', factor: 1 },
      premium: { title: 'Премиальная комплектация', factor: 1.22 }
    },
    complexities: {
      simple: { title: 'Простая геометрия', factor: 0.95 },
      standard: { title: 'Стандартная сложность', factor: 1 },
      complex: { title: 'Сложный объект', factor: 1.25 }
    },
    addons: {
      dismantling: { title: 'Демонтаж старого покрытия', price: 450 },
      insulation: { title: 'Утепление кровли', price: 900 },
      vapor: { title: 'Пароизоляция', price: 220 }
    }
  };

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const roundMoney = (value) => Math.round(value / 1000) * 1000;
  const money = (value) => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(value);
  const selectedValue = (scope, name, fallback) => {
    const checked = $(`[name="${name}"]:checked`, scope);
    const select = $(`[name="${name}"]`, scope);
    return checked?.value || select?.value || fallback;
  };
  const areaFactor = (area) => area >= 3000 ? 0.88 : area >= 1000 ? 0.92 : area >= 500 ? 0.96 : 1;
  const daysText = (min, max) => `${min}–${max} ${max < 5 ? 'рабочих дня' : 'рабочих дней'}`;

  const calculate = (scope) => {
    const mode = scope.dataset.roofCalculator || 'quick';
    const areaInput = $('[data-calc-area-number]', scope);
    const area = clamp(Number(areaInput?.value) || 20, 20, 20000);
    if (areaInput && Number(areaInput.value) !== area) areaInput.value = area;

    const serviceKey = selectedValue(scope, 'calc_service', 'installation');
    const packageKey = selectedValue(scope, 'calc_package', 'standard');
    const roofKey = $('[data-calc-roof]', scope)?.value || 'flat';
    const complexityKey = $('[data-calc-complexity]', scope)?.value || 'standard';
    const service = CALCULATOR.services[serviceKey] || CALCULATOR.services.installation;
    const roof = CALCULATOR.roofs[roofKey] || CALCULATOR.roofs.flat;
    const pack = CALCULATOR.packages[packageKey] || CALCULATOR.packages.standard;
    const complexity = CALCULATOR.complexities[complexityKey] || CALCULATOR.complexities.standard;

    const addonInputs = $$('[data-calc-addon]', scope);
    addonInputs.forEach((input) => {
      if (input.value === 'dismantling') {
        input.disabled = serviceKey === 'dismantling';
        if (input.disabled) input.checked = false;
      }
    });
    const addonKeys = addonInputs.filter((input) => input.checked && !input.disabled).map((input) => input.value);
    const addonTotal = addonKeys.reduce((sum, key) => sum + (CALCULATOR.addons[key]?.price || 0) * area, 0);

    const baseTotal = service.base * area * roof.factor * pack.factor * complexity.factor * areaFactor(area);
    const estimate = Math.max(service.minimum, baseTotal + addonTotal);
    const low = roundMoney(estimate * 0.92);
    const high = roundMoney(estimate * 1.16);
    const perLow = Math.round(low / area / 10) * 10;
    const perHigh = Math.round(high / area / 10) * 10;
    const dayBase = Math.max(2, Math.ceil((area / service.productivity) * Math.max(1, complexity.factor)));
    const dayHigh = dayBase + Math.max(1, Math.ceil(dayBase * 0.35));

    const summary = [
      service.title,
      `${money(area)} м²`,
      ...(mode === 'full' ? [roof.title, complexity.title] : []),
      pack.title,
      ...addonKeys.map((key) => CALCULATOR.addons[key]?.title).filter(Boolean)
    ];
    const summaryText = `${summary.join('; ')}. Ориентир: ${money(low)}–${money(high)} ₽. Срок: ${daysText(dayBase, dayHigh)}.`;

    const result = $('.calculator-result', scope);
    result?.classList.remove('is-updating');
    void result?.offsetWidth;
    result?.classList.add('is-updating');
    setTimeout(() => result?.classList.remove('is-updating'), 300);

    $$('[data-calc-price]', scope).forEach((el) => { el.textContent = `${money(low)}–${money(high)} ₽`; });
    $$('[data-calc-per-meter]', scope).forEach((el) => { el.textContent = `${money(perLow)}–${money(perHigh)} ₽`; });
    $$('[data-calc-days]', scope).forEach((el) => { el.textContent = daysText(dayBase, dayHigh); });
    const summaryList = $('[data-calc-summary]', scope);
    if (summaryList) summaryList.innerHTML = summary.map((item) => `<li>${item}</li>`).join('');

    const formTargets = mode === 'full' ? $$('[data-calculator-lead]') : [scope.closest('form') || $('form', scope)].filter(Boolean);
    formTargets.forEach((form) => {
      const summaryField = $('[data-calc-hidden-summary]', form);
      const minField = $('[data-calc-hidden-min]', form);
      const maxField = $('[data-calc-hidden-max]', form);
      const leadSummary = $('[data-calc-lead-summary]', form);
      if (summaryField) summaryField.value = summaryText;
      if (minField) minField.value = low;
      if (maxField) maxField.value = high;
      if (leadSummary) leadSummary.textContent = `${service.title}, ${money(area)} м² — ориентир ${money(low)}–${money(high)} ₽.`;
    });

    scope.dataset.calculatorReady = 'true';
  };

  $$('[data-roof-calculator]').forEach((scope) => {
    const numberInput = $('[data-calc-area-number]', scope);
    const rangeInput = $('[data-calc-area-range]', scope);
    if (numberInput && rangeInput) {
      numberInput.addEventListener('input', () => {
        rangeInput.value = clamp(Number(numberInput.value) || 20, Number(rangeInput.min), Number(rangeInput.max));
      });
      rangeInput.addEventListener('input', () => { numberInput.value = rangeInput.value; });
    }
    const registerInteraction = () => {
      if (scope.dataset.analyticsTracked) return;
      scope.dataset.analyticsTracked = 'true';
      trackEvent('calculator_interaction', { calculator_type: scope.dataset.roofCalculator || 'quick' });
    };
    $$('input, select', scope).forEach((control) => control.addEventListener('input', () => {
      registerInteraction();
      calculate(scope);
    }));
    $$('input, select', scope).forEach((control) => control.addEventListener('change', () => {
      registerInteraction();
      calculate(scope);
    }));
    $('[data-scroll-to-lead]', scope)?.addEventListener('click', () => {
      $('#calculator-request')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => $('[data-calculator-lead] input[name="name"]')?.focus(), 500);
    });
    calculate(scope);
  });

  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const params = new URLSearchParams(window.location.search);
  const savedUtm = {};
  const storage = {
    get(key) {
      try { return window.sessionStorage.getItem(key) || ''; } catch (_) { return ''; }
    },
    set(key, value) {
      try { window.sessionStorage.setItem(key, value); } catch (_) { /* Local file preview may block storage. */ }
    }
  };
  utmKeys.forEach((key) => {
    const value = params.get(key) || storage.get(key);
    if (value) {
      storage.set(key, value);
      savedUtm[key] = value;
    }
  });

  const ensureHidden = (form, name, value) => {
    let input = $(`input[name="${name}"]`, form);
    if (!input) {
      input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      form.append(input);
    }
    input.value = value;
  };

  $$('.js-form').forEach((form) => {
    ensureHidden(form, 'page_url', window.location.href);
    ensureHidden(form, 'page_title', document.title);
    Object.entries(savedUtm).forEach(([key, value]) => ensureHidden(form, key, value));

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = $('[data-form-status]', form);
      const button = $('button[type="submit"], input[type="submit"]', form);
      const honeypot = $('input[name="website"]', form);
      if (honeypot?.value) {
        if (status) {
          status.textContent = 'Не удалось отправить заявку. Обновите страницу и попробуйте снова.';
          status.className = 'form-status is-error';
        }
        return;
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        if (status) {
          status.textContent = 'Проверьте обязательные поля и согласие на обработку данных.';
          status.className = 'form-status is-error';
        }
        return;
      }

      const oldText = button?.textContent || button?.value || 'Отправить';
      if (button) {
        if ('value' in button && button.tagName === 'INPUT') button.value = 'Отправляем…';
        else button.textContent = 'Отправляем…';
        button.disabled = true;
      }
      if (status) {
        status.textContent = 'Формируем заявку…';
        status.className = 'form-status';
      }

      // Static prototype. Replace this timeout with fetch/wp_ajax when integrating WordPress.
      setTimeout(() => {
        trackEvent('lead_form_submit', {
          form_context: form.dataset.formContext || 'site-form',
          has_calculator: Boolean($('input[name="calculator_summary"]', form)?.value)
        });
        if (status) {
          status.textContent = 'Заявка принята. Инженер свяжется с вами в рабочее время.';
          status.className = 'form-status is-success';
        }
        if (button) {
          if ('value' in button && button.tagName === 'INPUT') button.value = 'Заявка отправлена';
          else button.textContent = 'Заявка отправлена';
        }
        setTimeout(() => {
          if (button) {
            if ('value' in button && button.tagName === 'INPUT') button.value = oldText;
            else button.textContent = oldText;
            button.disabled = false;
          }
          if (modal?.contains(form)) closeModal();
        }, 1700);
      }, 850);
    });
  });

  $$('a[href^="tel:"]').forEach((link) => link.addEventListener('click', () => {
    trackEvent('phone_click', { phone: link.getAttribute('href')?.replace('tel:', '') || '' });
  }));
  $$('a[href^="mailto:"]').forEach((link) => link.addEventListener('click', () => {
    trackEvent('email_click', { email: link.getAttribute('href')?.replace('mailto:', '') || '' });
  }));

  $$('[data-video-review]').forEach((link) => link.addEventListener('click', () => {
    trackEvent('video_review_open', {
      review: link.dataset.videoReview || '',
      source: link.getAttribute('href') || ''
    });
  }));

  if (window.Fancybox) {
    window.Fancybox.bind('[data-fancybox="video-reviews"]', {
      Carousel: {
        Video: {
          autoplay: false
        }
      }
    });
  }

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
