document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('drugs-list');
    const searchInput = document.getElementById('drug-search');
    let drugsData = [];

    try {
        const response = await fetch('data/drugs.json');
        drugsData = await response.json();
        renderDrugs(drugsData);
    } catch (error) { container.innerHTML = `<p style="color:red;">Failed to load drugs data.</p>`; }

    function renderDrugs(drugs) {
        if (drugs.length === 0) { container.innerHTML = '<p>No drugs found.</p>'; return; }
        container.innerHTML = drugs.map(drug => `
            <div class="drug-card">
                <h4>${drug.generic_name}</h4>
                <div class="drug-class">${drug.class}</div>
                <div class="drug-details">
                    <p><strong>Indications:</strong> ${drug.indications.join(', ')}</p>
                    <p><strong>Adult Dose:</strong> ${drug.adult_dose}</p>
                    <p><strong>Pediatric Dose:</strong> ${drug.pediatric_dose || 'N/A'}</p>
                    <p><strong>Route:</strong> ${drug.route}</p>
                    <p class="note" style="margin-top:10px; font-size:0.8rem; color:#888;">Ref: Page ${drug.page_ref}</p>
                </div>
            </div>
        `).join('');
    }

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = drugsData.filter(d => d.generic_name.toLowerCase().includes(query) || d.class.toLowerCase().includes(query));
        renderDrugs(filtered);
    });
});
