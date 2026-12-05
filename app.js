(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const preloader = document.querySelector('.preloader');
  const dismissPreloader = () => {
    if (!preloader || preloader.classList.contains('is-hidden')) return;
    preloader.classList.add('is-hidden');
    window.setTimeout(() => preloader.remove(), 500);
  };
  window.addEventListener('load', () => window.setTimeout(dismissPreloader, reducedMotion ? 0 : 260), { once: true });
  window.setTimeout(dismissPreloader, 1800);
  if (preloader) preloader.hidden = false;

  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
    navToggle.closest('.nav-shell')?.classList.add('has-menu');
  }

  const reveals = [...document.querySelectorAll('.reveal')];
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((node) => node.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, revealObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('is-pending');
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: .12 });
    reveals.forEach((node) => {
      observer.observe(node);
      node.classList.add('is-pending');
    });
  }

  const heroPoster = document.querySelector('.hero-poster');
  const heroShowcase = document.querySelector('.hero-showcase');
  if (heroPoster && heroShowcase && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    heroPoster.addEventListener('pointermove', (event) => {
      const box = heroPoster.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      heroShowcase.style.transform = `translate3d(${(x * 10).toFixed(1)}px, ${(y * 8).toFixed(1)}px, 0)`;
    });
    heroPoster.addEventListener('pointerleave', () => { heroShowcase.style.transform = ''; });
  }

  const projectOrder = ['finance', 'telecom', 'reel', 'thinking'];
  const projectNames = {
    finance: 'Finance Automation Platform', telecom: 'Shree Balajee Telecom',
    reel: 'Neptune Edit Studio', thinking: 'AI Thinking Assistant'
  };
  const tabs = [...document.querySelectorAll('[data-project]')];
  const panels = [...document.querySelectorAll('[data-project-panel]')];
  let transitionTimer;

  if (tabs.length && panels.length) {
    const curtain = document.createElement('div');
    curtain.className = 'project-transition';
    curtain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(curtain);

    const activateProject = (requested, options = {}) => {
      const project = projectOrder.includes(requested) ? requested : projectOrder[0];
      tabs.forEach((tab) => {
        const active = tab.dataset.project === project;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.dataset.projectPanel === project;
        panel.hidden = !active;
        panel.classList.toggle('is-entering', active);
      });
      const index = projectOrder.indexOf(project);
      document.querySelector('[data-project-current]')?.replaceChildren(String(index + 1).padStart(2, '0'));
      document.querySelector('[data-project-name]')?.replaceChildren(projectNames[project]);
      if (options.updateHash !== false) history.replaceState(null, '', `#${project}`);
      if (options.focus) tabs[index]?.focus();
      const scene = panels[index]?.querySelector('.case-cover');
      if (scene && !reducedMotion) {
        scene.classList.remove('is-playing');
        void scene.offsetWidth;
        scene.classList.add('is-playing');
        window.setTimeout(() => scene.classList.remove('is-playing'), 3400);
      }
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    };

    const transitionTo = (project, options = {}) => {
      const current = document.querySelector('[data-project][aria-selected="true"]')?.dataset.project;
      if (project === current || reducedMotion) { activateProject(project, options); return; }
      window.clearTimeout(transitionTimer);
      document.body.classList.add('is-project-switching');
      transitionTimer = window.setTimeout(() => {
        activateProject(project, options);
        requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('is-project-switching')));
      }, 260);
    };

    const main = document.querySelector('#main');
    document.querySelector('.skip-link')?.addEventListener('click', (event) => {
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView();
    });

    activateProject(location.hash.slice(1), { updateHash: !location.hash });
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => transitionTo(tab.dataset.project));
      tab.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        const index = projectOrder.indexOf(tab.dataset.project);
        const step = event.key === 'ArrowRight' ? 1 : -1;
        transitionTo(projectOrder[(index + step + projectOrder.length) % projectOrder.length], { focus: true });
      });
    });
    window.addEventListener('hashchange', () => {
      const project = location.hash.slice(1);
      if (!project || projectOrder.includes(project)) transitionTo(project, { updateHash: false });
    });
    document.querySelector('[data-project-prev]')?.addEventListener('click', () => {
      const current = document.querySelector('[data-project][aria-selected="true"]')?.dataset.project || projectOrder[0];
      const index = projectOrder.indexOf(current);
      transitionTo(projectOrder[(index - 1 + projectOrder.length) % projectOrder.length]);
    });
    document.querySelector('[data-project-next]')?.addEventListener('click', () => {
      const current = document.querySelector('[data-project][aria-selected="true"]')?.dataset.project || projectOrder[0];
      const index = projectOrder.indexOf(current);
      transitionTo(projectOrder[(index + 1) % projectOrder.length]);
    });
  }

  document.querySelectorAll('[data-replay]').forEach((button) => {
    button.addEventListener('click', () => {
      const scene = button.closest('.case-cover');
      if (!scene) return;
      if (button.dataset.replay === 'thinking') {
        scene.dataset.thinkingState = 'review';
        scene.querySelector('.approval-status').textContent = 'Waiting for approval';
        scene.querySelector('[data-thinking-status]').textContent = 'Structured plan ready for review.';
      }
      scene.classList.remove('is-playing');
      void scene.offsetWidth;
      scene.classList.add('is-playing');
      window.setTimeout(() => scene.classList.remove('is-playing'), 3400);
    });
  });

  const phone = document.querySelector('[data-phone]');
  document.querySelectorAll('.finish-swatch').forEach((button) => {
    button.addEventListener('click', () => {
      phone?.style.setProperty('--phone-color', button.dataset.finish);
      document.querySelectorAll('.finish-swatch').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (!phone) return;
      phone.classList.remove('is-changing-finish'); void phone.offsetWidth; phone.classList.add('is-changing-finish');
    });
  });
  const telecomScene = document.querySelector('[data-scene="telecom"]');
  if (phone && telecomScene && !reducedMotion && window.matchMedia('(pointer:fine)').matches) {
    telecomScene.addEventListener('pointermove', (event) => {
      const box = telecomScene.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      phone.style.setProperty('--tilt-x', `${(x * 13).toFixed(2)}deg`);
      phone.style.setProperty('--tilt-y', `${(y * -9).toFixed(2)}deg`);
      phone.style.setProperty('--move-x', `${(x * 12).toFixed(2)}px`);
      phone.style.setProperty('--move-y', `${(y * 9).toFixed(2)}px`);
    });
    telecomScene.addEventListener('pointerleave', () => {
      ['--tilt-x','--tilt-y'].forEach((name) => phone.style.setProperty(name, '0deg'));
      ['--move-x','--move-y'].forEach((name) => phone.style.setProperty(name, '0px'));
    });
  }

  document.querySelector('[data-approve]')?.addEventListener('click', (event) => {
    const scene = event.currentTarget.closest('.case-cover');
    if (!scene) return;
    scene.dataset.thinkingState = 'complete';
    scene.querySelector('.approval-status').textContent = 'Plan approved';
    scene.querySelector('[data-thinking-status]').textContent = 'Plan approved. Human decision recorded.';
  });
})();
