document.addEventListener('DOMContentLoaded', async () => {
    const input = document.getElementById('search');
    const dropdown = document.getElementById('search-dropdown');
    if (!input) return;
    let items = [];

    try {
        const pr = await (await fetch('data/protocols.json')).json();
        pr.sections.forEach(s => s.protocols.forEach(p => items.push({ title: p.title_ar || p.title_en, type: 'بروتوكول', page: p.source_page, url: `protocol.html?id=${p.id}` })));
    } catch(e){}
    try {
        const dr = await (await fetch('data/drugs.json')).json();
        dr.forEach(d => items.push({ title: d.generic_name, type: 'دواء', page: d.page_ref, url: `drugs.html?id=${d.id}` }));
    } catch(e){}
    try {
        const sk = await (await fetch('data/skills.json')).json();
        sk.forEach(s => items.push({ title: s.title_ar || s.title_en, type: 'مهارة', page: s.source_page, url: `protocol.html?id=${s.id}` }));
    } catch(e){}

    input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        if (q.length < 2) { dropdown.classList.add('hidden'); return; }
        const res = items.filter(i => i.title.toLowerCase().includes(q));
        dropdown.innerHTML = res.slice(0, 15).map(i => `
            <div class="search-item" onclick="location.href='${i.url}'">
                <div><strong>${i.title}</strong><br><small>صفحة ${i.page}</small></div>
                <span class="badge-type">${i.type}</span>
            </div>
        `).join('') || '<div class="search-item">لا توجد نتائج</div>';
        dropdown.classList.remove('hidden');
    });
    document.addEventListener('click', e => {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.add('hidden');
    });
});
