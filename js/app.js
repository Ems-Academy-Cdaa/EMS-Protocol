document.addEventListener('DOMContentLoaded', () => {
    // Theme
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') { document.documentElement.setAttribute('data-theme', 'dark'); themeBtn.textContent = '☀️'; }
        themeBtn.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) { document.documentElement.removeAttribute('data-theme'); localStorage.setItem('theme', 'light'); themeBtn.textContent = '🌙'; }
            else { document.documentElement.setAttribute('data-theme', 'dark'); localStorage.setItem('theme', 'dark'); themeBtn.textContent = '☀️'; }
        });
    }

    // Language
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        const savedLang = localStorage.getItem('lang') || 'en';
        let isArabic = savedLang === 'ar';
        
        function applyLang(lang) {
            if (lang === 'ar') {
                document.documentElement.setAttribute('dir', 'rtl');
                document.documentElement.setAttribute('lang', 'ar');
                langBtn.textContent = 'EN';
                document.querySelectorAll('[data-ar]').forEach(el => el.textContent = el.getAttribute('data-ar'));
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
                document.documentElement.setAttribute('lang', 'en');
                langBtn.textContent = 'AR';
                document.querySelectorAll('[data-en]').forEach(el => el.textContent = el.getAttribute('data-en'));
            }
        }
        applyLang(savedLang);
        langBtn.addEventListener('click', () => {
            isArabic = !isArabic;
            localStorage.setItem('lang', isArabic ? 'ar' : 'en');
            applyLang(isArabic ? 'ar' : 'en');
        });
    }
});
