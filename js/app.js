// Imports removed. Functions are sourced globally via HTML <script> tags.// DOM Elements
const pages = document.querySelectorAll('.page-view');
const navLinks = document.querySelectorAll('.nav-links a');
const themeToggle = document.getElementById('theme-toggle');
const langSelect = document.getElementById('lang-select');
const globalSearchInput = document.getElementById('global-search-input');
const autocompleteList = document.getElementById('search-autocomplete-list');
const surahDetailContent = document.getElementById('ayah-list-container');
const surahInfoFull = document.getElementById('surah-info-full');
const backToIndex = document.getElementById('back-to-index');

// App State
let currentLang = 'en';
let allSurahs = [];
let surahFuseInstance = null;
let bookmarks = JSON.parse(localStorage.getItem('quran_bookmarks') || '[]');
let currentAudio = null;
let currentAudioId = null; // surah:ayah or just surah
let currentReciter = localStorage.getItem('quran_reciter') || 'ar.abdurrahmaansudais'; // Default: Al-Sudais

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    setupNavigation();
    setupTheme();
    setupLanguage();
    setupGlobalSearch();

    // Apply UI language on startup
    const savedLang = localStorage.getItem('quran_lang') || 'en';
    currentLang = savedLang;
    applyUILanguage(savedLang);

    // Initial Load - Home
    navigate('home');

    // Pre-fetch Surah Index
    allSurahs = await fetchSurahList();
    renderSurahIndex(allSurahs);
    renderHomepagePreviews();

    // Setup Fuse for fuzzy Surah searching
    surahFuseInstance = setupFuzzySearch(allSurahs, ['englishName', 'name', 'englishNameTranslation']);

    // Feature Card Click
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', () => {
            const target = card.getAttribute('data-target');
            navigate(target);
        });
    });

    backToIndex.addEventListener('click', () => navigate('surahs'));
});

// Navigation Logic
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = link.getAttribute('data-page');
            navigate(targetPage);
        });
    });
}

function navigate(pageId) {
    // Scroll to section if it exists on home page and we are on home page
    if (document.body.classList.contains('home-active') && document.getElementById(pageId)) {
        document.getElementById(pageId).scrollIntoView({ behavior: 'smooth' });
        return;
    }

    pages.forEach(p => p.classList.remove('active'));
    document.body.classList.remove('home-active');

    if (pageId === 'home') {
        document.body.classList.add('home-active');
    }

    // Special handling for detailing
    if (pageId === 'surah-detail') {
        document.getElementById('view-surah-detail').classList.add('active');
    } else {
        const targetPage = document.getElementById(`view-${pageId}`);
        if (targetPage) targetPage.classList.add('active');

        // Update Nav Link Active Class
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) link.classList.add('active');
        });
    }

    // Scroll to Top if switching pages
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Page Specific Action
    if (pageId === 'duas') renderDuas();
    if (pageId === 'laws') renderLaws();
    if (pageId === 'namaz') renderNamaz();
    if (pageId === 'prophets') renderProphets();
    if (pageId === 'bookmarks') renderBookmarks();
}

// Theme Toggle
function setupTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.className = `${savedTheme}-mode`;
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-mode');
        const newTheme = isDark ? 'light' : 'dark';
        document.body.className = `${newTheme}-mode`;
        themeToggle.textContent = isDark ? '🌙' : '☀️';
        localStorage.setItem('theme', newTheme);
    });
}

// Language Handling
function setupLanguage() {
    const savedLang = localStorage.getItem('quran_lang') || 'en';
    currentLang = savedLang;
    langSelect.value = savedLang;

    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('quran_lang', currentLang);

        // Apply full UI translation instantly
        applyUILanguage(currentLang);

        // Re-navigate to current page to refresh content in new language
        const activePage = document.querySelector('.nav-links a.active')?.getAttribute('data-page') || 'home';
        navigate(activePage);
    });
}

