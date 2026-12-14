document.addEventListener('DOMContentLoaded', async () => {
    const sectionsContainer = document.getElementById('sections-container');
    const searchInput = document.getElementById('global-search');
    const searchResults = document.getElementById('search-results');

    let allData = [];

    // 1. تحميل البروتوكولات
    try {
        const res = await fetch('data/protocols.json');
        const data = await res.json();
        data.sections.forEach(sec => {
            // بناء قسم في الصفحة
            const secDiv = document.createElement('div');
            secDiv.className = 'section-card';
            let protocolsHtml = sec.protocols.map(p => 
                `<li><a href="protocol.html?id=${p.id}">${p.title_en} <span class="page">Page ${p.source_page}</span></a></li>`
            ).join('');
            secDiv.innerHTML = `<div class="section-header">${sec.icon} ${sec.title_en}</div><ul class="protocol-list">${protocolsHtml}</ul>`;
            sectionsContainer.appendChild(secDiv);

            // إضافة للبحث
            sec.protocols.forEach(p => {
                allData.push({ id: p.id, title: p.title_en, type: 'Protocol', page: p.source_page, url: `protocol.html?id=${p.id}` });
            });
        });
    } catch (e) { console.error(e); }

    // 2. تحميل الأدوية
    try {
        const res = await fetch('data/drugs.json');
        const drugs = await res.json();
        drugs.forEach(d => {
            allData.push({ id: d.id, title: d.generic_name, type: 'Drug', page: d.page_ref, url: `drugs.html?id=${d.id}` });
        });
    } catch (e) { console.error(e); }

    // 3. تحميل المهارات
    try {
        const res = await fetch('data/skills.json');
        const skills = await res.json();
        skills.forEach(s => {
            allData.push({ id: s.id, title: s.title_en, type: 'Skill', page: s.source_page, url: `protocol.html?id=${s.id}` }); // حالياً المهارات تعرض عبر نفس الصفحة
        });
    } catch (e) { console.error(e); }

    // 4. محرك البحث الشامل
    searchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        if (q.length < 2) { searchResults.classList.add('hidden'); return; }
        
        const filtered = allData.filter(item => item.title.toLowerCase().includes(q));
        
        if (filtered.length > 0) {
            searchResults.innerHTML = filtered.slice(0, 15).map(item => `
                <div class="search-item" onclick="window.location.href='${item.url}'">
                    <div>
                        <strong>${item.title}</strong>
                        <br><small>Page ${item.page}</small>
                    </div>
                    <span class="badge-type">${item.type}</span>
                </div>
            `).join('');
            searchResults.classList.remove('hidden');
        } else {
            searchResults.innerHTML = `<div class="search-item">لا توجد نتائج</div>`;
            searchResults.classList.remove('hidden');
        }
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) searchResults.classList.add('hidden');
    });
});
