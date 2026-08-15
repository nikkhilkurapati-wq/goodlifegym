/* ============================================================
   GOOD LIFE FITNESS MOTERA — MAIN.JS
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    // GSAP failed to load (e.g. CDN blocked) — make sure nothing stays permanently hidden
    document.documentElement.classList.add('no-gsap');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    if (!isTouch) initCustomCursor();
    initNavigation();
    initMobileMenu();
    initHeroAnimation();
    initScrollAnimations();
    initCounters();
    initFacilitiesGallery();
    initEditorialParallax();
    initTestimonials();
    initMagneticButtons();
  });

  /* ---------------------------------------------------------
     LOADER — exactly ~1s
  --------------------------------------------------------- */
  function initLoader() {
    const loader = document.getElementById('loader');
    const lines = loader.querySelectorAll('.loader-line');
    const sub = loader.querySelector('.loader-sub');
    const bar = loader.querySelector('.loader-bar-fill');

    if (!window.gsap) {
      setTimeout(() => loader.remove(), 1000);
      return;
    }

    const tl = gsap.timeline();
    tl.to(lines, { opacity: 1, y: 0, duration: 0.32, stagger: 0.08, ease: 'power3.out' })
      .to(sub, { opacity: 1, duration: 0.25 }, '-=0.15')
      .to(bar, { width: '100%', duration: 0.55, ease: 'power1.inOut' }, '-=0.2')
      .to(loader, {
        yPercent: -100,
        duration: 0.55,
        ease: 'power3.inOut',
        onComplete: () => loader.remove(),
      }, '+=0.05');
  }

  /* ---------------------------------------------------------
     CUSTOM CURSOR
  --------------------------------------------------------- */
  function initCustomCursor() {
    document.body.classList.add('cursor-active');
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const label = ring.querySelector('.cursor-label');

    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      const type = el.getAttribute('data-cursor');
      el.addEventListener('mouseenter', () => {
        ring.classList.add('is-' + type);
        if (type === 'image') label.textContent = 'VIEW';
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('is-' + type);
        label.textContent = '';
      });
    });

    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
  }

  /* ---------------------------------------------------------
     NAVIGATION — scroll state + active section
  --------------------------------------------------------- */
  function initNavigation() {
    const nav = document.getElementById('nav');
    const links = document.querySelectorAll('.nav-link');
    const sections = Array.from(links).map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

    function onScroll() {
      nav.classList.toggle('is-scrolled', window.scrollY > 40);

      let current = sections[0];
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      sections.forEach((sec) => {
        if (sec && sec.offsetTop <= scrollPos) current = sec;
      });
      links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + current.id));
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------------------------------------------------
     MOBILE MENU
  --------------------------------------------------------- */
  function initMobileMenu() {
    const burger = document.getElementById('navBurger');
    const menu = document.getElementById('mobileMenu');
    const links = menu.querySelectorAll('.mobile-link');
    const call = menu.querySelector('.mobile-call');
    let open = false;

    function toggle() {
      open = !open;
      burger.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));

      if (open) {
        menu.style.visibility = 'visible';
        menu.style.pointerEvents = 'auto';
        document.body.style.overflow = 'hidden';
        if (window.gsap) {
          gsap.fromTo(links, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out' });
          gsap.fromTo(call, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.25, ease: 'power3.out' });
        }
      } else {
        document.body.style.overflow = '';
        setTimeout(() => {
          if (!open) { menu.style.visibility = 'hidden'; menu.style.pointerEvents = 'none'; }
        }, 300);
      }
    }

    burger.addEventListener('click', toggle);
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { if (open) toggle(); }));
  }

  /* ---------------------------------------------------------
     HERO ANIMATION (page load sequence)
  --------------------------------------------------------- */
  function initHeroAnimation() {
    if (!window.gsap) return;

    const heroImg = document.getElementById('heroImg');
    const eyebrow = document.querySelector('.hero-eyebrow');
    const lines = document.querySelectorAll('.hero-heading .line');
    const desc = document.querySelector('.hero-desc');
    const actions = document.querySelector('.hero-actions');
    const footer = document.querySelector('.hero-footer');
    const navEl = document.getElementById('nav');

    gsap.set(lines, { yPercent: 110 });
    gsap.set(navEl, { opacity: 0 });

    const tl = gsap.timeline({ delay: reduceMotion ? 0 : 1.15, defaults: { ease: 'power3.out' } });

    tl.to(heroImg, { scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
      .to(eyebrow, { opacity: 1, y: 0, duration: 0.6 }, 0.1)
      .to(lines, { yPercent: 0, duration: 0.9, stagger: 0.12 }, 0.2)
      .to(desc, { opacity: 1, y: 0, duration: 0.7 }, 0.55)
      .to(actions, { opacity: 1, duration: 0.6 }, 0.75)
      .to(navEl, { opacity: 1, duration: 0.6 }, 0.4)
      .to(footer, { opacity: 1, duration: 0.6 }, 0.9);

    // subtle parallax on scroll
    if (!reduceMotion) {
      gsap.to(heroImg, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  }

  /* ---------------------------------------------------------
     SCROLL ANIMATIONS — generic reveal system
  --------------------------------------------------------- */
  function initScrollAnimations() {
    document.querySelectorAll('[data-anim], [data-reveal], [data-reveal-line], .reveal-clip').forEach((el) => {
      el.classList.add('is-visible-target');
    });

    if (!window.gsap) {
      document.querySelectorAll('[data-anim="fade-up"], .reveal-clip').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.querySelectorAll('[data-anim="fade-up"]').forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('is-visible'),
        once: true,
      });
    });

    document.querySelectorAll('.reveal-clip').forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        onEnter: () => el.classList.add('is-visible'),
        once: true,
      });
    });

    // Type break heading — line by line
    gsap.utils.toArray('.type-break-heading span').forEach((span, i) => {
      gsap.fromTo(span, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: span, start: 'top 90%' },
        delay: i * 0.05,
      });
    });

    // Final CTA + type-break image gentle scale
    gsap.utils.toArray('.final-cta-media img, .type-break-bg').forEach((img) => {
      gsap.fromTo(img, { scale: 1.15 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }

  /* ---------------------------------------------------------
     ANIMATED COUNTERS (stats section)
  --------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    function animateCounter(el) {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = decimals ? val.toFixed(decimals) : Math.round(val);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = decimals ? target.toFixed(decimals) : target;
      }
      requestAnimationFrame(tick);
    }

    if (window.ScrollTrigger) {
      counters.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () => animateCounter(el),
        });
      });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------------------------------------------------------
     FACILITIES GALLERY — lightbox
  --------------------------------------------------------- */
  function initFacilitiesGallery() {
    const items = document.querySelectorAll('.fac-item, .ed-img');
    if (!items.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<button class="lightbox-close" aria-label="Close image">&times;</button><img class="lightbox-img" alt="">';
    document.body.appendChild(overlay);

    const style = document.createElement('style');
    style.textContent = `
      .lightbox { position: fixed; inset: 0; background: rgba(6,6,6,0.94); z-index: 2000;
        display: flex; align-items: center; justify-content: center; opacity: 0; visibility: hidden;
        transition: opacity 0.35s ease; padding: 4vw; }
      .lightbox.is-open { opacity: 1; visibility: visible; }
      .lightbox-img { max-width: 88vw; max-height: 84vh; object-fit: contain; border: 1px solid rgba(245,242,234,0.15); }
      .lightbox-close { position: absolute; top: 2rem; right: 3vw; background: none; border: 1px solid rgba(245,242,234,0.3);
        color: #f5f2ea; width: 44px; height: 44px; border-radius: 50%; font-size: 1.4rem; line-height: 1; cursor: pointer; }
    `;
    document.head.appendChild(style);

    const lbImg = overlay.querySelector('.lightbox-img');

    function openLightbox(src, alt) {
      lbImg.src = src;
      lbImg.alt = alt || '';
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    items.forEach((item) => {
      const img = item.querySelector('img');
      if (!img) return;
      item.style.cursor = isTouch ? 'default' : 'none';
      item.addEventListener('click', () => openLightbox(img.currentSrc || img.src, img.alt));
    });

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });
    overlay.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  }

  /* ---------------------------------------------------------
     EDITORIAL GALLERY PARALLAX
  --------------------------------------------------------- */
  function initEditorialParallax() {
    if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
    document.querySelectorAll('.ed-img[data-speed]').forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-speed')) || 1;
      gsap.to(el, {
        yPercent: (speed - 1) * 18,
        ease: 'none',
        scrollTrigger: { trigger: '.editorial', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }

  /* ---------------------------------------------------------
     TESTIMONIALS CAROUSEL
  --------------------------------------------------------- */
  function initTestimonials() {
    const track = document.getElementById('reviewsTrack');
    if (!track) return;
    const cards = track.querySelectorAll('.review-card');
    const prev = document.getElementById('reviewPrev');
    const next = document.getElementById('reviewNext');
    let index = 0;

    function cardStep() {
      const card = cards[0];
      const style = getComputedStyle(track);
      const gap = parseFloat(style.gap || '0');
      return card.getBoundingClientRect().width + gap;
    }

    function visibleCount() {
      const wrapWidth = track.parentElement.clientWidth;
      return Math.max(1, Math.floor(wrapWidth / cardStep()));
    }

    function update() {
      const max = Math.max(0, cards.length - visibleCount());
      index = Math.min(Math.max(index, 0), max);
      const offset = index * cardStep();
      track.style.transform = `translateX(-${offset}px)`;
    }

    next.addEventListener('click', () => { index++; update(); });
    prev.addEventListener('click', () => { index--; update(); });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------------------------------------------------------
     MAGNETIC BUTTONS
  --------------------------------------------------------- */
  function initMagneticButtons() {
    if (isTouch || reduceMotion || !window.gsap) return;
    document.querySelectorAll('.btn, .nav-cta').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.28, y: y * 0.5, duration: 0.4, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }
})();
