<script>
	import '../app.css';
	
	let { children } = $props();
	let currentTime = $state(new Date());
	
	// Update time every second
	setInterval(() => {
		currentTime = new Date();
	}, 1000);
	
	// Get Islamic greeting based on time
	function getIslamicGreeting() {
		const hour = currentTime.getHours();
		if (hour < 12) return 'Assalamu Alaikum - Selamat Pagi';
		if (hour < 17) return 'Assalamu Alaikum - Selamat Siang';
		return 'Assalamu Alaikum - Selamat Malam';
	}
</script>

<svelte:head>
	<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕌</text></svg>" />
</svelte:head>

<div class="min-h-screen islamic-pattern">
	<!-- Top Navigation -->
	<nav class="bg-white/80 backdrop-blur-md border-b border-emerald-200 sticky top-0 z-50">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center h-16">
				<!-- Logo -->
				<div class="flex items-center space-x-3">
					<div class="text-2xl">🕌</div>
					<div>
						<h1 class="text-xl font-bold text-emerald-800">Dashboard Islami</h1>
						<p class="text-xs text-emerald-600 font-amiri">لا إله إلا الله محمد رسول الله</p>
					</div>
				</div>
				
				<!-- Time and Greeting -->
				<div class="hidden md:block text-right">
					<p class="text-sm text-emerald-700">{getIslamicGreeting()}</p>
					<p class="text-lg font-bold text-emerald-800">
						{currentTime.toLocaleTimeString('id-ID', { hour12: false, timeZone: 'Asia/Jakarta' })} WIB
					</p>
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
		{@render children?.()}
	</main>

	<!-- Footer -->
	<footer class="bg-emerald-800 text-white mt-16">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<div class="text-center">
				<p class="font-amiri text-lg mb-2">بسم الله الرحمن الرحيم</p>
				<p class="text-emerald-200">Dibuat dengan ❤️ untuk Umat Islam</p>
				<p class="text-emerald-300 text-sm mt-2">"Dan ingatlah Allah sebanyak-banyaknya agar kamu beruntung" - QS. Al-Anfal: 45</p>
				
				<!-- Creator Information -->
				<div class="mt-4 pt-4 border-t border-emerald-700">
					<p class="text-emerald-200 text-sm">👩‍💻 Dikembangkan oleh:</p>
					<p class="text-white font-semibold">Dinda</p>
					<p class="text-emerald-300 text-xs">🏫 MTs Wahid Hasyim Bangil</p>
				</div>
			</div>
		</div>
	</footer>
</div>
