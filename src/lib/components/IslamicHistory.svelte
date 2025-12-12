<script>
	import HijriDate from 'hijri-date';

	// Islamic history data
	let historyPeriods = $state([
		{
			id: 1, 
			title: "Awal Kehidupan Nabi Muhammad ﷺ",
			period: "570-610 M",
			description: "Nabi Muhammad ﷺ lahir di Mekah pada tahun Gajah (570 M). Beliau dibesarkan oleh pamannya Abu Thalib setelah kedua orang tuanya meninggal. Sebelum kenabian, beliau dikenal sebagai Al-Amin (yang terpercaya) dan As-Siddiq (yang jujur).",
			events: [
				"Lahir di Mekah tahun 570 M",
				"Menjadi yatim sejak kecil",
				"Bekerja sebagai pedagang",
				"Dijuluki Al-Amin oleh masyarakat Mekah"
			]
		},
		{
			id: 2,
			title: "Masa Kenabian dan Dakwah di Mekah",
			period: "610-622 M",
			description: "Nabi Muhammad ﷺ menerima wahyu pertama di Gua Hira pada usia 40 tahun. Beliau mulai menyebarkan ajaran Islam secara terbuka di Mekah, menghadapi berbagai tantangan dan penindasan dari orang-orang kafir Quraisy.",
			events: [
				"Wahyu pertama turun di Gua Hira (610 M)",
				"Dakwah secara rahasia selama 3 tahun",
				"Dakwah secara terbuka",
				"Peristiwa Isra' dan Mi'raj (621 M)",
				"Menghadapi penindasan dari Quraisy"
			]
		},
		{
			id: 3,
			title: "Hijrah ke Madinah",
			period: "622 M",
			description: "Menghadapi penindasan yang semakin meningkat, Nabi ﷺ dan para sahabat berpindah ke Madinah pada tahun 622 M. Peristiwa ini menjadi awal penanggalan Hijriah. Di Madinah, beliau membangun masjid pertama dan mendirikan negara Islam yang pertama.",
			events: [
				"Perjanjian Aqabah antara Nabi ﷺ dan warga Madinah",
				"Hijrah Nabi ﷺ dan Abu Bakar RA",
				"Tiba di Madinah pada 12 Rabi'ul Awwal",
				"Mendirikan Masjid Quba dan Masjid Nabawi",
				"Pembentukan negara Islam pertama"
			]
		},
		{
			id: 4,
			title: "Perkembangan Islam di Madinah",
			period: "622-632 M",
			description: "Di Madinah, Islam berkembang pesat. Nabi ﷺ memimpin umat dengan bijaksana, menghadapi berbagai peperangan seperti Badar, Uhud, dan Khandaq. Beliau juga menetapkan prinsip-prinsip sosial dan hukum Islam.",
			events: [
				"Perang Badar (624 M) - Kemenangan pertama umat Islam",
				"Perang Uhud (625 M)",
				"Perang Khandaq (627 M)",
				"Fathu Mekah (630 M) - Mekah masuk Islam tanpa pertumpahan darah",
				"Hajjatul Wada' (632 M) - Haji perpisahan Nabi ﷺ"
			]
		},
		{
			id: 5,
			title: "Khulafaur Rasyidin",
			period: "632-661 M",
			description: "Setelah wafatnya Nabi ﷺ, kepemimpinan Islam dilanjutkan oleh para khalifah yang terkenal dengan sebutan Khulafaur Rasyidin (khalifah yang benar). Mereka melanjutkan perjuangan menyebarluaskan Islam ke berbagai penjuru dunia.",
			events: [
				"Khalifah Abu Bakar Ash-Shiddiq (632-634 M) - Penyelesaian Riddah dan awal penaklukan",
				"Khalifah Umar bin Khattab (634-644 M) - Penaklukan Yerusalem, Persia, dan Mesir",
				"Khalifah Utsman bin Affan (644-656 M) - Standarisasi mushaf Al-Qur'an",
				"Khalifah Ali bin Abi Thalib (656-661 M) - Perang Jamal, Shiffin, dan Nahrawan"
			]
		},
		{
			id: 6,
			title: "Perkembangan Peradaban Islam",
			period: "661-1258 M",
			description: "Setelah Khulafaur Rasyidin, Islam terus berkembang pesat di bawah berbagai dinasti seperti Bani Umayyah dan Bani Abbas. Peradaban Islam mencapai puncaknya dengan kemajuan di bidang ilmu pengetahuan, seni, dan teknologi.",
			events: [
				"Dinasti Bani Umayyah (661-750 M) - Pusat pemerintahan di Damaskus",
				"Dinasti Bani Abbas (750-1258 M) - Pusat pemerintahan di Baghdad",
				"Berdirinya Baghdad sebagai pusat peradaban dunia",
				"Kemajuan ilmu pengetahuan, matematika, astronomi, dan kedokteran",
				"Perluasan wilayah Islam hingga ke Andalusia, India, dan Asia Tengah"
			]
		}
	]);
	
	let selectedPeriod = $state(1);
	
	// Get today's date in both Gregorian and Hijri
	function getTodayInfo() {
		const now = new Date();
		const gregorianDate = now.toLocaleDateString('id-ID', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
		
		// Get Hijri date - using the correct constructor format
		try {
			const hijriDateObj = new HijriDate(now.getFullYear(), now.getMonth(), now.getDate());
			const hijriDate = `${hijriDateObj.getDate()} ${hijriDateObj.toLocaleDateString('id-ID', { month: 'long' })} ${hijriDateObj.getFullYear()}H`;
			return {
				gregorian: gregorianDate,
				hijri: hijriDate
			};
		} catch (error) {
			// Fallback to approximate calculation if HijriDate fails
			const hijriYear = Math.floor((now.getFullYear() - 622) * 1.030684) + 1;
			const months = [
				'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir', 
				'Jumadil Awal', 'Jumadil Akhir', 'Rajab', 'Syaban', 
				'Ramadhan', 'Syawal', 'Dzulqaidah', 'Dzulhijjah'
			];
			const month = months[now.getMonth()];
			const day = now.getDate();
			const hijriDate = `${day} ${month} ${hijriYear} H`;
			
			return {
				gregorian: gregorianDate,
				hijri: hijriDate
			};
		}
	}
	
	// Function to select a period
	function selectPeriod(id) {
		selectedPeriod = id;
	}
	
	// Function to get the selected period data
	function getSelectedPeriod() {
		return historyPeriods.find(period => period.id === selectedPeriod);
	}
</script>

<div class="bg-white rounded-2xl shadow-lg p-6 border-islamic">
	<h2 class="text-2xl font-bold text-emerald-800 mb-2 text-center">📜 Sejarah Islam</h2>
	<p class="text-emerald-600 text-center mb-6">تاريخ الإسلام</p>
	
	<!-- Today's Date Section -->
	<div class="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-4 mb-6 text-white">
		<h3 class="font-bold text-lg mb-1">📅 Hari Ini</h3>
		<p class="text-sm">{getTodayInfo().gregorian}</p>
		<p class="text-sm">{getTodayInfo().hijri}</p>
	</div>
	
	<!-- Timeline Navigation -->
	<div class="flex flex-wrap justify-center gap-2 mb-8">
		{#each historyPeriods as period}
			<button 
				onclick={() => selectPeriod(period.id)}
				class={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
					selectedPeriod === period.id 
						? 'bg-emerald-600 text-white' 
						: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
				}`}
			>
				{period.period}
			</button>
		{/each}
	</div>
	
	<!-- Selected Period Content -->
	{#if getSelectedPeriod()}
		{@const period = getSelectedPeriod()}
		<div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
			<h3 class="text-xl font-bold text-emerald-800 mb-2">{period.title}</h3>
			<p class="text-emerald-600 font-semibold mb-4">{period.period}</p>
			<p class="text-gray-700 mb-6 leading-relaxed">{period.description}</p>
			
			<h4 class="text-lg font-bold text-emerald-700 mb-3">Peristiwa Penting:</h4>
			<ul class="space-y-2">
				{#each period.events as event}
					<li class="flex items-start">
						<span class="text-emerald-500 mr-2">•</span>
						<span class="text-gray-700">{event}</span>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
	
	<!-- Islamic History Quotes -->
	<div class="mt-8 pt-6 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-4">💭 Kutipan Penting</h3>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			<div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
				<p class="text-yellow-800 italic">"Sesungguhnya dalam (kehidupan) Rasulullah itu terdapat teladan yang baik bagimu (yaitu) bagi orang yang mengharap (rahmat) Allah dan (kedatangan) hari Kiamat dan banyak mengingat Allah."</p>
				<p class="text-yellow-700 text-sm mt-2 text-right">— QS. Al-Ahzab: 21</p>
			</div>
			<div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
				<p class="text-blue-800 italic">"Dan Kami tidak mengutus engkau (Muhammad) melainkan sebagai rahmat bagi seluruh alam."</p>
				<p class="text-blue-700 text-sm mt-2 text-right">— QS. Al-Anbiya: 107</p>
			</div>
		</div>
	</div>
	
	<!-- Additional Information -->
	<div class="mt-6 pt-4 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-3">ℹ️ Informasi Tambahan</h3>
		<div class="bg-emerald-50 rounded-lg p-4 text-emerald-700 text-sm">
			<p class="mb-2">Sejarah Islam adalah sejarah yang penuh dengan perjuangan, kebijaksanaan, dan rahmat. Dari sebuah kota kecil di Arabia hingga menyebar ke seluruh penjuru dunia, Islam telah membentuk peradaban yang luar biasa.</p>
			<p>Memahami sejarah Islam membantu kita memahami akar dan nilai-nilai yang menjadi dasar ajaran Islam, serta memberi inspirasi dalam kehidupan sehari-hari sebagai umat Muslim.</p>
		</div>
	</div>
</div>