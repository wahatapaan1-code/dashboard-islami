<script>
	import { onMount } from 'svelte';
	
	let currentPrayer = $state('');
	let timeToNext = $state('');
	let currentTime = $state('');
	let hijriDate = $state('');
	
	// Prayer times for Pasuruan Regency, East Java (WIB - UTC+7)
	let prayerTimes = $state({
		Subuh: '04:45',     // Fajr
		Dzuhur: '11:50',    // Dhuhr  
		Ashar: '15:10',     // Asr
		Maghrib: '17:45',   // Maghrib
		Isya: '19:00'       // Isha
	});
	
	// Get current time in WIB (UTC+7)
	function getCurrentWIBTime() {
		const now = new Date();
		// Create a new date object with Jakarta timezone
		return new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
	}
	
	function updateCurrentTime() {
		const wibTime = getCurrentWIBTime();
		currentTime = wibTime.toLocaleTimeString('id-ID', {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});
	}
	
	function getHijriDate() {
		const today = getCurrentWIBTime();
		// Simple Hijri date calculation (approximate)
		const hijriYear = Math.floor((today.getFullYear() - 622) * 1.030684) + 1;
		const months = [
			'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir', 
			'Jumadil Awal', 'Jumadil Akhir', 'Rajab', 'Syaban', 
			'Ramadhan', 'Syawal', 'Dzulqaidah', 'Dzulhijjah'
		];
		// Use getUTCMonth and getUTCDate to ensure consistent calculation based on WIB
		const month = months[today.getUTCMonth()];
		const day = today.getUTCDate();
		hijriDate = `${day} ${month} ${hijriYear} H`;
	}
	
	function updatePrayerStatus() {
		const wibTime = getCurrentWIBTime();
		// Use UTC methods to ensure consistent calculation based on WIB
		const currentTimeMinutes = wibTime.getUTCHours() * 60 + wibTime.getUTCMinutes();
		
		const prayers = Object.entries(prayerTimes).map(([name, time]) => {
			const [hours, minutes] = time.split(':').map(Number);
			return { name, time: hours * 60 + minutes, display: time };
		});
		
		// Find current and next prayer
		let current = 'Isya'; // Default to last prayer
		let nextPrayerName = 'Subuh';
		let nextTime = prayers[0].time + 24 * 60; // Subuh next day
		
		for (let i = 0; i < prayers.length; i++) {
			if (currentTimeMinutes < prayers[i].time) {
				current = i === 0 ? 'Isya' : prayers[i - 1].name;
				nextPrayerName = prayers[i].name;
				nextTime = prayers[i].time;
				break;
			} else if (i === prayers.length - 1) {
				current = prayers[i].name;
				nextPrayerName = prayers[0].name;
				nextTime = prayers[0].time + 24 * 60;
			}
		}
		
		currentPrayer = current;
		
		// Calculate time remaining
		const remaining = nextTime - currentTimeMinutes;
		const hours = Math.floor(remaining / 60);
		const minutes = remaining % 60;
		
		if (remaining > 0) {
			timeToNext = `${hours} jam ${minutes} menit`;
		} else {
			timeToNext = 'Sekarang';
		}
	}

	onMount(() => {
		updateCurrentTime();
		updatePrayerStatus();
		getHijriDate();
		
		// Update every second for current time
		const timeInterval = setInterval(updateCurrentTime, 1000);
		// Update prayer status every minute
		const prayerInterval = setInterval(updatePrayerStatus, 60000);
		
		return () => {
			clearInterval(timeInterval);
			clearInterval(prayerInterval);
		};
	});
</script>

<div class="space-y-4">
	<!-- Location and Time Info -->
	<div class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-xl text-center">
		<p class="text-sm opacity-90">📍 Kabupaten Pasuruan, Jawa Timur</p>
		<p class="text-lg font-bold">Waktu Indonesia Barat (WIB)</p>
		<p class="text-xl font-mono">{currentTime}</p>
		<p class="text-sm opacity-90">{hijriDate}</p>
	</div>
	
	<!-- Current Prayer Status -->
	<div class="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-4 rounded-xl text-center">
		<p class="text-lg font-bold">Waktu Sholat Saat Ini</p>
		<p class="text-2xl font-amiri">{currentPrayer}</p>
		<p class="text-sm opacity-90">Sholat berikutnya: {timeToNext}</p>
	</div>
	
	<!-- Prayer Times List -->
	<div class="space-y-2">
		{#each Object.entries(prayerTimes) as [prayer, time]}
			<div class="flex justify-between items-center p-3 rounded-lg {currentPrayer === prayer ? 'bg-emerald-100 border-l-4 border-emerald-500' : 'bg-gray-50'}">
				<span class="font-semibold text-emerald-800">{prayer}</span>
				<span class="text-emerald-600 font-mono text-lg">{time} WIB</span>
			</div>
		{/each}
	</div>
	
	<!-- Prayer Reminder -->
	<div class="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
		<p class="text-yellow-800 text-sm font-amiri mb-1">
			"Dan laksanakanlah sholat pada kedua tepi siang dan pada bagian permulaan malam" - QS. Hud: 114
		</p>
		<p class="text-yellow-700 text-xs">
			"And establish prayer at the two ends of the day and at the approach of the night"
		</p>
	</div>
</div>