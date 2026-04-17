document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.bento-item');
    const wrapper = document.querySelector('.main-wrapper');

    // 1. ИНТЕРАКТИВНЫЙ ФОН (Параллакс)
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) * 0.01;
        const y = (e.clientY - window.innerHeight / 2) * 0.01;
        
        document.querySelector('.main-glow').style.transform = `translate(calc(-50% + ${x*2}px), calc(-50% + ${y*2}px)) rotate(${x}deg)`;
        
        if (window.innerWidth > 768) {
            wrapper.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg)`;
        }
    });

    // 2. ЭФФЕКТЫ ПЕРЕХОДА
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href.startsWith('http')) return; // Внешние ссылки не анимируем

            e.preventDefault();

            // Глитч и разлет
            this.classList.add('clicked');
            document.body.style.animation = 'shake 0.2s infinite';

            links.forEach(item => {
                if (item !== this) {
                    const rect = this.getBoundingClientRect();
                    const itemRect = item.getBoundingClientRect();
                    if (itemRect.top < rect.top) item.classList.add('item-pushed-up');
                    else item.classList.add('item-pushed-down');
                }
            });

            document.querySelector('.profile-section').style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = href;
            }, 600);
        });
    });

    // 3. ЧАСТИЦЫ (Для динамики фона)
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() { this.init(); }
        init() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.speed = Math.random() * 0.2 + 0.1;
            this.alpha = Math.random() * 0.3;
        }
        update() {
            this.y -= this.speed;
            if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
            ctx.fillRect(this.x, this.y, 1, 1);
        }
    }
    for(let i=0; i<60; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0,0,canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
});