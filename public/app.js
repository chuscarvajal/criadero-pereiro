document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 40));

  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('open');
  }));

  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  const waBtn = document.getElementById('wa-consult-btn');
  document.querySelectorAll('#consult-opts .copt').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#consult-opts .copt').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      if (waBtn) waBtn.href = `https://wa.me/34686948359?text=${btn.dataset.msg}`;
    });
  });
});
