<script>
	let selectedMosque = $state(0);
	
	const historicalMosques = [
		{
			id: 1,
			name: "Masjid Nabawi",
			location: "Madinah, Arab Saudi",
			period: "622 M",
			builder: "Nabi Muhammad ﷺ",
			significance: "Masjid pertama yang dibangun oleh Nabi Muhammad ﷺ setelah hijrah ke Madinah. Menjadi pusat dakwah dan pemerintahan Islam.",
			history: "Dibangun pada tahun 622 M setelah hijrah Nabi Muhammad ﷺ dari Mekah ke Madinah. Masjid ini memiliki ruang untuk shalat, tempat tinggal para sahabat, dan ruang untuk berbagai aktivitas sosial dan politik.",
			architecture: "Arsitektur awal sangat sederhana dengan atap dari kayu dan batu bata. Memiliki halaman terbuka dan tiang-tiang kayu sebagai penyangga atap.",
			features: [
				"Raudhah (taman yang berada di antara makam Nabi dan mimbar)",
				"Mihrab dan mimbar yang digunakan hingga kini",
				"Pilar-pilar kayu peninggalan Nabi ﷺ"
			],
			illustration: {
				type: "mosque-with-green-dome",
				description: "Masjid dengan kubah hijau khas dan menara-menara tinggi, dengan area Raudhah yang suci di tengahnya"
			}
		},
		{
			id: 2,
			name: "Masjid Quba",
			location: "Quba, sekitar 5 km dari Madinah",
			period: "622 M",
			builder: "Nabi Muhammad ﷺ",
			significance: "Masjid pertama dalam sejarah Islam yang dibangun oleh Nabi Muhammad ﷺ. Tempat Nabi ﷺ berhenti selama hijrah dan shalat di sini.",
			history: "Dibangun oleh Nabi Muhammad ﷺ pada 12 Rabiul Awwal tahun 1 H ketika beliau tiba di Quba setelah hijrah dari Mekah. Beliau tinggal di sini selama 14 hari sebelum melanjutkan perjalanan ke Madinah.",
			architecture: "Masjid sederhana dengan atap datar dan tiang-tiang kayu. Berkembang menjadi masjid besar melalui berbagai renovasi sepanjang sejarah.",
			features: [
				"Tempat pertama kali dibangunnya sebuah masjid dalam sejarah Islam",
				"Shalat di sini setara dengan umrah (hadis Riwayat Muslim)",
				"Renovasi besar pada masa Khalifah Utsman bin Affan"
			],
			illustration: {
				type: "simple-historical-mosque",
				description: "Masjid sederhana dengan atap datar dan menara kecil, menggambarkan arsitektur awal Islam"
			}
		},
		{
			id: 3,
			name: "Masjidil Haram",
			location: "Mekah, Arab Saudi",
			builder: "Nabi Ibrahim dan Nabi Ismail",
			significance: "Masjid suci tertua di bumi dan arah kiblat umat Islam. Rumah Ka'bah berada di dalamnya.",
			history: "Dibangun pertama kali oleh Nabi Adam AS, kemudian direnovasi oleh Nabi Ibrahim dan Nabi Ismail AS. Menjadi pusat ibadah umat Islam sejak zaman Nabi Ibrahim hingga kini.",
			architecture: "Arsitektur berubah sepanjang sejarah melalui berbagai renovasi dan perluasan. Saat ini merupakan masjid terbesar di dunia dengan kapasitas lebih dari 4 juta jamaah.",
			features: [
				"Ka'bah - rumah Allah yang pertama di bumi",
				"Maqam Ibrahim - tempat berdiri Nabi Ibrahim ketika membangun Ka'bah",
				"Zamzam - sumur yang diberkahi",
				"Multazam - area antara Hajar Aswad dan pintu Ka'bah"
			],
			illustration: {
				type: "grand-mosque-with-kaaba",
				description: "Masjid besar mengelilingi Ka'bah di tengah, dengan ribuan jamaah mengelilingi batu hitam suci"
			}
		},
		{
			id: 4,
			name: "Masjid Al-Aqsa",
			location: "Yerusalem, Palestina",
			builder: "Nabi Sulaiman AS (diperkirakan)",
			significance: "Masjid ketiga suci dalam Islam setelah Masjidil Haram dan Masjid Nabawi. Tempat Nabi Muhammad ﷺ melakukan Isra' dan Mi'raj.",
			history: "Didirikan sekitar 960 SM oleh Nabi Sulaiman AS. Menjadi tempat shalat pertama arah kiblat umat Islam sebelum diubah ke Ka'bah. Tempat Nabi Muhammad ﷺ melakukan Isra' dan Mi'raj pada tahun 621 M.",
			architecture: "Arsitektur campuran dari berbagai periode sejarah, termasuk gaya Umayyah, Abbasiyah, dan Ottoman. Kubah emasnya menjadi ikonik sepanjang sejarah.",
			features: [
				"Kubah Emas - simbol paling terkenal masjid ini",
				"Tempat Isra' dan Mi'raj Nabi Muhammad ﷺ",
				"Arah kiblat pertama umat Islam",
				"Bagian dari kompleks Dome of the Rock"
			],
			illustration: {
				type: "mosque-with-golden-dome",
				description: "Masjid dengan kubah emas mengilap dan dikelilingi halaman luas dengan tiang-tiang bersejarah"
			}
		},
		{
			id: 5,
			name: "Masjid Umayyah",
			location: "Damaskus, Suriah",
			builder: "Khalifah Walid bin Abdul Malik",
			period: "705-715 M",
			significance: "Masjid tertua yang masih berdiri dari Dinasti Umayyah dan salah satu masjid tertua di dunia yang masih digunakan.",
			history: "Dibangun di atas situs kuil Athena dan gereja Kristen. Menjadi pusat kekuasaan Dinasti Umayyah dan simbol kejayaan Islam pada masa itu.",
			architecture: "Arsitektur Byzantine dan Umayyah dengan pengaruh Romawi dan Persia. Memiliki halaman luas dengan tiang granit dari berbagai peradaban.",
			features: [
				"Salah satu masjid tertua yang masih berfungsi",
				"Arsitektur unik campuran berbagai peradaban",
				"Tempat khutbah Jumat pertama Khalifah Utsman bin Affan",
				"Makam beberapa khalifah Umayyah"
			],
			illustration: {
				type: "umayyad-architecture",
				description: "Masjid dengan arsitektur khas Umayyah, menara-menara tinggi dan dekorasi mozaik yang indah"
			}
		},
		{
			id: 6,
			name: "Masjid Al-Azhar",
			location: "Kairo, Mesir",
			builder: "Khalifah Al-Mu'izz li-Din Allah",
			period: "970 M",
			significance: "Salah satu universitas tertua di dunia yang masih beroperasi dan pusat pembelajaran ilmu agama Islam.",
			history: "Dibangun pada tahun 970 M sebagai masjid Jumat oleh Khalifah Fatimiyah. Berkembang menjadi pusat pendidikan dan menjadi salah satu institusi pendidikan tertua di dunia.",
			architecture: "Arsitektur Fatimiyah dengan pengaruh Abbasiyah dan Mamluk. Memiliki 5 menara dan 4 halaman dengan gaya arsitektur berbeda.",
			features: [
				"Universitas tertua yang masih beroperasi di dunia",
				"Pusat pembelajaran ilmu agama dan syariah",
				"Memiliki lebih dari 70 kampus kecil",
				"Tempat pengembangan dan penyebaran ilmu agama"
			],
			illustration: {
				type: "fatimid-mosque",
				description: "Masjid dengan menara-menara khas Fatimiyah dan halaman luas dengan tiang-tiang bersejarah"
			}
		}
	];
	
	let currentMosque = $derived(historicalMosques[selectedMosque]);
	
	function changeMosque(index) {
		selectedMosque = index;
	}
	
	function nextMosque() {
		if (selectedMosque < historicalMosques.length - 1) {
			selectedMosque++;
		}
	}
	
	function prevMosque() {
		if (selectedMosque > 0) {
			selectedMosque--;
		}
	}
	
	function copyMosqueInfo() {
		if (currentMosque) {
			const text = `Masjid Bersejarah: ${currentMosque.name}

Lokasi: ${currentMosque.location}

Periode: ${currentMosque.period || "Tidak diketahui"}

Pembangun: ${currentMosque.builder}

Signifikansi: ${currentMosque.significance}

Sejarah: ${currentMosque.history}`;
			navigator.clipboard.writeText(text).then(() => {
				alert('Informasi masjid berhasil disalin ke clipboard! 📋');
			});
		}
	}
	
	// Function to get mosque illustration emoji based on type
	function getMosqueIllustration(mosque) {
		const illustrations = {
			"mosque-with-green-dome": "🕌",
			"simple-historical-mosque": "🕌",
			"grand-mosque-with-kaaba": "🕋",
			"mosque-with-golden-dome": "🕌",
			"umayyad-architecture": "🕌",
			"fatimid-mosque": "🕌"
		};
		return illustrations[mosque.illustration?.type] || "🕌";
	}
	
	// Function to get mosque icon for selection buttons
	function getMosqueIcon(mosque) {
		if (mosque.name.includes("Haram")) return "🕋";
		if (mosque.name.includes("Aqsa")) return "🕌";
		return "🕌";
	}
