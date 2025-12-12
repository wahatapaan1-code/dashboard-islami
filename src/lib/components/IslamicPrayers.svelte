<script>
	import { onMount } from 'svelte';
	
	let selectedCategory = $state('harian');
	let selectedDoa = $state(0);
	
	const doaCategories = {
		harian: {
			name: "Doa Harian",
			icon: "🌅",
			prayers: [
				{
					title: "Doa Bangun Tidur",
					arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
					latin: "Alhamdulillahilladzi ahyaana ba'da maa amaatanaa wa ilaihin nusyuur",
					translation: "Segala puji bagi Allah yang telah menghidupkan kami setelah kami mati (tidur) dan kepada-Nya kami akan dibangkitkan.",
					occasion: "Saat bangun tidur"
				},
				{
					title: "Doa Hendak Tidur",
					arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
					latin: "Bismika Allahumma amuutu wa ahyaa",
					translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
					occasion: "Sebelum tidur"
				},
				{
					title: "Doa Keluar Rumah",
					arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
					latin: "Bismillahi tawakkaltu 'alallahi laa hawla wa laa quwwata illa billah",
					translation: "Dengan nama Allah, aku bertawakal kepada Allah, tidak ada daya dan kekuatan kecuali dengan pertolongan Allah.",
					occasion: "Saat keluar rumah"
				},
				{
					title: "Doa Masuk Rumah",
					arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
					latin: "Allahumma innii as-aluka khairal mauliji wa khairal makhraji bismillahi walajnaa wa bismillahi kharajnaa wa 'alallaahi rabbinaa tawakkalnaa",
					translation: "Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikan tempat masuk dan kebaikan tempat keluar. Dengan nama Allah kami masuk, dan dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal.",
					occasion: "Saat masuk rumah"
				}
			]
		},
		makan: {
			name: "Doa Makan",
			icon: "🍽️",
			prayers: [
				{
					title: "Doa Sebelum Makan",
					arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
					latin: "Allahumma baarik lanaa fiimaa razaqtanaa wa qinaa 'adzaaban naar",
					translation: "Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka.",
					occasion: "Sebelum makan"
				},
				{
					title: "Doa Sesudah Makan",
					arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
					latin: "Alhamdulillahilladzi ath'amanaa wa saqaanaa wa ja'alanaa muslimiin",
					translation: "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang yang berserah diri (muslim).",
					occasion: "Sesudah makan"
				}
			]
		},
		perjalanan: {
			name: "Doa Perjalanan",
			icon: "🚗",
			prayers: [
				{
					title: "Doa Naik Kendaraan",
					arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
					latin: "Subhaanalladzi sakhkhara lanaa haadzaa wa maa kunnaa lahu muqriniin wa innaa ilaa rabbinaa lamunqalibun",
					translation: "Maha Suci Allah yang telah menundukkan semua ini untuk kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.",
					occasion: "Saat naik kendaraan"
				},
				{
					title: "Doa Bepergian",
					arabic: "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى",
					latin: "Allahumma innaa nas-aluka fii safarinaa haadzal birra wattaqwaa wa minal 'amali maa tardhaa",
					translation: "Ya Allah, sesungguhnya kami memohon kepada-Mu dalam perjalanan kami ini kebaikan dan takwa, serta amal perbuatan yang Engkau ridhai.",
					occasion: "Saat bepergian"
				}
			]
		},
		perlindungan: {
			name: "Doa Perlindungan",
			icon: "🛡️",
			prayers: [
				{
					title: "Doa Perlindungan dari Syaitan",
					arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
					latin: "A'uudzu billaahi minasy syaithaanir rajiim",
					translation: "Aku berlindung kepada Allah dari syaitan yang terkutuk.",
					occasion: "Berlindung dari syaitan"
				},
				{
					title: "Doa Perlindungan Pagi",
					arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ",
					latin: "Ashbahnaa wa ashbahal mulku lillaahi walhamdulillaahi laa ilaaha illallaahu wahdahu laa syariika lah",
					translation: "Kami memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya.",
					occasion: "Pagi hari"
				},
				{
					title: "Doa Perlindungan Sore",
					arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ",
					latin: "Amsainaa wa amsal mulku lillaahi walhamdulillaahi laa ilaaha illallaahu wahdahu laa syariika lah",
					translation: "Kami memasuki waktu sore dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya.",
					occasion: "Sore hari"
				}
			]
		},
		taubat: {
			name: "Doa Taubat",
			icon: "🤲",
			prayers: [
				{
					title: "Istighfar",
					arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
					latin: "Astaghfirullahal 'azhiim alladzi laa ilaaha illa huwal hayyul qayyuumu wa atuubu ilaih",
					translation: "Aku memohon ampun kepada Allah Yang Maha Agung, yang tidak ada Tuhan selain Dia, Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
					occasion: "Memohon ampunan"
				},
				{
					title: "Doa Taubat Nasuha",
					arabic: "اللَّهُمَّ إِنِّي أَسْتَغْفِرُكَ لِذَنْبِي وَأَتُوبُ إِلَيْكَ فَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
					latin: "Allahumma innii astaghfiruka lidzanbii wa atuubu ilaika fatuub 'alayya innaka antat tawwaabur rahiim",
					translation: "Ya Allah, sesungguhnya aku memohon ampun kepada-Mu atas dosaku dan aku bertaubat kepada-Mu, maka terimalah taubatku. Sesungguhnya Engkau Maha Penerima Taubat lagi Maha Penyayang.",
					occasion: "Taubat nasuha"
				}
			]
		}
	};
	
	let currentCategory = $derived(doaCategories[selectedCategory]);
	let currentDoa = $derived(currentCategory?.prayers[selectedDoa]);
	
	function changeCategory(category) {
		selectedCategory = category;
		selectedDoa = 0;
	}
	
	function changeDoa(index) {
		selectedDoa = index;
	}
	
	function nextDoa() {
		if (selectedDoa < currentCategory.prayers.length - 1) {
			selectedDoa++;
		}
	}
	
	function prevDoa() {
		if (selectedDoa > 0) {
			selectedDoa--;
		}
	}
	
	function copyDoa() {
		if (currentDoa) {
			const text = `${currentDoa.title}

Arabic: ${currentDoa.arabic}

Latin: ${currentDoa.latin}

Artinya: ${currentDoa.translation}

Waktu: ${currentDoa.occasion}`;
			navigator.clipboard.writeText(text).then(() => {
				alert('Doa berhasil disalin ke clipboard! 📋');
			});
		}
	}
