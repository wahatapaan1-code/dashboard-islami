<script>
	import { onMount } from 'svelte';
	
	let selectedCategory = $state('pagi_sore');
	let selectedDhikr = $state(0);
	
	const dhikrCategories = {
		pagi_sore: {
			name: "Dzikir Pagi & Sore",
			icon: "🌅",
			prayers: [
				{
					title: "Dzikir Pagi 1",
					arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرُ",
					latin: "Ash-bahna wa ash-bahal mulku lillahi wal hamdu lillahi la ilaha illallah wahdahu la sharika lah, lahul mulku wa lahul hamdu wa huwa ala kulli shay-in qadir",
					translation: "Kami masuk waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya. Milik Allah kerajaan dan bagi-Nya pujian. Dia Mahakuasa atas segala sesuatu.",
					occasion: "Dibaca pagi hari",
					fadilah: "Melindungi dari segala kejahatan dan membawa keberkahan"
				},
				{
					title: "Dzikir Sore 1",
					arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرُ",
					latin: "Amsayna wa amsal mulku lillahi wal hamdu lillahi la ilaha illallah wahdahu la sharika lah, lahul mulku wa lahul hamdu wa huwa ala kulli shay-in qadir",
					translation: "Kami masuk waktu sore dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya. Milik Allah kerajaan dan bagi-Nya pujian. Dia Mahakuasa atas segala sesuatu.",
					occasion: "Dibaca sore hari",
					fadilah: "Memberikan perlindungan sepanjang malam dan membawa keberkahan"
				},
				{
					title: "Dzikir Pagi 2",
					arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
					latin: "Allahumma bika ash-bahna wa bika amsayna wa bika nahya wa bika namutu wa ilaikan nushur",
					translation: "Ya Allah, denganMu kami memasuki waktu pagi dan denganMu kami memasuki waktu sore, denganMu kami hidup dan denganMu kami mati, dan kepadaMu kebangkitan (dari kubur).",
					occasion: "Dibaca pagi hari",
					fadilah: "Mengingat ketergantungan hidup pada Allah SWT"
				},
				{
					title: "Dzikir Sore 2",
					arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
					latin: "Allahumma anta rabbii la ilaha illa anta, khalaqtani wa ana abduka wa ana ala ahdika wa wa'dika mastatha'tu, a'udzu bika min syarri ma shana'tu, abu'u laka bi ni'matika alayya wa abu'u bi dzambii, faghfirlii fainnahu la yaghfirudz dzunuuba illa anta",
					translation: "Ya Allah, Engkau adalah Rabbku, tiada Tuhan selain Engkau. Engkaulah yang menciptakanku, aku adalah hamba-Mu, aku akan setia pada janji dan perjanjian-Mu semampuku. Aku berlindung kepada-Mu dari kejahatan yang telah aku perbuat. Aku akui nikmat-Mu kepadaku dan aku akui dosaku, maka ampunilah aku, karena tiada yang mengampuni dosa-dosa selain Engkau.",
					occasion: "Dibaca sore hari",
					fadilah: "Doa mustajab yang menghapus dosa jika dibaca dengan yakin"
				}
			]
		},
		hati: {
			name: "Dzikir untuk Hati",
			icon: "❤️",
			prayers: [
				{
					title: "Tahlil",
					arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
					latin: "La ilaha illallah",
					translation: "Tiada Tuhan selain Allah",
					occasion: "Kapan saja",
					fadilah: "Membersihkan hati dan menguatkan iman"
				},
				{
					title: "Takbir",
					arabic: "اللَّهُ أَكْبَرُ",
					latin: "Allahu akbar",
					translation: "Allah Maha Besar",
					occasion: "Kapan saja",
					fadilah: "Mengingat kebesaran Allah dan menenangkan hati"
				},
				{
					title: "Tasbih",
					arabic: "سُبْحَانَ اللَّهِ",
					latin: "Subhanallah",
					translation: "Maha Suci Allah",
					occasion: "Kapan saja",
					fadilah: "Membersihkan hati dari sifat-sifat buruk"
				},
				{
					title: "Tahmid",
					arabic: "الْحَمْدُ لِلَّهِ",
					latin: "Alhamdulillah",
					translation: "Segala puji bagi Allah",
					occasion: "Kapan saja",
					fadilah: "Mengingat nikmat Allah dan menumbuhkan rasa syukur"
				}
			]
		},
		aktivitas: {
			name: "Dzikir Aktivitas",
			icon: "🏃‍♂️",
			prayers: [
				{
					title: "Dzikir Masuk Masjid",
					arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
					latin: "Allahummaf tahli abwaaba rahmatik",
					translation: "Ya Allah, bukalah untukku pintu-pintu rahmat-Mu",
					occasion: "Saat memasuki masjid",
					fadilah: "Mendapat rahmat dan kemudahan dalam ibadah"
				},
				{
					title: "Dzikir Keluar Masjid",
					arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
					latin: "Allahumma innii as-aluka min fadlik",
					translation: "Ya Allah, sesungguhnya aku memohon kepada-Mu sebagian dari keutamaan-Mu",
					occasion: "Saat keluar dari masjid",
					fadilah: "Mendapat keberkahan dari ibadah yang dilakukan"
				},
				{
					title: "Dzikir Sebelum Makan",
					arabic: "بِسْمِ اللَّهِ",
					latin: "Bismillah",
					translation: "Dengan nama Allah",
					occasion: "Sebelum makan",
					fadilah: "Mendapat berkah dalam makanan dan minuman"
				},
				{
					title: "Dzikir Sesudah Makan",
					arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
					latin: "Alhamdulillahilladzi ath'amana wa saqana wa ja'alana muslimin",
					translation: "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang muslim",
					occasion: "Setelah makan",
					fadilah: "Menumbuhkan rasa syukur dan mendapat ampunan dosa"
				}
			]
		},
		khusus: {
			name: "Dzikir Khusus",
			icon: "🌙",
			prayers: [
				{
					title: "Dzikir Setelah Shalat",
					arabic: "أَسْتَغْفِرُ اللَّهَ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
					latin: "Astaghfirullah, Allahumma antas salam wa minkas salam, tabarakta dzal jalali wal ikram",
					translation: "Aku memohon ampun kepada Allah. Ya Allah, Engkaulah Yang Maha Selamat, dan dari-Mu keselamatan, Maha Suci Engkau, wahai Tuhan Yang Pemurah dan Muliawan",
					occasion: "Setelah selesai shalat",
					fadilah: "Mendapat ampunan dosa dan kedudukan yang mulia di sisi Allah"
				},
				{
					title: "Dzikir Sesudah Wudhu",
					arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
					latin: "Asyhadu an la ilaha illallah wa asyhadu anna Muhammadan abduhu wa rasuluh",
					translation: "Aku bersaksi bahwa tiada Tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya",
					occasion: "Setelah selesai berwudhu",
					fadilah: "Mendapat syafa'at dari Nabi Muhammad ﷺ di Hari Kiamat"
				},
				{
					title: "Dzikir Ketika Marah",
					arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
					latin: "A'udzu billahi minasy syaitanir rajim",
					translation: "Aku berlindung kepada Allah dari syaitan yang terkutuk",
					occasion: "Ketika merasa marah atau emosi",
					fadilah: "Menenangkan hati dan menjauhkan godaan syaitan"
				},
				{
					title: "Dzikir Ketika Takut",
					arabic: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ",
					latin: "La ilaha illallahul adzimul halim, la ilaha illallah rabbul arsyil adzim",
					translation: "Tiada Tuhan selain Allah Yang Maha Agung lagi Maha Penyantun, tiada Tuhan selain Allah Tuhan yang memiliki Arsy yang agung",
					occasion: "Ketika merasa takut atau cemas",
					fadilah: "Menghilangkan rasa takut dan memberikan ketenangan"
				}
			]
		}
	};
	
	let currentCategory = $derived(dhikrCategories[selectedCategory]);
	let currentDhikr = $derived(currentCategory?.prayers[selectedDhikr]);
	
	function changeCategory(category) {
		selectedCategory = category;
		selectedDhikr = 0;
	}
	
	function changeDhikr(index) {
		selectedDhikr = index;
	}
	
	function nextDhikr() {
		if (selectedDhikr < currentCategory.prayers.length - 1) {
			selectedDhikr++;
		}
	}
	
	function prevDhikr() {
		if (selectedDhikr > 0) {
			selectedDhikr--;
		}
	}
	
	function copyDhikr() {
		if (currentDhikr) {
			const text = `${currentDhikr.title}

Arabic: ${currentDhikr.arabic}

Latin: ${currentDhikr.latin}

Artinya: ${currentDhikr.translation}

Waktu: ${currentDhikr.occasion}

Fadilah: ${currentDhikr.fadilah}`;
			navigator.clipboard.writeText(text).then(() => {
				alert('Dzikir berhasil disalin ke clipboard! 📋');
			});
		}
	}
