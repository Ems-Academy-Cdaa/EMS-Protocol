document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('global-search');
    const searchResults = document.getElementById('search-results');

    // بيانات تجريبية (ستستبدل بملف JSON ضخم لاحقاً)
    const mockDatabase = [
        { title: "Cardiac Arrest (Adult)", type: "Protocol", page: 119 },
        { title: "Cardiac Arrest (Pediatric)", type: "Protocol", page: 123 },
        { title: "Asthma / COPD (Adult)", type: "Protocol", page: 47 },
        { title: "Epinephrine (Adrenaline)", type: "Drug", page: 247 },
        { title: "Hypoglycemia (Adult)", type: "Protocol", page: 48 },
        { title: "Hypoglycemia (Pediatric)", type: "Protocol", page: 50 },
        { title: "Chest Pain / MI", type: "Protocol", page: 143 },
        { title: "Defibrillation", type: "Skill", page: 307 }
    ];

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            searchResults.classList.add('hidden');
            return;
        }

        const filtered = mockDatabase.filter(item => 
            item.title.toLowerCase().includes(query)
        );

        if (filtered.length > 0) {
            searchResults.innerHTML = filtered.map(item => `
                <div class="search-item">
                    <strong>${item.title}</strong><br>
                    <small style="color: #888;">${item.type} - Page ${item.page}</small>
                </div>
            `).join('');
            searchResults.classList.remove('hidden');
        } else {
            searchResults.innerHTML = `<div class="search-item">No results found</div>`;
            searchResults.classList.remove('hidden');
        }
    });

    // إخفاء النتائج عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });
});
