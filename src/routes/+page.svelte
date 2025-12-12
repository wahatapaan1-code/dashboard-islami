<script>
	import IslamicCard from '$lib/components/IslamicCard.svelte';
	import IslamicButton from '$lib/components/IslamicButton.svelte';
	import PrayerTimes from '$lib/components/PrayerTimes.svelte';
	import QuranVerse from '$lib/components/QuranVerse.svelte';
	import DhikrCounter from '$lib/components/DhikrCounter.svelte';
	import QuranReader from '$lib/components/QuranReader.svelte';
	import IslamicPrayers from '$lib/components/IslamicPrayers.svelte';
	import SalatPrayers from '$lib/components/SalatPrayers.svelte';
	import TajweedRules from '$lib/components/TajweedRules.svelte';
	import IslamicCalendar from '$lib/components/IslamicCalendar.svelte';
	import QiblaCompass from '$lib/components/QiblaCompass.svelte';
	import IslamicHistory from '$lib/components/IslamicHistory.svelte';
	import IndonesianUlama from '$lib/components/IndonesianUlama.svelte';
	import DhikrPrayers from '$lib/components/DhikrPrayers.svelte';
	import HistoricalMosques from '$lib/components/HistoricalMosques.svelte';
	import PondokBooks from '$lib/components/PondokBooks.svelte';
	import { onMount } from 'svelte';
	
	let hijriDate = $state('');
	let islamicQuotes = $state([
		"Sebaik-baik manusia adalah yang bermanfaat bagi orang lain. - Nabi Muhammad ﷺ",
		"Tuntutlah ilmu dari buaian hingga liang lahat. - Nabi Muhammad ﷺ",
		"Seorang mukmin bukanlah yang kenyang sendiri sementara tetangganya kelaparan. - Nabi Muhammad ﷺ",
		"Dunia ini hijau dan indah, Allah telah menjadikan kalian sebagai khalifah di dalamnya. - Nabi Muhammad ﷺ"
	]);
	let currentQuote = $state('');
	let showCalendar = $state(false);
	let showQibla = $state(false);
	
	function getHijriDate() {
		// Simple Hijri date calculation (approximate)
		const today = new Date();
		const hijriYear = Math.floor((today.getFullYear() - 622) * 1.030684) + 1;
		const months = ['Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir', 'Jumadil Awal', 'Jumadil Akhir', 'Rajab', 'Syaban', 'Ramadhan', 'Syawal', 'Dzulqaidah', 'Dzulhijjah'];
		const month = months[today.getMonth()];
		const day = today.getDate();
		hijriDate = `${day} ${month} ${hijriYear} H`;
	}
	
	function getRandomQuote() {
		const randomIndex = Math.floor(Math.random() * islamicQuotes.length);
		currentQuote = islamicQuotes[randomIndex];
	}
	
	function openQiblaCompass() {
		showQibla = !showQibla;
	}
	
	function openIslamicCalendar() {
		showCalendar = !showCalendar;
	}
	
	function closeCalendar() {
		showCalendar = false;
	}
	
	function closeQibla() {
		showQibla = false;
	}
	
	onMount(() => {
		getHijriDate();
		getRandomQuote();
	});
</script>

<svelte:head>
	<title>Dashboard Islami - Pendamping Spiritual Anda</title>
</svelte:head>

<!-- Welcome Section -->
<div class="text-center mb-12">
	<h1 class="text-4xl md:text-6xl font-bold text-emerald-800 mb-4">
		Marhaban! أهلاً وسهلاً
	</h1>
	<p class="text-xl text-emerald-600 font-amiri mb-6">
		بسم الله نبدأ يومنا - Dengan nama Allah kita memulai hari
	</p>
	<div class="flex flex-wrap justify-center gap-4">
		<IslamicButton text="🕋 Arah Kiblat" onclick={openQiblaCompass} icon="🧭" />
		<IslamicButton text="📅 Kalender Islam" onclick={openIslamicCalendar} type="secondary" icon="📆" />
		<IslamicButton text="📚 Kitab Pondok" onclick={() => document.querySelector('[title="Kitab-Kitab Pondok"]')?.scrollIntoView({behavior: 'smooth'})} type="gold" icon="📚" />
	</div>
