<script>
	// Indonesian Islamic scholars data
	let ulamaList = $state([
		{
			id: 1,
			name: "Sunan Gunung Jati (Syekh Nurjati)",
			period: "1458-1568",
			birthplace: "Pamengkang, Kerajaan Sunda",
			contribution: "Salah satu Wali Songo yang menyebarkan Islam di Jawa Barat. Menjadi sultan pertama Demak dan memimpin penyebaran Islam di wilayah Jawa Barat.",
			teachings: [
				"Menekankan pentingnya dakwah dengan cara yang lemah lembut",
				"Mengajarkan nilai-nilai Islam yang disesuaikan dengan budaya lokal",
				"Mendirikan pusat pendidikan dan pengembangan ilmu agama"
			],
			legacy: "Makamnya di Cirebon menjadi pusat ziarah dan tempat belajar agama"
		},
		{
			id: 2,
			name: "Sunan Kalijaga",
			period: "1447-1549",
			birthplace: "Kadilangu, Jawa Tengah",
			contribution: "Tokoh penting dalam penyebaran Islam di Jawa Tengah. Dikenal sebagai penasihat kerajaan Demak dan memiliki peran besar dalam penobatan sultan-sultan.",
			teachings: [
				"Menggunakan seni dan budaya lokal sebagai media dakwah",
				"Mengembangkan wayang sebagai alat pengajaran nilai-nilai Islam",
				"Menekankan pentingnya pendidikan dan ilmu pengetahuan"
			],
			legacy: "Makamnya di Yogyakarta menjadi situs bersejarah penting"
		},
		{
			id: 3,
			name: "Sunan Kudus (Syekh Ja'far Shodiq)",
			period: "1511-1565",
			birthplace: "Kendal, Jawa Tengah",
			contribution: "Menyebarkan Islam di wilayah Jawa Tengah dan Jawa Timur. Mendirikan Masjid Kudus yang terkenal dengan arsitektur uniknya.",
			teachings: [
				"Menghormati tradisi lokal sambil menyebarkan ajaran Islam",
				"Mengajarkan pentingnya kebersihan dan kesehatan",
				"Menekankan nilai-nilai kemanusiaan dan keadilan sosial"
			],
			legacy: "Masjid Kudus yang dibangunnya masih berdiri hingga kini"
		},
		{
			id: 4,
			name: "Sunan Giri (Syekh Ainul Yaqin)",
			period: "1441-1511",
			birthplace: "Blambangan, Jawa Timur",
			contribution: "Menyebarkan Islam di wilayah Jawa Timur dan menjadi guru dari Sultan Trenggana Demak. Mendirikan pesantren Giri yang menjadi pusat pendidikan.",
			teachings: [
				"Mengutamakan pendidikan dan pengembangan ilmu pengetahuan",
				"Mengajarkan nilai-nilai tasawuf dan spiritualitas",
				"Menekankan pentingnya kejujuran dan ketulusan dalam berdakwah"
			],
			legacy: "Pesantren Giri menjadi lembaga pendidikan Islam tertua di Indonesia"
		},
		{
			id: 5,
			name: "Sunan Bonang (Syekh Makhdum Ibrahim)",
			period: "1458-1528",
			birthplace: "Demak, Jawa Tengah",
			contribution: "Putra Sunan Ampel yang aktif menyebarkan Islam di pesisir utara Jawa. Dikenal sebagai tokoh yang membangun masjid dan tempat ibadah.",
			teachings: [
				"Mengajarkan pentingnya persatuan dan persaudaraan umat Islam",
				"Menekankan nilai-nilai kemandirian dan kreativitas",
				"Mengembangkan sistem pendidikan berbasis pesantren"
			],
			legacy: "Makamnya di Demak menjadi destinasi ziarah penting"
		},
		{
			id: 6,
			name: "Sheikh Muhammad Arsyad Al-Banjari (Arbain)",
			period: "1704-1777",
			birthplace: "Banjar, Kalimantan Selatan",
			contribution: "Mujaddid (pembaharu) abad ke-12 Hijriah. Penulis karya-karya penting dalam ilmu fiqh, tauhid, dan tasawuf yang masih dipelajari hingga kini.",
			teachings: [
				"Menekankan pentingnya ilmu agama dan pemahaman yang benar",
				"Mengajarkan nilai-nilai akhlak mulia dan spiritualitas",
				"Menganjurkan kajian kitab kuning secara sistematis"
			],
			legacy: "Kitab-kitabnya seperti Sabilillah dan Al-Baqiyat menjadi rujukan utama di pesantren"
		},
		{
			id: 7,
			name: "Kyai Haji Ahmad Dahlan",
			period: "1868-1923",
			birthplace: "Yogyakarta",
			contribution: "Pendiri Muhammadiyah pada tahun 1912. Mengembangkan pendekatan Islam modern dengan penekanan pada pemahaman langsung terhadap Al-Qur'an dan As-Sunnah.",
			teachings: [
				"Menekankan pentingnya ijtihad dan pemahaman langsung terhadap sumber Islam",
				"Mengajarkan pentingnya pendidikan umum dan agama secara seimbang",
				"Menganjurkan pembaharuan dalam praktik keislaman"
			],
			legacy: "Muhammadiyah yang beliau dirikan menjadi organisasi Islam terbesar kedua di Indonesia"
		},
		{
			id: 8,
			name: "Kyai Haji Abdul Karim Amrullah (Haji Rasul)",
			period: "1814-1907",
			birthplace: "Bukittinggi, Sumatera Barat",
			contribution: "Pemimpin ulama Minangkabau yang memimpin Perang Padri. Dikenal sebagai tokoh yang memperjuangkan kemurnian ajaran Islam di Minangkabau.",
			teachings: [
				"Menekankan pentingnya kemurnian ajaran Islam tanpa campur tangan budaya lokal yang bertentangan",
				"Mengajarkan nilai-nilai keadilan sosial dan perjuangan yang benar",
				"Menganjurkan pentingnya pendidikan agama yang sistematis"
			],
			legacy: "Tokoh penting dalam sejarah perjuangan Islam di Sumatera Barat"
		}
	]);
	
	let selectedUlama = $state(1);
	
	// Function to select an ulama
	function selectUlama(id) {
		selectedUlama = id;
	}
	
	// Function to get the selected ulama data
	function getSelectedUlama() {
		return ulamaList.find(ulama => ulama.id === selectedUlama);
	}
