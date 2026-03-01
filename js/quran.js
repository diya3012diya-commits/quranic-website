const BASE_URL = 'https://api.alquran.cloud/v1';

// Translation Editions Mapping
const EDITIONS = {
    'en': 'en.sahih',
    'ur': 'ur.kanzuliman',
    'ar': 'quran-uthmani'
};

/**
 * Fetch list of all Surahs (Metadata)
 */
async function fetchSurahList() {
    try {
        const response = await fetch(`${BASE_URL}/surah`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching surah list:', error);
        return [];
    }
}

/**
 * Fetch Full Surah with Translations (Always includes Arabic & Urdu)
 */
async function fetchSurahDetail(surahNumber, lang = 'en') {
    try {
        const edition = EDITIONS[lang] || EDITIONS['en'];
        // Fetch Arabic, Urdu (Kanzul Iman), and current language translation
        const response = await fetch(`${BASE_URL}/surah/${surahNumber}/editions/quran-uthmani,ur.kanzuliman,${edition}`);
        const data = await response.json();

        const arabicSurah = data.data[0];
        const urduSurah = data.data[1];
        const langSurah = data.data[2];

        // Merge translations into the original surah ayahs
        arabicSurah.ayahs = arabicSurah.ayahs.map((ayah, index) => ({
            ...ayah,
            urduTranslation: urduSurah.ayahs[index].text,
            translation: langSurah.ayahs[index].text
        }));

        return arabicSurah;
    } catch (error) {
        console.error('Error fetching surah detail:', error);
        throw error;
    }
}

/**
 * Global Search for Ayahs (API Driven)
 * This uses Alquran.cloud's search endpoint
 */
async function searchAyahs(query, lang = 'en') {
    if (query.length < 3) return [];

    try {
        const edition = EDITIONS[lang] || EDITIONS['en'];
        const response = await fetch(`${BASE_URL}/search/${query}/all/${edition}`);
        const data = await response.json();

        if (data.status === 'OK' && data.data.matches) {
            return data.data.matches.map(m => ({
                text: m.text,
                numberInSurah: m.numberInSurah,
                surah: m.surah
            }));
        }
        return [];
    } catch (error) {
        console.error('Error searching ayahs:', error);
        return [];
    }
}

/**
 * Local Fuzzy Search (Optional enhancement with Fuse.js)
 * Could be used for indexing Surah names for instant autocomplete
 */
function setupFuzzySearch(targetArray, keys) {
    const options = {
        keys: keys,
        threshold: 0.3, // Sharp fuzzy match
        includeScore: true
    };
    return new Fuse(targetArray, options);
}

/**
 * Fetch Surah Overview (Metadata like number of ayahs, revelation place)
 */
async function fetchMeta() {
    const response = await fetch(`${BASE_URL}/meta`);
    return await response.json();
}
