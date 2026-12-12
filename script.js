const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));

let language = 'en';
const languageToggle = document.getElementById('languageToggle');
languageToggle.addEventListener('click', () => {
  language = language === 'en' ? 'bn' : 'en';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en]').forEach(el => {
    el.innerHTML = el.dataset[language];
  });
  languageToggle.textContent = language === 'en' ? 'বাংলা' : 'English';
});
document.getElementById('year').textContent = new Date().getFullYear();
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
