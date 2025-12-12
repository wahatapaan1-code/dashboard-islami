<script>
	import { onMount } from 'svelte';
	
	let currentVerse = $state({
		arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا',
		translation: 'Dan barang siapa bertakwa kepada Allah, niscaya Dia akan menjadikan jalan keluar baginya.',
		reference: 'QS. At-Talaq: 2'
	});
	
	const verses = [
		{
			arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا',
			translation: 'Dan barang siapa bertakwa kepada Allah, niscaya Dia akan menjadikan jalan keluar baginya.',
			reference: 'QS. At-Talaq: 2'
		},
		{
			arabic: 'وَبَشِّرِ الصَّابِرِينَ',
			translation: 'Dan sampaikanlah kabar gembira kepada orang-orang yang sabar.',
			reference: 'QS. Al-Baqarah: 155'
		},
		{
			arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
			translation: 'Sesungguhnya bersama kesulitan ada kemudahan.',
			reference: 'QS. Asy-Syarh: 6'
		},
		{
			arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
			translation: 'Dan Dia bersama kamu di manapun kamu berada.',
			reference: 'QS. Al-Hadid: 4'
		},
		{
			arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
			translation: 'Maka ingatlah kepada-Ku, Aku akan mengingat kamu.',
			reference: 'QS. Al-Baqarah: 152'
		}
	];
	
	function getRandomVerse() {
		const randomIndex = Math.floor(Math.random() * verses.length);
		currentVerse = verses[randomIndex];
	}
	
	onMount(() => {
		getRandomVerse();
	});
</script>

<div class="text-center space-y-4">
	<!-- Arabic Text -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl border-islamic">
		<p class="text-2xl font-amiri text-emerald-800 leading-relaxed mb-4">
			{currentVerse.arabic}
		</p>
		<p class="text-emerald-700 text-lg italic mb-2">
			{currentVerse.translation}
		</p>
		<p class="text-emerald-600 text-sm font-semibold">
			— {currentVerse.reference}
		</p>
	</div>
	
	<!-- Refresh Button -->
	<button 
		onclick={getRandomVerse}
		class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-sm"
	>
		🔄 Ayat Baru
	</button>
</div>