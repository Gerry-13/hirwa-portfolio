// ===== DARK MODE TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

// ===== MOBILE HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.borderBottom = '1px solid rgba(99,153,34,0.4)';
  } else {
    navbar.style.borderBottom = '1px solid rgba(96,153,34,0.2)';
  }
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? '#FFFFFF' : '';
  });
});

// ===== FADE-IN ANIMATION ON SCROLL =====
const fadeEls = document.querySelectorAll(
  '.about-grid, .skill-card, .proj-card, .tl-item, .blog-card, .test-card, .contact-grid'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// ===== SKILL BAR ANIMATION =====
const barFills = document.querySelectorAll('.bar-fill');
barFills.forEach(bar => {
  const width = bar.style.width;
  bar.style.width = '0';
  const barObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      bar.style.width = width;
      barObserver.unobserve(bar);
    }
  }, { threshold: 0.5 });
  barObserver.observe(bar);
});

// ===== PROJECT FILTER =====
const projFilters = document.querySelectorAll('.proj-filters .filt');
const projCards = document.querySelectorAll('.proj-card');

projFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    projFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== BLOG FILTER =====
const blogFilters = document.querySelectorAll('.blog-filters .filt');
const blogCards = document.querySelectorAll('.blog-card');

blogFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    blogFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    blogCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add('error');
  error.textContent = message;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove('error');
  error.textContent = '';
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  clearError('name', 'nameError');
  clearError('email', 'emailError');
  clearError('message', 'messageError');

  if (!name) { showError('name', 'nameError', 'Please enter your name.'); valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('email', 'emailError', 'Please enter a valid email.'); valid = false;
  }
  if (!message || message.length < 10) {
    showError('message', 'messageError', 'Message must be at least 10 characters.'); valid = false;
  }

  if (valid) {
    formSuccess.classList.add('visible');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }
});

// ===== REAL-TIME FORM VALIDATION =====
['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    clearError(id, `${id}Error`);
  });
});