// Global Search (The Core Feature)
function setupGlobalSearch() {
    let debounceTimer;

    // Common spelling differences for Indian/Pakistani users
    const phoneticAliases = {
        'feel': 'fil',
        'kausar': 'kawthar',
        'yaseen': 'ya-sin',
        'yasin': 'ya-sin',
        'fatiha': 'fatihah',
        'baqara': 'baqarah',
        'nas': 'naas',
        'ikhlas': 'ikhlash', // just in case
        'rahman': 'rahman',
        'rehman': 'rahman',
        'waqia': 'waqi\'ah',
        'muzamil': 'muzzammil',
        'mudasir': 'muddaththir',
        'tariq': 'tariq',
        'kousar': 'kawthar',
        'falaq': 'falaq',
        'bakra': 'baqarah',
        'qadar': 'qadr',
        'feel': 'fil',
        'fiel': 'fil',
        'quraish': 'quraysh',
        'maoon': 'ma\'un',
        'kafiroon': 'kafirun',
        'lahab': 'masad', // Surah Lahab is officially Al-Masad
        'kahaf': 'kahf',
        'muzammil': 'muzzammil',
        'mudassir': 'muddaththir'
    };

    globalSearchInput.addEventListener('input', (e) => {
        let rawQuery = e.target.value.trim().toLowerCase();

        // Remove the word "surah" or "sura" if a user types it
        let query = rawQuery.replace(/^surah\s+|^sura\s+/i, '').trim();

        // Apply phonetic/alias correction
        if (phoneticAliases[query]) {
            query = phoneticAliases[query];
        }

        clearTimeout(debounceTimer);

        if (query.length < 2) {
            autocompleteList.innerHTML = '';
            // Reset grid if we are on surahs page
            if (document.getElementById('view-surahs').classList.contains('active')) {
                renderSurahIndex(allSurahs);
            }
            return;
        }

        // INSTANT section jump on homepage (synchronous, no API call needed)
        if (document.body.classList.contains('home-active') && query.length >= 2) {
            const duaMatches = searchDuas(query);
            const lawMatches = searchLaws(query);
            if (duaMatches.length > 0) {
                const el = document.getElementById('dua-library');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (lawMatches.length > 0) {
                const el = document.getElementById('quranic-laws');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        debounceTimer = setTimeout(async () => {
            // Check for highly confident Surah match (exact or very close spelling)
            let bestSurahMatch = null;

            if (surahFuseInstance) {
                const fuseResults = surahFuseInstance.search(query);
                if (fuseResults.length > 0) {
                    const topResult = fuseResults[0];
                    // Score 0.0 is perfect match, < 0.2 is very close spelling (al maaida -> Al-Ma'idah)
                    if (topResult.score < 0.2) {
                        bestSurahMatch = topResult.item;
                    }
                }
            }

            if (bestSurahMatch) {
                // If strong match found, hide autocomplete and open directly
                autocompleteList.innerHTML = '';
                displaySurah(bestSurahMatch.number);
                return;
            }

            // Otherwise, perform regular search
            const results = await performGlobalSearch(query);

            // If we are currently looking at the Surahs page, filter the grid natively
            if (document.getElementById('view-surahs').classList.contains('active')) {
                const fuzzyGridResults = surahFuseInstance.search(query).map(r => r.item);
                renderSurahIndex(fuzzyGridResults.length > 0 ? fuzzyGridResults : allSurahs);
            }

            // If on homepage, check if query matches a Dua or Law topic and jump to that section
            if (document.body.classList.contains('home-active')) {
                const duaMatches = searchDuas(query);
                const lawMatches = searchLaws(query);
                if (duaMatches.length > 0) {
                    const duaSection = document.getElementById('dua-library');
                    if (duaSection) duaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else if (lawMatches.length > 0) {
                    const lawSection = document.getElementById('quranic-laws');
                    if (lawSection) lawSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else if (results.some(r => r.type === 'surah' || r.type === 'ayah')) {
                    const surahSection = document.getElementById('surah-explorer');
                    if (surahSection) surahSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }

            renderAutocomplete(results);
        }, 300);
    });

    // Hide autocomplete on click away
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) autocompleteList.innerHTML = '';
    });
}

async function performGlobalSearch(query) {
    const lowerQuery = query.toLowerCase();

    // Search in Surahs using Fuse (Fuzzy Matching)
    let filteredSurahs = [];
    if (surahFuseInstance) {
        const fuseResults = surahFuseInstance.search(query);
        // Only take highly confident fuzzy matches for dropdown
        filteredSurahs = fuseResults.filter(r => r.score < 0.4).map(r => ({
            type: 'surah',
            title: `Surah ${r.item.englishName}`,
            subtitle: r.item.name,
            id: r.item.number
        }));
    }

    // Search in Ayahs (1-2 word fuzzy match)
    const ayahs = await searchAyahs(query, currentLang);
    const ayahResults = ayahs.map(a => ({
        type: 'ayah',
        title: a.text.substring(0, 100) + '...',
        subtitle: `Ayah ${a.surah.englishName} (${a.surah.number}:${a.numberInSurah})`,
        id: a.surah.number,
        ayahNum: a.numberInSurah
    }));

    // Search in Duas/Laws
    const duaResults = searchDuas(query).map(d => ({ type: 'dua', title: d.title, subtitle: d.category, id: d.id }));
    const lawResults = searchLaws(query).map(l => ({ type: 'law', title: l.title, subtitle: 'Islamic Law', id: l.id }));

    return [...filteredSurahs, ...ayahResults, ...duaResults, ...lawResults].slice(0, 8);
}

function renderAutocomplete(results) {
    autocompleteList.innerHTML = '';
    if (results.length === 0) {
        autocompleteList.innerHTML = '<div class="autocomplete-item">No results found</div>';
        return;
    }

    const typeIcon = { surah: '📖', ayah: '✨', dua: '🤲', law: '⚖️' };
    const typeLabel = { surah: 'Surah', ayah: 'Verse', dua: 'Dua', law: 'Law' };

    results.forEach(res => {
        const div = document.createElement('div');
        div.className = 'autocomplete-item';
        div.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px;">
                <span>${typeIcon[res.type] || '🔍'}</span>
                <div>
                    <strong>${res.title}</strong>
                    <div style="font-size: 0.8rem; opacity: 0.6;">${typeLabel[res.type] || ''} · ${res.subtitle}</div>
                </div>
            </div>
        `;
        div.addEventListener('click', () => {
            handleSearchResultSelection(res);
            autocompleteList.innerHTML = '';
            globalSearchInput.value = '';
        });
        autocompleteList.appendChild(div);
    });
}

function handleSearchResultSelection(res) {
    if (res.type === 'surah' || res.type === 'ayah') {
        displaySurah(res.id, res.ayahNum);
    } else if (res.type === 'dua') {
        // Navigate to the Dua module, filter and scroll
        navigate('duas');
        // Use a short delay to let the view render first
        setTimeout(() => {
            const query = res.title.toLowerCase();
            const filtered = searchDuas(query);
            renderDuas(filtered.length > 0 ? filtered : searchDuas(res.subtitle));
            const firstCard = document.querySelector('#dua-module-list .dua-card');
            if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    } else if (res.type === 'law') {
        // Navigate to the Law module, filter and scroll
        navigate('laws');
        setTimeout(() => {
            const query = res.title.toLowerCase();
            const filtered = searchLaws(query);
            renderLaws(filtered.length > 0 ? filtered : LAWS);
            const firstCard = document.querySelector('#law-module-list .dua-card');
            if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
}

// Rendering UI
function translateRevelationType(type) {
    if (type === 'Meccan') return 'مکی';
    if (type === 'Medinan') return 'مدنی';
    return type;
}

function renderSurahIndex(surahs) {
    const container = document.getElementById('surah-index-list');
    container.innerHTML = '';
    surahs.forEach(s => {
        const rukus = getRukus(s.number);
        const card = document.createElement('div');
        card.className = 'surah-card glass-bg';
        card.innerHTML = `
            <div>
                <h3>${s.number}. ${s.englishName}</h3>
                <p>${s.englishNameTranslation}</p>
                <div class="surah-meta">
                    <span class="type-badge">${translateRevelationType(s.revelationType)}</span>
                    <span>${s.numberOfAyahs} Ayahs</span>
                    <span>${rukus} Rukus</span>
                </div>
            </div>
            <div class="surah-arabic">${s.name}</div>
        `;
        card.addEventListener('click', () => displaySurah(s.number));
        container.appendChild(card);
    });
}

async function displaySurah(surahNum, specificAyah = null) {
    navigate('surah-detail');
    surahDetailContent.innerHTML = '<div class="loading">Loading Surah Data...</div>';

    try {
        const surah = await fetchSurahDetail(surahNum, currentLang);
        const rukus = getRukus(surahNum);

        // Header Info
        surahInfoFull.innerHTML = `
            <div class="surah-header-main">
                <h2>${surah.englishName} - ${surah.name}</h2>
                <div class="surah-meta" style="justify-content: center; font-size: 1rem;">
                    <span class="type-badge">${translateRevelationType(surah.revelationType)}</span>
                    <span>${surah.numberOfAyahs} Ayahs</span>
                    <span>${rukus} Rukus</span>
                </div>
                <p style="margin-top: 10px; opacity: 0.8;">${surah.englishNameTranslation}</p>
                <div class="reciter-selector" style="margin-top: 1rem;">
                    <span style="opacity:0.7; font-size:0.9rem; margin-right: 0.5rem;">Reciter:</span>
                    <button class="reciter-btn category-badge ${currentReciter === 'ar.abdurrahmaansudais' ? 'active' : ''}" 
                        data-reciter="ar.abdurrahmaansudais"
                        onclick="window.setReciter('ar.abdurrahmaansudais')">
                        🎙️ Al-Sudais
                    </button>
                    <button class="reciter-btn category-badge ${currentReciter === 'ar.alafasy' ? 'active' : ''}" 
                        data-reciter="ar.alafasy"
                        onclick="window.setReciter('ar.alafasy')">
                        🎙️ Mishary Rashid Alafasi
                    </button>
                    <button class="reciter-btn category-badge ${currentReciter === 'ar.abdulbasitmurattal' ? 'active' : ''}" 
                        data-reciter="ar.abdulbasitmurattal"
                        onclick="window.setReciter('ar.abdulbasitmurattal')">
                        🎙️ Qari Abdul Basit
                    </button>
                </div>
                <button class="feature-card" style="margin-top: 0.8rem; padding: 10px 20px;" onclick="window.playFullSurah(${surahNum})">
                    🔊 Listen to Full Surah
                </button>
            </div>
            <div class="overview-box glass-bg" style="margin-top: 1.5rem; padding: 1.5rem;">
                <h4>Brief Overview (Shan-e-Nazool)</h4>
                <p id="surah-overview-text">Loading insights...</p>
            </div>
        `;

        // Render Ayahs
        surahDetailContent.innerHTML = '';
        surah.ayahs.forEach(ayah => {
            const isBookmarked = bookmarks.some(b => b.surahNum == surahNum && b.ayahNum == ayah.numberInSurah);
            const ayahBox = document.createElement('div');
            ayahBox.className = 'ayah-box glass-bg';
            if (specificAyah && ayah.numberInSurah === specificAyah) {
                ayahBox.style.border = '2px solid var(--secondary-color)';
                setTimeout(() => ayahBox.scrollIntoView({ behavior: 'smooth', block: 'center' }), 500);
            }

            ayahBox.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" 
                            onclick="window.toggleBookmark(event, '${surah.englishName}', ${surahNum}, ${ayah.numberInSurah}, \`${ayah.text.replace(/[`$\\]/g, '\\$&')}\`)">
                        🔖
                    </button>
                    <button class="play-btn" id="play-${surahNum}-${ayah.numberInSurah}" 
                            onclick="window.toggleAyahAudio(event, ${surahNum}, ${ayah.numberInSurah})">
                        ▶️
                    </button>
                </div>
                <div class="ayah-text-arabic">
                    <span class="ayah-num">${ayah.numberInSurah}</span> ${ayah.text}
                </div>
                <div class="translation-box urdu">
                    ${ayah.urduTranslation}
                </div>
                ${currentLang !== 'ar' && currentLang !== 'ur' ? `
                <div class="translation-box">
                    ${ayah.translation}
                </div>` : ''}
            `;
            surahDetailContent.appendChild(ayahBox);
        });

        // Load Overview
        const overviewData = getOverview(surahNum);
        document.getElementById('surah-overview-text').innerText = overviewData || "Summarizing this Surah's message...";

    } catch (error) {
        surahDetailContent.innerHTML = `<div class="error">Error loading Surah: ${error.message}</div>`;
    }
}

