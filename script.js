// Меню на мобилке
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Закрывать меню при клике на ссылку
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// Навбар меняет цвет при скролле
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10,10,10,0.98)';
  } else {
    navbar.style.background = 'rgba(10,10,10,0.9)';
  }
});

// Анимация появления секций
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'all 0.7s ease';
  observer.observe(section);
});

// Печатающийся текст
const roles = ['Веб-разработчик', 'Frontend Developer', 'Создатель сайтов'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleEl = document.querySelector('.role');

function typeWriter() {
  const current = roles[roleIndex];
  const cursor = '<span class="cursor">|</span>';

  if (!isDeleting) {
    roleEl.innerHTML = current.slice(0, charIndex + 1) + cursor;
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeWriter, 1500);
      return;
    }
  } else {
    roleEl.innerHTML = current.slice(0, charIndex - 1) + cursor;
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeWriter, isDeleting ? 50 : 100);
}

typeWriter();