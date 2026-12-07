// ===== Personal portfolio interactions =====
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Restore theme preference (saved in this browser only).
const savedTheme = localStorage.getItem('renuka-portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light');
function updateThemeIcon() { themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼'; }
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('renuka-portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
});

// Mobile menu.
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Typing animation for career roles.
const roles = ['Aspiring Full Stack Developer', 'Computer Science Student', 'Future Software Engineer'];
const typedRole = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typedRole.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) { deleting = true; setTimeout(typeRole, 1500); return; }
  } else {
    charIndex--;
    typedRole.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeRole, deleting ? 48 : 80);
}
setTimeout(typeRole, 1800);

// Reveal sections as they enter viewport.
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else revealElements.forEach(element => element.classList.add('visible'));

// Footer year.
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: use mailto so it works without a server. Set your real email below.
const CONTACT_EMAIL = 'your-email@example.com'; // CHANGE THIS to your email address.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
  if (CONTACT_EMAIL === 'your-email@example.com') {
    document.getElementById('formNote').textContent = 'Please update CONTACT_EMAIL in script.js with your actual email address before using the form.';
    return;
  }
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
