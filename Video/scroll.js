document.addEventListener('DOMContentLoaded', () => {
    // 1. Скролл-анимация
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-left, .reveal-right, .reveal-fade').forEach(el => observer.observe(el));

    // 2. Типинг-эффект
    const typingIntervals = new Map();

    document.querySelectorAll('.toggle-btn').forEach((btn, index) => {
        const wrapper = btn.previousElementSibling;
        const p = wrapper.querySelector('p');
        const text = p.innerText;
        p.innerText = ''; 
        p.classList.add('typewriter-text');

        btn.addEventListener('click', function() {
            const isOpening = !wrapper.classList.contains('expanded');
            if (typingIntervals.has(index)) clearInterval(typingIntervals.get(index));

            this.classList.toggle('active');
            wrapper.classList.toggle('expanded');

            if (isOpening) {
                this.innerHTML = 'Скрыть <i class="fa-solid fa-chevron-up"></i>';
                p.classList.add('typing');
                let i = 0;
                p.innerText = '';
                const interval = setInterval(() => {
                    if (i < text.length) {
                        p.innerText += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(interval);
                        p.classList.remove('typing');
                    }
                }, 15);
                typingIntervals.set(index, interval);
            } else {
                this.innerHTML = 'Читать описание <i class="fa-solid fa-chevron-down"></i>';
                setTimeout(() => { p.innerText = ''; }, 600);
            }
        });
    });

    // 3. Частицы
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();

    class Particle {
        constructor() { this.init(); }
        init() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = Math.random() * 0.2 - 0.1;
            this.speedY = Math.random() * 0.2 - 0.1;
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0 || this.y > canvas.height || this.y < 0) this.init();
        }
        draw() {
            const h = (this.x / canvas.width) * 180;
            ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
            ctx.fillStyle = `hsla(${h}, 100%, 70%, 0.2)`; ctx.fill();
        }
    }
    for(let i=0; i<60; i++) particles.push(new Particle());
    const animate = () => {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    };
    animate();
});