/* ==========================================================================
   LittleRoots Interactive Modules (ES6)
   Handles: Programme Filters, Tab Explorers, Lightbox Gallery,
   FAQ Accordions, Form Validation (Admissions, Visit, Auth, Maintenance),
   Password Visibility Toggle, and Dynamic Service/Blog Detail Rendering
   ========================================================================== */

(() => {
  'use strict';

  const toast = (msg, type = 'info') => {
    if (window.LittleRoots && typeof window.LittleRoots.showToast === 'function') {
      window.LittleRoots.showToast(msg, type);
    }
  };

  /* ------------------------------------------------------------------------
     1. Generic Filter Tabs (Home 1 Programmes, Services Activities, Blog)
     ------------------------------------------------------------------------ */
  function initFilterGroups() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const groupName = group.getAttribute('data-filter-group');
      const buttons = group.querySelectorAll('[data-filter]');
      const targets = document.querySelectorAll(`[data-filter-item="${groupName}"]`);
      const countEl = document.querySelector(`[data-filter-count="${groupName}"]`);

      if (!buttons.length || !targets.length) return;

      const applyFilter = (category) => {
        let visibleCount = 0;
        buttons.forEach((btn) => {
          const match = btn.getAttribute('data-filter') === category;
          btn.classList.toggle('is-active', match);
          btn.setAttribute('aria-pressed', String(match));
        });

        targets.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(',').map((s) => s.trim());
          const show = category === 'all' || cats.includes(category);
          card.classList.toggle('is-hidden', !show);
          if (show) visibleCount += 1;
        });

        if (countEl) {
          countEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'item' : 'items'}`;
        }
      };

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          applyFilter(btn.getAttribute('data-filter') || 'all');
        });
      });

      // Allow external category shortcut cards (e.g., Blog Categories section) to trigger filters
      document.querySelectorAll(`[data-trigger-filter="${groupName}"]`).forEach((shortcut) => {
        shortcut.addEventListener('click', () => {
          const cat = shortcut.getAttribute('data-category-value') || 'all';
          applyFilter(cat);
          const targetGrid = document.querySelector(`[data-filter-group="${groupName}"]`);
          if (targetGrid) {
            const headerH = document.querySelector('.site-header')?.offsetHeight || 76;
            const y = targetGrid.getBoundingClientRect().top + window.scrollY - headerH - 24;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Tabbed Explorers (Environment Spaces, Development Pillars, Auth Tabs)
     ------------------------------------------------------------------------ */
  function initTabPanels() {
    document.querySelectorAll('[data-tablist]').forEach((tablist) => {
      const tabs = tablist.querySelectorAll('[data-tab-target]');
      const containerSelector = tablist.getAttribute('data-tab-container');
      const scope = containerSelector ? document.querySelector(containerSelector) : tablist.parentElement;
      if (!scope) return;

      const panels = scope.querySelectorAll('[data-tab-panel]');

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const targetId = tab.getAttribute('data-tab-target');
          tabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
          });
          panels.forEach((panel) => {
            const match = panel.getAttribute('data-tab-panel') === targetId;
            panel.classList.toggle('is-active', match);
            panel.hidden = !match;
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Lightbox Modal for Galleries
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const triggers = document.querySelectorAll('[data-lightbox-src]');
    if (!triggers.length) return;

    let modal = document.querySelector('.lightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'lightbox';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Activity image preview');
      modal.setAttribute('aria-hidden', 'true');
      modal.innerHTML = `
        <div class="lightbox__dialog">
          <button type="button" class="lightbox__close" aria-label="Close image preview">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
          <img class="lightbox__media" alt="" />
          <div class="lightbox__caption">
            <div>
              <div class="lightbox__title"></div>
              <div class="lightbox__desc"></div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const imgEl = modal.querySelector('.lightbox__media');
    const titleEl = modal.querySelector('.lightbox__title');
    const descEl = modal.querySelector('.lightbox__desc');
    const closeBtn = modal.querySelector('.lightbox__close');
    let lastTrigger = null;

    const closeLightbox = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      imgEl.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    };

    const openLightbox = (trigger) => {
      lastTrigger = trigger;
      imgEl.src = trigger.getAttribute('data-lightbox-src') || '';
      imgEl.alt = trigger.getAttribute('data-lightbox-alt') || trigger.getAttribute('data-lightbox-title') || '';
      titleEl.textContent = trigger.getAttribute('data-lightbox-title') || '';
      descEl.textContent = trigger.getAttribute('data-lightbox-desc') || '';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(trigger);
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : trigger.nextElementSibling;
        if (!panel) return;
        const expanded = trigger.getAttribute('aria-expanded') === 'true';

        // Close sibling items inside same accordion container
        const group = trigger.closest('.accordion');
        if (group) {
          group.querySelectorAll('.accordion-trigger').forEach((otherBtn) => {
            if (otherBtn !== trigger) {
              otherBtn.setAttribute('aria-expanded', 'false');
              const opId = otherBtn.getAttribute('aria-controls');
              const op = opId ? document.getElementById(opId) : otherBtn.nextElementSibling;
              if (op) op.classList.remove('is-open');
            }
          });
        }

        trigger.setAttribute('aria-expanded', String(!expanded));
        panel.classList.toggle('is-open', !expanded);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Password Visibility Toggles
     ------------------------------------------------------------------------ */
  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-pressed', String(!showing));
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
        const eyeOpen = btn.querySelector('[data-eye-open]');
        const eyeClosed = btn.querySelector('[data-eye-closed]');
        if (eyeOpen && eyeClosed) {
          eyeOpen.style.display = showing ? 'inline-block' : 'none';
          eyeClosed.style.display = showing ? 'none' : 'inline-block';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Comprehensive Form Validation (Honest Static Feedback)
     ------------------------------------------------------------------------ */
  function setFieldError(input, message) {
    const field = input.closest('.form-field') || input.parentElement;
    const errorEl = field ? field.querySelector('.field-error') : null;
    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function validateInput(input, form) {
    const val = input.value.trim();
    const label = input.getAttribute('data-label') || input.name || 'This field';
    const isRequired = input.hasAttribute('required');

    if (isRequired && !val) {
      return `${label} is required.`;
    }
    if (val && input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return 'Please enter a valid email address.';
    }
    if (val && input.type === 'tel') {
      const digits = val.replace(/\D/g, '');
      if (digits.length < 7) {
        return 'Please enter a valid contact phone number (at least 7 digits).';
      }
    }
    if (val && input.hasAttribute('minlength')) {
      const min = Number(input.getAttribute('minlength'));
      if (val.length < min) {
        return `${label} must be at least ${min} characters.`;
      }
    }
    if (input.hasAttribute('data-match')) {
      const targetId = input.getAttribute('data-match');
      const targetInput = form.querySelector(`#${targetId}`);
      if (targetInput && val !== targetInput.value.trim()) {
        return 'Passwords do not match.';
      }
    }
    if (input.type === 'date' && input.hasAttribute('data-past-only') && val) {
      const entered = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (entered > today) {
        return "Child's date of birth cannot be in the future.";
      }
    }
    return '';
  }

  function initForms() {
    // Pre-select programme dropdown on contact page if passed via query string
    const params = new URLSearchParams(window.location.search);
    const progParam = params.get('programme');
    if (progParam) {
      document.querySelectorAll('[data-prefill-programme]').forEach((select) => {
        const matchOption = Array.from(select.options).find(
          (opt) => opt.value.toLowerCase() === progParam.toLowerCase()
        );
        if (matchOption) select.value = matchOption.value;
      });
    }

    document.querySelectorAll('form[data-validate-form]').forEach((form) => {
      const feedbackEl = form.querySelector('.form-feedback');
      const fields = form.querySelectorAll('input, select, textarea');

      fields.forEach((field) => {
        field.addEventListener('blur', () => {
          const err = validateInput(field, form);
          setFieldError(field, err);
        });
        field.addEventListener('input', () => {
          if (field.classList.contains('is-invalid')) {
            setFieldError(field, validateInput(field, form));
          }
        });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let firstInvalid = null;
        let errorCount = 0;

        fields.forEach((field) => {
          if (field.type === 'hidden' || field.disabled) return;
          const err = validateInput(field, form);
          setFieldError(field, err);
          if (err) {
            errorCount += 1;
            if (!firstInvalid) firstInvalid = field;
          }
        });

        if (errorCount > 0) {
          if (feedbackEl) {
            feedbackEl.className = 'form-feedback form-feedback--error is-visible';
            feedbackEl.textContent = `Please review the ${errorCount} highlighted ${errorCount === 1 ? 'field' : 'fields'} above before submitting.`;
          }
          toast('Please fix the highlighted form errors.', 'error');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const successMsg =
          form.getAttribute('data-success-message') ||
          'Form validated successfully (Static Demo Preview). Backend integration is required to transmit or confirm this request.';

        if (feedbackEl) {
          feedbackEl.className = 'form-feedback form-feedback--success is-visible';
          feedbackEl.textContent = successMsg;
        }
        toast('Validation complete — demo preview only.', 'success');
        form.reset();
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Dynamic Service Details & Blog Details Rendering
     ------------------------------------------------------------------------ */
  function initDynamicProgrammeDetails() {
    const root = document.querySelector('[data-programme-page]');
    if (!root || !window.LittleRootsData || !window.LittleRootsData.programmes) return;

    const data = window.LittleRootsData.programmes;
    const params = new URLSearchParams(window.location.search);
    let currentKey = params.get('programme') || 'infant';
    if (!data[currentKey]) currentKey = 'infant';

    const renderProgramme = (key) => {
      const p = data[key];
      if (!p) return;

      document.title = `${p.title} | LittleRoots Childcare & Early Learning Centre`;

      const setText = (sel, txt) => {
        const el = root.querySelector(sel);
        if (el) el.textContent = txt;
      };

      setText('[data-prog-eyebrow]', p.eyebrow);
      setText('[data-prog-title]', p.title);
      setText('[data-prog-intro]', p.intro);
      setText('[data-prog-age]', p.ageNote);
      setText('[data-prog-purpose]', p.purpose);
      setText('[data-prog-environment]', p.environment);
      setText('[data-prog-suitability]', p.suitability);
      setText('[data-prog-parent-note]', p.parentCommunication);

      const heroImg = root.querySelector('[data-prog-hero-img]');
      if (heroImg) {
        heroImg.src = p.heroImage;
        heroImg.alt = p.heroAlt;
      }

      const overviewImg = root.querySelector('[data-prog-overview-img]');
      if (overviewImg) {
        overviewImg.src = p.overviewImage;
        overviewImg.alt = p.overviewAlt;
      }

      const enquireLink = root.querySelector('[data-prog-enquire-link]');
      if (enquireLink) {
        enquireLink.href = `contact.html?programme=${encodeURIComponent(p.formValue)}#admissions`;
      }

      const activitiesWrap = root.querySelector('[data-prog-activities]');
      if (activitiesWrap) {
        activitiesWrap.innerHTML = p.activities
          .map(
            (act) => `
            <article class="activity-card">
              <div class="activity-card__media" data-lightbox-src="${act.image}" data-lightbox-title="${act.title}" data-lightbox-desc="${act.desc}" data-lightbox-alt="${act.title}" tabindex="0" role="button">
                <img src="${act.image}" alt="${act.title}" loading="lazy" />
              </div>
              <div class="activity-card__body">
                <h4>${act.title}</h4>
                <p>${act.desc}</p>
              </div>
            </article>
          `
          )
          .join('');
      }

      const benefitsWrap = root.querySelector('[data-prog-benefits]');
      if (benefitsWrap) {
        benefitsWrap.innerHTML = p.benefits
          .map(
            (b, idx) => `
            <article class="pillar-card">
              <div class="pillar-card__badge" aria-hidden="true">0${idx + 1}</div>
              <h4>${b.area}</h4>
              <p style="font-size: var(--text-sm); color: var(--text-muted);">${b.detail}</p>
            </article>
          `
          )
          .join('');
      }

      const rhythmWrap = root.querySelector('[data-prog-rhythm]');
      if (rhythmWrap) {
        rhythmWrap.innerHTML = p.dailyRhythm
          .map(
            (phase) => `
            <article class="rhythm-card">
              <div class="rhythm-card__tag">${phase.phase}</div>
              <h4>${phase.title}</h4>
              <p style="font-size: var(--text-sm); color: var(--text-muted); margin-top: 0.45rem;">${phase.desc}</p>
            </article>
          `
          )
          .join('');
      }

      root.querySelectorAll('[data-programme-switch]').forEach((btn) => {
        const active = btn.getAttribute('data-programme-switch') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      initLightbox();
    };

    renderProgramme(currentKey);

    root.querySelectorAll('[data-programme-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextKey = btn.getAttribute('data-programme-switch');
        if (!nextKey || !data[nextKey]) return;
        const url = new URL(window.location.href);
        url.searchParams.set('programme', nextKey);
        window.history.replaceState({}, '', url);
        renderProgramme(nextKey);
      });
    });
  }

  function initDynamicBlogDetails() {
    const root = document.querySelector('[data-blog-details-page]');
    if (!root || !window.LittleRootsData || !window.LittleRootsData.articles) return;

    const articles = window.LittleRootsData.articles;
    const params = new URLSearchParams(window.location.search);
    let key = params.get('article') || 'why-play-matters';
    if (!articles[key]) key = 'why-play-matters';

    const renderArticle = (slug) => {
      const a = articles[slug];
      if (!a) return;

      document.title = `${a.title} | LittleRoots Journal`;

      const setText = (sel, txt) => {
        const el = root.querySelector(sel);
        if (el) el.textContent = txt;
      };

      setText('[data-art-category]', a.category);
      setText('[data-art-title]', a.title);
      setText('[data-art-crumb]', a.title);
      setText('[data-art-meta]', a.attribution);
      setText('[data-art-intro]', a.intro);

      const heroImg = root.querySelector('[data-art-hero-img]');
      if (heroImg) {
        heroImg.src = a.heroImage;
        heroImg.alt = a.heroAlt;
      }

      const bodyWrap = root.querySelector('[data-art-body]');
      if (bodyWrap) {
        bodyWrap.innerHTML = a.bodyHtml;
      }

      const takeawaysWrap = root.querySelector('[data-art-takeaways]');
      if (takeawaysWrap) {
        takeawaysWrap.innerHTML = a.takeaways
          .map(
            (item) => `
            <li>
              <span class="check-list__dot" aria-hidden="true">✓</span>
              <span>${item}</span>
            </li>
          `
          )
          .join('');
      }

      const relatedWrap = root.querySelector('[data-art-related]');
      if (relatedWrap) {
        const relatedKeys = Object.keys(articles).filter((k) => k !== slug).slice(0, 3);
        relatedWrap.innerHTML = relatedKeys
          .map((rk) => {
            const r = articles[rk];
            return `
              <article class="article-card">
                <div class="article-card__img">
                  <img src="${r.cardImage}" alt="${r.heroAlt}" loading="lazy" />
                </div>
                <div class="article-card__body">
                  <span class="pill">${r.category}</span>
                  <h4>${r.title}</h4>
                  <p>${r.excerpt}</p>
                  <div class="article-card__footer">
                    <a class="text-link" href="blog-details.html?article=${rk}">
                      Read Article <span class="icon-dir" aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </article>
            `;
          })
          .join('');
      }
    };

    renderArticle(key);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFilterGroups();
    initTabPanels();
    initDynamicProgrammeDetails();
    initDynamicBlogDetails();
    initLightbox();
    initAccordions();
    initPasswordToggles();
    initForms();
  });
})();