</script>

<div class="space-y-6">
	<!-- Mosque Selection -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
		<h3 class="text-lg font-semibold text-emerald-800 mb-3">🕌 Pilih Masjid Bersejarah</h3>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
			{#each historicalMosques as mosque, index}
				<button
					onclick={() => changeMosque(index)}
					class="p-3 text-left rounded-lg transition-all {selectedMosque === index ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-700'}"
				>
					<div class="flex items-center mb-1">
						<span class="text-xl mr-2">{getMosqueIcon(mosque)}</span>
						<div class="font-semibold">{mosque.name}</div>
					</div>
					<div class="text-sm opacity-75 ml-7">{mosque.location}</div>
				</button>
			{/each}
		</div>
	</div>
	
	<!-- Selected Mosque Display -->
	{#if currentMosque}
		<div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
			<div class="flex justify-between items-start mb-4">
				<div>
					<h3 class="text-2xl font-bold text-emerald-800">{currentMosque.name}</h3>
					<p class="text-emerald-600 font-semibold">{currentMosque.location}</p>
					{#if currentMosque.period}
						<p class="text-emerald-500 text-sm">Dibangun: {currentMosque.period}</p>
					{/if}
					<p class="text-emerald-500 text-sm">Pembangun: {currentMosque.builder}</p>
				</div>
				<button 
					onclick={copyMosqueInfo}
					class="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-full transition-colors"
					title="Salin Informasi Masjid"
				>
					📋
				</button>
			</div>
			
			<!-- Mosque Illustration -->
			<div class="bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl h-48 flex items-center justify-center mb-6 border-2 border-amber-300 relative overflow-hidden">
				<div class="absolute inset-0 bg-gradient-to-br from-amber-200/30 to-yellow-300/30"></div>
				<div class="relative z-10 text-center">
					<div class="text-7xl mb-3">{getMosqueIllustration(currentMosque)}</div>
					<div class="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2">
						<p class="font-semibold text-amber-800 text-lg">{currentMosque.name}</p>
						<p class="text-amber-600 text-sm mt-1">{currentMosque.illustration?.description}</p>
					</div>
				</div>
				
				<!-- Decorative elements -->
				<div class="absolute top-4 left-4 text-2xl opacity-20">🕌</div>
				<div class="absolute bottom-4 right-4 text-2xl opacity-20">🕌</div>
				<div class="absolute top-1/2 left-8 text-xl opacity-10">☪️</div>
				<div class="absolute bottom-1/3 right-8 text-xl opacity-10">☪️</div>
			</div>
			
			<!-- Significance -->
			<div class="bg-white p-4 rounded-xl mb-4 border border-emerald-200">
				<h4 class="font-bold text-emerald-800 mb-2 text-lg">🎯 Signifikansi</h4>
				<p class="text-gray-700">{currentMosque.significance}</p>
			</div>
			
			<!-- History -->
			<div class="bg-blue-50 p-4 rounded-xl mb-4 border border-blue-200">
				<h4 class="font-bold text-blue-800 mb-2 text-lg">📜 Sejarah</h4>
				<p class="text-blue-700">{currentMosque.history}</p>
			</div>
			
			<!-- Architecture -->
			<div class="bg-purple-50 p-4 rounded-xl mb-4 border border-purple-200">
				<h4 class="font-bold text-purple-800 mb-2 text-lg">🏛️ Arsitektur</h4>
				<p class="text-purple-700">{currentMosque.architecture}</p>
			</div>
			
			<!-- Features -->
			<div class="bg-amber-50 p-4 rounded-xl border border-amber-200">
				<h4 class="font-bold text-amber-800 mb-2 text-lg">✨ Fitur Khas</h4>
				<ul class="space-y-2">
					{#each currentMosque.features as feature}
						<li class="flex items-start">
							<span class="text-amber-500 mr-2">•</span>
							<span class="text-amber-700">{feature}</span>
						</li>
					{/each}
				</ul>
			</div>
			
			<!-- Navigation -->
			<div class="flex justify-between mt-6">
				<button
					onclick={prevMosque}
					disabled={selectedMosque === 0}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
				>
					← Sebelumnya
				</button>
				<button
					onclick={nextMosque}
					disabled={selectedMosque === historicalMosques.length - 1}
					class="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
				>
					Selanjutnya →
				</button>
			</div>
		</div>
	{/if}
	
	<!-- Mosque Information -->
	<div class="mt-6 pt-4 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-3">ℹ️ Pentingnya Masjid dalam Sejarah Islam</h3>
		<div class="bg-emerald-50 rounded-lg p-4 text-emerald-700 text-sm">
			<p class="mb-2">Masjid dalam sejarah Islam bukan hanya tempat ibadah, tetapi juga pusat pendidikan, pemerintahan, dan aktivitas sosial umat Islam. Masjid-masjid bersejarah menjadi saksi peradaban Islam yang gemilang dan penyebaran ajaran Islam ke seluruh dunia.</p>
			<p>Masjid Nabawi dan Masjid Quba menjadi tonggak awal pembentukan komunitas Muslim pertama, sedangkan Masjidil Haram menjadi pusat spiritual umat Islam sejak zaman Nabi Ibrahim. Masjid-masjid lainnya seperti Al-Aqsa, Umayyah, dan Al-Azhar menjadi simbol kejayaan peradaban Islam dan pusat penyebaran ilmu pengetahuan.</p>
		</div>
	</div>
</div>