</script>

<div class="space-y-6">
	<!-- Category Selection -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
		<h3 class="text-lg font-semibold text-emerald-800 mb-3">🤲 Pilih Kategori Doa</h3>
		<div class="grid grid-cols-2 md:grid-cols-5 gap-2">
			{#each Object.entries(doaCategories) as [key, category]}
				<button
					onclick={() => changeCategory(key)}
					class="p-3 text-center rounded-lg transition-all {selectedCategory === key ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-700'}"
				>
					<div class="text-2xl mb-1">{category.icon}</div>
					<div class="text-sm font-semibold">{category.name}</div>
				</button>
			{/each}
		</div>
	</div>
	
	<!-- Prayer List for Selected Category -->
	{#if currentCategory}
		<div class="bg-white rounded-xl shadow-lg p-4 border-islamic">
			<h3 class="text-xl font-bold text-emerald-800 mb-4 text-center">
				{currentCategory.icon} {currentCategory.name}
			</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-2">
				{#each currentCategory.prayers as prayer, index}
					<button
						onclick={() => changeDoa(index)}
						class="p-3 text-left rounded-lg transition-all {selectedDoa === index ? 'bg-emerald-600 text-white' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'}"
					>
						<div class="font-semibold text-sm">{prayer.title}</div>
						<div class="text-xs opacity-75">{prayer.occasion}</div>
					</button>
				{/each}
			</div>
		</div>
	{/if}
	
	<!-- Selected Prayer Display -->
	{#if currentDoa}
		<div class="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-6 border border-blue-200">
			<!-- Prayer Title -->
			<div class="text-center mb-6">
				<h2 class="text-2xl font-bold text-blue-800 mb-2">{currentDoa.title}</h2>
				<span class="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
					{currentDoa.occasion}
				</span>
			</div>
			
			<!-- Arabic Text -->
			<div class="bg-white p-6 rounded-xl shadow-sm mb-4">
				<h4 class="text-sm font-semibold text-gray-600 mb-2">🕌 Arabic:</h4>
				<p class="text-2xl font-amiri leading-relaxed text-emerald-800 text-center">
					{currentDoa.arabic}
				</p>
			</div>
			
			<!-- Latin Text -->
			<div class="bg-emerald-50 p-4 rounded-lg border border-emerald-200 mb-4">
				<h4 class="text-sm font-semibold text-emerald-700 mb-2">🔤 Latin:</h4>
				<p class="text-emerald-700 italic">
					{currentDoa.latin}
				</p>
			</div>
			
			<!-- Translation -->
			<div class="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-6">
				<h4 class="text-sm font-semibold text-blue-700 mb-2">🇮🇩 Artinya:</h4>
				<p class="text-blue-700 leading-relaxed">
					{currentDoa.translation}
				</p>
			</div>
			
			<!-- Action Buttons -->
			<div class="flex flex-wrap justify-center gap-3">
				<button
					onclick={copyDoa}
					class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
				>
					📋 Salin Doa
				</button>
				
				<button
					onclick={prevDoa}
					disabled={selectedDoa <= 0}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm"
				>
					⬅️ Doa Sebelumnya
				</button>
				
				<button
					onclick={nextDoa}
					disabled={selectedDoa >= currentCategory.prayers.length - 1}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm"
				>
					Doa Selanjutnya ➡️
				</button>
			</div>
		</div>
	{/if}
	
	<!-- Prayer Guidelines -->
	<div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
		<h4 class="font-semibold text-yellow-800 mb-2">💡 Adab Berdoa</h4>
		<ul class="text-yellow-700 text-sm space-y-1">
			<li>• Mulai dengan mengucapkan "Bismillah"</li>
			<li>• Bersholawat kepada Nabi Muhammad ﷺ</li>
			<li>• Berdoa dengan khusyuk dan yakin</li>
			<li>• Tutup dengan "Aamiin" dan sholawat</li>
			<li>• Usap wajah setelah berdoa</li>
		</ul>
	</div>
	
	<!-- Quick Stats -->
	<div class="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
		<div class="text-center">
			<p class="text-emerald-700 text-sm">
				📊 Total Koleksi: <span class="font-semibold">{Object.values(doaCategories).reduce((total, cat) => total + cat.prayers.length, 0)} Doa</span>
			</p>
			<p class="text-emerald-600 text-xs mt-1">
				Kategori: {Object.keys(doaCategories).length} | Sedang melihat: {currentCategory?.name || 'Pilih kategori'}
			</p>
		</div>
	</div>
</div>