</div>

<!-- Calendar Modal -->
{#if showCalendar}
	<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
		<div class="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
			<div class="p-6">
				<div class="flex justify-between items-center mb-4">
					<h2 class="text-2xl font-bold text-emerald-800">📅 Kalender Islam</h2>
					<button 
						onclick={closeCalendar}
						class="text-gray-500 hover:text-gray-700 text-2xl"
					>
						&times;
					</button>
				</div>
				<IslamicCalendar />
			</div>
		</div>
	</div>
{/if}

<!-- Qibla Compass Modal -->
{#if showQibla}
	<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
		<div class="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
			<div class="p-6">
				<div class="flex justify-between items-center mb-4">
					<h2 class="text-2xl font-bold text-emerald-800">🧭 Kompas Kiblat</h2>
					<button 
						onclick={closeQibla}
						class="text-gray-500 hover:text-gray-700 text-2xl"
					>
						&times;
					</button>
				</div>
				<QiblaCompass />
			</div>
		</div>
	</div>
{/if}

<!-- Main Dashboard Grid -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
	<!-- Prayer Times Card -->
	<div class="lg:col-span-1">
		<IslamicCard title="Jadwal Sholat" subtitle="وقت الصلاة" icon="🕌">
			<PrayerTimes />
		</IslamicCard>
	</div>
	
	<!-- Quran Verse Card -->
	<div class="lg:col-span-2">
		<IslamicCard title="Ayat Al-Quran Harian" subtitle="آية اليوم" icon="📖" gradient="from-blue-500 to-indigo-600">
			<QuranVerse />
		</IslamicCard>
	</div>
</div>

<!-- Second Row -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
	<!-- Dhikr Counter -->
	<IslamicCard title="Penghitung Dzikir" subtitle="عداد التسبيح" icon="📿" gradient="from-purple-500 to-pink-600">
		<DhikrCounter />
	</IslamicCard>
	
	<!-- Islamic Information -->
	<IslamicCard title="Informasi Islam" subtitle="معلومات إسلامية" icon="🌙" gradient="from-yellow-500 to-orange-600">
		<div class="space-y-4">
			<!-- Hijri Date -->
			<div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
				<h4 class="font-semibold text-yellow-800 mb-2">📅 Tanggal Hijriah Hari Ini</h4>
				<p class="text-yellow-700 font-amiri text-lg">{hijriDate}</p>
			</div>
			
			<!-- Islamic Quote -->
			<div class="bg-green-50 p-4 rounded-lg border border-green-200">
				<h4 class="font-semibold text-green-800 mb-2">💭 Hikmah Islam</h4>
				<p class="text-green-700 italic text-sm leading-relaxed">{currentQuote}</p>
				<button 
					onclick={getRandomQuote}
					class="mt-2 text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors"
				>
					🔄 Hikmah Baru
				</button>
			</div>
		</div>
	</IslamicCard>
</div>

<!-- Salat Prayers Section -->
<div class="mb-12">
	<IslamicCard title="Doa-Doa Sholat & Niat" subtitle="أدعية الصلاة" icon="🕌" gradient="from-indigo-500 to-blue-600">
		<SalatPrayers />
	</IslamicCard>
</div>

<!-- Islamic Prayers Section -->
<div class="mb-12">
	<IslamicCard title="Doa-Doa Islam" subtitle="الأدعية الإسلامية" icon="🤲" gradient="from-purple-500 to-pink-600">
		<IslamicPrayers />
	</IslamicCard>
</div>

<!-- Tajweed Rules Section -->
<div class="mb-12">
	<IslamicCard title="Hukum-Hukum Tajwid" subtitle="أحكام التجويد" icon="📖" gradient="from-emerald-500 to-teal-600">
		<TajweedRules />
	</IslamicCard>
</div>

<!-- Quran Reader Section -->
<div class="mb-12">
	<IslamicCard title="Bacaan Al-Quran" subtitle="قراءة القرآن" icon="📖" gradient="from-indigo-500 to-purple-600">
		<QuranReader />
	</IslamicCard>
</div>

<!-- Islamic History Section -->
<div class="mb-12">
	<IslamicCard title="Sejarah Islam" subtitle="تاريخ الإسلام" icon="📜" gradient="from-amber-500 to-orange-600">
		<IslamicHistory />
	</IslamicCard>
</div>

<!-- Indonesian Ulama Section -->
<div class="mb-12">
	<IslamicCard title="Ulama Besar Indonesia" subtitle="علماء إندونيسيا العظام" icon="👳‍♂️" gradient="from-purple-500 to-indigo-600">
		<IndonesianUlama />
	</IslamicCard>
</div>

<!-- Dhikr Prayers Section -->
<div class="mb-12">
	<IslamicCard title="Dzikir & Doa" subtitle="الأذكار والأدعية" icon="📿" gradient="from-pink-500 to-rose-600">
		<DhikrPrayers />
	</IslamicCard>
</div>

<!-- Historical Mosques Section -->
<div class="mb-12">
	<IslamicCard title="Masjid Bersejarah" subtitle="المساجد التاريخية" icon="🕌" gradient="from-amber-500 to-orange-600">
		<HistoricalMosques />
	</IslamicCard>
</div>

<!-- Pondok Books Section -->
<div class="mb-12">
	<IslamicCard title="Kitab-Kitab Pondok" subtitle="كتب المدرسة الإسلامية" icon="📚" gradient="from-blue-500 to-indigo-600">
		<PondokBooks />
	</IslamicCard>
</div>

<!-- Quick Actions Section -->
<div class="bg-white rounded-2xl shadow-lg p-8 border-islamic">
	<h2 class="text-2xl font-bold text-emerald-800 mb-6 text-center">Aksi Cepat Islam</h2>
	<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
		<button onclick={() => document.querySelector('[title="Doa-Doa Islam"]')?.scrollIntoView({behavior: 'smooth'})} class="bg-emerald-100 hover:bg-emerald-200 p-4 rounded-xl text-center transition-colors group">
			<div class="text-3xl mb-2 group-hover:scale-110 transition-transform">🤲</div>
			<p class="text-emerald-700 font-semibold text-sm">Berdoa</p>
		</button>
		
		<button onclick={() => document.querySelector('[title="Bacaan Al-Quran"]')?.scrollIntoView({behavior: 'smooth'})} class="bg-blue-100 hover:bg-blue-200 p-4 rounded-xl text-center transition-colors group">
			<div class="text-3xl mb-2 group-hover:scale-110 transition-transform">📚</div>
			<p class="text-blue-700 font-semibold text-sm">Baca Al-Quran</p>
		</button>
		
		<button class="bg-purple-100 hover:bg-purple-200 p-4 rounded-xl text-center transition-colors group">
			<div class="text-3xl mb-2 group-hover:scale-110 transition-transform">🎧</div>
			<p class="text-purple-700 font-semibold text-sm">Dengar Al-Quran</p>
		</button>
		
		<button class="bg-yellow-100 hover:bg-yellow-200 p-4 rounded-xl text-center transition-colors group">
			<div class="text-3xl mb-2 group-hover:scale-110 transition-transform">🕌</div>
			<p class="text-yellow-700 font-semibold text-sm">Cari Masjid</p>
		</button>
		
		<button onclick={() => document.querySelector('[title="Kitab-Kitab Pondok"]')?.scrollIntoView({behavior: 'smooth'})} class="bg-blue-100 hover:bg-blue-200 p-4 rounded-xl text-center transition-colors group">
			<div class="text-3xl mb-2 group-hover:scale-110 transition-transform">📚</div>
			<p class="text-blue-700 font-semibold text-sm">Kitab Pondok</p>
		</button>
	</div>
</div>

<!-- Daily Reminder -->
<div class="mt-12 text-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-2xl">
	<h3 class="text-2xl font-bold mb-4 font-amiri">Pengingat Harian</h3>
	<p class="text-lg mb-2">"Dan Dialah yang menciptakan langit dan bumi dengan benar. Dan pada hari Dia berfirman: 'Jadilah!', maka jadilah, firman-Nya itulah yang benar."</p>
	<p class="text-emerald-200">— QS. Al-An'am: 73</p>
	<div class="mt-4">
		<p class="text-emerald-100 text-sm">Ingatlah untuk bersyukur atas nikmat Allah yang tak terhitung hari ini. 🤲</p>
	</div>
</div>