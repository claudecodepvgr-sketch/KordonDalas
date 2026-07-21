/*
  Renders all i18n-driven content, then wires up the interactive bits:
  hero role typing, terminal typing loop, mouse-reactive grid glow,
  scroll reveal, mobile nav, header shadow-on-scroll, and the contact form.
*/

(function () {
  'use strict';

  const T = TRANSLATIONS[ACTIVE_LANG];

  /* ---------- helpers ---------- */

  function getPath(obj, path) {
    return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
  }

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  /* ---------- static text + placeholders from data-i18n ---------- */

  function applyStaticText() {
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const value = getPath(T, node.getAttribute('data-i18n'));
      if (typeof value === 'string') node.textContent = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const value = getPath(T, node.getAttribute('data-i18n-placeholder'));
      if (typeof value === 'string') node.setAttribute('placeholder', value);
    });
  }

  /* ---------- dynamic sections rendered from TRANSLATIONS ---------- */

  function renderStats() {
    const container = document.getElementById('about-stats');
    T.about.stats.forEach((stat) => {
      const item = el('div', 'stat');
      item.appendChild(el('span', 'stat-value', stat.value));
      item.appendChild(el('span', 'stat-label', stat.label));
      container.appendChild(item);
    });
  }

  function renderSkills() {
    const container = document.getElementById('skills-grid');
    T.skills.categories.forEach((cat) => {
      const card = el('div', 'skill-category');
      card.appendChild(el('div', 'skill-icon', cat.icon));
      card.appendChild(el('h3', 'skill-title', cat.title));
      const list = el('ul', 'skill-list');
      cat.items.forEach((item) => list.appendChild(el('li', 'skill-tag', item)));
      card.appendChild(list);
      container.appendChild(card);
    });
  }

  function renderServices() {
    const container = document.getElementById('services-grid');
    T.services.cards.forEach((card) => {
      const node = el('article', 'service-card reveal');
      node.appendChild(el('div', 'service-icon', card.icon));
      node.appendChild(el('h3', 'service-title', card.title));
      node.appendChild(el('p', 'service-desc', card.desc));
      container.appendChild(node);
    });
  }

  function renderPortfolio() {
    const container = document.getElementById('portfolio-grid');
    T.portfolio.projects.forEach((project, index) => {
      const card = el('article', 'project-card reveal');
      card.style.setProperty('--i', index);

      const thumb = el('div', 'project-thumb');
      thumb.appendChild(el('span', 'project-initials', project.initials));
      card.appendChild(thumb);

      const body = el('div', 'project-body');
      body.appendChild(el('span', 'project-category', project.category));
      body.appendChild(el('h3', 'project-name', project.name));
      body.appendChild(el('p', 'project-desc', project.desc));

      const tags = el('ul', 'project-tags');
      project.tags.forEach((tag) => tags.appendChild(el('li', null, tag)));
      body.appendChild(tags);

      body.appendChild(el('a', 'project-link', T.portfolio.viewLabel)).setAttribute('href', '#');

      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function renderTestimonials() {
    const container = document.getElementById('testimonials-grid');
    T.testimonials.items.forEach((item) => {
      const card = el('article', 'testimonial-card reveal');
      card.appendChild(el('p', 'testimonial-quote', '“' + item.quote + '”'));
      const footer = el('footer', 'testimonial-footer');
      footer.appendChild(el('span', 'testimonial-name', item.name));
      footer.appendChild(el('span', 'testimonial-role', item.role));
      card.appendChild(footer);
      container.appendChild(card);
    });
  }

  function socialIcon(label) {
    const icons = {
      Telegram: '<path d="M21.2 3.8 2.9 10.9c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8s.7-.2 1-.5l2.4-2.3 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.2-.5-1.7-1.9-1.1Z"/>'
    };
    return icons[label] || '';
  }

  function renderSocial() {
    [document.getElementById('social-list'), document.getElementById('footer-social-list')].forEach((container) => {
      if (!container) return;
      T.contact.social.forEach((item) => {
        const li = el('li');
        const a = el('a', 'social-link');
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' + socialIcon(item.label) + '</svg><span>' + item.label + '</span>';
        li.appendChild(a);
        container.appendChild(li);
      });
    });
  }

  function renderFooterYear() {
    document.getElementById('footer-year').textContent = '© ' + new Date().getFullYear();
  }

  /* ---------- hero role typing effect ---------- */

  function initRoleTyping() {
    const target = document.getElementById('hero-roles-typed');
    const roles = T.hero.roles;
    if (!target || !roles || !roles.length) return;

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const TYPE_SPEED = 55;
    const DELETE_SPEED = 30;
    const HOLD_TIME = 1400;

    function tick() {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, HOLD_TIME);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    }

    tick();
  }

  /* ---------- terminal typing loop (signature visual) ---------- */

  function initTerminalTyping() {
    const body = document.getElementById('terminal-body');
    const lines = T.terminal.lines;
    if (!body || !lines || !lines.length) return;

    let lineIndex = 0;

    function typeLine() {
      body.innerHTML = '';
      const rendered = [];

      // Replay previously completed lines instantly.
      for (let i = 0; i < lineIndex; i++) {
        rendered.push(
          '<span class="t-prompt">' + lines[i].prompt + '</span>\n' +
          '<span class="t-output">' + lines[i].output + '</span>\n\n'
        );
      }
      body.innerHTML = rendered.join('');

      const current = lines[lineIndex];
      const promptEl = el('span', 't-prompt');
      body.appendChild(promptEl);
      typeChars(promptEl, current.prompt, 38, function () {
        const outputEl = el('span', 't-output');
        body.appendChild(document.createTextNode('\n'));
        body.appendChild(outputEl);
        typeChars(outputEl, current.output, 16, function () {
          body.appendChild(document.createTextNode('\n\n'));
          lineIndex++;
          if (lineIndex >= lines.length) {
            setTimeout(function () {
              lineIndex = 0;
              typeLine();
            }, 2200);
          } else {
            setTimeout(typeLine, 500);
          }
        });
      });
    }

    function typeChars(node, text, speed, done) {
      let i = 0;
      (function step() {
        node.textContent = text.slice(0, i);
        i++;
        if (i <= text.length) {
          setTimeout(step, speed);
        } else {
          done();
        }
      })();
    }

    typeLine();
  }

  /* ---------- mouse-reactive grid glow behind hero (signature element) ---------- */

  function initGridGlow() {
    const hero = document.getElementById('hero');
    const glow = document.getElementById('hero-grid-bg');
    if (!hero || !glow) return;

    hero.addEventListener('pointermove', function (evt) {
      const rect = hero.getBoundingClientRect();
      const x = ((evt.clientX - rect.left) / rect.width) * 100;
      const y = ((evt.clientY - rect.top) / rect.height) * 100;
      glow.style.setProperty('--mx', x + '%');
      glow.style.setProperty('--my', y + '%');
    });
  }

  /* ---------- scroll reveal ---------- */

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || !items.length) {
      items.forEach((item) => item.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((item) => observer.observe(item));
  }

  /* ---------- header shadow + mobile nav ---------- */

  function initHeader() {
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    });

    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- contact form ---------- */

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = T.contact.submitting;

      setTimeout(function () {
        const success = el('div', 'form-success');
        success.appendChild(el('h3', null, T.contact.successHeading));
        success.appendChild(el('p', null, T.contact.successBody));
        form.replaceWith(success);
      }, 700);
    });
  }

  /* ---------- boot ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    applyStaticText();
    renderStats();
    renderSkills();
    renderServices();
    renderPortfolio();
    renderTestimonials();
    renderSocial();
    renderFooterYear();

    initRoleTyping();
    initTerminalTyping();
    initGridGlow();
    initScrollReveal();
    initHeader();
    initContactForm();
  });
})();
