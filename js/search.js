document.addEventListener('DOMContentLoaded', async () => {
    const input = document.getElementById('search');
    const dropdown = document.getElementById('search-dropdown');
    if (!input) return;

    let allItems = [];

    async function loadAll() {
        // 1. البروتوكولات
        try {
            const r = await fetch('data/protocols.json');
            const d = await r.json();
            d.sections.forEach(s => s.protocols.forEach(p => {
                allItems.push({ title: p.title_en, type: 'بروتوكول', page: p.source_page, url: `protocol.html?id=${p.id}` });
            }));
        } catch(e){}
        // 2. الأدوية
        try {
            const r = await fetch('data/drugs.json');
            const d = await r.json();
            d.forEach(dr => {
                allItems.push({ title: dr.generic_name, type: 'دواء', page: dr.page_ref, url: `drugs.html?id=${dr.id}` });
            });
        } catch(e){}
        // 3. المهارات
        try {
            const r = await fetch('data/skills.json');
            const d = await r.json();
            d.forEach(sk => {
                allItems.push({ title: sk.title_en, type: 'مهارة', page: sk.source_page, url: `protocol.html?id=${sk.id}` });
            });
        } catch(e){}
    }

    await loadAll();

    input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        if (q.length < 2) { dropdown.classList.add('hidden'); return; }
        const results = allItems.filter(i => i.title.toLowerCase().includes(q));
        dropdown.innerHTML = results.slice(0, 15).map(i => `
            <div class="search-item" onclick="window.location.href='${i.url}'">
                <div><strong>${i.title}</strong><br><small>صفحة ${i.page}</small></div>
                <span class="badge-type">${i.type}</span>
            </div>
        `).join('') || '<div class="search-item">لا توجد نتائج</div>';
        dropdown.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.add('hidden');
    });
});
