// --- 1. ЧАСТИЦЫ НА ФОНЕ ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
resize();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.speed = Math.random() * 0.15;
  }
  update() { this.y -= this.speed; if (this.y < 0) this.y = canvas.height; }
  draw() {
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.beginPath(); ctx.arc(this.x, this.y, 1, 0, Math.PI * 2); ctx.fill();
  }
}
const particles = Array.from({ length: 50 }, () => new Particle());
function anim() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(anim);
}
anim();

// --- 2. НАВИГАЦИЯ: СКРОЛЛ + ПОДСВЕТКА ---
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Плавный скролл с отступом под хедер
      const offset = 100;
      const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });

      // Подсветка
      targetElement.classList.add('highlight');
      setTimeout(() => targetElement.classList.remove('highlight'), 3000);
    }
  });
});

// --- 3. ЭФФЕКТ ПЕЧАТИ (БЕЗ СЛИПАНИЯ) ---
document.querySelectorAll('.toggle-btn').forEach(btn => {
  const card = btn.closest('.project-card');
  const wrapper = card.querySelector('.description-wrapper');
  const p = wrapper.querySelector('p');
  const fullText = p.textContent.trim().replace(/\s+/g, ' '); 
  let isTyping = false;
  let hasTyped = false; 

  btn.addEventListener('click', () => {
    if (isTyping) return;
    wrapper.classList.toggle('active');

    if (wrapper.classList.contains('active')) {
      btn.innerText = 'Скрыть';
      if (!hasTyped) {
        p.textContent = ''; 
        isTyping = true;
        let i = 0;
        const interval = setInterval(() => {
          p.textContent += fullText.charAt(i);
          i++;
          if (i >= fullText.length) {
            clearInterval(interval);
            isTyping = false;
            hasTyped = true;
          }
        }, 15);
      }
    } else {
      btn.innerText = 'Описание';
    }
  });
});