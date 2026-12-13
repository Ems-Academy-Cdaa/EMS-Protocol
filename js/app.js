document.addEventListener('DOMContentLoaded', () => {
    // 1. إدارة الوضع الليلي (Theme)
    const themeToggleBtn = document.getElementById('theme-toggle');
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

    // 2. إدارة اللغة (Language AR/EN)
    const langToggleBtn = document.getElementById('lang-toggle');
    const currentLang = localStorage.getItem('lang') || 'en';
    let isArabic = false;

    function applyLanguage(lang) {
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
            langToggleBtn.textContent = 'EN'; // Show EN to switch back
            isArabic = true;
            // تغيير نصوص الأزرار
            document.querySelectorAll('.card-title').forEach(el => {
                el.textContent = el.getAttribute('data-ar');
            });
            document.getElementById('global-search').placeholder = "ابحث عن بروتوكول، دواء، أو أعراض...";
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', 'en');
            langToggleBtn.textContent = 'AR';
            isArabic = false;
            document.querySelectorAll('.card-title').forEach(el => {
                el.textContent = el.getAttribute('data-en');
            });
            document.getElementById('global-search').placeholder = "Search protocols, drugs, symptoms...";
        }
    }

    // تطبيق اللغة المحفوظة عند البدء
    applyLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
        let newLang = isArabic ? 'en' : 'ar';
        localStorage.setItem('lang', newLang);
        applyLanguage(newLang);
    });
});
