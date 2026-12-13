document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const protocolId = urlParams.get('id');
    
    if (!protocolId) { 
        document.getElementById('protocol-container').innerHTML = '<p style="text-align:center; padding:20px;">No protocol specified.</p>'; 
        return; 
    }

    try {
        // جلب البيانات من الملف الواحد الكبير
        const response = await fetch('data/protocols.json');
        const data = await response.json();
        
        // البحث عن البروتوكول المطلوب داخل الأقسام
        let protocolData = null;
        data.sections.forEach(sec => {
            const found = sec.protocols.find(p => p.id === protocolId);
            if (found) protocolData = found;
        });

        if (!protocolData) throw new Error("Protocol not found in database");

        // تحديث العنوان
        document.getElementById('header-title').textContent = protocolData.title_en;
        document.title = protocolData.title_en + " - CDAA EMS";

        // بناء واجهة المستخدم
        const container = document.getElementById('protocol-container');
        let html = `
            <div class="protocol-header-card">
                <h1>${protocolData.title_en}</h1>
                <div class="protocol-meta">
                    <span class="badge badge-page">Page ${protocolData.source_page}</span>
                    <span class="badge badge-age">${protocolData.age_group}</span>
                    ${(protocolData.provider_level || ["EMT", "AEMT", "Paramedic"]).map(level => `<span class="badge badge-${level.toLowerCase()}">${level}</span>`).join('')}
                </div>
                ${protocolData.algorithm_id ? `<a href="algorithm.html?id=${protocolData.algorithm_id}" class="btn-algo">View Algorithm 🔄</a>` : ''}
            </div>
            
            <div class="accordion">
                <button class="accordion-header">📋 Indications & Assessment</button>
                <div class="accordion-content">
                    ${protocolData.indications && protocolData.indications.length > 0 ? `<h4>Indications:</h4><ul>${protocolData.indications.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
                    ${protocolData.assessment && protocolData.assessment.length > 0 ? `<h4>Assessment:</h4><ul>${protocolData.assessment.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
                </div>
            </div>

            <div class="accordion">
                <button class="accordion-header">🩺 Interventions</button>
                <div class="accordion-content">
                    ${protocolData.interventions && protocolData.interventions.EMT && protocolData.interventions.EMT.length > 0 ? 
                        `<div class="provider-section emt-level"><h4>🟦 EMT Interventions</h4><ul>${protocolData.interventions.EMT.map(i => `<li>${i}</li>`).join('')}</ul></div>` : ''}
                    
                    ${protocolData.interventions && protocolData.interventions.AEMT && protocolData.interventions.AEMT.length > 0 ? 
                        `<div class="provider-section aemt-level"><h4>🟨 AEMT Interventions</h4><ul>${protocolData.interventions.AEMT.map(i => `<li>${i}</li>`).join('')}</ul></div>` : ''}
                    
                    ${protocolData.interventions && protocolData.interventions.Paramedic && protocolData.interventions.Paramedic.length > 0 ? 
                        `<div class="provider-section paramedic-level"><h4>🟥 Paramedic Interventions</h4><ul>${protocolData.interventions.Paramedic.map(i => `<li>${i}</li>`).join('')}</ul></div>` : ''}
                </div>
            </div>

            ${protocolData.medications && protocolData.medications.length > 0 ? `
            <div class="accordion">
                <button class="accordion-header">💊 Medications</button>
                <div class="accordion-content">
                    <ul>${protocolData.medications.map(m => `<li><strong>${m.name}:</strong> ${m.dose} <a href="drugs.html" class="link-drug">(View Drug)</a></li>`).join('')}</ul>
                </div>
            </div>` : ''}

            ${protocolData.medical_direction && protocolData.medical_direction.length > 0 ? `
            <div class="accordion important-box">
                <button class="accordion-header">⚠️ Medical Direction</button>
                <div class="accordion-content"><ul>${protocolData.medical_direction.map(md => `<li>${md}</li>`).join('')}</ul></div>
            </div>` : ''}

            ${protocolData.notes && protocolData.notes.length > 0 ? `
            <div class="accordion">
                <button class="accordion-header">📝 Important Notes</button>
                <div class="accordion-content"><ul>${protocolData.notes.map(n => `<li>${n}</li>`).join('')}</ul></div>
            </div>` : ''}
        `;
        container.innerHTML = html;

        // تفعيل الأكورديون (الطي والفتح)
        document.querySelectorAll('.accordion-header').forEach(acc => {
            acc.addEventListener('click', function() {
                this.classList.toggle('active');
                const panel = this.nextElementSibling;
                if (panel.style.maxHeight) { 
                    panel.style.maxHeight = null; 
                } else { 
                    panel.style.maxHeight = panel.scrollHeight + "px"; 
                }
            });
        });

    } catch (error) {
        document.getElementById('protocol-container').innerHTML = `
            <div style="text-align:center; padding: 50px; color: red;">
                <h2>Error Loading Protocol</h2>
                <p>${error.message}</p>
                <br>
                <a href="index.html" class="btn-primary" style="text-decoration:none;">Go Back Home</a>
            </div>
        `;
    }
});
