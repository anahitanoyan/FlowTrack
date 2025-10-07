// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Example: Button click alert (temporary demo)
document.querySelector('.btn-secondary')?.addEventListener('click', () => {
  alert('Welcome to FlowTrack Demo!');
});
