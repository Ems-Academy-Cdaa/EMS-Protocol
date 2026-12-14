document.addEventListener('DOMContentLoaded', () => {
    // الوضع الليلي
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        const saved = localStorage.getItem('theme') || 'light';
        if (saved === 'dark') { document.documentElement.setAttribute('data-theme', 'dark'); themeBtn.textContent = '☀️'; }
        themeBtn.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) { document.documentElement.removeAttribute('data-theme'); localStorage.setItem('theme', 'light'); themeBtn.textContent = '🌙'; }
            else { document.documentElement.setAttribute('data-theme', 'dark'); localStorage.setItem('theme', 'dark'); themeBtn.textContent = '☀️'; }
        });
    }

    // اللغة
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        const saved = localStorage.getItem('lang') || 'ar';
        function apply(lang) {
            const isAr = lang === 'ar';
            document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
            document.documentElement.setAttribute('lang', isAr ? 'ar' : 'en');
            langBtn.textContent = isAr ? 'EN' : 'AR';
        }
        apply(saved);
        langBtn.addEventListener('click', () => {
            const isAr = document.documentElement.getAttribute('lang') === 'ar';
            localStorage.setItem('lang', isAr ? 'en' : 'ar');
            apply(isAr ? 'en' : 'ar');
        });
    }
});