function renderDuas(filteredDuas = null) {
    // Try both old view (dua-list) and new module view (dua-module-list)
    const oldList = document.getElementById('dua-list');
    const moduleList = document.getElementById('dua-module-list');
    const container = moduleList || oldList;
    if (!container) return;
    container.innerHTML = '';

    const allDuas = filteredDuas || DUAS;

    // --- Category Filter Buttons ---
    const categories = [...new Set(allDuas.map(d => d.category))];
    const filterBar = document.createElement('div');
    filterBar.className = 'category-filter-bar';
    filterBar.innerHTML = `<button class="category-badge active-cat" onclick="window.filterDuaCategory(null)">الكل — All</button>`;
    categories.forEach(cat => {
        filterBar.innerHTML += `<button class="category-badge" onclick="window.filterDuaCategory('${cat}')">${cat}</button>`;
    });
    container.appendChild(filterBar);

    // --- Group by Category ---
    const grouped = {};
    allDuas.forEach(d => {
        if (!grouped[d.category]) grouped[d.category] = [];
        grouped[d.category].push(d);
    });

    const allSections = [];
    Object.entries(grouped).forEach(([cat, duas]) => {
        const section = document.createElement('div');
        section.className = 'dua-category-section';
        section.setAttribute('data-category', cat);

        // Category Header
        const header = document.createElement('div');
        header.className = 'category-section-header';
        header.innerHTML = `
            <span class="category-icon">🤲</span>
            <h3>${cat}</h3>
            <span class="cat-count">${duas.length} Duas</span>
        `;
        section.appendChild(header);

        // Cards Grid
        const grid = document.createElement('div');
        grid.className = 'dua-cards-grid';

        duas.forEach(d => {
            const card = document.createElement('div');
            card.className = 'dua-item-card glass-bg praying-kids-hover';
            card.innerHTML = `
                <div class="dua-card-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <h4>${d.title}</h4>
                    <span class="expand-icon">+</span>
                </div>
                <div class="dua-card-body">
                    <div class="ayah-text-arabic">${d.arabic}</div>
                    <p class="ayah-text-translation">${d.translation}</p>
                    <span class="category-badge" style="margin-top: 1rem; display: inline-block;">${d.reference}</span>
                </div>
            `;
            grid.appendChild(card);
        });

        section.appendChild(grid);
        container.appendChild(section);
        allSections.push(section);
    });

    // Filter function
    window.filterDuaCategory = (cat) => {
        allSections.forEach(s => {
            s.style.display = (!cat || s.getAttribute('data-category') === cat) ? 'block' : 'none';
        });
        filterBar.querySelectorAll('.category-badge').forEach(b => b.classList.remove('active-cat'));
        const activeBtn = cat
            ? [...filterBar.querySelectorAll('.category-badge')].find(b => b.textContent === cat)
            : filterBar.querySelector('.category-badge');
        if (activeBtn) activeBtn.classList.add('active-cat');
    };
}

