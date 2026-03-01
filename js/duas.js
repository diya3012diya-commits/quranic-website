const DUAS = [

    // ═══════════════════════════════════════════
    // 1. HEALTH / HEALING (شفا)
    // ═══════════════════════════════════════════
    {
        id: 'shifa-1',
        category: 'Health (شفا)',
        title: 'Dua of Ayyub A.S. in Pain',
        arabic: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ',
        translation: 'Indeed, adversity has touched me, and You are the Most Merciful of the merciful.',
        reference: 'Surah Al-Anbiya [21:83]',
        keywords: ['health', 'sickness', 'shifa', 'pain', 'healing', 'disease', 'بیماری', 'شفا']
    },
    {
        id: 'shifa-2',
        category: 'Health (شفا)',
        title: 'Allah is the Only Healer',
        arabic: 'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ',
        translation: 'And when I am ill, it is He who cures me.',
        reference: 'Surah Ash-Shu\'ara [26:80]',
        keywords: ['health', 'healing', 'shifa', 'cure', '26:80']
    },
    {
        id: 'shifa-3',
        category: 'Health (شفا)',
        title: 'Quran as Healing & Mercy',
        arabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ',
        translation: 'And We send down of the Quran that which is healing and mercy for the believers.',
        reference: 'Surah Al-Isra [17:82]',
        keywords: ['health', 'shifa', 'quran', 'mercy', 'believers']
    },
    {
        id: 'shifa-4',
        category: 'Health (شفا)',
        title: 'Healing for What is in the Hearts',
        arabic: 'يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ',
        translation: 'O mankind, there has come to you instruction from your Lord and healing for what is in the breasts.',
        reference: 'Surah Yunus [10:57]',
        keywords: ['health', 'shifa', 'heart', 'healing', 'chest', 'mental']
    },
    {
        id: 'shifa-5',
        category: 'Health (شفا)',
        title: 'Complete Recovery & Safety',
        arabic: 'وَيَشْفِ صُدُورَ قَوْمٍ مُّؤْمِنِينَ',
        translation: 'And He will heal the breasts of a believing people.',
        reference: 'Surah At-Tawbah [9:14]',
        keywords: ['health', 'healing', 'shifa', 'believers', 'recovery']
    },
    {
        id: 'shifa-6',
        category: 'Health (شفا)',
        title: 'Allah\'s Pure Honey as Healing',
        arabic: 'يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ',
        translation: 'From their bellies comes a drink of varying colors, in which there is healing for people.',
        reference: 'Surah An-Nahl [16:69]',
        keywords: ['health', 'healing', 'shifa', 'honey', 'cure', 'natural']
    },

    // ═══════════════════════════════════════════
    // 2. TRAVEL (سفر)
    // ═══════════════════════════════════════════
    {
        id: 'safar-1',
        category: 'Travel (سفر)',
        title: 'Glorification upon Boarding (Standard)',
        arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ',
        translation: 'Glory be to Him Who has subjected this to us, that we could never have done by ourselves. And verily, to our Lord we are returning.',
        reference: 'Surah Az-Zukhruf [43:13-14]',
        keywords: ['travel', 'safar', 'safety', 'journey', 'سفر']
    },
    {
        id: 'safar-2',
        category: 'Travel (سفر)',
        title: 'Dua of Nuh A.S. on the Ark',
        arabic: 'بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا إِنَّ رَبِّي لَغَفُورٌ رَّحِيمٌ',
        translation: 'In the name of Allah is its sailing and its anchoring. Indeed, my Lord is Forgiving and Merciful.',
        reference: 'Surah Hud [11:41]',
        keywords: ['travel', 'safar', 'ship', 'sea', 'journey', 'safety']
    },
    {
        id: 'safar-3',
        category: 'Travel (سفر)',
        title: 'Dua for Safe Exit and Entry',
        arabic: 'رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا',
        translation: 'My Lord, grant me an honorable entry and an honorable exit, and grant me from Yourself a supporting authority.',
        reference: 'Surah Al-Isra [17:80]',
        keywords: ['travel', 'safar', 'entry', 'exit', 'safety', 'protection']
    },
    {
        id: 'safar-4',
        category: 'Travel (سفر)',
        title: 'Ibrahim A.S. Seeking Safety for Family',
        arabic: 'رَبِّ اجْعَلْ هَذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَن نَّعْبُدَ الْأَصْنَامَ',
        translation: 'My Lord, make this city [Makkah] secure and keep me and my sons from worshipping idols.',
        reference: 'Surah Ibrahim [14:35]',
        keywords: ['travel', 'safar', 'city', 'security', 'safety', 'family']
    },
    {
        id: 'safar-5',
        category: 'Travel (سفر)',
        title: 'Seeking Increase in Sustenance While Traveling',
        arabic: 'وَمِن رَّحْمَتِهِ جَعَلَ لَكُمُ اللَّيْلَ وَالنَّهَارَ لِتَسْكُنُوا فِيهِ وَلِتَبْتَغُوا مِن فَضْلِهِ',
        translation: 'And it is from His mercy that He made for you the night and the day that you may rest therein and that you may seek of His bounty.',
        reference: 'Surah Al-Qasas [28:73]',
        keywords: ['travel', 'safar', 'journey', 'sustenance', 'day', 'night']
    },

    // ═══════════════════════════════════════════
    // 3. SUSTENANCE / RIZQ (رزق)
    // ═══════════════════════════════════════════
    {
        id: 'rizq-1',
        category: 'Sustenance (رزق)',
        title: 'Musa A.S. Asking for Good (Rizq)',
        arabic: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
        translation: 'My Lord, I am in absolute need of the good You send me.',
        reference: 'Surah Al-Qasas [28:24]',
        keywords: ['rizq', 'sustenance', 'food', 'need', 'job', 'رزق', 'income']
    },
    {
        id: 'rizq-2',
        category: 'Sustenance (رزق)',
        title: 'Seeking Good in Both Worlds',
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        translation: 'Our Lord, give us good in this world and good in the Hereafter and protect us from the punishment of the Fire.',
        reference: 'Surah Al-Baqarah [2:201]',
        keywords: ['rizq', 'sustenance', 'dunya', 'akhira', 'good', 'رزق', 'دنیا']
    },
    {
        id: 'rizq-3',
        category: 'Sustenance (رزق)',
        title: 'Allah the Provider of Rizq',
        arabic: 'إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ',
        translation: 'Indeed, it is Allah who is the Provider, the firm Possessor of strength.',
        reference: 'Surah Adh-Dhariyat [51:58]',
        keywords: ['rizq', 'sustenance', 'provider', 'رزق', 'رزاق', 'allah']
    },
    {
        id: 'rizq-4',
        category: 'Sustenance (رزق)',
        title: 'Isa A.S. Asking for Food from the Heavens',
        arabic: 'اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَآخِرِنَا',
        translation: 'O Allah, our Lord, send down to us a table spread from the heaven to be for us a festival… and provide for us, for You are the best of providers.',
        reference: 'Surah Al-Ma\'idah [5:114]',
        keywords: ['rizq', 'sustenance', 'food', 'provision', 'رزق', 'کھانا']
    },
    {
        id: 'rizq-5',
        category: 'Sustenance (رزق)',
        title: 'Zakaria A.S. Dua for Blessings',
        arabic: 'رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ',
        translation: 'My Lord, do not leave me alone [with no heir], and You are the best of inheritors.',
        reference: 'Surah Al-Anbiya [21:89]',
        keywords: ['rizq', 'sustenance', 'child', 'blessings', 'inheritance', 'رزق']
    },

    // ═══════════════════════════════════════════
    // 4. PATIENCE (صبر)
    // ═══════════════════════════════════════════
    {
        id: 'sabr-1',
        category: 'Patience (صبر)',
        title: 'Pour Upon Us Patience',
        arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
        translation: 'Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.',
        reference: 'Surah Al-Baqarah [2:250]',
        keywords: ['patience', 'sabr', 'strength', 'toughness', 'صبر', 'steadfast']
    },
    {
        id: 'sabr-2',
        category: 'Patience (صبر)',
        title: 'Yaqub A.S. Patient Perseverance',
        arabic: 'فَصَبْرٌ جَمِيلٌ وَاللَّهُ الْمُسْتَعَانُ عَلَى مَا تَصِفُونَ',
        translation: 'So patience is most fitting, and Allah is the one sought for help against what you describe.',
        reference: 'Surah Yusuf [12:18]',
        keywords: ['patience', 'sabr', 'perseverance', 'صبر', 'تحمل', 'يعقوب']
    },
    {
        id: 'sabr-3',
        category: 'Patience (صبر)',
        title: 'Glad Tidings for the Patient',
        arabic: 'وَبَشِّرِ الصَّابِرِينَ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
        translation: 'And give glad tidings to the patient — who, when disaster strikes them, say: Indeed we belong to Allah and indeed to Him we will return.',
        reference: 'Surah Al-Baqarah [2:155-156]',
        keywords: ['patience', 'sabr', 'inna lillahi', 'difficulty', 'صبر', 'مصیبت']
    },
    {
        id: 'sabr-4',
        category: 'Patience (صبر)',
        title: 'With Every Hardship Comes Ease',
        arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        translation: 'For indeed, with hardship will be ease. Indeed, with hardship will be ease.',
        reference: 'Surah Al-Inshirah [94:5-6]',
        keywords: ['patience', 'sabr', 'ease', 'hardship', 'صبر', 'مشکل', 'آسانی']
    },
    {
        id: 'sabr-5',
        category: 'Patience (صبر)',
        title: 'Don\'t Lose Heart or Grieve',
        arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
        translation: 'And do not weaken and do not grieve, and you will be superior if you are believers.',
        reference: 'Surah Al-Imran [3:139]',
        keywords: ['patience', 'sabr', 'hope', 'grief', 'صبر', 'امید', 'غم']
    },

    // ═══════════════════════════════════════════
    // 5. GUIDANCE (ہدایت)
    // ═══════════════════════════════════════════
    {
        id: 'hidaya-1',
        category: 'Guidance (ہدایت)',
        title: 'Guide us to the Straight Path (Al-Fatiha)',
        arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
        translation: 'Guide us to the straight path — the path of those upon whom You have bestowed favor.',
        reference: 'Surah Al-Fatiha [1:6-7]',
        keywords: ['guidance', 'hidaya', 'path', 'straight', 'ہدایت', 'فاتحہ']
    },
    {
        id: 'hidaya-2',
        category: 'Guidance (ہدایت)',
        title: 'Hearts Not to Deviate After Guidance',
        arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً',
        translation: 'Our Lord, let not our hearts deviate after You have guided us, and grant us from Yourself mercy.',
        reference: 'Surah Al-Imran [3:8]',
        keywords: ['guidance', 'hidaya', 'heart', 'mercy', 'ہدایت', 'دل']
    },
    {
        id: 'hidaya-3',
        category: 'Guidance (ہدایت)',
        title: 'Light Upon Light — Divine Guidance',
        arabic: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ يَهْدِي اللَّهُ لِنُورِهِ مَن يَشَاءُ',
        translation: 'Allah is the Light of the heavens and the earth… Allah guides to His light whom He wills.',
        reference: 'Surah An-Nur [24:35]',
        keywords: ['guidance', 'hidaya', 'light', 'noor', 'ہدایت', 'نور']
    },
    {
        id: 'hidaya-4',
        category: 'Guidance (ہدایت)',
        title: 'Allah Guides Whom He Wills',
        arabic: 'وَاللَّهُ يَهْدِي مَن يَشَاءُ إِلَى صِرَاطٍ مُّسْتَقِيمٍ',
        translation: 'And Allah guides whom He wills to a straight path.',
        reference: 'Surah Al-Baqarah [2:213]',
        keywords: ['guidance', 'hidaya', 'straight path', 'ہدایت', 'راستہ']
    },
    {
        id: 'hidaya-5',
        category: 'Guidance (ہدایت)',
        title: 'Dua for Guidance in Every Affair',
        arabic: 'رَبِّ أَعِنِّي وَلَا تُعِنْ عَلَيَّ وَانصُرْنِي وَلَا تَنصُرْ عَلَيَّ',
        translation: 'O Lord, help me and do not help others against me; grant me victory and do not grant victory over me.',
        reference: 'Reported from Prophetic Duas (via Quran context)',
        keywords: ['guidance', 'hidaya', 'help', 'victory', 'ہدایت', 'مدد']
    },

    // ═══════════════════════════════════════════
    // 6. FORGIVENESS (مغفرت)
    // ═══════════════════════════════════════════
    {
        id: 'maghfirat-1',
        category: 'Forgiveness (مغفرت)',
        title: 'Adam A.S. Seeking Forgiveness',
        arabic: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
        translation: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy on us, we will surely be among the losers.',
        reference: 'Surah Al-A\'raf [7:23]',
        keywords: ['forgiveness', 'maghfirat', 'pardon', 'mercy', 'مغفرت', 'معافی']
    },
    {
        id: 'maghfirat-2',
        category: 'Forgiveness (مغفرت)',
        title: 'Forgiveness for Self and Parents',
        arabic: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا',
        translation: 'My Lord, forgive me and my parents and whoever enters my house a believer.',
        reference: 'Surah Nuh [71:28]',
        keywords: ['forgiveness', 'parents', 'maghfirat', 'مغفرت', 'والدین']
    },
    {
        id: 'maghfirat-3',
        category: 'Forgiveness (مغفرت)',
        title: 'Allah\'s Vast Forgiveness',
        arabic: 'إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ',
        translation: 'Indeed Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.',
        reference: 'Surah Az-Zumar [39:53]',
        keywords: ['forgiveness', 'maghfirat', 'sins', 'pardon', 'مغفرت', 'گناہ']
    },
    {
        id: 'maghfirat-4',
        category: 'Forgiveness (مغفرت)',
        title: 'Yunus A.S. in Darkness (Istighfar)',
        arabic: 'لَّا إِلَهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
        translation: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
        reference: 'Surah Al-Anbiya [21:87]',
        keywords: ['forgiveness', 'maghfirat', 'yunus', 'tauba', 'مغفرت', 'توبہ']
    },
    {
        id: 'maghfirat-5',
        category: 'Forgiveness (مغفرت)',
        title: 'Complete Repentance (Tawbah)',
        arabic: 'رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا',
        translation: 'Our Lord, forgive us our sins and our excess in our matters, and plant firmly our feet and give us victory over the disbelieving people.',
        reference: 'Surah Al-Imran [3:147]',
        keywords: ['forgiveness', 'maghfirat', 'repentance', 'توبہ', 'مغفرت', 'sins']
    },

    // ═══════════════════════════════════════════
    // 7. FEAR / PROTECTION (خوف)
    // ═══════════════════════════════════════════
    {
        id: 'khauf-1',
        category: 'Fear (خوف)',
        title: 'Allah is Sufficient for Us',
        arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
        translation: 'Sufficient for us is Allah and best is the Disposer of affairs.',
        reference: 'Surah Al-Imran [3:173]',
        keywords: ['fear', 'khauf', 'hasbunallah', 'trust', 'protection', 'خوف', 'توکل']
    },
    {
        id: 'khauf-2',
        category: 'Fear (خوف)',
        title: 'The Throne Verse — Ultimate Protection',
        arabic: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
        translation: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep.',
        reference: 'Surah Al-Baqarah [2:255] (Ayat al-Kursi)',
        keywords: ['fear', 'khauf', 'ayat kursi', 'protection', 'خوف', 'آیت الکرسی', 'حفاظت']
    },
    {
        id: 'khauf-3',
        category: 'Fear (خوف)',
        title: 'Seeking Refuge from Shaytan',
        arabic: 'رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ',
        translation: 'My Lord, I seek refuge in You from the incitements of the devils, and I seek refuge in You lest they be present with me.',
        reference: 'Surah Al-Mu\'minun [23:97-98]',
        keywords: ['fear', 'khauf', 'shaytan', 'protection', 'خوف', 'شیطان', 'حفاظت']
    },
    {
        id: 'khauf-4',
        category: 'Fear (خوف)',
        title: 'Surah Al-Falaq — Protection from Evil',
        arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ',
        translation: 'Say, I seek refuge in the Lord of daybreak, from the evil of that which He created.',
        reference: 'Surah Al-Falaq [113:1-2]',
        keywords: ['fear', 'khauf', 'evil', 'falaq', 'protection', 'خوف', 'فلق', 'حفاظت']
    },
    {
        id: 'khauf-5',
        category: 'Fear (خوف)',
        title: 'Surah An-Nas — Protection from Whispers',
        arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ',
        translation: 'Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind — from the evil of the whisperer.',
        reference: 'Surah An-Nas [114:1-4]',
        keywords: ['fear', 'khauf', 'nas', 'whispers', 'protection', 'خوف', 'ناس', 'وسوسہ']
    },

    // ═══════════════════════════════════════════
    // 8. EXAMS / TRIALS (امتحان)
    // ═══════════════════════════════════════════
    {
        id: 'imtehan-1',
        category: 'Exams/Trial (امتحان)',
        title: 'Increase Me in Knowledge',
        arabic: 'رَّبِّ زِدْنِي عِلْمًا',
        translation: 'My Lord, increase me in knowledge.',
        reference: 'Surah Taha [20:114]',
        keywords: ['exams', 'imtehan', 'knowledge', 'study', 'امتحان', 'علم', 'education']
    },
    {
        id: 'imtehan-2',
        category: 'Exams/Trial (امتحان)',
        title: 'Ease My Task — Musa A.S.',
        arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي',
        translation: 'My Lord, expand my breast, ease my task, and untie the knot from my tongue that they may understand my speech.',
        reference: 'Surah Taha [20:25-28]',
        keywords: ['exams', 'imtehan', 'ease', 'speech', 'امتحان', 'آسانی', 'موسی']
    },
    {
        id: 'imtehan-3',
        category: 'Exams/Trial (امتحان)',
        title: 'Allah Does Not Burden Beyond Capacity',
        arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
        translation: 'Allah does not burden a soul beyond that it can bear.',
        reference: 'Surah Al-Baqarah [2:286]',
        keywords: ['exams', 'imtehan', 'capacity', 'burden', 'امتحان', 'طاقت', 'burden']
    },
    {
        id: 'imtehan-4',
        category: 'Exams/Trial (امتحان)',
        title: 'Do Not Despair of Allah\'s Mercy',
        arabic: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ',
        translation: 'And do not despair of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people.',
        reference: 'Surah Yusuf [12:87]',
        keywords: ['exams', 'imtehan', 'hope', 'despair', 'امتحان', 'امید', 'یاس']
    },
    {
        id: 'imtehan-5',
        category: 'Exams/Trial (امتحان)',
        title: 'Seeking Refuge from Anxiety & Sadness',
        arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
        translation: 'Verily, in the remembrance of Allah do hearts find rest.',
        reference: 'Surah Ar-Ra\'d [13:28]',
        keywords: ['exams', 'imtehan', 'anxiety', 'peace', 'heart', 'امتحان', 'سکون', 'ذکر']
    }
];

function loadDuas() {
    return DUAS;
}

function filterDuasByCategory(category) {
    return DUAS.filter(d => d.category === category);
}

function searchDuas(query) {
    if (!query || query.length < 2) return DUAS;
    const q = query.toLowerCase();
    return DUAS.filter(d =>
        d.title.toLowerCase().includes(q) ||
        d.translation.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.arabic.includes(query) ||
        d.keywords.some(k => k.toLowerCase().includes(q))
    );
}

window.DUAS = DUAS;
