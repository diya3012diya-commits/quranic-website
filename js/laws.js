const LAWS = [

    // ═══════════════════════════════════════════
    // 1. INHERITANCE (وراثت)
    // ═══════════════════════════════════════════
    {
        id: 'wirathat-1',
        title: 'Inheritance (وراثت)',
        description: 'The Quran provides a precise and divinely ordained system for wealth distribution. Sons receive double the share of daughters, with adjustments for spouses, parents, and siblings — ensuring no one is left unjustly.',
        references: ['Surah An-Nisa [4:11]', 'Surah An-Nisa [4:12]', 'Surah An-Nisa [4:176]'],
        keywords: ['inheritance', 'wirathat', 'wealth', 'family', 'wirasat', 'property', 'division', 'وراثت', 'میراث']
    },
    {
        id: 'wirathat-2',
        title: 'Inheritance: Children\'s Shares',
        description: '"Allah instructs you concerning your children: for the male, what is equal to the share of two females." The Quran defines exact fractional shares for children [4:11].',
        references: ['Surah An-Nisa [4:11]'],
        keywords: ['inheritance', 'wirathat', 'children', 'sons', 'daughters', 'share', 'وراثت', 'بیٹا', 'بیٹی']
    },
    {
        id: 'wirathat-3',
        title: 'Inheritance: Spousal Shares',
        description: 'Husbands receive 1/4 or 1/8, and wives receive 1/4 or 1/8 of the estate based on whether the deceased has children [4:12]. This ensures surviving spouses are provided for.',
        references: ['Surah An-Nisa [4:12]'],
        keywords: ['inheritance', 'wirathat', 'spouse', 'husband', 'wife', 'وراثت', 'شوہر', 'بیوی']
    },
    {
        id: 'wirathat-4',
        title: 'Inheritance: Distant Relatives (Kalalah)',
        description: 'If there are no direct descendants, inheritance extends to siblings and other relatives under the Kalalah rule [4:176], ensuring wealth remains equitably in the family.',
        references: ['Surah An-Nisa [4:176]', 'Surah An-Nisa [4:12]'],
        keywords: ['inheritance', 'wirathat', 'kalalah', 'relatives', 'siblings', 'وراثت', 'کلالہ', 'رشتہ دار']
    },

    // ═══════════════════════════════════════════
    // 2. MARRIAGE / NIKAH (نکاح)
    // ═══════════════════════════════════════════
    {
        id: 'nikah-1',
        title: 'Marriage & Nikah (نکاح)',
        description: 'Marriage (Nikah) is a sacred contract in Islam. Allah commands that men may wed two, three, or four women but only if they can be just; otherwise, only one [4:3]. Dowry (Mahr) is a mandatory gift to the bride [4:4].',
        references: ['Surah An-Nisa [4:3]', 'Surah An-Nisa [4:4]', 'Surah Al-Baqarah [2:221]', 'Surah Ar-Rum [30:21]'],
        keywords: ['marriage', 'nikah', 'mahr', 'family', 'نکاح', 'شادی', 'مہر']
    },
    {
        id: 'nikah-2',
        title: 'Mahr — Mandatory Bridal Gift',
        description: '"Give the women their dowries as a free gift. But if they voluntarily give up to you a part of it, then you may enjoy it in pleasure and good conscience." [4:4]',
        references: ['Surah An-Nisa [4:4]', 'Surah An-Nisa [4:24]'],
        keywords: ['marriage', 'nikah', 'mahr', 'dowry', 'نکاح', 'مہر', 'gift']
    },
    {
        id: 'nikah-3',
        title: 'Marriage as Tranquility & Love',
        description: '"It is He who created you from one soul and created from it its mate, that he might dwell in security with her. And He placed between you affection and mercy." [30:21]',
        references: ['Surah Ar-Rum [30:21]', 'Surah An-Nisa [4:1]'],
        keywords: ['marriage', 'nikah', 'love', 'mercy', 'tranquility', 'نکاح', 'محبت', 'سکون']
    },
    {
        id: 'nikah-4',
        title: 'Prohibition of Marrying Polytheists',
        description: '"Do not marry polytheistic women until they believe... A believing slave woman is better than a polytheist, even though she might please you." [2:221]',
        references: ['Surah Al-Baqarah [2:221]'],
        keywords: ['marriage', 'nikah', 'prohibition', 'polytheist', 'نکاح', 'مشرک', 'ممانعت']
    },
    {
        id: 'nikah-5',
        title: 'Rights of Women in Marriage',
        description: '"And they (women) have rights similar to those over them — with justice. But men have a degree over them, and Allah is Exalted in Might and Wise." [2:228]',
        references: ['Surah Al-Baqarah [2:228]', 'Surah An-Nisa [4:19]'],
        keywords: ['marriage', 'nikah', 'rights', 'women', 'نکاح', 'حقوق', 'عورت']
    },

    // ═══════════════════════════════════════════
    // 3. DIVORCE / TALAQ (طلاق)
    // ═══════════════════════════════════════════
    {
        id: 'talaq-1',
        title: 'Divorce & Iddat — Overview (طلاق)',
        description: 'Divorce (Talaq) in the Quran is a measured process requiring a waiting period (Iddat). "Divorced women shall wait for three periods." Reconciliation is encouraged before final separation [2:228-232].',
        references: ['Surah Al-Baqarah [2:228-232]', 'Surah At-Talaq [65:1-7]'],
        keywords: ['divorce', 'talaq', 'iddat', 'separation', 'طلاق', 'عدت']
    },
    {
        id: 'talaq-2',
        title: 'The Waiting Period (Iddat)',
        description: '"O Prophet, when you divorce women, divorce them for their waiting period, and keep count of the waiting period." The 3-month Iddat prevents hasty separation [65:1].',
        references: ['Surah At-Talaq [65:1]', 'Surah Al-Baqarah [2:229]'],
        keywords: ['divorce', 'talaq', 'iddat', 'waiting', 'طلاق', 'عدت', 'انتظار']
    },
    {
        id: 'talaq-3',
        title: 'Revocable (Raj\'i) Divorce',
        description: 'Divorce may be revoked twice. "A divorce is only permissible twice: after that the parties should either hold together on equitable terms or separate with kindness." [2:229]',
        references: ['Surah Al-Baqarah [2:229]'],
        keywords: ['divorce', 'talaq', 'revocable', 'raji', 'طلاق', 'رجعی']
    },
    {
        id: 'talaq-4',
        title: 'Fair Treatment after Divorce',
        description: '"When you divorce women and they have reached their term, either retain them according to acceptable terms or release them according to acceptable terms." [2:231]',
        references: ['Surah Al-Baqarah [2:231]', 'Surah At-Talaq [65:2]'],
        keywords: ['divorce', 'talaq', 'fairness', 'treatment', 'طلاق', 'انصاف', 'حسن سلوک']
    },
    {
        id: 'talaq-5',
        title: 'Maintenance (Nafaqah) after Divorce',
        description: '"Lodge them [in a section] of where you dwell out of your means, and do not harm them in order to oppress them. And if they should be pregnant, then spend on them." [65:6]',
        references: ['Surah At-Talaq [65:6]', 'Surah Al-Baqarah [2:241]'],
        keywords: ['divorce', 'talaq', 'maintenance', 'nafaqah', 'طلاق', 'نفقہ', 'خرچ']
    },

    // ═══════════════════════════════════════════
    // 4. TRADE & ETHICS (تجارت)
    // ═══════════════════════════════════════════
    {
        id: 'tijarat-1',
        title: 'Trade & Business Ethics (تجارت)',
        description: 'The Quran permits trade but strictly forbids interest (Riba). "Allah has permitted trade and forbidden interest." [2:275] Business must be conducted with honesty and mutual consent [4:29].',
        references: ['Surah Al-Baqarah [2:275]', 'Surah An-Nisa [4:29]', 'Surah Al-Mutaffifin [83:1-3]'],
        keywords: ['trade', 'business', 'tijarat', 'commerce', 'تجارت', 'کاروبار', 'riba']
    },
    {
        id: 'tijarat-2',
        title: 'Honesty in Weights & Measures',
        description: '"Woe to those who give less than due, who when they take a measure from people, take in full. But if they give by measure or weight to them, they give less." [83:1-3]',
        references: ['Surah Al-Mutaffifin [83:1-3]'],
        keywords: ['trade', 'tijarat', 'honesty', 'weights', 'measures', 'تجارت', 'امانت', 'وزن']
    },
    {
        id: 'tijarat-3',
        title: 'Mutual Consent in Commerce',
        description: '"O you who believe, do not consume one another\'s wealth unjustly but only in lawful business by mutual consent." [4:29]',
        references: ['Surah An-Nisa [4:29]'],
        keywords: ['trade', 'tijarat', 'mutual consent', 'lawful', 'تجارت', 'رضامندی', 'حلال']
    },
    {
        id: 'tijarat-4',
        title: 'Friday Prayer and Resuming Trade',
        description: '"O you who believe, when the call to prayer is made on Friday, hasten to the remembrance of Allah and leave trade. And when the prayer is concluded, disperse in the land and seek Allah\'s bounty." [62:9-10]',
        references: ['Surah Al-Jumu\'ah [62:9-10]'],
        keywords: ['trade', 'tijarat', 'friday', 'prayer', 'تجارت', 'جمعہ', 'نماز']
    },
    {
        id: 'tijarat-5',
        title: 'Prohibition of Riba (Interest / Usury)',
        description: '"Those who consume interest cannot stand except as one whom Satan has prostrated by touch. That is because they say: Trade is just like interest. But Allah has permitted trade and forbidden interest." [2:275]',
        references: ['Surah Al-Baqarah [2:275-279]', 'Surah Al-Imran [3:130]'],
        keywords: ['trade', 'tijarat', 'riba', 'interest', 'usury', 'تجارت', 'سود', 'ربا']
    },

    // ═══════════════════════════════════════════
    // 5. DEBT & CONTRACTS (قرض)
    // ═══════════════════════════════════════════
    {
        id: 'qarz-1',
        title: 'Written Contracts for Debt (قرض)',
        description: '"O you who believe, when you contract a debt for a specified term, write it down. Let a scribe write it justly between you." [2:282] — The longest verse in the Quran dedicated to financial contracts.',
        references: ['Surah Al-Baqarah [2:282]'],
        keywords: ['debt', 'qarz', 'contract', 'writing', 'قرض', 'قرضہ', 'لکھنا', 'loan']
    },
    {
        id: 'qarz-2',
        title: 'Witnesses Required for Debt',
        description: '"And bring to witness two witnesses from among your men. And if there are not two men, then a man and two women from those you approve as witnesses." [2:282]',
        references: ['Surah Al-Baqarah [2:282]'],
        keywords: ['debt', 'qarz', 'witness', 'contract', 'قرض', 'گواہ', 'گواہی']
    },
    {
        id: 'qarz-3',
        title: 'Pledge (Collateral) When No Scribe',
        description: '"But if you are on a journey and cannot find a scribe, then a security deposit should be taken. And if one of you entrusts another, he should fulfill the trust." [2:283]',
        references: ['Surah Al-Baqarah [2:283]'],
        keywords: ['debt', 'qarz', 'collateral', 'pledge', 'قرض', 'گروی', 'ضمانت']
    },
    {
        id: 'qarz-4',
        title: 'Giving Time to the Debtor in Difficulty',
        description: '"And if someone is in hardship, then let there be postponement until ease. And if you give from your right as charity, it is better for you." [2:280]',
        references: ['Surah Al-Baqarah [2:280]'],
        keywords: ['debt', 'qarz', 'difficulty', 'postponement', 'قرض', 'مہلت', 'تنگدستی']
    },
    {
        id: 'qarz-5',
        title: 'Goodly Loan to Allah',
        description: '"Who is it that would loan Allah a goodly loan so He may multiply it for him many times over?" [2:245] — Giving in charity is described as lending to Allah with immense reward.',
        references: ['Surah Al-Baqarah [2:245]', 'Surah Al-Hadid [57:11]'],
        keywords: ['debt', 'qarz', 'charity', 'sadaqah', 'loan', 'قرض', 'خیرات', 'صدقہ']
    },

    // ═══════════════════════════════════════════
    // 6. TESTIMONY & JUSTICE (گواہی)
    // ═══════════════════════════════════════════
    {
        id: 'gawahi-1',
        title: 'Testimony & Justice — Overview (گواہی)',
        description: 'The Quran commands believers to be upholders of justice and truthful witnesses, even against themselves, parents, or relatives. Justice is a cornerstone of Islamic social law [4:135].',
        references: ['Surah An-Nisa [4:135]', 'Surah Al-Ma\'idah [5:8]', 'Surah Al-Baqarah [2:282]'],
        keywords: ['testimony', 'gawahi', 'justice', 'witness', 'گواہی', 'گواہ', 'عدل']
    },
    {
        id: 'gawahi-2',
        title: 'Witness Justly Even Against Yourself',
        description: '"O you who believe, be persistently standing firm for justice, witnesses for Allah, even if it be against yourselves or parents and relatives." [4:135]',
        references: ['Surah An-Nisa [4:135]'],
        keywords: ['testimony', 'gawahi', 'justice', 'self', 'parents', 'گواہی', 'انصاف', 'خود']
    },
    {
        id: 'gawahi-3',
        title: 'Be Upright Witnesses for Allah',
        description: '"O you who believe, be persistently standing firm for Allah, witnesses in justice, and do not let the hatred of a people prevent you from being just." [5:8]',
        references: ['Surah Al-Ma\'idah [5:8]'],
        keywords: ['testimony', 'gawahi', 'justice', 'upright', 'گواہی', 'حق', 'عدل']
    },
    {
        id: 'gawahi-4',
        title: 'Two Witnesses for Divorce Proceedings',
        description: '"And when they have fulfilled their term, either retain them according to acceptable terms or part from them according to acceptable terms. And bring to witness two just men from among you." [65:2]',
        references: ['Surah At-Talaq [65:2]'],
        keywords: ['testimony', 'gawahi', 'divorce', 'witness', 'گواہی', 'طلاق', 'گواہ']
    },
    {
        id: 'gawahi-5',
        title: 'Concealing Testimony is a Sin',
        description: '"And do not conceal testimony, for whoever conceals it — his heart is indeed sinful. And Allah is Knowing of what you do." [2:283]',
        references: ['Surah Al-Baqarah [2:283]'],
        keywords: ['testimony', 'gawahi', 'concealing', 'sin', 'گواہی', 'چھپانا', 'گناہ']
    },
    {
        id: 'gawahi-6',
        title: 'Allah is Sufficient as Witness',
        description: '"But Allah bears witness to what He has sent down to you. He has sent it down with His knowledge, and the angels bear witness. And sufficient is Allah as Witness." [4:166]',
        references: ['Surah An-Nisa [4:166]'],
        keywords: ['testimony', 'gawahi', 'allah', 'witness', 'گواہی', 'اللہ', 'گواہ']
    }

];

function loadLaws() {
    return LAWS;
}

function searchLaws(query) {
    if (!query || query.length < 2) return LAWS;
    const q = query.toLowerCase();
    return LAWS.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.keywords.some(k => k.toLowerCase().includes(q))
    );
}

window.LAWS = LAWS;
