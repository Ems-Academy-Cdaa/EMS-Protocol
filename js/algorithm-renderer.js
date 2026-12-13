document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const algoId = urlParams.get('id') || 'algo-cardiac-arrest';
    const container = document.getElementById('algorithm-container');

    try {
        const response = await fetch(`data/algorithms/${algoId}.json`);
        if (!response.ok) throw new Error("Algorithm not found");
        const data = await response.json();
        
        let currentStepId = data.startStep;
        let history = [];

        function renderStep(stepId) {
            const step = data.steps[stepId];
            if (!step) { container.innerHTML = '<p>Step not found.</p>'; return; }

            let html = `
                <div class="algo-step">
                    <h4>${step.title || 'Step'}</h4>
                    <p>${step.text}</p>
            `;
            if (step.type === 'decision') {
                html += `<div class="algo-actions">
                            <button class="btn-decision btn-yes" onclick="nextStep('${step.yes}')">✅ Yes</button>
                            <button class="btn-decision btn-no" onclick="nextStep('${step.no}')">❌ No</button>
                         </div>`;
            } else if (step.type === 'action') {
                html += `<div class="algo-actions">
                            <button class="btn-decision btn-reset" onclick="nextStep('${step.next}')">Next ➡️</button>
                         </div>`;
            } else if (step.type === 'end') {
                html += `<div class="algo-actions">
                            <button class="btn-decision btn-reset" onclick="resetAlgo()">🔄 Restart Algorithm</button>
                            <a href="protocol.html?id=${data.protocolId}" class="btn-decision btn-yes" style="text-decoration:none; display:flex; align-items:center; justify-content:center;">📋 Back to Protocol</a>
                         </div>`;
            }
            html += `</div>`;
            
            // إضافة زر العودة للخطوة السابقة
            if (history.length > 0) {
                html += `<button class="btn-decision btn-no" style="margin-top:10px;" onclick="prevStep()">← Previous Step</button>`;
            }

            container.innerHTML = html;
        }

        window.nextStep = (stepId) => {
            if (stepId) { history.push(currentStepId); currentStepId = stepId; renderStep(currentStepId); }
        };
        window.prevStep = () => {
            if (history.length > 0) { currentStepId = history.pop(); renderStep(currentStepId); }
        };
        window.resetAlgo = () => { history = []; currentStepId = data.startStep; renderStep(currentStepId); };

        renderStep(currentStepId);

    } catch (error) {
        container.innerHTML = `<p style="color:red;">Error loading algorithm: ${error.message}</p>`;
    }
});
