<script>
	let selectedBook = $state(0);
	
	const pondokBooks = [
		{
			id: 1,
			title: "Kitab Fiqih",
			subtitle: "Ilmu Hukum Islam",
			author: "Berbagai Ulama",
			description: "Kumpulan kitab-kitab fiqih yang dipelajari di pesantren, mencakup hukum-hukum praktis dalam kehidupan sehari-hari seorang muslim.",
			content: [
				"Hidayah (Imam Marghinani)",
				"Fath al-Qarib al-Mujib (Imam Ibnu Qudamah)",
				"Al-Mughni (Imam Ibnu Qudamah)",
				"Bulugh al-Maram (Imam Ibnu Hajar al-Asqalani)",
				"Riyadhus Shalihin (Imam Nawawi)"
			],
			significance: "Kitab fiqih menjadi dasar dalam memahami hukum-hukum Islam yang mengatur segala aspek kehidupan seorang muslim, mulai dari ibadah hingga muamalah."
		},
		{
			id: 2,
			title: "Kitab Tauhid",
			subtitle: "Ilmu Akidah Islam",
			author: "Berbagai Ulama",
			description: "Kitab-kitab yang membahas tentang keyakinan dan aqidah Islam yang benar sesuai dengan Al-Qur'an dan As-Sunnah.",
			content: [
				"Aqidah Thahawiyyah (Imam Thahawi)",
				"Aqidah Waasithiyyah (Syekh Ibnu Utsaimin)",
				"Kitaabut Tauhiid (Syekh Muhammad bin Abdul Wahhab)",
				"Syarhus Sunnah (Imam Barbahaari)",
				"Al-I'tisham (Syekh Al-Albani)"
			],
			significance: "Memahami tauhid dengan benar merupakan fondasi utama dalam kehidupan seorang muslim. Kitab-kitab ini menjelaskan konsep tauhid yang benar dan menjauhkan dari penyimpangan."
		},
		{
			id: 3,
			title: "Kitab Hadits",
			subtitle: "Ilmu Hadits Nabi",
			author: "Imam Bukhari, Muslim, dll",
			description: "Kumpulan hadits shahih dan kitab-kitab hadits yang menjadi rujukan utama dalam memahami sunnah Rasulullah ﷺ.",
			content: [
				"Sahih Bukhari (Imam Bukhari)",
				"Sahih Muslim (Imam Muslim)",
				"Sunan Abu Dawud (Imam Abu Dawud)",
				"Jami' At-Tirmidzi (Imam At-Tirmidzi)",
				"Sunan Ibnu Majah (Imam Ibnu Majah)",
				"Musnad Ahmad (Imam Ahmad bin Hanbal)"
			],
			significance: "Hadits merupakan penjelas dan pelengkap Al-Qur'an. Kitab-kitab hadits ini menjadi pedoman dalam memahami cara hidup Rasulullah ﷺ."
		},
		{
			id: 4,
			title: "Kitab Tafsir",
			subtitle: "Ilmu Penjelasan Al-Qur'an",
			author: "Berbagai Mufassir",
			description: "Kitab-kitab tafsir yang menjelaskan makna Al-Qur'an secara mendalam dengan berbagai metode dan pendekatan.",
			content: [
				"Tafsir Ibnu Katsir (Imam Ibnu Katsir)",
				"Tafsir Al-Qurthubi (Imam Al-Qurthubi)",
				"Tafsir Al-Tabari (Imam At-Tabari)",
				"Fath al-Bari (Imam Ibnu Hajar al-Asqalani)",
				"Tafsir Al-Baghawi (Imam Al-Baghawi)",
				"Tafsir Al-Jalalain (Imam Jalaluddin Suyuthi)"
			],
			significance: "Tafsir membantu memahami makna Al-Qur'an secara tepat dan kontekstual. Kitab-kitab ini menjadi rujukan utama dalam memahami firman Allah SWT."
		},
		{
			id: 5,
			title: "Kitab Akhlak",
			subtitle: "Ilmu Etika dan Moral",
			author: "Imam Ghazali, dll",
			description: "Kitab-kitab yang membahas tentang akhlak mulia seorang muslim dalam berbagai aspek kehidupan.",
			content: [
				"Ihya Ulumuddin (Imam Ghazali)",
				"Al-Adab al-Mufrad (Imam Bukhari)",
				"Al-Fawa'id (Imam Ibnu Rajab)",
				"Minhajul 'Abidin (Syekh Abdul Qadir Jailani)",
				"Akhlaq al-Fuqaha' (Imam Ramli)"
			],
			significance: "Akhlak yang mulia merupakan tujuan utama dari ajaran Islam. Kitab-kitab ini membimbing seorang muslim untuk memiliki karakter yang baik."
		},
		{
			id: 6,
			title: "Kitab Tasawuf",
			subtitle: "Ilmu Spiritual dan Hati",
			author: "Berbagai Wali Allah",
			description: "Kitab-kitab yang membahas tentang pemurnian jiwa, spiritualitas, dan hubungan langsung dengan Allah SWT.",
			content: [
				"Fushush al-Hikam (Syekh Ibnu Arabi)",
				"Al-Hikam (Imam Syafi'i)",
				"Manazil al-Sa'irin (Syekh Abu Bakar as-Shibli)",
				"Risalah Qushayriyyah (Syekh Al-Qushayri)",
				"Miftah al-Jannah (Syekh Abdullah Al-Harairi)"
			],
			significance: "Tasawuf membimbing seorang muslim untuk membersihkan hati dan mendekatkan diri kepada Allah SWT melalui berbagai latihan spiritual."
		}
	];
	
	let currentBook = $derived(pondokBooks[selectedBook]);
	
	function changeBook(index) {
		selectedBook = index;
	}
	
	function nextBook() {
		if (selectedBook < pondokBooks.length - 1) {
			selectedBook++;
		}
	}
	
	function prevBook() {
		if (selectedBook > 0) {
			selectedBook--;
		}
	}
	
	function copyBookInfo() {
		if (currentBook) {
			const text = `Kitab Pondok: ${currentBook.title}
Subjudul: ${currentBook.subtitle}
Penulis: ${currentBook.author}

Deskripsi: ${currentBook.description}

Daftar Kitab:
${currentBook.content.join('\n')}`;
			navigator.clipboard.writeText(text).then(() => {
				alert('Informasi kitab berhasil disalin ke clipboard! 📋');
			});
		}
	}