function renderLaws(filteredLaws = null) {
    const oldList = document.getElementById('law-list');
    const moduleList = document.getElementById('law-module-list');
    const container = moduleList || oldList;
    if (!container) return;
    container.innerHTML = '';

    const allLaws = filteredLaws || LAWS;

    // --- Group by title category prefix ---
    const lawCategories = [
        'Inheritance (وراثت)',
        'Marriage & Nikah (نکاح)',
        'Divorce & Iddat (طلاق)',
        'Trade & Ethics (تجارت)',
        'Debt & Contracts (قرض)',
        'Testimony & Justice (گواہی)'
    ];

    // Map laws to their categories
    const categoryMap = {
        'wirathat': 'Inheritance (وراثت)',
        'nikah': 'Marriage & Nikah (نکاح)',
        'talaq': 'Divorce & Iddat (طلاق)',
        'tijarat': 'Trade & Ethics (تجارت)',
        'qarz': 'Debt & Contracts (قرض)',
        'gawahi': 'Testimony & Justice (گواہی)'
    };

    // Derive category from law id prefix
    const getCategory = (law) => {
        const prefix = law.id.split('-')[0];
        return categoryMap[prefix] || law.title.split(' ')[0];
    };

    // --- Category Filter Buttons ---
    const filterBar = document.createElement('div');
    filterBar.className = 'category-filter-bar';
    filterBar.innerHTML = `<button class="category-badge active-cat" onclick="window.filterLawCategory(null)">الكل — All</button>`;
    const usedCats = [...new Set(allLaws.map(l => getCategory(l)))];
    usedCats.forEach(cat => {
        filterBar.innerHTML += `<button class="category-badge" onclick="window.filterLawCategory('${cat}')">${cat}</button>`;
    });
    container.appendChild(filterBar);

    // --- Group by Category ---
    const grouped = {};
    allLaws.forEach(l => {
        const cat = getCategory(l);
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(l);
    });

    const allSections = [];
    Object.entries(grouped).forEach(([cat, laws]) => {
        const section = document.createElement('div');
        section.className = 'dua-category-section';
        section.setAttribute('data-category', cat);

        const header = document.createElement('div');
        header.className = 'category-section-header';
        header.innerHTML = `
            <span class="category-icon">⚖️</span>
            <h3>${cat}</h3>
            <span class="cat-count">${laws.length} Laws</span>
        `;
        section.appendChild(header);

        const grid = document.createElement('div');
        grid.className = 'dua-cards-grid';

        laws.forEach(l => {
            const card = document.createElement('div');
            card.className = 'dua-item-card glass-bg';
            card.innerHTML = `
                <div class="dua-card-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <h4>${l.title}</h4>
                    <span class="expand-icon">+</span>
                </div>
                <div class="dua-card-body">
                    <p style="line-height: 1.8; font-size: 1.05rem;">${l.description}</p>
                    <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${l.references.map(ref => `<span class="category-badge">${ref}</span>`).join('')}
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        section.appendChild(grid);
        container.appendChild(section);
        allSections.push(section);
    });

    window.filterLawCategory = (cat) => {
        allSections.forEach(s => {
            s.style.display = (!cat || s.getAttribute('data-category') === cat) ? 'block' : 'none';
        });
        filterBar.querySelectorAll('.category-badge').forEach(b => b.classList.remove('active-cat'));
        const activeBtn = cat
            ? [...filterBar.querySelectorAll('.category-badge')].find(b => b.textContent === cat)
            : filterBar.querySelector('.category-badge');
        if (activeBtn) activeBtn.classList.add('active-cat');
    };
}

// Namaz Module Logic
const NAMAZ_DATA = [
    {
        name: "Fajr (Dawn Prayer)",
        rakaats: "2 Sunnah, 2 Fard",
        time: "From true dawn (Subh Sadiq) until sunrise",
        description: "The first obligatory prayer of the day, offering a spiritual awakening and setting a positive tone for the day.",
        benefits: ["Protection of Allah throughout the day", "Witnessed by angels of the night and day"]
    },
    {
        name: "Dhuhr (Noon Prayer)",
        rakaats: "4 Sunnah, 4 Fard, 2 Sunnah, 2 Nafl",
        time: "After the sun passes its zenith (noon) until the shadow of an object becomes equal to its length.",
        description: "A mid-day break to remember Allah amidst worldly activities.",
        benefits: ["Opens the gates of heaven", "Reduces worldly anxiety"]
    },
    {
        name: "Asr (Afternoon Prayer)",
        rakaats: "4 Sunnah (Ghair Muakkadah), 4 Fard",
        time: "From when the shadow of an object equals its length until just before sunset.",
        description: "The middle prayer, strongly emphasized in the Quran to guard strictly.",
        benefits: ["Special emphasis in the Quran (2:238)", "Those who pray Fajr and Asr will not enter Hellfire"]
    },
    {
        name: "Maghrib (Sunset Prayer)",
        rakaats: "3 Fard, 2 Sunnah, 2 Nafl",
        time: "Immediately after sunset until the red twilight disappears.",
        description: "The transition into the night, a time for gratitude for the day passed.",
        benefits: ["Answers supplications", "Brings peace at the end of the day"]
    },
    {
        name: "Isha (Night Prayer)",
        rakaats: "4 Sunnah (Ghair Muakkadah), 4 Fard, 2 Sunnah, 2 Nafl, 3 Witr, 2 Nafl",
        time: "From the disappearance of twilight until midnight (or before dawn).",
        description: "The final obligatory prayer, ensuring one ends their day seeking Allah's forgiveness and mercy.",
        benefits: ["Praying Isha in congregation is like praying half the night", "Washes away sins of the day"]
    }
];

function renderNamaz() {
    const list = document.getElementById('namaz-module-list');
    if (!list) return;
    list.innerHTML = '';

    NAMAZ_DATA.forEach(n => {
        const card = document.createElement('div');
        card.className = 'dua-item-card glass-bg praying-kids-hover';
        card.innerHTML = `
            <div class="dua-card-header" onclick="this.parentElement.classList.toggle('expanded')" style="display:flex; justify-content:space-between; align-items:center;">
                <h4>${n.name}</h4>
                <div style="display:flex; gap:10px; align-items:center;">
                    <span class="category-badge" style="margin:0; background:var(--primary-emerald); color:white;">${n.rakaats}</span>
                    <span class="expand-icon">+</span>
                </div>
            </div>
            <div class="dua-card-body" style="font-size: 1.05rem; line-height: 1.8;">
                <p><strong>☀️ Timing:</strong> ${n.time}</p>
                <p><strong>📖 Significance:</strong> ${n.description}</p>
                <div style="margin-top: 1rem;">
                    <strong>✨ Key Benefits:</strong>
                    <ul style="padding-left: 1.5rem; margin-top: 0.5rem; opacity: 0.9;">
                        ${n.benefits.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        list.appendChild(card);
    });
}

// Prophets Module Logic
const PROPHETS_DATA = [
    {
        name: "Prophet Muhammad (S.A.W)",
        story: "The Last Messenger. To him, the Quran was revealed as a guidance for all mankind. He perfected the character and established the final religion."
    },
    {
        name: "Prophet Zakariya (A.S)",
        story: "The guardian of Maryam (A.S) and father of Yahya (A.S). He served in the temple and prayed for a righteous heir despite his old age."
    },
    {
        name: "Prophet Yahya (A.S)",
        story: "The son of Zakariya (A.S), born as a miracle in his father's old age. He was a devout believer, strictly following the scripture from his childhood."
    },
    {
        name: "Prophet Harun (A.S)",
        story: "The brother of Musa (A.S). He was an eloquent speaker who assisted Musa (A.S) in his mission to Firaun (Pharaoh) and guarded the Bani Israel."
    },
    {
        name: "Prophet Shu'ayb (A.S)",
        story: "Sent to Madian. He warned them about dishonest trading and weights. He is known as the 'Orator of the Prophets' for his eloquent preaching."
    },
    {
        name: "Prophet Yunus (A.S)",
        story: "Swallowed by a whale after leaving his people. His sincere dua 'La ilaha illa anta subhanaka inni kuntu minaz zalimin' led to his miraculous rescue."
    },
    {
        name: "Prophet Ayyub (A.S)",
        story: "A symbol of patience (Sabr). He endured severe illness and loss of family/wealth for years, never ceasing to praise Allah until he was healed."
    },
    {
        name: "Prophet Lut (A.S)",
        story: "Stood against immorality in Sodom. He preached righteousness and was eventually guided by angels to leave before the city's destruction."
    },
    {
        name: "Prophet Salih (A.S)",
        story: "Sent to the people of Thamud. He showed them the miracle of the She-Camel. When they disobeyed and harmed the camel, they were eventually destroyed."
    },
    {
        name: "Prophet Isa (A.S)",
        story: "Born to Maryam (A.S) without a father. He spoke in the cradle, healed the sick by Allah's leave, and was raised to the heavens."
    },
    {
        name: "Prophet Sulaiman (A.S)",
        story: "Granted power over the wind, jinns, and understanding the speech of animals. He ruled with wisdom and justice."
    },
    {
        name: "Prophet Dawud (A.S)",
        story: "Defeated Jalut (Goliath) and was granted a Kingdom. He was given the Zabur and the miracle of iron becoming soft in his hands."
    },
    {
        name: "Prophet Musa (A.S)",
        story: "Granted the miracle of the parting of the Red Sea. He spoke to Allah and led the Children of Israel out of Firaun's tyranny."
    },
    {
        name: "Prophet Yusuf (A.S)",
        story: "His story is called the 'Beautiful Story' in the Quran. From being thrown into a well to becoming a high official in Egypt, his life is a lesson in patience."
    },
    {
        name: "Prophet Ya’qub (A.S)",
        story: "Also known as Israel. His story is deeply connected with his son Yusuf (A.S). He taught his children to remain steadfast in Islam."
    },
    {
        name: "Prophet Ishaq (A.S)",
        story: "The second son of Ibrahim (A.S), known for his righteousness and being the forefather of many prophets including Ya’qub (A.S)."
    },
    {
        name: "Prophet Isma'il (A.S)",
        story: "Sacrificed his comfort for Allah's will. The miracle of Zamzam water is associated with his childhood. He helped build the Kaaba."
    },
    {
        name: "Prophet Ibrahim (A.S)",
        story: "The Friend of Allah (Khalilullah). He stood against idolatry, survived a fire by Allah's miracle, and rebuilt the Kaaba with his son Isma'il."
    },
    {
        name: "Prophet Nuh (A.S)",
        story: "Called his people to Allah for 950 years. He built a great Ark by Allah's command to save the believers and pairs of every animal from the Great Flood."
    },
    {
        name: "Prophet Adam (A.S)",
        story: "The first human created by Allah, taught the names of all things, and placed in Jannah before being sent to Earth as the first Khalifah."
    }
];

function renderProphets() {
    const list = document.getElementById('prophets-list');
    if (!list) return;
    list.innerHTML = '';

    PROPHETS_DATA.forEach(p => {
        const card = document.createElement('div');
        card.className = 'dua-item-card glass-bg'; // No praying kids here as requested
        card.innerHTML = `
            <div class="dua-card-header" onclick="this.parentElement.classList.toggle('expanded')" style="display:flex; justify-content:space-between; align-items:center;">
                <h4>${p.name}</h4>
                <div style="display:flex; gap:10px; align-items:center;">
                    <span class="expand-icon">+</span>
                </div>
            </div>
            <div class="dua-card-body" style="font-size: 1.05rem; line-height: 1.8;">
                <p><strong>📖 Story:</strong> ${p.story}</p>
            </div>
        `;
        list.appendChild(card);
    });
}
window.toggleBookmark = (event, surahName, surahNum, ayahNum, text) => {
    const index = bookmarks.findIndex(b => b.surahNum == surahNum && b.ayahNum == ayahNum);

    if (index > -1) {
        bookmarks.splice(index, 1);
    } else {
        bookmarks.push({ surahName, surahNum, ayahNum, text });
    }

    localStorage.setItem('quran_bookmarks', JSON.stringify(bookmarks));

    // Refresh current view button state
    const btn = event.currentTarget;
    if (btn) btn.classList.toggle('active');
};

// Global exports for inline onclick handlers
window.displaySurah = displaySurah;
window.renderSurahIndex = renderSurahIndex;
window.navigate = navigate;
window.renderDuas = renderDuas;
window.renderLaws = renderLaws;
window.renderNamaz = renderNamaz;
window.renderProphets = renderProphets;

// Custom Cursor Logic setup
function setupCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;

    const trails = [];
    const trailCount = 8; // Number of tail segments

    for (let i = 0; i < trailCount; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-tail';
        document.body.appendChild(trail);
        trails.push({
            el: trail,
            x: 0,
            y: 0,
            targetX: 0,
            targetY: 0
        });
    }

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateTrails() {
        let prevX = mouseX;
        let prevY = mouseY;

        trails.forEach((trail, index) => {
            // Each segment follows the previous one with a delay
            trail.x += (prevX - trail.x) * (0.2 - index * 0.015);
            trail.y += (prevY - trail.y) * (0.2 - index * 0.015);

            trail.el.style.left = trail.x + 'px';
            trail.el.style.top = trail.y + 'px';

            // Appearing/Blurring effect - smaller as it goes back
            const size = 15 - index * 1.5;
            trail.el.style.width = size + 'px';
            trail.el.style.height = size + 'px';
            trail.el.style.opacity = (1 - index / trailCount) * 0.8;

            prevX = trail.x;
            prevY = trail.y;
        });

        requestAnimationFrame(animateTrails);
    }
    animateTrails();

    // Add hovering effect to interactive elements dynamically
    const applyHoverDocs = () => {
        const interactables = document.querySelectorAll('a, button, .feature-card, .surah-card, .dua-item-card, .law-card, .gadget-card, .premium-feature-card, input, select');
        interactables.forEach(el => {
            if (el.dataset.cursorBound) return;
            el.dataset.cursorBound = "true";
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
                trails.forEach(t => t.el.style.background = 'var(--primary-emerald)');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
                trails.forEach(t => t.el.style.background = 'var(--gold-accent)');
            });
        });
    };

    applyHoverDocs();
    setInterval(applyHoverDocs, 2000);
}
document.addEventListener('DOMContentLoaded', setupCustomCursor);

