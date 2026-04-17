const initStatsCounter = () => {
    const counters = document.querySelectorAll('.stat-value');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 100;

        const updateCount = () => {
            if (count < target) {
                count += speed;
                counter.innerText = Math.ceil(count).toLocaleString();
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target.toLocaleString();
            }
        };
        updateCount();
    });
};

// Запуск при скролле (Intersection Observer)
const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        initStatsCounter();
        statsObserver.disconnect();
    }
}, { threshold: 0.1 });

const targetBlock = document.querySelector('.stats-container-bottom');
if (targetBlock) statsObserver.observe(targetBlock);