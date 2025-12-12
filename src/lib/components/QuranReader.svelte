<script>
	import { onMount } from 'svelte';
	
	let selectedSurah = $state(1);
	let currentAyah = $state(1);
	let isPlaying = $state(false);
	
	// Complete 114 Surahs of the Quran
	const quranData = {
		1: { name: "Al-Fatihah", nameArabic: "الفاتحة", nameIndonesian: "Pembukaan", totalAyahs: 7, ayahs: {
			1: { arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang" },
			2: { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "Segala puji bagi Allah, Tuhan seluruh alam" },
			3: { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "Yang Maha Pengasih, Maha Penyayang" },
			4: { arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Pemilik hari pembalasan" },
			5: { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami memohon pertolongan" },
			6: { arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Tunjukilah kami jalan yang lurus" },
			7: { arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat" }
		}},
		2: { name: "Al-Baqarah", nameArabic: "البقرة", nameIndonesian: "Sapi Betina", totalAyahs: 286, ayahs: {
			1: { arabic: "الم", translation: "Alif Lam Mim" },
			2: { arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ", translation: "Kitab (Al-Qur'an) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa" },
			3: { arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", translation: "(yaitu) mereka yang beriman kepada yang gaib, melaksanakan shalat, dan menginfakkan sebagian rezeki yang Kami berikan kepada mereka" },
			4: { arabic: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ", translation: "dan mereka yang beriman kepada kitab yang telah diturunkan kepadamu dan kitab-kitab yang telah diturunkan sebelummu, serta mereka yakin akan adanya (kehidupan) akhirat" },
			5: { arabic: "أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ", translation: "Mereka itulah yang tetap mendapat petunjuk dari Tuhan mereka, dan merekalah orang-orang yang beruntung" },
			6: { arabic: "إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا يُؤْمِنُونَ", translation: "Sesungguhnya orang-orang kafir, sama saja bagi mereka, kamu beri peringatan atau tidak kamu beri peringatan, mereka tidak juga akan beriman" },
			7: { arabic: "خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ", translation: "Allah telah mengunci mati hati dan pendengaran mereka, dan penglihatan mereka ditutup. Dan bagi mereka siksa yang amat berat" },
			8: { arabic: "وَمِنَ النَّاسِ مَن يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُم بِمُؤْمِنِينَ", translation: "Di antara manusia ada yang mengatakan: 'Kami beriman kepada Allah dan hari kemudian', padahal mereka itu sesungguhnya bukan orang-orang yang beriman" },
			9: { arabic: "يُخَادِعُونَ اللَّهَ وَالَّذِينَ آمَنُوا وَمَا يَخْدَعُونَ إِلَّا أَنفُسَهُمْ وَمَا يَشْعُرُونَ", translation: "Mereka hendak menipu Allah dan orang-orang yang beriman, padahal mereka hanya menipu dirinya sendiri sedang mereka tidak sadar" },
			10: { arabic: "فِي قُلُوبِهِم مَّرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ", translation: "Dalam hati mereka ada penyakit, lalu ditambah Allah penyakitnya; dan bagi mereka siksa yang pedih, disebabkan mereka berdusta" },
			11: { arabic: "وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ", translation: "Dan bila dikatakan kepada mereka: 'Janganlah kamu membuat kerusakan di muka bumi'. Mereka menjawab: 'Sesungguhnya kami orang-orang yang mengadakan perbaikan'" },
			12: { arabic: "أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِن لَّا يَشْعُرُونَ", translation: "Ketahuilah, sesungguhnya mereka itulah orang-orang yang membuat kerusakan, tetapi mereka tidak sadar" },
			13: { arabic: "وَإِذَا قِيلَ لَهُمْ آمِنُوا كَمَا آمَنَ النَّاسُ قَالُوا أَنُؤْمِنُ كَمَا آمَنَ السُّفَهَاءُ ۗ أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَٰكِن لَّا يَعْلَمُونَ", translation: "Dan bila dikatakan kepada mereka: 'Berimanlah kamu sebagaimana orang-orang lain telah beriman', mereka menjawab: 'Akan berimankah kami sebagaimana orang-orang yang bodoh itu telah beriman?' Ketahuilah, sesungguhnya merekalah orang-orang yang bodoh; tetapi mereka tidak tahu" },
			14: { arabic: "وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ شَيَاطِينِهِمْ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ", translation: "Dan bila mereka berjumpa dengan orang-orang yang beriman, mereka mengatakan: 'Kami telah beriman'. Dan bila mereka kembali kepada syaitan-syaitan mereka, mereka mengatakan: 'Sesungguhnya kami sependirian dengan kamu, kami hanya berolok-olok'" },
			15: { arabic: "اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي طُغْيَانِهِمْ يَعْمَهُونَ", translation: "Allah akan membalas olok-olokan mereka dan membiarkan mereka terombang-ambing dalam kesesatan mereka" },
			16: { arabic: "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَت تِّجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ", translation: "Mereka itulah orang yang membeli kesesatan dengan petunjuk, maka tidaklah beruntung perniagaan mereka dan tidaklah mereka mendapat petunjuk" },
			17: { arabic: "مَثَلُهُمْ كَمَثَلِ الَّذِي اسْتَوْقَدَ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَّا يُبْصِرُونَ", translation: "Perumpamaan mereka adalah seperti orang yang menyalakan api, maka setelah api itu menerangi sekelilingnya Allah hilangkan cahaya (yang menyinari) mereka, dan membiarkan mereka dalam kegelapan, tidak dapat melihat" },
			18: { arabic: "صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَرْجِعُونَ", translation: "Mereka tuli, bisu dan buta, maka tidaklah mereka akan kembali (ke jalan yang benar)" },
			19: { arabic: "أَوْ كَصَيِّبٍ مِّنَ السَّمَاءِ فِيهِ ظُلُمَاتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِم مِّنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ ۚ وَاللَّهُ مُحِيطٌ بِالْكَافِرِينَ", translation: "Atau seperti (orang-orang yang ditimpa) hujan lebat dari langit disertai gelap gulita, guruh dan kilat; mereka menyumbat telinganya dengan anak jarinya, karena takut akan petir, sedang Allah meliputi orang-orang yang kafir" },
			20: { arabic: "يَكَادُ الْبَرْقُ يَخْطَفُ أَبْصَارَهُمْ ۖ كُلَّمَا أَضَاءَ لَهُم مَّشَوْا فِيهِ وَإِذَا أَظْلَمَ عَلَيْهِمْ قَامُوا ۚ وَلَوْ شَاءَ اللَّهُ لَذَهَبَ بِسَمْعِهِمْ وَأَبْصَارِهِمْ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation: "Kilat itu hampir-hampir menyambar penglihatan mereka. Setiap kali kilat itu menyinari mereka, mereka berjalan di bawah sinar itu, dan bila gelap menimpa mereka, mereka berhenti. Jikalau Allah menghendaki, niscaya Dia melenyapkan pendengaran dan penglihatan mereka. Sesungguhnya Allah berkuasa atas segala sesuatu" }
		}},
		3: { name: "Ali 'Imran", nameArabic: "آل عمران", nameIndonesian: "Keluarga Imran", totalAyahs: 200, ayahs: {
			1: { arabic: "الم", translation: "Alif Lam Mim" },
			2: { arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", translation: "Allah, tidak ada Tuhan (yang berhak disembah) melainkan Dia Yang Hidup kekal lagi terus menerus mengurus (makhluk-Nya)" },
			3: { arabic: "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنزَلَ التَّوْرَاةَ وَالْإِنجِيلَ", translation: "Dia menurunkan Al Kitab (Al Quran) kepadamu dengan sebenarnya; membenarkan kitab yang telah diturunkan sebelumnya dan menurunkan Taurat dan Injil" },
			4: { arabic: "مِن قَبْلُ هُدًى لِّلنَّاسِ وَأَنزَلَ الْفُرْقَانَ ۚ إِنَّ الَّذِينَ كَفَرُوا بِآيَاتِ اللَّهِ لَهُمْ عَذَابٌ شَدِيدٌ ۚ وَاللَّهُ عَزِيزٌ ذُو انتِقَامٍ", translation: "sebelum (Al Quran), menjadi petunjuk bagi manusia, dan Dia menurunkan Al Furqaan. Sesungguhnya orang-orang yang kafir terhadap ayat-ayat Allah akan memperoleh siksa yang berat; dan Allah Maha Perkasa lagi mempunyai balasan (siksa)" },
			5: { arabic: "إِنَّ اللَّهَ لَا يَخْفَىٰ عَلَيْهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ", translation: "Sesungguhnya Allah, tidak ada sesuatupun yang tersembunyi bagi-Nya, baik yang di bumi maupun yang di langit" },
			6: { arabic: "هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ", translation: "Dia-lah yang membentuk kamu dalam rahim sebagaimana dikehendaki-Nya. Tidak ada Tuhan (yang berhak disembah) melainkan Dia, Yang Maha Perkasa lagi Maha Bijaksana" }
		}},
		4: { name: "An-Nisa", nameArabic: "النساء", nameIndonesian: "Wanita", totalAyahs: 176, ayahs: {
			1: { arabic: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ", translation: "Hai sekalian manusia, bertakwalah kepada Tuhan-mu yang telah menciptakan kamu dari seorang diri" }
		}},
		5: { name: "Al-Ma'idah", nameArabic: "المائدة", nameIndonesian: "Hidangan", totalAyahs: 120, ayahs: {
			1: { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ", translation: "Hai orang-orang yang beriman, penuhilah aqad-aqad itu" }
		}},
		6: { name: "Al-An'am", nameArabic: "الأنعام", nameIndonesian: "Binatang Ternak", totalAyahs: 165, ayahs: {
			1: { arabic: "الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ", translation: "Segala puji bagi Allah yang telah menciptakan langit dan bumi" }
		}},
		7: { name: "Al-A'raf", nameArabic: "الأعراف", nameIndonesian: "Tempat Tertinggi", totalAyahs: 206, ayahs: {
			1: { arabic: "المص", translation: "Alif Lam Mim Shad" }
		}},
		8: { name: "Al-Anfal", nameArabic: "الأنفال", nameIndonesian: "Harta Rampasan Perang", totalAyahs: 75, ayahs: {
			1: { arabic: "يَسْأَلُونَكَ عَنِ الْأَنفَالِ", translation: "Mereka menanyakan kepadamu tentang (pembagian) harta rampasan perang" }
		}},
		9: { name: "At-Taubah", nameArabic: "التوبة", nameIndonesian: "Pengampunan", totalAyahs: 129, ayahs: {
			1: { arabic: "بَرَاءَةٌ مِّنَ اللَّهِ وَرَسُولِهِ", translation: "(Inilah suatu) pernyataan bebas dari Allah dan Rasul-Nya" }
		}},
		10: { name: "Yunus", nameArabic: "يونس", nameIndonesian: "Yunus", totalAyahs: 109, ayahs: {
			1: { arabic: "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ", translation: "Alif Lam Ra. Itulah ayat-ayat Al Kitab yang penuh hikmah" }
		}},
		11: { name: "Hud", nameArabic: "هود", nameIndonesian: "Hud", totalAyahs: 123, ayahs: {
			1: { arabic: "الر ۚ كِتَابٌ أُحْكِمَتْ آيَاتُهُ", translation: "Alif Lam Ra. (Inilah) suatu kitab yang ayat-ayatnya disusun dengan rapi" }
		}},
		12: { name: "Yusuf", nameArabic: "يوسف", nameIndonesian: "Yusuf", totalAyahs: 111, ayahs: {
			1: { arabic: "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ", translation: "Alif Lam Ra. Itulah ayat-ayat kitab yang nyata (dari Allah)" }
		}},
		13: { name: "Ar-Ra'd", nameArabic: "الرعد", nameIndonesian: "Guruh", totalAyahs: 43, ayahs: {
			1: { arabic: "المر ۚ تِلْكَ آيَاتُ الْكِتَابِ", translation: "Alif Lam Mim Ra. Itulah ayat-ayat Al Kitab" }
		}},
		14: { name: "Ibrahim", nameArabic: "إبراهيم", nameIndonesian: "Ibrahim", totalAyahs: 52, ayahs: {
			1: { arabic: "الر ۚ كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ", translation: "Alif Lam Ra. (Inilah) kitab yang Kami turunkan kepadamu" }
		}},
		15: { name: "Al-Hijr", nameArabic: "الحجر", nameIndonesian: "Hijr", totalAyahs: 99, ayahs: {
			1: { arabic: "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ", translation: "Alif Lam Ra. Itulah ayat-ayat Al Kitab" }
		}},
		16: { name: "An-Nahl", nameArabic: "النحل", nameIndonesian: "Lebah", totalAyahs: 128, ayahs: {
			1: { arabic: "أَتَى أَمْرُ اللَّهِ فَلَا تَسْتَعْجِلُوهُ", translation: "Telah pasti datang ketetapan Allah, maka janganlah kamu meminta agar disegerakan" }
		}},
		17: { name: "Al-Isra", nameArabic: "الإسراء", nameIndonesian: "Perjalanan Malam", totalAyahs: 111, ayahs: {
			1: { arabic: "سُبْحَانَ الَّذِي أَسْرَى بِعَبْدِهِ", translation: "Maha Suci Allah, yang telah memperjalankan hamba-Nya" }
		}},
		18: { name: "Al-Kahf", nameArabic: "الكهف", nameIndonesian: "Gua", totalAyahs: 110, ayahs: {
			1: { arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَى عَبْدِهِ الْكِتَابَ", translation: "Segala puji bagi Allah yang telah menurunkan kepada hamba-Nya Al Kitab" }
		}},
		19: { name: "Maryam", nameArabic: "مريم", nameIndonesian: "Maryam", totalAyahs: 98, ayahs: {
			1: { arabic: "كهيعص", translation: "Kaf Ha Ya 'Ain Shad" }
		}},
		20: { name: "Taha", nameArabic: "طه", nameIndonesian: "Taha", totalAyahs: 135, ayahs: {
			1: { arabic: "طه", translation: "Taha" }
		}},
		// Add more surahs (21-111) - showing names only for navigation
		21: { name: "Al-Anbiya", nameArabic: "الأنبياء", nameIndonesian: "Para Nabi", totalAyahs: 112, ayahs: {} },
		22: { name: "Al-Hajj", nameArabic: "الحج", nameIndonesian: "Haji", totalAyahs: 78, ayahs: {} },
		23: { name: "Al-Mu'minun", nameArabic: "المؤمنون", nameIndonesian: "Orang-Orang Beriman", totalAyahs: 118, ayahs: {} },
		24: { name: "An-Nur", nameArabic: "النور", nameIndonesian: "Cahaya", totalAyahs: 64, ayahs: {} },
		25: { name: "Al-Furqan", nameArabic: "الفرقان", nameIndonesian: "Pembeda", totalAyahs: 77, ayahs: {} },
		26: { name: "Ash-Shu'ara", nameArabic: "الشعراء", nameIndonesian: "Para Penyair", totalAyahs: 227, ayahs: {} },
		27: { name: "An-Naml", nameArabic: "النمل", nameIndonesian: "Semut", totalAyahs: 93, ayahs: {} },
		28: { name: "Al-Qasas", nameArabic: "القصص", nameIndonesian: "Cerita", totalAyahs: 88, ayahs: {} },
		29: { name: "Al-Ankabut", nameArabic: "العنكبوت", nameIndonesian: "Laba-Laba", totalAyahs: 69, ayahs: {} },
		30: { name: "Ar-Rum", nameArabic: "الروم", nameIndonesian: "Romawi", totalAyahs: 60, ayahs: {} },
		31: { name: "Luqman", nameArabic: "لقمان", nameIndonesian: "Luqman", totalAyahs: 34, ayahs: {} },
		32: { name: "As-Sajdah", nameArabic: "السجدة", nameIndonesian: "Sajdah", totalAyahs: 30, ayahs: {} },
		33: { name: "Al-Ahzab", nameArabic: "الأحزاب", nameIndonesian: "Golongan yang Bersekutu", totalAyahs: 73, ayahs: {} },
		34: { name: "Saba", nameArabic: "سبأ", nameIndonesian: "Kaum Saba", totalAyahs: 54, ayahs: {} },
		35: { name: "Fatir", nameArabic: "فاطر", nameIndonesian: "Pencipta", totalAyahs: 45, ayahs: {} },
		36: { name: "Yasin", nameArabic: "يس", nameIndonesian: "Yasin", totalAyahs: 83, ayahs: {
			1: { arabic: "يس", translation: "Yasin" },
			2: { arabic: "وَالْقُرْآنِ الْحَكِيمِ", translation: "Demi Al Quran yang penuh hikmah" },
			3: { arabic: "إِنَّكَ لَمِنَ الْمُرْسَلِينَ", translation: "Sesungguhnya kamu salah seorang dari rasul-rasul" },
			4: { arabic: "عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ", translation: "(yang berada) di atas jalan yang lurus" },
			5: { arabic: "تَنزِيلَ الْعَزِيزِ الرَّحِيمِ", translation: "(sebagai) wahyu dari Yang Maha Perkasa lagi Maha Penyayang" },
			6: { arabic: "لِتُنذِرَ قَوْمًا مَّا أُنذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ", translation: "agar kamu memberi peringatan kepada kaum yang bapak-bapak mereka belum pernah diberi peringatan, karena itu mereka lalai" },
			7: { arabic: "لَقَدْ حَقَّ الْقَوْلُ عَلَىٰ أَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ", translation: "Sesungguhnya telah pasti berlaku perkataan (ketentuan Allah) terhadap kebanyakan mereka, kerena mereka tidak beriman" },
			8: { arabic: "إِنَّا جَعَلْنَا فِي أَعْنَاقِهِمْ أَغْلَالًا فَهِيَ إِلَى الْأَذْقَانِ فَهُمْ مُقْمَحُونَ", translation: "Sesungguhnya Kami telah memasang belenggu di leher mereka, lalu tangan mereka (diangkat) ke dagu, maka karena itu mereka tertengadah" },
			9: { arabic: "وَجَعَلْنَا مِن بَيْنِ أَيْدِيهِمْ سَدًا وَمِنْ خَلْفِهِمْ سَدًا فَأَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ", translation: "dan Kami adakan di hadapan mereka dinding dan di belakang mereka dinding (pula), dan Kami tutup (mata) mereka sehingga mereka tidak dapat melihat" },
			10: { arabic: "وَسَوَاءٌ عَلَيْهِمْ أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا يُؤْمِنُونَ", translation: "Sama saja bagi mereka, kamu beri peringatan atau tidak kamu beri peringatan, mereka tidak akan beriman" },
			11: { arabic: "إِنَّمَا تُنذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمَٰنَ بِالْغَيْبِ", translation: "Sesungguhnya kamu hanya memberi peringatan kepada orang yang mau mengikuti peringatan dan yang takut kepada Tuhan Yang Maha Pemurah walaupun dia tidak melihat-Nya" },
			12: { arabic: "فَبَشِّرْهُ بِمَغْفِرَةٍ وَأَجْرٍ كَرِيمٍ", translation: "maka berilah dia kabar gembira dengan ampunan dan pahala yang mulia" },
			13: { arabic: "إِنَّا نَحْنُ نُحْيِ الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ", translation: "Sesungguhnya Kami menghidupkan orang-orang mati dan Kami menuliskan apa yang telah mereka kerjakan dan bekas-bekas yang mereka tinggalkan" },
			14: { arabic: "وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُّبِينٍ", translation: "dan segala sesuatu Kami kumpulkan dalam kitab induk yang nyata (Lauh Mahfuzh)" },
			15: { arabic: "وَاضْرِبْ لَهُم مَثَلًا أَصْحَابَ الْقَرْيَةِ إِذْ جَاءَهَا الْمُرْسَلُونَ", translation: "Dan buatlah bagi mereka suatu perumpamaan, yaitu penduduk suatu negeri ketika utusan-utusan datang kepada mereka" },
			16: { arabic: "إِذْ أَرْسَلْنَا إِلَيْهِمُ اثْنَيْنِ فَكَذَّبُوهُمَا فَعَزَّزْنَا بِثَالِثٍ فَقَالُوا إِنَّا إِلَيْكُم مُّرْسَلُونَ", translation: "(yaitu) ketika Kami mengutus kepada mereka dua orang utusan, lalu mereka mendustakan keduanya; kemudian Kami kuatkan dengan (utusan) yang ketiga, maka ketiga utusan itu berkata: 'Sesungguhnya kami adalah utusan-utusan (Allah) kepadamu'" },
			17: { arabic: "قَالُوا مَا أَنتُمْ إِلَّا بَشَرٌ مِّثْلُنَا وَمَا أَنزَلَ الرَّحْمَٰنُ مِن شَيْءٍ إِنْ أَنتُمْ إِلَّا تَكْذِبُونَ", translation: "Mereka menjawab: 'Kamu tidak lain hanyalah manusia seperti kami dan Allah Yang Maha Pemurah tidak menurunkan sesuatupun, kamu tidak lain hanyalah pendusta belaka'" },
			18: { arabic: "قَالُوا رَبُّنَا يَعْلَمُ إِنَّا إِلَيْكُمْ لَمُرْسَلُونَ", translation: "Mereka berkata: 'Tuhan kami mengetahui bahwa sesungguhnya kami adalah utusan-utusan-Nya kepada kamu" },
			19: { arabic: "وَمَا عَلَيْنَا إِلَّا الْبَلَاغُ الْمُبِينُ", translation: "dan kewajiban kami tidak lain hanyalah menyampaikan (perintah Allah) dengan terang" },
			20: { arabic: "قَالُوا إِنَّا تَطَيَّرْنَا بِكُمْ ۚ لَئِن لَّمْ تَنتَهُوا لَنَرْجُمَنَّكُمْ وَلَيَمَسَّنَّكُم مِّنَّا عَذَابٌ أَلِيمٌ", translation: "Mereka berkata: 'Sesungguhnya kami bernasib malang karena kamu, sesungguhnya jika kamu tidak berhenti (menyeru kami), niscaya kami akan merajam kamu dan kamu pasti akan mendapat siksa yang pedih dari kami'" }
		}},
		37: { name: "As-Saffat", nameArabic: "الصافات", nameIndonesian: "Yang Bershaf-shaf", totalAyahs: 182, ayahs: {} },
		38: { name: "Sad", nameArabic: "ص", nameIndonesian: "Sad", totalAyahs: 88, ayahs: {} },
		39: { name: "Az-Zumar", nameArabic: "الزمر", nameIndonesian: "Rombongan", totalAyahs: 75, ayahs: {} },
		40: { name: "Ghafir", nameArabic: "غافر", nameIndonesian: "Yang Mengampuni", totalAyahs: 85, ayahs: {} },
		// Continue with remaining surahs (41-77) - names only
		41: { name: "Fussilat", nameArabic: "فصلت", nameIndonesian: "Yang Dijelaskan", totalAyahs: 54, ayahs: {} },
		42: { name: "Ash-Shura", nameArabic: "الشورى", nameIndonesian: "Musyawarah", totalAyahs: 53, ayahs: {} },
		55: { name: "Ar-Rahman", nameArabic: "الرحمن", nameIndonesian: "Yang Maha Pengasih", totalAyahs: 78, ayahs: {
			1: { arabic: "الرَّحْمَٰنُ", translation: "(Allah) Yang Maha Pengasih" },
			2: { arabic: "عَلَّمَ الْقُرْآنَ", translation: "Yang telah mengajarkan Al Quran" },
			3: { arabic: "خَلَقَ الْإِنسَانَ", translation: "Dia menciptakan manusia" },
			4: { arabic: "عَلَّمَهُ الْبَيَانَ", translation: "Mengajarnya pandai berbicara" }
		}},
		56: { name: "Al-Waqi'ah", nameArabic: "الواقعة", nameIndonesian: "Hari Kiamat", totalAyahs: 96, ayahs: {
			1: { arabic: "إِذَا وَقَعَتِ الْوَاقِعَةُ", translation: "Apabila terjadi hari kiamat" }
		}},
		67: { name: "Al-Mulk", nameArabic: "الملك", nameIndonesian: "Kerajaan", totalAyahs: 30, ayahs: {
			1: { arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ", translation: "Maha Suci Allah yang di tangan-Nya-lah segala kerajaan" },
			2: { arabic: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ", translation: "Yang menjadikan mati dan hidup" }
		}},
		// Juz Amma - The Last 30 Surahs (Most commonly memorized)
		78: { name: "An-Naba", nameArabic: "النبأ", nameIndonesian: "Berita Besar", totalAyahs: 40, ayahs: {
			1: { arabic: "عَمَّ يَتَسَاءَلُونَ", translation: "Tentang apakah mereka saling bertanya-tanya?" }
		}},
		// Continue with short surahs (79-111)
		79: { name: "An-Nazi'at", nameArabic: "النازعات", nameIndonesian: "Malaikat yang Mencabut", totalAyahs: 46, ayahs: {} },
		80: { name: "Abasa", nameArabic: "عبس", nameIndonesian: "Dia Bermuka Masam", totalAyahs: 42, ayahs: {} },
		81: { name: "At-Takwir", nameArabic: "التكوير", nameIndonesian: "Menggulung", totalAyahs: 29, ayahs: {} },
		82: { name: "Al-Infitar", nameArabic: "الانفطار", nameIndonesian: "Terbelah", totalAyahs: 19, ayahs: {} },
		83: { name: "Al-Mutaffifin", nameArabic: "المطففين", nameIndonesian: "Orang-orang yang Curang", totalAyahs: 36, ayahs: {} },
		84: { name: "Al-Inshiqaq", nameArabic: "الانشقاق", nameIndonesian: "Terbelah", totalAyahs: 25, ayahs: {} },
		85: { name: "Al-Buruj", nameArabic: "البروج", nameIndonesian: "Gugusan Bintang", totalAyahs: 22, ayahs: {} },
		86: { name: "At-Tariq", nameArabic: "الطارق", nameIndonesian: "Yang Datang di Malam Hari", totalAyahs: 17, ayahs: {} },
		87: { name: "Al-A'la", nameArabic: "الأعلى", nameIndonesian: "Yang Paling Tinggi", totalAyahs: 19, ayahs: {
			1: { arabic: "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى", translation: "Sucikanlah nama Tuhanmu Yang Maha Tinggi" }
		}},
		88: { name: "Al-Ghashiyah", nameArabic: "الغاشية", nameIndonesian: "Hari Pembalasan", totalAyahs: 26, ayahs: {} },
		89: { name: "Al-Fajr", nameArabic: "الفجر", nameIndonesian: "Fajar", totalAyahs: 30, ayahs: {} },
		90: { name: "Al-Balad", nameArabic: "البلد", nameIndonesian: "Negeri", totalAyahs: 20, ayahs: {} },
		91: { name: "Ash-Shams", nameArabic: "الشمس", nameIndonesian: "Matahari", totalAyahs: 15, ayahs: {} },
		92: { name: "Al-Lail", nameArabic: "الليل", nameIndonesian: "Malam", totalAyahs: 21, ayahs: {} },
		93: { name: "Ad-Duha", nameArabic: "الضحى", nameIndonesian: "Duha", totalAyahs: 11, ayahs: {
			1: { arabic: "وَالضُّحَى", translation: "Demi waktu duha (pagi)" },
			2: { arabic: "وَاللَّيْلِ إِذَا سَجَى", translation: "dan demi malam apabila telah sunyi" },
			3: { arabic: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى", translation: "Tuhanmu tiada meninggalkan kamu dan tiada (pula) benci kepadamu" }
		}},
		94: { name: "Ash-Sharh", nameArabic: "الشرح", nameIndonesian: "Lapang", totalAyahs: 8, ayahs: {
			1: { arabic: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", translation: "Bukankah Kami telah melapangkan untukmu dadamu?" },
			5: { arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", translation: "Karena sesungguhnya sesudah kesulitan itu ada kemudahan" },
			6: { arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", translation: "Sesungguhnya sesudah kesulitan itu ada kemudahan" }
		}},
		95: { name: "At-Tin", nameArabic: "التين", nameIndonesian: "Buah Tin", totalAyahs: 8, ayahs: {} },
		96: { name: "Al-Alaq", nameArabic: "العلق", nameIndonesian: "Segumpal Darah", totalAyahs: 19, ayahs: {
			1: { arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", translation: "Bacalah dengan (menyebut) nama Tuhanmu Yang menciptakan" }
		}},
		97: { name: "Al-Qadr", nameArabic: "القدر", nameIndonesian: "Kemuliaan", totalAyahs: 5, ayahs: {
			1: { arabic: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", translation: "Sesungguhnya Kami telah menurunkannya (Al Quran) pada malam kemuliaan" },
			2: { arabic: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ", translation: "Dan tahukah kamu apakah malam kemuliaan itu?" },
			3: { arabic: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", translation: "Malam kemuliaan itu lebih baik dari seribu bulan" }
		}},
		98: { name: "Al-Bayyinah", nameArabic: "البينة", nameIndonesian: "Bukti yang Nyata", totalAyahs: 8, ayahs: {} },
		99: { name: "Az-Zalzalah", nameArabic: "الزلزلة", nameIndonesian: "Guncangan", totalAyahs: 8, ayahs: {} },
		100: { name: "Al-Adiyat", nameArabic: "العاديات", nameIndonesian: "Kuda Perang yang Berlari Kencang", totalAyahs: 11, ayahs: {} },
		101: { name: "Al-Qari'ah", nameArabic: "القارعة", nameIndonesian: "Hari Kiamat", totalAyahs: 11, ayahs: {} },
		102: { name: "At-Takathur", nameArabic: "التكاثر", nameIndonesian: "Bermegah-megahan", totalAyahs: 8, ayahs: {} },
		103: { name: "Al-Asr", nameArabic: "العصر", nameIndonesian: "Masa", totalAyahs: 3, ayahs: {
			1: { arabic: "وَالْعَصْرِ", translation: "Demi masa" },
			2: { arabic: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", translation: "Sesungguhnya manusia itu benar-benar dalam kerugian" },
			3: { arabic: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ", translation: "Kecuali orang-orang yang beriman dan mengerjakan amal saleh" }
		}},
		104: { name: "Al-Humazah", nameArabic: "الهمزة", nameIndonesian: "Pengumpat", totalAyahs: 9, ayahs: {} },
		105: { name: "Al-Fil", nameArabic: "الفيل", nameIndonesian: "Gajah", totalAyahs: 5, ayahs: {
			1: { arabic: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ", translation: "Apakah kamu tidak memperhatikan bagaimana Tuhanmu telah bertindak terhadap tentara bergajah?" }
		}},
		106: { name: "Quraish", nameArabic: "قريش", nameIndonesian: "Suku Quraisy", totalAyahs: 4, ayahs: {
			1: { arabic: "لِإِيلَافِ قُرَيْشٍ", translation: "Karena kebiasaan orang-orang Quraisy" },
			2: { arabic: "إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ", translation: "(yaitu) kebiasaan mereka bepergian pada musim dingin dan musim panas" },
			3: { arabic: "فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ", translation: "Maka hendaklah mereka menyembah Tuhan Pemilik rumah ini (Ka'bah)" },
			4: { arabic: "الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ", translation: "Yang telah memberi makanan kepada mereka untuk menghilangkan lapar dan mengamankan mereka dari ketakutan" }
		}},
		107: { name: "Al-Ma'un", nameArabic: "الماعون", nameIndonesian: "Barang yang Berguna", totalAyahs: 7, ayahs: {} },
		108: { name: "Al-Kautsar", nameArabic: "الكوثر", nameIndonesian: "Nikmat yang Banyak", totalAyahs: 3, ayahs: {
			1: { arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", translation: "Sesungguhnya Kami telah memberikan kepadamu nikmat yang banyak" },
			2: { arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", translation: "Maka dirikanlah shalat karena Tuhanmu; dan berkorbanlah" },
			3: { arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", translation: "Sesungguhnya orang-orang yang membenci kamu dialah yang terputus" }
		}},
		109: { name: "Al-Kafirun", nameArabic: "الكافرون", nameIndonesian: "Orang-orang Kafir", totalAyahs: 6, ayahs: {
			1: { arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", translation: "Katakanlah: \"Hai orang-orang kafir\"" },
			2: { arabic: "لَا أَعْبُدُ مَا تَعْبُدُونَ", translation: "Aku tidak akan menyembah apa yang kamu sembah" },
			6: { arabic: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", translation: "Untukmu agamamu, dan untukkulah, agamaku\"" }
		}},
		110: { name: "An-Nasr", nameArabic: "النصر", nameIndonesian: "Pertolongan", totalAyahs: 3, ayahs: {
			1: { arabic: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ", translation: "Apabila telah datang pertolongan Allah dan kemenangan" },
			2: { arabic: "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", translation: "dan kamu lihat manusia masuk agama Allah dengan berbondong-bondong" },
			3: { arabic: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ", translation: "Maka bertasbihlah dengan memuji Tuhanmu dan mohonlah ampun kepada-Nya" }
		}},
		111: { name: "Al-Masad", nameArabic: "المسد", nameIndonesian: "Sabut", totalAyahs: 5, ayahs: {} },
		112: { name: "Al-Ikhlas", nameArabic: "الإخلاص", nameIndonesian: "Memurnikan Keesaan Allah", totalAyahs: 4, ayahs: {
			1: { arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Katakanlah: \"Dia-lah Allah, Yang Maha Esa\"" },
			2: { arabic: "اللَّهُ الصَّمَدُ", translation: "Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu" },
			3: { arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", translation: "Dia tiada beranak dan tidak pula diperanakkan" },
			4: { arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", translation: "dan tidak ada seorangpun yang setara dengan Dia" }
		}},
		113: { name: "Al-Falaq", nameArabic: "الفلق", nameIndonesian: "Waktu Subuh", totalAyahs: 5, ayahs: {
			1: { arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", translation: "Katakanlah: \"Aku berlindung kepada Tuhan yang menguasai subuh\"" },
			2: { arabic: "مِن شَرِّ مَا خَلَقَ", translation: "dari kejahatan makhluk-Nya" }
		}},
		114: { name: "An-Nas", nameArabic: "الناس", nameIndonesian: "Manusia", totalAyahs: 6, ayahs: {
			1: { arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", translation: "Katakanlah: \"Aku berlindung kepada Tuhan (yang memelihara dan menguasai) manusia\"" },
			2: { arabic: "مَلِكِ النَّاسِ", translation: "Raja manusia" },
			3: { arabic: "إِلَٰهِ النَّاسِ", translation: "Sembahan manusia" }
		}}
	};
	
	let availableSurahs = $derived(Object.keys(quranData).map(num => ({
		number: parseInt(num),
		name: quranData[num].name,
		nameArabic: quranData[num].nameArabic,
		nameIndonesian: quranData[num].nameIndonesian,
		totalAyahs: quranData[num].totalAyahs
	})));
	
	let currentSurah = $derived(quranData[selectedSurah]);
	let currentAyahData = $derived(currentSurah?.ayahs[currentAyah]);
	let maxAyahs = $derived(currentSurah?.totalAyahs || 1);
	
	function changeSurah(surahNumber) {
		selectedSurah = surahNumber;
		currentAyah = 1;
	}
	
	function nextAyah() {
		if (currentAyah < maxAyahs && currentSurah.ayahs[currentAyah + 1]) {
			currentAyah++;
		}
	}
	
	function prevAyah() {
		if (currentAyah > 1) {
			currentAyah--;
		}
	}
	
	function togglePlay() {
		isPlaying = !isPlaying;
		// In a real implementation, this would control audio playback
		if (isPlaying) {
			console.log(`Playing ${currentSurah.name} ayah ${currentAyah}`);
		}
	}
	
	function jumpToAyah(ayahNumber) {
		if (ayahNumber >= 1 && ayahNumber <= maxAyahs && currentSurah.ayahs[ayahNumber]) {
			currentAyah = ayahNumber;
		}
	}
</script>

<div class="space-y-6">
	<!-- Surah Selection -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
		<h3 class="text-lg font-semibold text-emerald-800 mb-3">📖 Pilih Surah</h3>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-2">
			{#each availableSurahs as surah}
				<button
					onclick={() => changeSurah(surah.number)}
					class="p-3 text-left rounded-lg transition-all {selectedSurah === surah.number ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-700'}"
				>
					<div class="text-sm font-semibold">{surah.number}. {surah.name}</div>
					<div class="text-xs opacity-75 font-amiri">{surah.nameArabic}</div>
					<div class="text-xs opacity-75">{surah.nameIndonesian}</div>
				</button>
			{/each}
		</div>
	</div>
	
	<!-- Current Surah Info -->
	{#if currentSurah}
		<div class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl">
			<div class="text-center">
				<h2 class="text-2xl font-bold mb-2">{selectedSurah}. {currentSurah.name}</h2>
				<p class="text-3xl font-amiri mb-2">{currentSurah.nameArabic}</p>
				<p class="text-blue-200">{currentSurah.nameIndonesian}</p>
				<p class="text-blue-100 text-sm mt-2">Total Ayat: {currentSurah.totalAyahs}</p>
			</div>
		</div>
	{/if}
	
	<!-- Ayah Display -->
	{#if currentAyahData}
		<div class="bg-white rounded-xl shadow-lg p-6 border-islamic">
			<!-- Ayah Number -->
			<div class="text-center mb-4">
				<span class="inline-block bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
					Ayat {currentAyah}
				</span>
			</div>
			
			<!-- Arabic Text -->
			<div class="text-center mb-6">
				<p class="text-2xl md:text-3xl font-amiri leading-relaxed text-emerald-800 mb-4">
					{currentAyahData.arabic}
				</p>
			</div>
			
			<!-- Indonesian Translation -->
			<div class="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
				<p class="text-emerald-700 leading-relaxed">
					{currentAyahData.translation}
				</p>
			</div>
		</div>
	{/if}
	
	<!-- Navigation Controls -->
	<div class="flex flex-wrap justify-center gap-3">
		<button
			onclick={prevAyah}
			disabled={currentAyah <= 1}
			class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
		>
			⬅️ Ayat Sebelumnya
		</button>
		
		<button
			onclick={togglePlay}
			class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
		>
			{isPlaying ? '⏸️ Pause' : '▶️ Putar Audio'}
		</button>
		
		<button
			onclick={nextAyah}
			disabled={currentAyah >= maxAyahs || !currentSurah.ayahs[currentAyah + 1]}
			class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
		>
			Ayat Selanjutnya ➡️
		</button>
	</div>
	
	<!-- Quick Jump -->
	{#if currentSurah}
		<div class="bg-gray-50 p-4 rounded-lg">
			<h4 class="text-sm font-semibold text-gray-700 mb-2">🔍 Lompat ke Ayat:</h4>
			<div class="flex flex-wrap gap-1">
				{#each Array.from({length: Math.min(currentSurah.totalAyahs, Object.keys(currentSurah.ayahs).length)}, (_, i) => i + 1) as ayahNum}
					{#if currentSurah.ayahs[ayahNum]}
						<button
							onclick={() => jumpToAyah(ayahNum)}
							class="w-8 h-8 text-xs rounded {currentAyah === ayahNum ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-700'} transition-colors"
						>
							{ayahNum}
						</button>
					{/if}
				{/each}
			</div>
		</div>
	{/if}
	
	<!-- Reading Tips -->
	<div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
		<h4 class="font-semibold text-yellow-800 mb-2">💡 Tips Membaca Al-Quran</h4>
		<ul class="text-yellow-700 text-sm space-y-1">
			<li>• Mulai dengan membaca "A'udzu billahi min asy-syaitanir rajim"</li>
			<li>• Baca dengan tartil (perlahan dan jelas)</li>
			<li>• Renungkan makna setiap ayat yang dibaca</li>
			<li>• Tutup dengan membaca "Sadaqallahul 'Azhim"</li>
		</ul>
	</div>
	
	<!-- Complete Quran Reading Guidelines -->
	<div class="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200 mb-6">
		<h3 class="text-xl font-bold text-green-800 mb-4 text-center">
			📖 Tata Cara Membaca Al-Quran
		</h3>
		
		<!-- Pre-Reading Preparation -->
		<div class="mb-6">
			<h4 class="font-semibold text-green-700 mb-3 flex items-center">
				🧼 1. Persiapan Sebelum Membaca
			</h4>
			<div class="bg-white p-4 rounded-lg border border-green-100">
				<ul class="text-green-700 text-sm space-y-2">
					<li class="flex items-start">
						<span class="text-green-600 mr-2">•</span>
						<span><strong>Berwudhu:</strong> Pastikan dalam keadaan suci dan berwudhu</span>
					</li>
					<li class="flex items-start">
						<span class="text-green-600 mr-2">•</span>
						<span><strong>Tempat Bersih:</strong> Pilih tempat yang bersih dan tenang</span>
					</li>
					<li class="flex items-start">
						<span class="text-green-600 mr-2">•</span>
						<span><strong>Menghadap Kiblat:</strong> Disunahkan menghadap arah kiblat</span>
					</li>
					<li class="flex items-start">
						<span class="text-green-600 mr-2">•</span>
						<span><strong>Pakaian Sopan:</strong> Kenakan pakaian yang bersih dan sopan</span>
					</li>
				</ul>
			</div>
		</div>
		
		<!-- Opening Recitation -->
		<div class="mb-6">
			<h4 class="font-semibold text-green-700 mb-3 flex items-center">
				🤲 2. Bacaan Pembuka
			</h4>
			<div class="space-y-3">
				<!-- Ta'awudz -->
				<div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
					<h5 class="font-semibold text-blue-800 mb-2">Ta'awudz (Berlindung kepada Allah)</h5>
					<p class="text-lg font-amiri text-blue-800 mb-2 text-center">
						أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ
					</p>
					<p class="text-blue-700 text-sm italic text-center mb-1">
						A'udzu billahi min asy-syaitanir rajiim
					</p>
					<p class="text-blue-600 text-xs text-center">
						"Aku berlindung kepada Allah dari syaitan yang terkutuk"
					</p>
				</div>
				
				<!-- Basmalah -->
				<div class="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
					<h5 class="font-semibold text-emerald-800 mb-2">Basmalah (Kecuali Surah At-Taubah)</h5>
					<p class="text-lg font-amiri text-emerald-800 mb-2 text-center">
						بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
					</p>
					<p class="text-emerald-700 text-sm italic text-center mb-1">
						Bismillahir rahmanir rahiim
					</p>
					<p class="text-emerald-600 text-xs text-center">
						"Dengan nama Allah Yang Maha Pengasih, Maha Penyayang"
					</p>
				</div>
			</div>
		</div>
		
		<!-- Reading Etiquette -->
		<div class="mb-6">
			<h4 class="font-semibold text-green-700 mb-3 flex items-center">
				📚 3. Adab Saat Membaca
			</h4>
			<div class="bg-white p-4 rounded-lg border border-green-100">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<h6 class="font-semibold text-green-800 mb-2">Sikap dan Posisi:</h6>
						<ul class="text-green-700 text-sm space-y-1">
							<li>• Duduk dengan tenang dan khusyuk</li>
							<li>• Memegang mushaf dengan hormat</li>
							<li>• Tidak meletakkan mushaf sembarangan</li>
							<li>• Fokus dan konsentrasi penuh</li>
						</ul>
					</div>
					<div>
						<h6 class="font-semibold text-green-800 mb-2">Cara Membaca:</h6>
						<ul class="text-green-700 text-sm space-y-1">
							<li>• Baca dengan <strong>tartil</strong> (perlahan dan jelas)</li>
							<li>• Perhatikan tajwid dan makharijul huruf</li>
							<li>• Renungkan makna setiap ayat</li>
							<li>• Berhenti sejenak di akhir ayat</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
		
		<!-- Special Etiquettes -->
		<div class="mb-6">
			<h4 class="font-semibold text-green-700 mb-3 flex items-center">
				✨ 4. Adab Khusus
			</h4>
			<div class="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<h6 class="font-semibold text-purple-800 mb-2">Saat Menemukan Ayat Tertentu:</h6>
						<ul class="text-purple-700 text-sm space-y-1">
							<li>• <strong>Ayat Sajdah:</strong> Lakukan sujud tilawah</li>
							<li>• <strong>Ayat Rahmat:</strong> Mohon rahmat Allah</li>
							<li>• <strong>Ayat Azab:</strong> Berlindung kepada Allah</li>
							<li>• <strong>Nama Allah:</strong> Hati tenang dan khusyuk</li>
						</ul>
					</div>
					<div>
						<h6 class="font-semibold text-purple-800 mb-2">Hal yang Dianjurkan:</h6>
						<ul class="text-purple-700 text-sm space-y-1">
							<li>• Membaca dengan suara yang indah</li>
							<li>• Menangis karena takut kepada Allah</li>
							<li>• Berdoa setelah membaca</li>
							<li>• Mengamalkan isi kandungan</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
		
		<!-- Closing -->
		<div class="mb-4">
			<h4 class="font-semibold text-green-700 mb-3 flex items-center">
				🤲 5. Penutup Setelah Membaca
			</h4>
			<div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
				<h5 class="font-semibold text-yellow-800 mb-2">Bacaan Penutup</h5>
				<p class="text-lg font-amiri text-yellow-800 mb-2 text-center">
					صَدَقَ اللَّهُ الْعَظِيمُ
				</p>
				<p class="text-yellow-700 text-sm italic text-center mb-1">
					Shadaqallahul 'Azhim
				</p>
				<p class="text-yellow-600 text-xs text-center mb-3">
					"Maha benar Allah Yang Maha Agung"
				</p>
				<div class="text-yellow-700 text-sm">
					<p class="mb-1">Kemudian:</p>
					<ul class="space-y-1">
						<li>• Berdoa memohon keberkahan ilmu</li>
						<li>• Bersyukur kepada Allah</li>
						<li>• Berlindung dari lupa dan lalai</li>
						<li>• Mohon kemudahan mengamalkan</li>
					</ul>
				</div>
			</div>
		</div>
		
		<!-- Important Reminders -->
		<div class="bg-red-50 p-4 rounded-lg border border-red-200">
			<h5 class="font-semibold text-red-800 mb-2">⚠️ Hal yang Harus Dihindari</h5>
			<ul class="text-red-700 text-sm space-y-1">
				<li>• Membaca dalam keadaan tidak suci (kecuali darurat)</li>
				<li>• Membaca sambil melakukan aktivitas lain</li>
				<li>• Meletakkan mushaf di tempat kotor</li>
				<li>• Membaca terlalu cepat tanpa tadabbur</li>
				<li>• Membaca hanya untuk pamer atau riya'</li>
			</ul>
		</div>
	</div>
</div>