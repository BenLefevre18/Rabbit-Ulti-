// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navPanel = document.getElementById('navPanel');

if (navToggle && navPanel) {
  navToggle.addEventListener('click', () => {
    const isOpen = navPanel.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navPanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navPanel.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll-reveal for sections
const revealTargets = document.querySelectorAll(
  '.problem, .features-grid .feature-card, .steps .step, .audience-grid .audience-card, .final-cta-inner'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// Early-access form (placeholder — no backend yet)
const signupForm = document.getElementById('signupForm');
const formNote = document.getElementById('formNote');

if (signupForm && formNote) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = signupForm.email.value.trim();
    if (!email) return;
    formNote.textContent = `Thanks — we'll reach out at ${email} when early access opens.`;
    signupForm.reset();
  });
}
