document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('#slider .review-box');
  if (!slides.length) return;

  let i = 0;
  const show = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, idx) => s.hidden = idx !== i);
    document.getElementById('dots').textContent = slides.map((_, idx) => idx === i ? '●' : '○').join(' ');
  };

  document.getElementById('prev').onclick = () => show(i - 1);
  document.getElementById('next').onclick = () => show(i + 1);
});