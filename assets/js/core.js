/* ==========================================================================
   LittleRoots Core JavaScript (ES6)
   Handles: Theme Persistence, Direction (LTR/RTL) Persistence, Sticky Header,
   Mobile Drawer, Accessible Dropdowns, Active Navigation Indicators,
   Scroll Reveal, Smooth Scrolling, Back-to-Top, and Toast Feedback
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_THEME = 'littleroots_theme';
  const STORAGE_DIR = 'littleroots_dir';

  const html = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Theme (Light / Dark) & Direction (LTR / RTL) Persistence
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', resolved);
    try {
      localStorage.setItem(STORAGE_THEME, resolved);
    } catch (_) {
      /* Ignore storage restrictions */
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = resolved === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      const label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      }
      const sun = btn.querySelector('[data-icon-sun]');
      const moon = btn.querySelector('[data-icon-moon]');
      if (sun && moon) {
        sun.style.display = isDark ? 'inline-block' : 'none';
        moon.style.display = isDark ? 'none' : 'inline-block';
      }
    });
  }

  function applyDirection(dir) {
    const resolved = dir === 'rtl' ? 'rtl' : 'ltr';
    html.setAttribute('dir', resolved);
    try {
      localStorage.setItem(STORAGE_DIR, resolved);
    } catch (_) {
      /* Ignore storage restrictions */
    }
    document.querySelectorAll('[data-dir-toggle]').forEach((btn) => {
      const isRtl = resolved === 'rtl';
      btn.setAttribute('aria-pressed', String(isRtl));
      const label = btn.querySelector('[data-dir-label]');
      if (label) {
        label.textContent = isRtl ? 'LTR' : 'RTL';
      }
    });
  }

  function initPreferences() {
    let savedTheme = 'light';
    let savedDir = 'ltr';
    try {
      savedTheme = localStorage.getItem(STORAGE_THEME) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      savedDir = localStorage.getItem(STORAGE_DIR) || 'ltr';
    } catch (_) {
      /* Fallback defaults */
    }
    applyTheme(savedTheme);
    applyDirection(savedDir);

    document.addEventListener('click', (e) => {
      const themeBtn = e.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        showToast(
          next === 'dark' ? 'Switched to Dark Mode.' : 'Switched to Light Mode.',
          'info'
        );
        return;
      }

      const dirBtn = e.target.closest('[data-dir-toggle]');
      if (dirBtn) {
        const next = html.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
        applyDirection(next);
        showToast(
          next === 'rtl' ? 'Layout direction set to Right-to-Left (RTL).' : 'Layout direction set to Left-to-Right (LTR).',
          'info'
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Toast Notification System
     ------------------------------------------------------------------------ */
  function ensureToastRegion() {
    let region = document.querySelector('.toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'false');
      document.body.appendChild(region);
    }
    return region;
  }

  function showToast(message, variant = 'info', duration = 4200) {
    const region = ensureToastRegion();
    const toast = document.createElement('div');
    toast.className = `toast toast--${variant}`;
    toast.setAttribute('role', 'status');

    const text = document.createElement('span');
    text.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast__close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => toast.remove());

    toast.appendChild(text);
    toast.appendChild(closeBtn);
    region.appendChild(toast);

    window.setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, duration);
  }

  window.LittleRoots = window.LittleRoots || {};
  window.LittleRoots.showToast = showToast;

  /* ------------------------------------------------------------------------
     3. Sticky Header & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndNav() {
    const header = document.querySelector('.site-header');
    if (header) {
      const updateSticky = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 18);
      };
      updateSticky();
      window.addEventListener('scroll', updateSticky, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    });

    // Mobile drawer
    const toggleBtn = document.querySelector('[data-mobile-open]');
    const closeBtn = document.querySelector('[data-mobile-close]');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-drawer-backdrop');

    function openDrawer() {
      if (!drawer || !backdrop) return;
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      const firstInteractive = drawer.querySelector('button, a');
      if (firstInteractive) firstInteractive.focus();
    }

    function closeDrawer() {
      if (!drawer || !backdrop) return;
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (drawer) {
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Active Navigation Indicators (Page & Section Hash Aware)
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    const hash = window.location.hash;

    const markMatches = (selector) => {
      document.querySelectorAll(selector).forEach((el) => el.classList.remove('is-active'));
      document.querySelectorAll(selector).forEach((link) => {
        const href = link.getAttribute('href') || '';
        if (!href) return;
        const [linkFile, linkHash] = href.split('#');
        const normalizedLinkFile = (linkFile || 'index.html').split('/').pop();

        if (normalizedLinkFile === file) {
          if (hash && linkHash && `#${linkHash}` === hash) {
            link.classList.add('is-active');
          } else if (!hash && !linkHash) {
            link.classList.add('is-active');
          } else if (file === 'contact.html' && !hash && !linkHash) {
            link.classList.add('is-active');
          }
        }

        // Highlight parent dropdown triggers when on sub-pages or anchored sections
        if ((file === 'services.html' || file === 'service-details.html') && link.dataset.navGroup === 'services') {
          link.classList.add('is-active');
        }
        if ((file === 'blog.html' || file === 'blog-details.html') && link.dataset.navGroup === 'blog') {
          link.classList.add('is-active');
        }
        if (file === 'contact.html' && link.dataset.navGroup === 'contact') {
          link.classList.add('is-active');
        }
      });
    };

    markMatches('.primary-nav .nav-link, .mobile-nav-link');
    window.addEventListener('hashchange', () => {
      markMatches('.primary-nav .nav-link, .mobile-nav-link');
    });
  }

  /* ------------------------------------------------------------------------
     5. Smooth Anchor Scrolling & Back-to-Top
     ------------------------------------------------------------------------ */
  function initScrolling() {
    const backBtn = document.querySelector('[data-back-to-top]');
    if (backBtn) {
      const toggleBack = () => {
        backBtn.classList.toggle('is-visible', window.scrollY > 380);
      };
      toggleBack();
      window.addEventListener('scroll', toggleBack, { passive: true });
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Offset smooth scroll for sticky header on same-page anchors
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const headerH = document.querySelector('.site-header')?.offsetHeight || 76;
          const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Footer Newsletter Validation (Honest Static Handling)
     ------------------------------------------------------------------------ */
  function initNewsletterForm() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input) return;
        const email = input.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!valid) {
          input.setAttribute('aria-invalid', 'true');
          showToast('Please enter a valid parent email address before continuing.', 'error');
          input.focus();
          return;
        }
        input.removeAttribute('aria-invalid');
        form.reset();
        showToast(
          'Email format verified (Demo Preview). Connecting a backend mailing service is required to send newsletter updates.',
          'info',
          5600
        );
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreferences();
    initHeaderAndNav();
    initActiveNav();
    initScrolling();
    initScrollReveal();
    initNewsletterForm();
  });
})();
