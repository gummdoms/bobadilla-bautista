/* global anime */
const { animate, createTimeline, onScroll, stagger } = anime;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initPreloader() {
  const preloader = document.querySelector('.preloader');
  const line = document.querySelector('.preloader__line');
  const logo = document.querySelector('.preloader__logo');

  if (prefersReducedMotion || !preloader) {
    preloader?.classList.add('is-hidden');
    document.body.classList.add('is-loaded');
    initHeroAnimations();
    initScrollAnimations();
    return;
  }

  const tl = createTimeline({
    defaults: { ease: 'outExpo' },
    onComplete: () => {
      animate(preloader, {
        opacity: [1, 0],
        duration: 600,
        ease: 'inOutQuad',
        onComplete: () => {
          preloader.classList.add('is-hidden');
          document.body.classList.add('is-loaded');
          initHeroAnimations();
          initScrollAnimations();
        },
      });
    },
  });

  tl.add(line, { scaleX: [0, 1], duration: 900 })
    .add(logo, { opacity: [0, 1], scale: [0.92, 1], duration: 700 }, '-=400')
    .add(line, { scaleX: [1, 0], duration: 600 }, '+=300');
}

function initHeroAnimations() {
  if (prefersReducedMotion) return;

  const eyebrow = document.querySelector('.hero__eyebrow');
  const titleLines = document.querySelectorAll('.hero__title-line');
  const tagline = document.querySelector('.hero__tagline');
  const actions = document.querySelector('.hero__actions');
  const stats = document.querySelectorAll('.hero__stat');
  const scrollHint = document.querySelector('.hero__scroll');
  const orbs = document.querySelectorAll('.hero__orb');

  createTimeline({ defaults: { ease: 'outExpo' } })
    .add(eyebrow, { opacity: [0, 1], translateY: [20, 0], duration: 800 })
    .add(
      titleLines,
      {
        opacity: [0, 1],
        translateY: ['110%', '0%'],
        duration: 1100,
        delay: stagger(120),
      },
      '-=500'
    )
    .add(tagline, { opacity: [0, 1], translateY: [24, 0], duration: 900 }, '-=600')
    .add(actions, { opacity: [0, 1], translateY: [20, 0], duration: 800 }, '-=500')
    .add(
      stats,
      {
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: stagger(100),
      },
      '-=400'
    )
    .add(scrollHint, { opacity: [0, 1], duration: 700 }, '-=300');

  animate(orbs, {
    translateY: [-20, 20],
    alternate: true,
    loop: true,
    duration: 6000,
    ease: 'inOutSine',
    delay: stagger(800),
  });

  animate('.hero__scroll-line', {
    scaleY: [0.3, 1, 0.3],
    opacity: [0.4, 1, 0.4],
    alternate: true,
    loop: true,
    duration: 1800,
    ease: 'inOutQuad',
  });
}

function initScrollAnimations() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal, .gallery__item').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  document.querySelectorAll('.reveal').forEach((el) => {
    onScroll({
      target: el,
      enter: 'bottom 88%',
      onEnter: (self) => {
        if (self.target.dataset.revealed) return;
        self.target.dataset.revealed = 'true';
        animate(self.target, {
          opacity: [0, 1],
          translateY: [36, 0],
          duration: 900,
          ease: 'outExpo',
        });
      },
    });
  });

  document.querySelectorAll('.service-card').forEach((card, index) => {
    onScroll({
      target: card,
      enter: 'bottom 85%',
      onEnter: (self) => {
        if (self.target.dataset.revealed) return;
        self.target.dataset.revealed = 'true';
        animate(self.target, {
          opacity: [0, 1],
          translateY: [48, 0],
          scale: [0.96, 1],
          duration: 1000,
          delay: index * 120,
          ease: 'outExpo',
        });
      },
    });
  });

  document.querySelectorAll('.gallery__item').forEach((item, index) => {
    onScroll({
      target: item,
      enter: 'bottom 92%',
      onEnter: (self) => {
        if (self.target.dataset.revealed) return;
        self.target.dataset.revealed = 'true';
        animate(self.target, {
          opacity: [0, 1],
          scale: [1.08, 1],
          duration: 900,
          delay: index * 80,
          ease: 'outExpo',
        });
      },
    });
  });

  const guaranteeSection = document.querySelector('.guarantee__inner');
  if (guaranteeSection) {
    const guaranteeTl = createTimeline({ autoplay: false, defaults: { ease: 'outExpo' } });

    guaranteeTl
      .add('.guarantee__content', { opacity: [0, 1], translateX: [-40, 0], duration: 1000 })
      .add(
        '.guarantee__item',
        {
          opacity: [0, 1],
          translateX: [30, 0],
          duration: 700,
          delay: stagger(80),
        },
        '-=600'
      );

    onScroll({
      target: guaranteeSection,
      sync: true,
      enter: 'top 75%',
      leave: 'bottom 25%',
      linked: guaranteeTl,
    });
  }

  document.querySelectorAll('.why__item').forEach((item) => {
    onScroll({
      target: item,
      enter: 'bottom 90%',
      onEnter: (self) => {
        if (self.target.dataset.revealed) return;
        self.target.dataset.revealed = 'true';
        animate(self.target.querySelector('span'), {
          scale: [0.5, 1],
          opacity: [0, 0.7],
          duration: 600,
          ease: 'outBack',
        });
      },
    });
  });
}

function initHeader() {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');

  const onScrollHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  toggle?.addEventListener('click', () => {
    const isOpen = toggle.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    links?.classList.toggle('is-open', isOpen);
  });

  links?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle?.classList.remove('is-open');
      links?.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });
}

function initCursorGlow() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const tick = () => {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(tick);
  };

  tick();
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });
}

initHeader();
initCursorGlow();
initSmoothAnchors();
initPreloader();

if (prefersReducedMotion) {
  document.body.classList.add('is-loaded');
  document.querySelector('.preloader')?.classList.add('is-hidden');
}
