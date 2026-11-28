// Tahun otomatis di footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Tandai menu yang sedang dibaca
const links = document.querySelectorAll('.links a');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('main section[id]').forEach(s => obs.observe(s));
