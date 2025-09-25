const animItems = document.querySelectorAll('.anim');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

animItems.forEach(item => observer.observe(item));


document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});


document.querySelectorAll('.btn, .btn-outline').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.classList.add('pulse');
  });
  btn.addEventListener('mouseleave', () => {
    btn.classList.remove('pulse');
  });
});