</script>

<div class="bg-white rounded-2xl shadow-lg p-6 border-islamic">
	<h2 class="text-2xl font-bold text-emerald-800 mb-2 text-center">👳‍♂️ Ulama Besar Indonesia</h2>
	<p class="text-emerald-600 text-center mb-6">علماء إندونيسيا العظام</p>
	
	<!-- Ulama Navigation -->
	<div class="flex flex-wrap justify-center gap-2 mb-8">
		{#each ulamaList as ulama}
			<button 
				onclick={() => selectUlama(ulama.id)}
				class={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
					selectedUlama === ulama.id 
						? 'bg-emerald-600 text-white' 
						: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
				}`}
			>
				{ulama.name}
			</button>
		{/each}
	</div>
	
	<!-- Selected Ulama Content -->
	{#if getSelectedUlama()}
		{@const ulama = getSelectedUlama()}
		<div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
			<h3 class="text-xl font-bold text-emerald-800 mb-2">{ulama.name}</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
				<div class="bg-blue-50 p-3 rounded-lg">
					<p class="text-blue-800 font-semibold">Periode</p>
					<p class="text-blue-700">{ulama.period}</p>
				</div>
				<div class="bg-yellow-50 p-3 rounded-lg">
					<p class="text-yellow-800 font-semibold">Tempat Lahir</p>
					<p class="text-yellow-700">{ulama.birthplace}</p>
				</div>
			</div>
			
			<h4 class="text-lg font-bold text-emerald-700 mb-2">Kontribusi Utama:</h4>
			<p class="text-gray-700 mb-4 leading-relaxed">{ulama.contribution}</p>
			
			<h4 class="text-lg font-bold text-emerald-700 mb-2">Ajaran dan Prinsip:</h4>
			<ul class="space-y-2 mb-4">
				{#each ulama.teachings as teaching}
					<li class="flex items-start">
						<span class="text-emerald-500 mr-2">•</span>
						<span class="text-gray-700">{teaching}</span>
					</li>
				{/each}
			</ul>
			
			<h4 class="text-lg font-bold text-emerald-700 mb-2">Warisan:</h4>
			<p class="text-gray-700 leading-relaxed">{ulama.legacy}</p>
		</div>
	{/if}
	
	<!-- Importance of Ulama -->
	<div class="mt-8 pt-6 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-4">💭 Pentingnya Peran Ulama</h3>
		<div class="bg-emerald-50 rounded-lg p-4 text-emerald-700 text-sm">
			<p class="mb-2">Para ulama besar Indonesia telah memainkan peran penting dalam menyebarkan, mengembangkan, dan mempertahankan ajaran Islam di Nusantara. Mereka tidak hanya menjadi tokoh spiritual, tetapi juga pemimpin masyarakat, pendidik, dan agen perubahan sosial.</p>
			<p>Peran mereka dalam membentuk karakter bangsa Indonesia dan menjaga keutuhan NKRI sangatlah penting. Mempelajari kisah hidup mereka memberikan inspirasi dan teladan dalam kehidupan beragama dan bermasyarakat.</p>
		</div>
	</div>
	
	<!-- Additional Information -->
	<div class="mt-6 pt-4 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-3">ℹ️ Informasi Tambahan</h3>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			<div class="bg-amber-50 p-4 rounded-lg border border-amber-200">
				<h4 class="font-bold text-amber-800 mb-2">Tradisi Pesantren</h4>
				<p class="text-amber-700 text-sm">Sistem pendidikan pesantren yang dikembangkan oleh para ulama menjadi ciri khas pendidikan Islam di Indonesia dan masih bertahan hingga kini.</p>
			</div>
			<div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
				<h4 class="font-bold text-purple-800 mb-2">Karya-Karya Penting</h4>
				<p class="text-purple-700 text-sm">Banyak ulama Indonesia yang meninggalkan karya-karya penting dalam bentuk kitab-kitab kuning yang masih dipelajari hingga kini.</p>
			</div>
		</div>
	</div>
</div>