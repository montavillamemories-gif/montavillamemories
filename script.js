const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const shareForm = document.querySelector('.share-form');
const formNote = document.querySelector('.form-note');

shareForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = shareForm.querySelector('input');
  formNote.textContent = 'Thank you — your memory has been saved for the archive.';
  input.value = '';
});
