/**
 * UI Internationalization (i18n)
 * Supports: English (en), Urdu (ur), Arabic (ar)
 * Usage: applyUILanguage('ur')
 */

const UI_STRINGS = {
    en: {
        // Navigation
        nav_home: 'Home',
        nav_search: 'Search',
        nav_explorer: 'Explorer',
        nav_duas: 'Duas',
        nav_laws: 'Laws',
        nav_bookmarks: 'Bookmarks',
        nav_surahs: 'Surahs',
        // Hero
        hero_title: 'Experience the Divine Guidance',
        hero_subtitle: 'A premium, modern platform for exploring the Holy Quran, Islamic Laws, and authentic Duas.',
        hero_btn_start: 'Start Exploration',
        hero_btn_browse: 'Browse Surahs',
        hero_btn_duas: 'Browse Duas',
        hero_btn_laws: 'Browse Laws',
        // Search
        search_title: 'Smart Quranic Search',
        search_subtitle: 'Find any Ayah, Surah, or Topic instantly using our intelligent fuzzy matching system.',
        search_placeholder: 'Search Ayah, Surah, Dua or Law...',
        // Dua Module
        dua_module_title: 'Thematic Quranic Duas',
        dua_module_subtitle: 'Find relevant Duas by topic including Health, Travel, Patience, and more.',
        dua_search_placeholder: 'Search Duas by topic or keyword...',
        dua_section_title: 'Universal Dua Library',
        dua_section_subtitle: 'Explore authentic Duas for Shifa, Safar, and daily life protection.',
        dua_explore_btn: 'Explore Full Library',
        // Laws Module
        law_module_title: 'Quranic Law Knowledge Base',
        law_module_subtitle: 'A legal lighthouse for Inheritance, Trade, Marriage, and social justice.',
        law_search_placeholder: 'Search laws (e.g. Inheritance, Debt)...',
        law_section_title: 'Quranic Law Knowledge Base',
        law_section_subtitle: 'A comprehensive legal framework derived from the Holy Quran.',
        // Gadgets
        gadgets_title: 'Islamic Interaction Center',
        ayah_of_day: 'Ayah of the Day',
        islamic_center: 'Islamic Center',
        next_prayer: 'Next Prayer:',
        // Surah Detail
        back_btn: '← Back',
        listen_surah: '🔊 Listen to Full Surah',
        reciter_label: 'Reciter:',
        surah_overview: 'Brief Overview (Shan-e-Nazool)',
        overview_loading: 'Loading insights...',
        // Bookmarks
        bookmarks_title: 'My Bookmarks',
        no_bookmarks: 'No bookmarks saved yet. 📖 Start reading a Surah and tap the 🔖 icon!',
        continue_reading: 'Continue Reading →',
        remove_bookmark: 'Remove Bookmark',
        // Feedback
        feedback_title: 'Suggestions & Feedback',
        feedback_subtitle: 'Help us improve your spiritual research experience.',
        feedback_placeholder: 'Your suggestions here...',
        feedback_btn: 'Send Feedback',
        feedback_toast: 'JazakAllah! Your feedback has been received. ✨',
        // Footer
        footer_tagline: 'A premium Quranic research platform built with love for the Ummah.',
        footer_explore: 'Explore',
        footer_contact: 'Contact',
        footer_rights: '© 2025 Al-Quran Premium. All rights reserved.',
    },

    ur: {
        // Navigation
        nav_home: 'ہوم',
        nav_search: 'تلاش',
        nav_explorer: 'ایکسپلورر',
        nav_duas: 'دعائیں',
        nav_laws: 'قوانین',
        nav_bookmarks: 'بُک مارکس',
        nav_surahs: 'سورتیں',
        // Hero
        hero_title: 'الٰہی ہدایت کا تجربہ کریں',
        hero_subtitle: 'قرآن کریم، اسلامی قوانین اور مستند دعاؤں کی تلاش کے لیے ایک پریمیم، جدید پلیٹ فارم۔',
        hero_btn_start: 'تلاش شروع کریں',
        hero_btn_browse: 'سورتیں براؤز کریں',
        hero_btn_duas: 'دعائیں براؤز کریں',
        hero_btn_laws: 'قوانین براؤز کریں',
        // Search
        search_title: 'ذہین قرآنی تلاش',
        search_subtitle: 'کوئی بھی آیت، سورہ یا موضوع فوری طور پر تلاش کریں۔',
        search_placeholder: 'آیت، سورہ، دعا یا قانون تلاش کریں...',
        // Dua Module
        dua_module_title: 'موضوعاتی قرآنی دعائیں',
        dua_module_subtitle: 'صحت، سفر، صبر اور دیگر موضوعات کے مطابق دعائیں تلاش کریں۔',
        dua_search_placeholder: 'دعا موضوع یا کلیدی لفظ سے تلاش کریں...',
        dua_section_title: 'جامع دعا لائبریری',
        dua_section_subtitle: 'شفا، سفر اور روزمرہ تحفظ کے لیے مستند دعائیں دریافت کریں۔',
        dua_explore_btn: 'مکمل لائبریری دیکھیں',
        // Laws Module
        law_module_title: 'قرآنی قانون نالج بیس',
        law_module_subtitle: 'وراثت، تجارت، نکاح اور سماجی انصاف کا قرآنی فریم ورک۔',
        law_search_placeholder: 'قانون تلاش کریں (مثلاً: وراثت، قرض)...',
        law_section_title: 'قرآنی قانون نالج بیس',
        law_section_subtitle: 'قرآن کریم سے اخذ کردہ قانونی ڈھانچہ۔',
        // Gadgets
        gadgets_title: 'اسلامی مرکز',
        ayah_of_day: 'آج کی آیت',
        islamic_center: 'اسلامی مرکز',
        next_prayer: 'اگلی نماز:',
        // Surah Detail
        back_btn: '→ واپس',
        listen_surah: '🔊 پوری سورہ سنیں',
        reciter_label: 'قاری:',
        surah_overview: 'مختصر جائزہ (شانِ نزول)',
        overview_loading: 'معلومات لوڈ ہو رہی ہیں...',
        // Bookmarks
        bookmarks_title: 'میرے بُک مارکس',
        no_bookmarks: 'ابھی کوئی بُک مارک نہیں۔ 📖 کوئی سورہ پڑھیں اور 🔖 آئیکن دبائیں!',
        continue_reading: 'پڑھنا جاری رکھیں →',
        remove_bookmark: 'بُک مارک ہٹائیں',
        // Feedback
        feedback_title: 'تجاویز و آراء',
        feedback_subtitle: 'اپنا روحانی تجربہ بہتر بنانے میں ہماری مدد کریں۔',
        feedback_placeholder: 'اپنی تجویز یہاں لکھیں...',
        feedback_btn: 'رائے بھیجیں',
        feedback_toast: 'جزاک اللہ! آپ کی رائے موصول ہو گئی۔ ✨',
        // Footer
        footer_tagline: 'امت مسلمہ کے لیے محبت سے بنایا گیا ایک پریمیم قرآنی تحقیقی پلیٹ فارم۔',
        footer_explore: 'دریافت کریں',
        footer_contact: 'رابطہ',
        footer_rights: '© ۲۰۲۵ القرآن پریمیم۔ تمام حقوق محفوظ ہیں۔',
    },

    ar: {
        // Navigation
        nav_home: 'الرئيسية',
        nav_search: 'البحث',
        nav_explorer: 'المستكشف',
        nav_duas: 'الأدعية',
        nav_laws: 'الأحكام',
        nav_bookmarks: 'المفضلة',
        nav_surahs: 'السور',
        // Hero
        hero_title: 'استشعر الهداية الإلهية',
        hero_subtitle: 'منصة متميزة وحديثة لاستكشاف القرآن الكريم والأحكام الشرعية والأدعية المأثورة.',
        hero_btn_start: 'ابدأ الاستكشاف',
        hero_btn_browse: 'تصفح السور',
        hero_btn_duas: 'تصفح الأدعية',
        hero_btn_laws: 'تصفح الأحكام',
        // Search
        search_title: 'البحث القرآني الذكي',
        search_subtitle: 'ابحث عن أي آية أو سورة أو موضوع فورًا باستخدام نظام البحث الذكي.',
        search_placeholder: 'ابحث عن آية، سورة، دعاء أو حكم...',
        // Dua Module
        dua_module_title: 'الأدعية القرآنية الموضوعية',
        dua_module_subtitle: 'اعثر على الأدعية المناسبة بحسب الموضوع: الشفاء، السفر، الصبر وغيرها.',
        dua_search_placeholder: 'ابحث عن دعاء بالموضوع أو الكلمة المفتاحية...',
        dua_section_title: 'مكتبة الأدعية الشاملة',
        dua_section_subtitle: 'اكتشف الأدعية المأثورة للشفاء والسفر والحماية اليومية.',
        dua_explore_btn: 'استكشف المكتبة كاملة',
        // Laws Module
        law_module_title: 'قاعدة معرفة الأحكام القرآنية',
        law_module_subtitle: 'الإرث، التجارة، النكاح والعدالة الاجتماعية في ضوء القرآن.',
        law_search_placeholder: 'ابحث عن حكم (مثال: الإرث، الدَّيْن)...',
        law_section_title: 'قاعدة معرفة الأحكام القرآنية',
        law_section_subtitle: 'الإطار القانوني المستمد من القرآن الكريم.',
        // Gadgets
        gadgets_title: 'المركز الإسلامي التفاعلي',
        ayah_of_day: 'آية اليوم',
        islamic_center: 'المركز الإسلامي',
        next_prayer: 'الصلاة القادمة:',
        // Surah Detail
        back_btn: '→ رجوع',
        listen_surah: '🔊 استمع إلى السورة كاملة',
        reciter_label: 'القارئ:',
        surah_overview: 'نظرة عامة موجزة (سبب النزول)',
        overview_loading: 'جارٍ تحميل المعلومات...',
        // Bookmarks
        bookmarks_title: 'المفضلة',
        no_bookmarks: 'لا توجد مفضلات بعد. 📖 ابدأ بقراءة سورة واضغط على أيقونة 🔖!',
        continue_reading: 'متابعة القراءة →',
        remove_bookmark: 'إزالة من المفضلة',
        // Feedback
        feedback_title: 'الاقتراحات والتعليقات',
        feedback_subtitle: 'ساعدنا على تحسين تجربتك الروحية.',
        feedback_placeholder: 'اكتب اقتراحك هنا...',
        feedback_btn: 'إرسال التعليق',
        feedback_toast: 'جزاك الله خيرًا! وصل تعليقك. ✨',
        // Footer
        footer_tagline: 'منصة بحثية قرآنية متميزة بُنيت بمحبة للأمة الإسلامية.',
        footer_explore: 'استكشف',
        footer_contact: 'تواصل معنا',
        footer_rights: '© 2025 القرآن بريميوم. جميع الحقوق محفوظة.',
    }
};

/**
 * Apply UI language across all [data-i18n] elements
 */
function applyUILanguage(lang) {
    const strings = UI_STRINGS[lang] || UI_STRINGS['en'];

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (strings[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = strings[key];
            } else {
                el.textContent = strings[key];
            }
        }
    });

    // Update page direction
    const isRTL = lang === 'ur' || lang === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    document.body.classList.toggle('rtl-layout', isRTL);

    // Apply language-specific fonts
    document.body.classList.remove('font-urdu', 'font-arabic', 'font-english');
    if (lang === 'ur') document.body.classList.add('font-urdu');
    else if (lang === 'ar') document.body.classList.add('font-arabic');
    else document.body.classList.add('font-english');
}

window.UI_STRINGS = UI_STRINGS;
window.applyUILanguage = applyUILanguage;
