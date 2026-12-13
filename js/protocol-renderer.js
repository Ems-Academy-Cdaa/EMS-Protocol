document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const protocolId = urlParams.get('id');
    if (!protocolId) { document.getElementById('protocol-container').innerHTML = '<p>No protocol specified.</p>'; return; }

    try {
        const response = await fetch(`data/protocols/${protocolId}.json`);
        if (!response.ok) throw new Error("Protocol not found");
        const data = await response.json();
        document.getElementById('header-title').textContent = data.title_en;
        document.title = data.title_en + " - CDAA EMS";

        const container = document.getElementById('protocol-container');
        let html = `
            <div class="protocol-header-card">
                <h1>${data.title_en}</h1>
                <div class="protocol-meta">
                    <span class="badge badge-page">Page ${data.source_page}</span>
                    <span class="badge badge-age">${data.age_group}</span>
                    ${data.provider_level.map(level => `<span class="badge badge-${level.toLowerCase()}">${level}</span>`).join('')}
                </div>
                ${data.algorithm_id ? `<a href="algorithm.html?id=${data.algorithm_id}" class="btn-algo">View Algorithm 🔄</a>` : ''}
            </div>
            <div class="accordion">
                <button class="accordion-header">📋 Indications & Assessment</button>
                <div class="accordion-content">
                    <h4>Indications:</h4>
                    <ul>${data.indications.map(i => `<li>${i}</li>`).join('')}</ul>
                    <h4>Assessment:</h4>
                    <ul>${data.assessment.map(a => `<li>${a}</li>`).join('')}</ul>
                </div>
            </div>
            <div class="accordion">
                <button class="accordion-header">🩺 Interventions</button>
                <div class="accordion-content">
                    <div class="provider-section emt-level"><h4>🟦 EMT Interventions</h4><ul>${data.interventions.EMT.map(i => `<li>${i}</li>`).join('')}</ul></div>
                    <div class="provider-section aemt-level"><h4>🟨 AEMT Interventions</h4><ul>${data.interventions.AEMT.map(i => `<li>${i}</li>`).join('')}</ul></div>
                    <div class="provider-section paramedic-level"><h4>🟥 Paramedic Interventions</h4><ul>${data.interventions.Paramedic.map(i => `<li>${i}</li>`).join('')}</ul></div>
                </div>
            </div>
            <div class="accordion">
                <button class="accordion-header">💊 Medications</button>
                <div class="accordion-content">
                    <ul>${data.medications.map(m => `<li><strong>${m.name}:</strong> ${m.dose} <a href="drugs.html" class="link-drug">(View Drug)</a></li>`).join('')}</ul>
                </div>
            </div>
            <div class="accordion important-box">
                <button class="accordion-header">⚠️ Medical Direction</button>
                <div class="accordion-content"><ul>${data.medical_direction.map(md => `<li>${md}</li>`).join('')}</ul></div>
            </div>
            <div class="accordion">
                <button class="accordion-header">📝 Important Notes</button>
                <div class="accordion-content"><ul>${data.notes.map(n => `<li>${n}</li>`).join('')}</ul></div>
            </div>
        `;
        container.innerHTML = html;

        document.querySelectorAll('.accordion-header').forEach(acc => {
            acc.addEventListener('click', function() {
                this.classList.toggle('active');
                const panel = this.nextElementSibling;
                if (panel.style.maxHeight) { panel.style.maxHeight = null; }
                else { panel.style.maxHeight = panel.scrollHeight + "px"; }
            });
        });
    } catch (error) {
        document.getElementById('protocol-container').innerHTML = `<div style="text-align:center; padding: 50px; color: red;"><h2>Error</h2><p>${error.message}</p></div>`;
    }
});
