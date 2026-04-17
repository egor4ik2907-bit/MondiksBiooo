// База данных твоих клипов
const clipsData = [
    {
        id: 1,
        title: "Наруто: Эпичный момент",
        category: "action",
        preview: "https://via.placeholder.com/300x180", // Ссылка на картинку-превью
        fileUrl: "ССЫЛКА_НА_ТВОЙ_ФАЙЛ_В_ОБЛАКЕ.mp4"
    },
    {
        id: 2,
        title: "Твое имя: Пейзаж",
        category: "romance",
        preview: "https://via.placeholder.com/300x180",
        fileUrl: "ССЫЛКА_2.mp4"
    }
];

const grid = document.getElementById('clipsGrid');
const searchInput = document.getElementById('searchInput');
const catBtns = document.querySelectorAll('.cat-btn');

function displayClips(filter = 'all', query = '') {
    grid.innerHTML = '';
    
    const filtered = clipsData.filter(clip => {
        const matchesCat = filter === 'all' || clip.category === filter;
        const matchesSearch = clip.title.toLowerCase().includes(query.toLowerCase());
        return matchesCat && matchesSearch;
    });

    filtered.forEach(clip => {
        const card = `
            <div class="clip-card">
                <img src="${clip.preview}" alt="${clip.title}" class="clip-preview">
                <div class="clip-info">
                    <h3>${clip.title}</h3>
                    <a href="${clip.fileUrl}" download class="download-btn">Скачать MP4</a>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// Поиск
searchInput.addEventListener('input', (e) => {
    displayClips('all', e.target.value);
});

// Категории
catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        displayClips(btn.dataset.category);
    });
});

// Инициализация
displayClips();