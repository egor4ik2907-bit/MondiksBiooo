// Открытие меню по клику
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // Останавливаем клик, чтобы не закрылось сразу
    const dropdown = btn.nextElementSibling;
    
    // Закрываем все остальные меню
    document.querySelectorAll('.dropdown-list').forEach(list => {
      if (list !== dropdown) list.classList.remove('show');
    });
    
    // Открываем/закрываем текущее
    dropdown.classList.toggle('show');
  });
});

// Закрываем меню, если кликнули в любое другое место на экране
window.addEventListener('click', () => {
  document.querySelectorAll('.dropdown-list').forEach(list => {
    list.classList.remove('show');
  });
});

// ФОНОВЫЕ ЧАСТИЦЫ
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