</script>

<div class="space-y-6">
	<!-- Book Selection -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
		<h3 class="text-lg font-semibold text-emerald-800 mb-3">📚 Pilih Kategori Kitab</h3>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
			{#each pondokBooks as book, index}
				<button
					onclick={() => changeBook(index)}
					class="p-3 text-left rounded-lg transition-all {selectedBook === index ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-700'}"
				>
					<div class="flex items-center mb-1">
						<span class="text-xl mr-2">📚</span>
						<div class="font-semibold">{book.title}</div>
					</div>
					<div class="text-sm opacity-75 ml-7">{book.subtitle}</div>
				</button>
			{/each}
		</div>
	</div>
	
	<!-- Selected Book Display -->
	{#if currentBook}
		<div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
			<div class="flex justify-between items-start mb-4">
				<div>
					<h3 class="text-2xl font-bold text-emerald-800">{currentBook.title}</h3>
					<p class="text-emerald-600 font-semibold">{currentBook.subtitle}</p>
					<p class="text-emerald-500 text-sm">Penulis: {currentBook.author}</p>
				</div>
				<button 
					onclick={copyBookInfo}
					class="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-full transition-colors"
					title="Salin Informasi Kitab"
				>
					📋
				</button>
			</div>
			
			<!-- Book Illustration -->
			<div class="bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl h-48 flex items-center justify-center mb-6 border-2 border-amber-300 relative overflow-hidden">
				<div class="absolute inset-0 bg-gradient-to-br from-amber-200/30 to-yellow-300/30"></div>
				<div class="relative z-10 text-center">
					<div class="text-7xl mb-3">📚</div>
					<div class="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2">
						<p class="font-semibold text-amber-800 text-lg">{currentBook.title}</p>
						<p class="text-amber-600 text-sm mt-1">Kitab-Kitab yang Dipelajari</p>
					</div>
				</div>
				
				<!-- Decorative elements -->
				<div class="absolute top-4 left-4 text-2xl opacity-20">📚</div>
				<div class="absolute bottom-4 right-4 text-2xl opacity-20">📚</div>
				<div class="absolute top-1/2 left-8 text-xl opacity-10">📖</div>
				<div class="absolute bottom-1/3 right-8 text-xl opacity-10">📖</div>
			</div>
			
			<!-- Description -->
			<div class="bg-white p-4 rounded-xl mb-4 border border-emerald-200">
				<h4 class="font-bold text-emerald-800 mb-2 text-lg">📖 Deskripsi</h4>
				<p class="text-gray-700">{currentBook.description}</p>
			</div>
			
			<!-- Significance -->
			<div class="bg-blue-50 p-4 rounded-xl mb-4 border border-blue-200">
				<h4 class="font-bold text-blue-800 mb-2 text-lg">🎯 Signifikansi</h4>
				<p class="text-blue-700">{currentBook.significance}</p>
			</div>
			
			<!-- Content List -->
			<div class="bg-purple-50 p-4 rounded-xl mb-4 border border-purple-200">
				<h4 class="font-bold text-purple-800 mb-2 text-lg">📚 Daftar Kitab</h4>
				<ul class="space-y-2">
					{#each currentBook.content as item}
						<li class="flex items-start">
							<span class="text-purple-500 mr-2">•</span>
							<span class="text-purple-700">{item}</span>
						</li>
					{/each}
				</ul>
			</div>
			
			<!-- Navigation -->
			<div class="flex justify-between mt-6">
				<button
					onclick={prevBook}
					disabled={selectedBook === 0}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
				>
					← Sebelumnya
				</button>
				<button
					onclick={nextBook}
					disabled={selectedBook === pondokBooks.length - 1}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
				>
					Selanjutnya →
				</button>
			</div>
		</div>
	{/if}
	
	<!-- Book Information -->
	<div class="mt-6 pt-4 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-3">ℹ️ Pentingnya Kitab-Kitab Pondok</h3>
		<div class="bg-emerald-50 rounded-lg p-4 text-emerald-700 text-sm">
			<p class="mb-2">Kitab-kitab pondok merupakan kurikulum inti dalam pendidikan pesantren yang mencakup berbagai bidang ilmu Islam. Pembelajaran kitab-kitab ini bertujuan untuk membentuk generasi muslim yang berilmu, berakhlak mulia, dan dapat memahami ajaran Islam secara menyeluruh.</p>
			<p>Metode pembelajaran kitab dilakukan secara langsung dengan guru (kyai/tokoh ulama) yang memungkinkan santri untuk memahami makna dan aplikasi ilmu tersebut dalam kehidupan nyata. Pendekatan ini telah terbukti efektif selama berabad-abad dalam membentuk tokoh-tokoh ulama besar Indonesia.</p>
		</div>
	</div>
</div>