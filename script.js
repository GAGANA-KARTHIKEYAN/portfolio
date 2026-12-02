/* ══════════════════════════════════
   GAGANA K — PORTFOLIO JAVASCRIPT
══════════════════════════════════ */

// ── TYPEWRITER ──
const phrases = [
  'LLM-powered platforms',
  'structured AI evaluators',
  'active learning pipelines',
  'intelligent Python backends',
  'explainable ML models',
  'deep RL routing systems',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const el = document.getElementById('typewriter');

function typewriter() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    el.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    el.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; }, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  const speed = isDeleting ? 45 : 75;
  setTimeout(typewriter, speed);
}

typewriter();

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
let lastY = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 80) {
    navbar.style.boxShadow = '0 4px 32px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
  lastY = y;
}, { passive: true });

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    a.style.background = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--accent2)';
      a.style.background = 'rgba(99,102,241,0.08)';
    }
  });
}

window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close menu on nav link click
navAnchors.forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ── SCROLL-REVEAL ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);

// Add fade-up to key elements
const revealEls = [
  '.about-card',
  '.skill-category',
  '.timeline-content',
  '.project-card',
  '.research-card',
  '.cert-card',
  '.contact-item',
];

revealEls.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.transitionDelay = `${i * 0.07}s`;
    observer.observe(el);
  });
});

// ── SMOOTH CURSOR TRAIL ──
const trail = [];
const TRAIL_LENGTH = 10;

for (let i = 0; i < TRAIL_LENGTH; i++) {
  const dot = document.createElement('div');
  dot.style.cssText = `
    position: fixed;
    width: ${6 - i * 0.4}px;
    height: ${6 - i * 0.4}px;
    border-radius: 50%;
    background: rgba(99,102,241,${0.4 - i * 0.035});
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%,-50%);
    transition: opacity 0.2s;
  `;
  document.body.appendChild(dot);
  trail.push({ el: dot, x: 0, y: 0 });
}

let mouse = { x: 0, y: 0 };

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
}, { passive: true });

(function animateTrail() {
  let x = mouse.x, y = mouse.y;
  trail.forEach((dot, i) => {
    const prev = trail[i - 1] || { x: mouse.x, y: mouse.y };
    dot.x = i === 0 ? x : dot.x + (prev.x - dot.x) * 0.4;
    dot.y = i === 0 ? y : dot.y + (prev.y - dot.y) * 0.4;
    dot.el.style.left = dot.x + 'px';
    dot.el.style.top  = dot.y + 'px';
  });
  requestAnimationFrame(animateTrail);
})();

// ── STAT NUMBER COUNTER ──
function animateCounter(el, target, suffix) {
  let start = 0;
  const isFloat = target.toString().includes('.');
  const decimals = isFloat ? target.toString().split('.')[1].length : 0;
  const duration = 1800;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = start + (target - start) * eased;
    el.textContent = isFloat ? val.toFixed(decimals) + suffix : Math.round(val) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Trigger counter when stats enter view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(numEl => {
        const raw = numEl.textContent;
        if (raw === '9.70') animateCounter(numEl, 9.70, '');
        else if (raw === '6+') { numEl.textContent = '0+'; animateCounter(numEl, 6, '+'); }
        else if (raw === '1') animateCounter(numEl, 1, '');
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ── TILT EFFECT ON PROJECT CARDS ──
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
    setTimeout(() => { card.style.transition = ''; }, 400);
  });
});

console.log('%c👋 Hey there!', 'font-size:20px; font-weight:bold; color:#6366f1;');
console.log('%cInterested in the code behind this? Check out github.com/GAGANA-KARTHIKEYAN', 'color:#94a3b8;');