window.setReciter = function (reciterEdition) {
    currentReciter = reciterEdition;
    localStorage.setItem('quran_reciter', reciterEdition);
    // Update UI button states
    document.querySelectorAll('.reciter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.reciter === reciterEdition);
    });
    // Stop any currently playing audio
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
        const prevBtn = document.querySelector('.play-btn.audio-active');
        if (prevBtn) { prevBtn.innerHTML = '▶️'; prevBtn.classList.remove('audio-active'); }
    }
};

// Audio Functions
window.toggleAyahAudio = async (event, surah, ayah) => {
    const btn = event.currentTarget;
    const id = `${surah}:${ayah}`;

    if (currentAudio && currentAudioId === id) {
        if (!currentAudio.paused) {
            currentAudio.pause();
            btn.innerHTML = '▶️';
            btn.classList.remove('audio-active');
            return;
        } else {
            currentAudio.play().then(() => {
                btn.innerHTML = '⏸️';
                btn.classList.add('audio-active');
                document.getElementById('custom-cursor').classList.add('audio-pulse-active');
            }).catch(e => console.error("Playback failed:", e));
            return;
        }
    }

    // Stop previous
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
        document.getElementById('custom-cursor').classList.remove('audio-pulse-active');
        const prevBtn = document.querySelector('.play-btn.audio-active');
        if (prevBtn) {
            prevBtn.innerHTML = '▶️';
            prevBtn.classList.remove('audio-active');
        }
    }

    btn.innerHTML = '⌛';
    try {
        const response = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/${currentReciter}`);
        const data = await response.json();
        let audioUrl = data.data.audio;

        // Ensure https
        if (audioUrl.startsWith('http:')) {
            audioUrl = audioUrl.replace('http:', 'https:');
        }

        currentAudio = new Audio(audioUrl);
        currentAudio.volume = 1.0;
        currentAudioId = id;

        console.log("Playing audio:", audioUrl);

        currentAudio.play().then(() => {
            btn.innerHTML = '⏸️';
            btn.classList.add('audio-active');
            document.getElementById('custom-cursor').classList.add('audio-pulse-active');
        }).catch(e => {
            btn.innerHTML = '❌';
            document.getElementById('custom-cursor').classList.remove('audio-pulse-active');
            console.error("Playback failed. Please check browser permissions or mute settings.", e);
        });

        currentAudio.onended = () => {
            btn.innerHTML = '▶️';
            btn.classList.remove('audio-active');
            document.getElementById('custom-cursor').classList.remove('audio-pulse-active');
            currentAudioId = null;
        };
    } catch (e) {
        btn.innerHTML = '❌';
        console.error("Audio error:", e);
    }
};

window.playFullSurah = async (surahNum) => {
    const id = `surah:${surahNum}`;
    const playBtn = document.querySelector('.surah-header-main button');

    if (currentAudio && currentAudioId === id) {
        currentAudio.pause();
        currentAudio = null;
        currentAudioId = null;
        document.getElementById('custom-cursor').classList.remove('audio-pulse-active');
        if (playBtn) playBtn.innerHTML = '🔊 Listen to Full Surah (Al-Sudais)';
        return;
    }

    if (currentAudio) {
        currentAudio.pause();
        document.getElementById('custom-cursor').classList.remove('audio-pulse-active');
    }
    if (playBtn) playBtn.innerHTML = '⌛ Loading...';

    try {
        const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/${currentReciter}`);
        const data = await response.json();

        let ayahs = data.data.ayahs;
        let currentIdx = 0;

        if (playBtn) playBtn.innerHTML = '⏸️ Stop Surah Audio';

        const playNext = () => {
            if (currentIdx >= ayahs.length) {
                if (playBtn) playBtn.innerHTML = '🔊 Listen to Full Surah (Al-Sudais)';
                currentAudio = null;
                currentAudioId = null;
                return;
            }

            let audioUrl = ayahs[currentIdx].audio;
            if (audioUrl.startsWith('http:')) {
                audioUrl = audioUrl.replace('http:', 'https:');
            }

            currentAudio = new Audio(audioUrl);
            currentAudioId = id;

            currentAudio.play().then(() => {
                document.getElementById('custom-cursor').classList.add('audio-pulse-active');
            }).catch(e => {
                console.error("Sequential playback failed at index", currentIdx, e);
                document.getElementById('custom-cursor').classList.remove('audio-pulse-active');
            });

            currentAudio.onended = () => {
                currentIdx++;
                playNext();
            };
        };
        playNext();
    } catch (e) {
        if (playBtn) playBtn.innerHTML = '🔊 Listen to Full Surah (Al-Sudais)';
        alert("Error loading full surah audio.");
    }
};

