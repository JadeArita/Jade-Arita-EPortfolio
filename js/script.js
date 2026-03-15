/* =====================================================
   JADE ARITA PORTFOLIO - MAIN JAVASCRIPT
   ===================================================== */

// ─── LOADING SCREEN ───────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const screen = document.getElementById('loading-screen');
    if (screen) screen.classList.add('hidden');
  }, 1600);
});

// ─── THEME TOGGLE ─────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = saved === 'dark' ? '☀️' : '🌙';
  });
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

document.querySelectorAll('.theme-toggle').forEach(btn => {
  btn.addEventListener('click', toggleTheme);
});

initTheme();

// ─── NAVBAR ───────────────────────────────────────────
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav?.classList.toggle('open');
});

// Active nav link
function setActiveNav() {
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
setActiveNav();

// ─── TYPING EFFECT ────────────────────────────────────
function initTyping(el, texts) {
  if (!el) return;
  let tIdx = 0, cIdx = 0, del = false;
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';

  function type() {
    const full = texts[tIdx];
    if (!del) {
      el.textContent = full.slice(0, ++cIdx);
      if (cIdx >= full.length) {
        del = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = full.slice(0, --cIdx);
      if (cIdx === 0) {
        del = false;
        tIdx = (tIdx + 1) % texts.length;
      }
    }
    el.appendChild(cursor);
    setTimeout(type, del ? 60 : 80);
  }
  type();
}

const typingEl = document.getElementById('typing-text');
if (typingEl) {
  initTyping(typingEl, [
    'building modern, responsive web interfaces.',
    'turning ideas into digital experiences.',
    'crafting clean, accessible UI.',
    'passionate about front-end development.'
  ]);
}

// ─── SCROLL REVEAL ────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate progress bars
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Progress bars observer
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-bars').forEach(el => barObserver.observe(el));

// ─── BACK TO TOP ──────────────────────────────────────
const backBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backBtn?.classList.toggle('visible', window.scrollY > 400);
});
backBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ─── READING PROGRESS BAR ─────────────────────────────
const readingBar = document.querySelector('.reading-progress-fill');
if (readingBar) {
  window.addEventListener('scroll', () => {
    const total = document.body.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    readingBar.style.width = `${progress}%`;
  });
}

// ─── CONTACT FORM ─────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const msgEl = document.getElementById('form-message');
  const textarea = contactForm.querySelector('textarea');
  const charCount = document.getElementById('char-count');

  textarea?.addEventListener('input', () => {
    const len = textarea.value.length;
    if (charCount) charCount.textContent = `${len} / 1800`;
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const subject = contactForm.subject.value.trim();
    const message = contactForm.message.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFormMsg('Please fill in all fields.', 'error');
      return;
    }
    if (!emailRegex.test(email)) {
      showFormMsg('Please enter a valid email address.', 'error');
      return;
    }
    if (message.length > 1800) {
      showFormMsg('Message too long. Max 1800 characters.', 'error');
      return;
    }

    showFormMsg('✅ Thank you! Your message has been sent. I\'ll be in touch soon!', 'success');
    contactForm.reset();
    if (charCount) charCount.textContent = '0 / 1800';
  });

  function showFormMsg(text, type) {
    if (!msgEl) return;
    msgEl.textContent = text;
    msgEl.className = `form-msg ${type}`;
    setTimeout(() => msgEl.className = 'form-msg', 5000);
  }
}

// ─── PROJECTS ACCORDION ───────────────────────────────
document.querySelectorAll('.project-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.closest('.project-item');
    const isOpen = item.classList.contains('active');
    // Close all
    document.querySelectorAll('.project-item').forEach(i => i.classList.remove('active'));
    // Toggle current
    if (!isOpen) item.classList.add('active');
  });
});

// ─── GALLERY SLIDERS ──────────────────────────────────
document.querySelectorAll('.gallery-slider').forEach(slider => {
  const slides = slider.querySelector('.gallery-slides');
  const dots = slider.querySelectorAll('.gallery-dot');
  const total = slider.querySelectorAll('.gallery-slide').length;
  let current = 0;

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    slides.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  slider.querySelector('.gallery-btn-prev')?.addEventListener('click', (e) => {
    e.stopPropagation();
    goTo(current - 1);
  });
  slider.querySelector('.gallery-btn-next')?.addEventListener('click', (e) => {
    e.stopPropagation();
    goTo(current + 1);
  });
  dots.forEach((dot, i) => dot.addEventListener('click', (e) => {
    e.stopPropagation();
    goTo(i);
  }));
});
