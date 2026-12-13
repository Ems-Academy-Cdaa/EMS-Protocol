document.addEventListener('DOMContentLoaded', async () => {
    // 1. الحصول على معرف البروتوكول من الرابط (مثلاً: protocol.html?id=cardiac-arrest-adult)
    const urlParams = new URLSearchParams(window.location.search);
    const protocolId = urlParams.get('id') || 'cardiac-arrest-adult'; // افتراضي للتجربة

    try {
        // 2. جلب ملف البيانات (محلياً أو عبر API لاحقاً)
        const response = await fetch(`data/protocols/${protocolId}.json`);
        if (!response.ok) throw new Error("Protocol not found");
        
        const data = await response.json();
        
        // 3. تحديث عنوان الصفحة
        document.getElementById('header-title').textContent = data.title_en;
        document.title = data.title_en + " - CDAA EMS";

        // 4. بناء واجهة المستخدم
        renderProtocol(data);

    } catch (error) {
        document.getElementById('protocol-container').innerHTML = `
            <div style="text-align:center; padding: 50px; color: red;">
                <h2>Error</h2>
                <p>Could not load protocol data. ${error.message}</p>
            </div>
        `;
    }
});

function renderProtocol(data) {
    const container = document.getElementById('protocol-container');
    
    // بناء الهيكل الأساسي
    let html = `
        <div class="protocol-header-card">
            <h1>${data.title_en}</h1>
            <div class="protocol-meta">
                <span class="badge badge-page">Page ${data.source_page}</span>
                <span class="badge badge-age">${data.age_group}</span>
                ${data.provider_level.map(level => `<span class="badge badge-${level.toLowerCase()}">${level}</span>`).join('')}
            </div>
            ${data.algorithm_id ? `<a href="algorithms.html?id=${data.algorithm_id}" class="btn-algo">View Algorithm 🔄</a>` : ''}
        </div>

        <!-- 1. Indications -->
        <div class="accordion">
            <button class="accordion-header">📋 Indications & Assessment</button>
            <div class="accordion-content">
                <h4>Indications:</h4>
                <ul>${data.indications.map(i => `<li>${i}</li>`).join('')}</ul>
                <h4>Assessment:</h4>
                <ul>${data.assessment.map(a => `<li>${a}</li>`).join('')}</ul>
            </div>
        </div>

        <!-- 2. Interventions (مقسمة حسب المستوى) -->
        <div class="accordion">
            <button class="accordion-header">🩺 Interventions</button>
            <div class="accordion-content">
                <div class="provider-section emt-level">
                    <h4>🟦 EMT Interventions</h4>
                    <ul>${data.interventions.EMT.map(i => `<li>${i}</li>`).join('')}</ul>
                </div>
                <div class="provider-section aemt-level">
                    <h4>🟨 AEMT Interventions</h4>
                    <ul>${data.interventions.AEMT.map(i => `<li>${i}</li>`).join('')}</ul>
                </div>
                <div class="provider-section paramedic-level">
                    <h4>🟥 Paramedic Interventions</h4>
                    <ul>${data.interventions.Paramedic.map(i => `<li>${i}</li>`).join('')}</ul>
                </div>
            </div>
        </div>

        <!-- 3. Medications -->
        <div class="accordion">
            <button class="accordion-header">💊 Medications</button>
            <div class="accordion-content">
                <ul>
                    ${data.medications.map(m => `<li><strong>${m.name}:</strong> ${m.dose} <a href="drug.html?id=${m.drug_id}" class="link-drug">(View Drug)</a></li>`).join('')}
                </ul>
            </div>
        </div>

        <!-- 4. Medical Direction (تحذيري) -->
        <div class="accordion important-box">
            <button class="accordion-header">⚠️ Medical Direction</button>
            <div class="accordion-content">
                <ul>${data.medical_direction.map(md => `<li>${md}</li>`).join('')}</ul>
            </div>
        </div>

        <!-- 5. Notes -->
        <div class="accordion">
            <button class="accordion-header">📝 Important Notes</button>
            <div class="accordion-content">
                <ul>${data.notes.map(n => `<li>${n}</li>`).join('')}</ul>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // 5. تفعيل وظيفة الأكورديون (الطي والفتح)
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(acc => {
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
}
