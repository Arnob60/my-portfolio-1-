// Mobile navigation menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

// Close mobile menu after selecting a section
 document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
});

// Typing text animation
const typingText = document.getElementById('typing-text');
const roles = ['Web Developer', 'Frontend Learner', 'Creative Designer'];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;
function typeRole() {
  const currentRole = roles[roleIndex];
  if (deleting) {
    characterIndex--;
    typingText.textContent = currentRole.substring(0, characterIndex);
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
  } else {
    const nextRole = roles[roleIndex];
    characterIndex++;
    typingText.textContent = nextRole.substring(0, characterIndex);
    if (characterIndex >= nextRole.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 55 : 95);
}
setTimeout(typeRole, 1800);

// Animate skill progress bars when the skills section enters the screen
const skillSection = document.getElementById('skills');
const progressObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.progress-fill').forEach(bar => {
        bar.style.width = `${bar.dataset.progress}%`;
      });
      progressObserver.disconnect();
    }
  });
}, { threshold: 0.25 });
progressObserver.observe(skillSection);

// Highlight the navigation link for the visible section
const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Back-to-top button
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 450);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Contact form interaction (front-end demo; no message is sent to a server)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const visitorName = document.getElementById('name').value.trim();
  formStatus.textContent = `Thank you, ${visitorName}! Your form has been checked. Connect an email service to receive messages.`;
  contactForm.reset();
});

// Current year and icons
document.getElementById('year').textContent = new Date().getFullYear();
if (window.lucide) lucide.createIcons();
