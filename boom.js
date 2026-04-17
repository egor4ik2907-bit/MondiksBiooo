document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.bento-item');
    const wrapper = document.querySelector('.main-wrapper');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href.startsWith('http')) return;

            e.preventDefault();

            // 1. Включаем глитч на кнопке
            this.classList.add('clicked');

            // 2. Добавляем "шум" всему экрану
            document.body.style.animation = 'shake 0.2s infinite';
            document.body.style.filter = 'contrast(1.2) brightness(1.1)';

            // 3. Расталкиваем остальные элементы с задержкой
            links.forEach(item => {
                if (item !== this) {
                    const rect = this.getBoundingClientRect();
                    const itemRect = item.getBoundingClientRect();
                    
                    if (itemRect.top < rect.top) {
                        item.classList.add('item-pushed-up');
                    } else {
                        item.classList.add('item-pushed-down');
                    }
                }
            });

            // Плавное исчезновение профиля
            const profile = document.querySelector('.profile-section');
            profile.style.transition = '0.4s';
            profile.style.opacity = '0';
            profile.style.filter = 'blur(10px)';

            // 4. Переход на страницу
            setTimeout(() => {
                window.location.href = href;
            }, 600); // Оптимальное время, чтобы глаз успел считать глитч
        });
    });
});