/**
 * Surah Overviews, Summaries, Shan-e-Nazool, and Ruku Counts
 */
const OVERVIEWS = {
    1: "Al-Fatihah (The Opening) is a summary of the entire Quran. It is a prayer for guidance and a declaration of God's sovereignty.",
    2: "Al-Baqarah (The Cow) is the longest Surah. It covers laws, stories of previous prophets, and the foundational creed of Islam. It contains Ayatul Kursi and the last two verses which carry immense blessings.",
    18: "Al-Kahf (The Cave) emphasizes trial of faith, wealth, knowledge, and power. It contains the stories of the People of the Cave, Khidr and Musa, and Dhul-Qarnayn.",
    36: "Ya-Sin is considered the 'Heart of the Quran'. It emphasizes the Divine origin of the Quran and the reality of life after death.",
    67: "Al-Mulk (The Sovereignty) speaks of the Greatness of Allah and warns of the consequences of disbelief.",
    112: "Al-Ikhlas (The Sincerity) is a pure declaration of Monotheism (Tawhid).",
    113: "Al-Falaq (The Daybreak) is a prayer for protection from envy and darkness.",
    114: "An-Nas (Mankind) is a prayer for protection from the whispers of Satan."
};

/**
 * Get overview for a specific surah number
 * @param {number} num 
 */
function getOverview(num) {
    return OVERVIEWS[num] || "This Surah guides believers towards righteousness, emphasizing the oneness of Allah and the importance of morality, justice, and devotion in daily life.";
}

/**
 * Standard fixed mapping of Ruku counts per Surah (1 to 114)
 */
const RUKU_COUNTS = {
    1: 1, 2: 40, 3: 20, 4: 24, 5: 16, 6: 20, 7: 24, 8: 10, 9: 16, 10: 11,
    11: 10, 12: 12, 13: 6, 14: 7, 15: 6, 16: 16, 17: 12, 18: 12, 19: 6, 20: 8,
    21: 7, 22: 10, 23: 6, 24: 9, 25: 6, 26: 11, 27: 7, 28: 8, 29: 7, 30: 6,
    31: 4, 32: 3, 33: 9, 34: 6, 35: 5, 36: 5, 37: 5, 38: 5, 39: 8, 40: 9,
    41: 6, 42: 5, 43: 7, 44: 3, 45: 4, 46: 4, 47: 4, 48: 4, 49: 2, 50: 3,
    51: 3, 52: 2, 53: 3, 54: 3, 55: 3, 56: 3, 57: 4, 58: 3, 59: 3, 60: 2,
    61: 2, 62: 2, 63: 2, 64: 2, 65: 2, 66: 2, 67: 2, 68: 2, 69: 2, 70: 2,
    71: 2, 72: 2, 73: 2, 74: 2, 75: 2, 76: 2, 77: 2, 78: 2, 79: 2, 80: 1,
    81: 1, 82: 1, 83: 1, 84: 1, 85: 1, 86: 1, 87: 1, 88: 1, 89: 1, 90: 1,
    91: 1, 92: 1, 93: 1, 94: 1, 95: 1, 96: 1, 97: 1, 98: 1, 99: 1, 100: 1,
    101: 1, 102: 1, 103: 1, 104: 1, 105: 1, 106: 1, 107: 1, 108: 1, 109: 1, 110: 1,
    111: 1, 112: 1, 113: 1, 114: 1
};

function getRukus(num) {
    return RUKU_COUNTS[num] || 1;
}
