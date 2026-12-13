document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.textContent = '☀️';
        }
        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.textContent = '🌙';
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.textContent = '☀️';
            }
        });
    }

    // Language Toggle
    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
        const currentLang = localStorage.getItem('lang') || 'en';
        let isArabic = false;
        function applyLanguage(lang) {
            if (lang === 'ar') {
                document.documentElement.setAttribute('dir', 'rtl');
                document.documentElement.setAttribute('lang', 'ar');
                langToggleBtn.textContent = 'EN';
                isArabic = true;
                document.querySelectorAll('.card-title').forEach(el => {
                    if(el.getAttribute('data-ar')) el.textContent = el.getAttribute('data-ar');
                });
                const searchInp = document.getElementById('global-search');
                if(searchInp) searchInp.placeholder = "ابحث عن بروتوكول، دواء، أو أعراض...";
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
                document.documentElement.setAttribute('lang', 'en');
                langToggleBtn.textContent = 'AR';
                isArabic = false;
                document.querySelectorAll('.card-title').forEach(el => {
                    if(el.getAttribute('data-en')) el.textContent = el.getAttribute('data-en');
                });
                const searchInp = document.getElementById('global-search');
                if(searchInp) searchInp.placeholder = "Search protocols, drugs, symptoms...";
            }
        }
        applyLanguage(currentLang);
        langToggleBtn.addEventListener('click', () => {
            let newLang = isArabic ? 'en' : 'ar';
            localStorage.setItem('lang', newLang);
            applyLanguage(newLang);
        });
    }
});