function renderBookmarks() {
    const container = document.getElementById('bookmarks-list');
    container.innerHTML = '';

    if (bookmarks.length === 0) {
        container.innerHTML = '<div class="no-bookmarks">No bookmarks saved yet. 📖 Start reading a Surah and tap the 🔖 icon!</div>';
        return;
    }

    bookmarks.forEach(b => {
        const card = document.createElement('div');
        card.className = 'dua-card glass-bg'; // Reuse card style
        card.innerHTML = `
            <span class="category-badge">Surah ${b.surahName} (${b.surahNum}:${b.ayahNum})</span>
            <div class="ayah-text-arabic" style="font-size: 1.2rem; margin: 1rem 0;">${b.text.substring(0, 100)}...</div>
            <button class="feature-card" style="padding: 10px; width: 100%;" onclick="displaySurah(${b.surahNum}, ${b.ayahNum})">
                Continue Reading →
            </button>
            <button style="margin-top: 10px; background: none; border: none; color: var(--danger-color, #ff4d4d); cursor: pointer; width: 100%;" 
                    onclick="window.toggleBookmark(event, '${b.surahName}', ${b.surahNum}, ${b.ayahNum}, ''); renderBookmarks();">
                Remove Bookmark
            </button>
        `;
        container.appendChild(card);
    });
}
function renderHomepagePreviews() {
    // 1. Surah Preview (Top 4)
    const surahContainer = document.getElementById('homepage-surah-preview');
    if (surahContainer && allSurahs.length > 0) {
        surahContainer.innerHTML = '';
        allSurahs.slice(0, 4).forEach(s => {
            const card = document.createElement('div');
            card.className = 'surah-card glass-bg';
            card.innerHTML = `
                <div>
                    <h3>${s.number}. ${s.englishName}</h3>
                    <div class="surah-meta">
                        <span>${translateRevelationType(s.revelationType)}</span>
                        <span>${s.numberOfAyahs} Ayahs</span>
                    </div>
                </div>
                <div class="surah-arabic">${s.name}</div>
            `;
            card.onclick = () => displaySurah(s.number);
            surahContainer.appendChild(card);
        });
    }

    // 2. Dua Categories (All 8 Themes)
    const duaContainer = document.getElementById('homepage-dua-preview');
    if (duaContainer) {
        duaContainer.innerHTML = '';
        const duaCategoriesList = [
            { name: 'Health (شفا)', icon: '🏥' },
            { name: 'Travel (سفر)', icon: '✈️' },
            { name: 'Sustenance (رزق)', icon: '💰' },
            { name: 'Patience (صبر)', icon: '🕊️' },
            { name: 'Guidance (ہدایت)', icon: '🧭' },
            { name: 'Forgiveness (مغفرت)', icon: '🤲' },
            { name: 'Fear/Protection (خوف)', icon: '🛡️' },
            { name: 'Exams/Trials (امتحان)', icon: '📝' }
        ];
        duaCategoriesList.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'premium-feature-card';
            card.style.cursor = 'pointer';
            card.innerHTML = `
                <span class="feature-icon">${cat.icon}</span>
                <h4 style="margin: 0.5rem 0;">${cat.name}</h4>
                <p style="font-size: 0.9rem; opacity: 0.8; margin-bottom: 0;">Explore verses for ${cat.name.split(' ')[0]}</p>
            `;
            card.onclick = () => {
                navigate('duas');
                setTimeout(() => window.filterDuaCategory(cat.name), 100);
            };
            duaContainer.appendChild(card);
        });
    }

    // 3. Law Categories (All 6 Topics)
    const lawContainer = document.getElementById('homepage-law-preview');
    if (lawContainer) {
        lawContainer.innerHTML = '';
        const lawCategoriesList = [
            { name: 'Inheritance (وراثت)', icon: '👨‍👩‍👧‍👦', desc: 'Rules for fair distribution of wealth' },
            { name: 'Marriage & Nikah (نکاح)', icon: '💍', desc: 'Rights and responsibilities in marriage' },
            { name: 'Divorce & Iddat (طلاق)', icon: '📜', desc: 'Regulations and waiting periods' },
            { name: 'Trade & Ethics (تجارت)', icon: '⚖️', desc: 'Guidelines for honest commerce' },
            { name: 'Debt & Contracts (قرض)', icon: '✍️', desc: 'Longest Ayah rules on documentation' },
            { name: 'Testimony & Justice (گواہی)', icon: '🏛️', desc: 'The importance of truthful witness' }
        ];
        lawCategoriesList.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'premium-feature-card';
            card.style.cursor = 'pointer';
            card.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
                    <span style="font-size: 1.5rem;">${cat.icon}</span>
                    <h4 style="margin: 0;">${cat.name}</h4>
                </div>
                <p style="font-size: 0.95rem; opacity: 0.9; margin: 0;">${cat.desc}</p>
            `;
            card.onclick = () => {
                navigate('laws');
                setTimeout(() => window.filterLawCategory(cat.name), 100);
            };
            lawContainer.appendChild(card);
        });
    }

    setupGadgets();
}

async function setupGadgets() {
    const ayahAr = document.getElementById('daily-ayah-ar');
    const ayahEn = document.getElementById('daily-ayah-en');
    const ayahRef = document.getElementById('daily-ayah-ref');

    try {
        const randomAyahNum = Math.floor(Math.random() * 6236) + 1;
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${randomAyahNum}/editions/quran-uthmani,en.sahih`);
        const data = await res.json();
        if (data.status === 'OK') {
            const ar = data.data[0];
            const en = data.data[1];
            ayahAr.textContent = ar.text;
            ayahEn.textContent = en.text;
            ayahRef.textContent = `${en.surah.englishName} [${en.surah.number}:${en.numberInSurah}]`;
        }
    } catch (e) {
        ayahAr.textContent = "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا";
        ayahEn.textContent = "And hold firmly to the rope of Allah all together and do not become divided.";
        ayahRef.textContent = "Surah Ali 'Imran [3:103]";
    }

    const hijriDateDisplay = document.getElementById('hijri-date');
    const gregorianDateDisplay = document.getElementById('gregorian-date');
    const today = new Date();
    gregorianDateDisplay.textContent = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    try {
        const res = await fetch(`https://api.aladhan.com/v1/gToH?date=${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`);
        const data = await res.json();
        if (data.data) {
            const h = data.data.hijri;
            hijriDateDisplay.textContent = `${h.day} ${h.month.en} ${h.year} AH`;
        }
    } catch (e) {
        hijriDateDisplay.textContent = "Hijri Date Unavailable";
    }
}

window.submitFeedback = function () {
    const input = document.getElementById('user-suggestion');
    const val = input.value.trim();
    if (val) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = "JazakAllah! Your feedback has been received. ✨";
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
        input.value = '';
    }
}

// NOTE: renderDuas and renderLaws are defined above (category-grouped versions)
// These are aliases for search-filtered rendering:
window.renderDuasFiltered = renderDuas;
window.renderLawsFiltered = renderLaws;

window.handleDuaSearch = function (query) {
    const results = searchDuas(query);
    renderDuas(results);
}

window.handleLawSearch = function (query) {
    const results = searchLaws(query);
    renderLaws(results);
}

window.handleLawDetailSearch = function (lawTitle) {
    document.getElementById('law-module-search').value = lawTitle;
    window.handleLawSearch(lawTitle);
    window.scrollTo({ top: document.getElementById('law-module-list').offsetTop - 100, behavior: 'smooth' });
}

// Advanced UI Logic
function setupAdvancedUI() {
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Update Scroll Progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollProgress) scrollProgress.style.width = scrolled + "%";

        // Show/Hide Back to Top
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Other setups...
    setupAdvancedUI();
});

