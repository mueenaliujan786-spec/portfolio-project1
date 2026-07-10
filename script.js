// =========================================
// Mobile nav toggle
// =========================================
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// Close mobile menu after tapping a link (better UX on phones)
primaryNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (primaryNav.classList.contains('is-open')) {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    }
  });
});

// =========================================
// Hero terminal typing effect
// Respects prefers-reduced-motion: reduce
// =========================================
const typedTextEl = document.getElementById('typedText');
const phrases = ['whoami', 'Full-Stack Developer', 'Building for the web.'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeLoop() {
  if (prefersReducedMotion) {
    typedTextEl.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      typedTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400); // pause at full phrase
        return;
      }
    } else {
      charIndex--;
      typedTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
}
typeLoop();

// =========================================
// Footer year
// =========================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================
// Contact form validation (client-side only)
// =========================================
const form = document.getElementById('contactForm');
const nameField = document.getElementById('nameField');
const emailField = document.getElementById('emailField');
const messageField = document.getElementById('messageField');
const formStatus = document.getElementById('formStatus');

const validators = {
  nameField: (value) => value.trim().length >= 2 ? '' : 'Please enter your name (2+ characters).',
  emailField: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Please enter a valid email address.',
  messageField: (value) => value.trim().length >= 10 ? '' : 'Message should be at least 10 characters.'
};

function showError(field, message) {
  const errorEl = document.getElementById(field.id.replace('Field', 'Error'));
  errorEl.textContent = message;
  field.classList.toggle('invalid', Boolean(message));
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateField(field) {
  const message = validators[field.id](field.value);
  showError(field, message);
  return message === '';
}

[nameField, emailField, messageField].forEach(field => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    // clear error as soon as it becomes valid, without being annoying while typing
    if (field.classList.contains('invalid') && validators[field.id](field.value) === '') {
      showError(field, '');
    }
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const isNameValid = validateField(nameField);
  const isEmailValid = validateField(emailField);
  const isMessageValid = validateField(messageField);

  if (isNameValid && isEmailValid && isMessageValid) {
    // No backend in this project yet — simulate success.
    // Replace this block later with a real fetch() call to your API.
    formStatus.textContent = `Thanks, ${nameField.value.trim()}! Your message has been noted.`;
    formStatus.className = 'form-status success';
    form.reset();
  } else {
    formStatus.textContent = 'Please fix the errors above before sending.';
    formStatus.className = 'form-status error';
  }
});
