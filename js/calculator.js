document.addEventListener('DOMContentLoaded', () => {
    const weightInput = document.getElementById('calc-weight');
    const drugSelect = document.getElementById('calc-drug');
    const calcBtn = document.getElementById('calc-btn');
    const resultDiv = document.getElementById('calc-result');

    // قواعد البيانات التجريبية للجرعات (مستخرجة من البروتوكول)
    const drugDatabase = {
        epinephrine: { dosePerKg: 0.01, unit: 'mg', maxDose: 1, concentration: '1:10,000 (0.1 mg/mL)', route: 'IV/IO', ref: 'Page 247' },
        amiodarone: { dosePerKg: 5, unit: 'mg', maxDose: 300, concentration: '50 mg/mL', route: 'IV/IO', ref: 'Page 238' }
    };

    calcBtn.addEventListener('click', () => {
        const weight = parseFloat(weightInput.value);
        const selectedDrug = drugSelect.value;
        
        if (!weight || weight <= 0) { alert("Please enter a valid weight."); return; }
        if (!selectedDrug) { alert("Please select a drug."); return; }

        const drug = drugDatabase[selectedDrug];
        let calculatedDose = weight * drug.dosePerKg;
        let isCapped = false;

        if (calculatedDose > drug.maxDose) {
            calculatedDose = drug.maxDose;
            isCapped = true;
        }

        resultDiv.classList.remove('hidden');
        resultDiv.innerHTML = `
            <strong>Calculation Result:</strong><br>
            Dose: <strong>${calculatedDose.toFixed(2)} ${drug.unit}</strong> ${isCapped ? '(Capped at Max Dose)' : ''}<br>
            Route: ${drug.route}<br>
            Concentration: ${drug.concentration}<br>
            <small>Reference: ${drug.ref}</small><br>
            <small style="color:#888; display:block; margin-top:10px;">⚠️ This is a helper tool. Always verify against the official protocol.</small>
        `;
    });
});
