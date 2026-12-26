/* ==========================================================================
   K Abhinaya Portfolio - Interactive JavaScript
   Features: Theme toggle, mobile nav, scroll spy, typing effect,
             scroll reveal, spotlight cards, project filter, modal,
             copy email, contact form validation & mailto draft.
   ========================================================================== */

(function () {
  'use strict';

  const OWNER_EMAIL = 'kuchapuabhinayaabhinaya@gmail.com';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Helper: Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Helper: Copy Text to Clipboard (with fallback)
     ------------------------------------------------------------------------ */
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  }

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#060814' : '#f4f6fc');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (err) {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }

  const initialTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'light' ? 'Light mode enabled' : 'Dark mode enabled');
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.toggle('open', isOpen);
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('open');
      setMenuOpen(!isOpen);
    });
  }

  navItems.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (
      navLinks &&
      navLinks.classList.contains('open') &&
      !navLinks.contains(event.target) &&
      menuToggle &&
      !menuToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     3. Navbar Scroll State, Scroll Progress Bar & Back-to-Top
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (navbar) navbar.classList.toggle('scrolled', scrollY > 24);
    if (scrollProgress) scrollProgress.style.width = `${percent}%`;
    if (backToTop) backToTop.classList.toggle('show', scrollY > 420);
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Navigation Link Scroll Spy
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navItems.forEach((link) => {
            const match = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', match);
            if (match) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Typing Subtitle Animation
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById('typedText');
  const phrases = [
    'Student & Aspiring Software Developer',
    'B.Tech CSE (AI & ML) Learner',
    'C & Python Programmer',
    'Curious Tech Explorer',
  ];

  if (typedEl && !prefersReducedMotion) {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    function typeLoop() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedEl.textContent = currentPhrase.slice(0, charIndex);
      } else {
        charIndex += 1;
        typedEl.textContent = currentPhrase.slice(0, charIndex);
      }

      let delay = isDeleting ? 38 : 68;

      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 360;
      }

      setTimeout(typeLoop, delay);
    }

    setTimeout(typeLoop, 1800);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Skill Card Mouse Spotlight Effect
     ------------------------------------------------------------------------ */
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });

  /* ------------------------------------------------------------------------
     8. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterBtns.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle('active', isActive);
        other.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('filtered-out', !show);
        if (show) {
          card.classList.add('visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. Project Details Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalStatus = document.getElementById('modalStatus');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalLink = document.getElementById('modalLink');
  const modalClose = document.getElementById('modalClose');
  const modalDismiss = document.getElementById('modalDismiss');
  let lastFocusedEl = null;

  function openModal(trigger) {
    if (!modal) return;
    lastFocusedEl = trigger;
    modalTitle.textContent = trigger.dataset.modalTitle || 'Project Details';
    modalStatus.textContent = trigger.dataset.modalStatus || 'Info';
    modalDesc.textContent = trigger.dataset.modalDesc || '';

    modalTags.innerHTML = '';
    const tags = (trigger.dataset.modalTags || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    if (modalLink && trigger.dataset.modalLink) {
      modalLink.href = trigger.dataset.modalLink;
      modalLink.textContent = trigger.dataset.modalLinkLabel || 'Visit GitHub';
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-modal-title]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     10. One-Click Copy Email
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.copy || OWNER_EMAIL;
      try {
        await copyToClipboard(email);
        showToast('Email address copied to clipboard!');
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Contact Form Validation, Mailto Launcher & Copy Draft
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const copyMessageBtn = document.getElementById('copyMessageBtn');
  const fields = {
    name: {
      input: document.getElementById('senderName'),
      error: document.getElementById('nameError'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
    },
    email: {
      input: document.getElementById('senderEmail'),
      error: document.getElementById('emailError'),
      validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
    },
    subject: {
      input: document.getElementById('senderSubject'),
      error: document.getElementById('subjectError'),
      validate: (v) => (v.trim().length >= 3 ? '' : 'Please enter a short subject.'),
    },
    message: {
      input: document.getElementById('senderMessage'),
      error: document.getElementById('messageError'),
      validate: (v) => (v.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).'),
    },
  };

  function validateForm() {
    let valid = true;
    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      const msg = validate(input.value);
      error.textContent = msg;
      input.classList.toggle('invalid', Boolean(msg));
      if (msg) valid = false;
    });
    return valid;
  }

  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input || !error) return;
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) {
        const msg = validate(input.value);
        error.textContent = msg;
        input.classList.toggle('invalid', Boolean(msg));
      }
    });
  });

  function buildDraftText() {
    return [
      `Name: ${fields.name.input.value.trim()}`,
      `Email: ${fields.email.input.value.trim()}`,
      `Subject: ${fields.subject.input.value.trim()}`,
      '',
      fields.message.input.value.trim(),
    ].join('\n');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm()) {
        showToast('Please fix the highlighted fields.');
        return;
      }

      const subject = encodeURIComponent(fields.subject.input.value.trim());
      const body = encodeURIComponent(buildDraftText());
      window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
      showToast('Opening your email app with the message ready!');
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', async () => {
      if (!validateForm()) {
        showToast('Fill out the form first to copy your draft.');
        return;
      }
      try {
        await copyToClipboard(`To: ${OWNER_EMAIL}\n${buildDraftText()}`);
        showToast('Message draft copied to clipboard!');
      } catch (err) {
        showToast('Could not copy automatically. Please select and copy.');
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
