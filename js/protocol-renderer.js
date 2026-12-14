document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const container = document.getElementById('protocol-container');
    if (!id) { container.innerHTML = '<p style="padding:20px;">الرجاء اختيار بروتوكول</p>'; return; }

    try {
        const res = await fetch('data/protocols.json');
        const data = await res.json();
        let protocol = null;
        data.sections.forEach(s => { const f = s.protocols.find(p => p.id === id); if (f) protocol = f; });
        if (!protocol) throw new Error('Not found');

        document.getElementById('header-title').textContent = protocol.title_en;
        let html = `
            <div style="background:var(--card);padding:20px;margin:20px;border-radius:16px;text-align:center;box-shadow:var(--shadow);">
                <h1 style="color:var(--cdaa-blue);">${protocol.title_en}</h1>
                <p>صفحة ${protocol.source_page} - ${protocol.age_group}</p>
            </div>
            <div class="accordion">
                <button class="accordion-header">المؤشرات والتقييم</button>
                <div class="accordion-content">
                    <h4>Indications:</h4><ul>${(protocol.indications||[]).map(i=>`<li>${i}</li>`).join('')}</ul>
                    <h4>Assessment:</h4><ul>${(protocol.assessment||[]).map(i=>`<li>${i}</li>`).join('')}</ul>
                </div>
            </div>
            <div class="accordion">
                <button class="accordion-header">التدخلات</button>
                <div class="accordion-content">
                    <div class="provider-emt"><h4>EMT</h4><ul>${(protocol.interventions?.EMT||[]).map(i=>`<li>${i}</li>`).join('')}</ul></div>
                    <div class="provider-aemt"><h4>AEMT</h4><ul>${(protocol.interventions?.AEMT||[]).map(i=>`<li>${i}</li>`).join('')}</ul></div>
                    <div class="provider-paramedic"><h4>Paramedic</h4><ul>${(protocol.interventions?.Paramedic||[]).map(i=>`<li>${i}</li>`).join('')}</ul></div>
                </div>
            </div>
        `;
        container.innerHTML = html;
        document.querySelectorAll('.accordion-header').forEach(btn => {
            btn.addEventListener('click', function() {
                this.classList.toggle('active');
                const content = this.nextElementSibling;
                content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + 'px';
            });
        });
    } catch(e) { container.innerHTML = '<p style="padding:20px;">لم يتم العثور على البروتوكول</p>'; }
});