</script>

<div class="space-y-6">
	<!-- Category Selection -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
		<h3 class="text-lg font-semibold text-emerald-800 mb-3">📿 Pilih Kategori Dzikir</h3>
		<div class="grid grid-cols-2 md:grid-cols-4 gap-2">
			{#each Object.entries(dhikrCategories) as [key, category]}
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
	
	<!-- Dhikr List for Selected Category -->
	{#if currentCategory}
		<div class="bg-white rounded-xl shadow-lg p-4 border-islamic">
			<h3 class="text-xl font-bold text-emerald-800 mb-4 text-center">
				{currentCategory.icon} {currentCategory.name}
			</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
				{#each currentCategory.prayers as dhikr, index}
					<button
						onclick={() => changeDhikr(index)}
						class="p-3 text-left rounded-lg transition-all {selectedDhikr === index ? 'bg-emerald-600 text-white' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'}"
					>
						<div class="font-semibold">{dhikr.title}</div>
						<div class="text-sm opacity-75">{dhikr.occasion}</div>
					</button>
				{/each}
			</div>
		</div>
	{/if}
	
	<!-- Selected Dhikr Display -->
	{#if currentDhikr}
		<div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
			<div class="flex justify-between items-start mb-4">
				<div>
					<h3 class="text-xl font-bold text-emerald-800">{currentDhikr.title}</h3>
					<p class="text-emerald-600">{currentDhikr.occasion}</p>
				</div>
				<button 
					onclick={copyDhikr}
					class="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-full transition-colors"
					title="Salin Dzikir"
				>
					📋
				</button>
			</div>
			
			<!-- Arabic Text -->
			<div class="bg-white p-4 rounded-xl mb-4 text-center">
				<p class="text-2xl font-amiri text-emerald-800 leading-loose">
					{currentDhikr.arabic}
				</p>
			</div>
			
			<!-- Latin Transliteration -->
			<div class="bg-emerald-100 p-4 rounded-xl mb-4">
				<h4 class="font-semibold text-emerald-800 mb-2">Transliterasi:</h4>
				<p class="text-emerald-700 italic">
					{currentDhikr.latin}
				</p>
			</div>
			
			<!-- Translation -->
			<div class="bg-blue-50 p-4 rounded-xl mb-4">
				<h4 class="font-semibold text-blue-800 mb-2">Artinya:</h4>
				<p class="text-blue-700">
					{currentDhikr.translation}
				</p>
			</div>
			
			<!-- Virtues -->
			<div class="bg-yellow-50 p-4 rounded-xl">
				<h4 class="font-semibold text-yellow-800 mb-2">Fadilah:</h4>
				<p class="text-yellow-700">
					{currentDhikr.fadilah}
				</p>
			</div>
			
			<!-- Navigation -->
			<div class="flex justify-between mt-6">
				<button
					onclick={prevDhikr}
					disabled={selectedDhikr === 0}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
				>
					← Sebelumnya
				</button>
				<button
					onclick={nextDhikr}
					disabled={selectedDhikr === currentCategory.prayers.length - 1}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
				>
					Selanjutnya →
				</button>
			</div>
		</div>
	{/if}
	
	<!-- Dhikr Information -->
	<div class="mt-6 pt-4 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-3">ℹ️ Tentang Dzikir</h3>
		<div class="bg-emerald-50 rounded-lg p-4 text-emerald-700 text-sm">
			<p class="mb-2">Dzikir adalah mengingat Allah SWT dengan cara membaca kalimat-kalimat tertentu seperti tasbih, tahmid, tahlil, dan takbir. Dzikir dapat dilakukan kapan saja dan di mana saja, baik secara lisan maupun dalam hati.</p>
			<p>Dengan dzikir, hati menjadi tenang, iman bertambah kuat, dan kita selalu terhubung dengan Sang Pencipta. Rasulullah ﷺ bersabda: "Sesungguhnya hati yang berdzikir kepada Allah itu ibarat air yang mengalir, jika terhenti maka akan menjadi kotor." (Tirmidzi)</p>
		</div>
	</div>
</div>