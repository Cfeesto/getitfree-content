// Load article cards
(function() {
    const grid = document.getElementById('articleGrid');
    if (!grid) return;

    grid.innerHTML = ARTICLES.map(a => `
        <a href="articles/${a.slug}.html" class="article-card">
            <span class="tag">${a.tag}</span>
            <h3>${a.title}</h3>
            <p>${a.summary}</p>
        </a>
    `).join('');

    // Search functionality
    const search = document.getElementById('search');
    if (search) {
        search.addEventListener('input', function(e) {
            const q = e.target.value.toLowerCase();
            const cards = grid.querySelectorAll('.article-card');
            cards.forEach((card, i) => {
                const match = ARTICLES[i].title.toLowerCase().includes(q) ||
                              ARTICLES[i].summary.toLowerCase().includes(q) ||
                              ARTICLES[i].tag.toLowerCase().includes(q);
                card.style.display = match ? '' : 'none';
            });
        });
    }
})();
