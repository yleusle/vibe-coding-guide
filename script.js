document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navList = document.querySelector('nav ul');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navList.classList.toggle('open');
    });
  }

  document.querySelectorAll('nav ul a').forEach(link => {
    link.addEventListener('click', () => navList.classList.remove('open'));
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul a').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  // Copy code button
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.code-block').querySelector('.code-body').textContent;
      navigator.clipboard.writeText(code.trim()).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = 'Copy', 1500);
      });
    });
  });
});
