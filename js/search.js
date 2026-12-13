document.addEventListener('DOMContentLoaded', async () => {
    const searchInput = document.getElementById('global-search');
    if (!searchInput) return;
    const searchResults = document.getElementById('search-results');
    let searchDatabase = [];

    // جلب البيانات من الملف الواحد الكبير
    try {
        const response = await fetch('data/protocols.json');
        const data = await response.json();
        
        // تحويل البيانات إلى قائمة مسطحة لتسهيل البحث
        data.sections.forEach(section => {
            section.protocols.forEach(proto => {
                searchDatabase.push({
                    id: proto.id,
                    title: proto.title_en,
                    title_ar: proto.title_ar || proto.title_en, // في حال عدم وجود ترجمة
                    type: section.title_en,
                    page: proto.source_page
                });
            });
        });
    } catch (error) { 
        console.error("Search index load failed:", error); 
    }

    // تفعيل البحث عند الكتابة
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) { 
            searchResults.classList.add('hidden'); 
            return; 
        }
        
        // البحث في الاسم الإنجليزي والعربي
        const filtered = searchDatabase.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.title_ar.includes(query)
        );
        
        if (filtered.length > 0) {
            searchResults.innerHTML = filtered.map(item => `
                <div class="search-item" onclick="window.location.href='protocol.html?id=${item.id}'">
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

    // إخفاء نتائج البحث عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });
});
