<script>
	// Qibla direction constants
	const KAABA_LAT = 21.4225; // Latitude of Kaaba in Mecca
	const KAABA_LON = 39.8262; // Longitude of Kaaba in Mecca
	
	// State variables
	let userLat = $state(null);
	let userLon = $state(null);
	let qiblaDirection = $state(0); // In degrees
	let compassDirection = $state(0); // Current device compass direction
	let isLocationAvailable = $state(false);
	let isCompassAvailable = $state(false);
	let errorMessage = $state('');
	let isLoading = $state(false);
	let showManualInput = $state(false);
	let manualLat = $state('');
	let manualLon = $state('');
	
	// Direction labels
	let directions = $state([
		{ deg: 0, label: 'U', full: 'Utara' },
		{ deg: 45, label: 'TL', full: 'Timur Laut' },
		{ deg: 90, label: 'T', full: 'Timur' },
		{ deg: 135, label: 'Tg', full: 'Tenggara' },
		{ deg: 180, label: 'S', full: 'Selatan' },
		{ deg: 225, label: 'BD', full: 'Barat Daya' },
		{ deg: 270, label: 'B', full: 'Barat' },
		{ deg: 315, label: 'BL', full: 'Barat Laut' }
	]);
	
	// Get user's location
	function getLocation() {
		isLoading = true;
		errorMessage = '';
		
		if (!navigator.geolocation) {
			errorMessage = 'Geolocation tidak didukung oleh browser Anda.';
			isLoading = false;
			return;
		}
		
		navigator.geolocation.getCurrentPosition(
			(position) => {
				userLat = position.coords.latitude;
				userLon = position.coords.longitude;
				isLocationAvailable = true;
				calculateQiblaDirection();
				isLoading = false;
			},
			(error) => {
				errorMessage = getGeolocationErrorMessage(error);
				isLoading = false;
				showManualInput = true;
			},
			{
				enableHighAccuracy: true,
				timeout: 10000,
				maximumAge: 300000 // 5 minutes
			}
		);
	}
	
	// Calculate Qibla direction using spherical trigonometry
	function calculateQiblaDirection() {
		if (userLat === null || userLon === null) return;
		
		// Convert degrees to radians
		const latRad = toRadians(userLat);
		const lonRad = toRadians(userLon);
		const kaabaLatRad = toRadians(KAABA_LAT);
		const kaabaLonRad = toRadians(KAABA_LON);
		
		// Calculate Qibla direction using the formula:
		// q = atan2(sin(Δλ) * cos(φ2), cos(φ1) * sin(φ2) - sin(φ1) * cos(φ2) * cos(Δλ))
		// where φ1, λ1 is user's location and φ2, λ2 is Kaaba's location
		const deltaLon = kaabaLonRad - lonRad;
		
		const y = Math.sin(deltaLon) * Math.cos(kaabaLatRad);
		const x = Math.cos(latRad) * Math.sin(kaabaLatRad) - 
				  Math.sin(latRad) * Math.cos(kaabaLatRad) * Math.cos(deltaLon);
		
		const qiblaRad = Math.atan2(y, x);
		qiblaDirection = (toDegrees(qiblaRad) + 360) % 360;
	}
	
	// Convert degrees to radians
	function toRadians(degrees) {
		return degrees * (Math.PI / 180);
	}
	
	// Convert radians to degrees
	function toDegrees(radians) {
		return radians * (180 / Math.PI);
	}
	
	// Get error message for geolocation errors
	function getGeolocationErrorMessage(error) {
		switch (error.code) {
			case error.PERMISSION_DENIED:
				return 'Izin lokasi ditolak. Silakan aktifkan izin lokasi di pengaturan browser Anda.';
			case error.POSITION_UNAVAILABLE:
				return 'Informasi lokasi tidak tersedia.';
			case error.TIMEOUT:
				return 'Permintaan lokasi melebihi batas waktu.';
			default:
				return 'Terjadi kesalahan saat mendapatkan lokasi.';
		}
	}
	
	// Handle manual location input
	function setManualLocation() {
		const lat = parseFloat(manualLat);
		const lon = parseFloat(manualLon);
		
		if (isNaN(lat) || isNaN(lon)) {
			errorMessage = 'Silakan masukkan koordinat yang valid.';
			return;
		}
		
		if (lat < -90 || lat > 90) {
			errorMessage = 'Latitude harus antara -90 dan 90.';
			return;
		}
		
		if (lon < -180 || lon > 180) {
			errorMessage = 'Longitude harus antara -180 dan 180.';
			return;
		}
		
		userLat = lat;
		userLon = lon;
		isLocationAvailable = true;
		showManualInput = false;
		errorMessage = '';
		calculateQiblaDirection();
	}
	
	// Reset location data
	function resetLocation() {
		userLat = null;
		userLon = null;
		qiblaDirection = 0;
		isLocationAvailable = false;
		errorMessage = '';
		showManualInput = false;
		manualLat = '';
		manualLon = '';
	}
	
	// Format direction in readable form
	function formatDirection(degrees) {
		if (degrees >= 337.5 || degrees < 22.5) return 'Utara';
		if (degrees >= 22.5 && degrees < 67.5) return 'Timur Laut';
		if (degrees >= 67.5 && degrees < 112.5) return 'Timur';
		if (degrees >= 112.5 && degrees < 157.5) return 'Tenggara';
		if (degrees >= 157.5 && degrees < 202.5) return 'Selatan';
		if (degrees >= 202.5 && degrees < 247.5) return 'Barat Daya';
		if (degrees >= 247.5 && degrees < 292.5) return 'Barat';
		if (degrees >= 292.5 && degrees < 337.5) return 'Barat Laut';
		return 'Utara';
	}
	
	// Get formatted coordinates
	function formatCoordinates(lat, lon) {
		if (lat === null || lon === null) return '';
		return `${lat.toFixed(4)}°, ${lon.toFixed(4)}°`;
	}
	
	// Initialize on component mount
	import { onMount } from 'svelte';
	onMount(() => {
		// Try to get location automatically
		getLocation();
	});
</script>

<div class="bg-white rounded-2xl shadow-lg p-6 border-islamic">
	<h2 class="text-2xl font-bold text-emerald-800 mb-2 text-center">🧭 Kompas Kiblat</h2>
	<p class="text-emerald-600 text-center mb-6">找准朝拜方向</p>
	
	{#if isLoading}
		<div class="flex flex-col items-center justify-center py-12">
			<div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mb-4"></div>
			<p class="text-emerald-700">Mendapatkan lokasi Anda...</p>
		</div>
	{:else if errorMessage}
		<div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
			<p class="text-red-700 font-semibold mb-2">❌ Error</p>
			<p class="text-red-600 mb-4">{errorMessage}</p>
			
			{#if !showManualInput}
				<button 
					onclick={() => showManualInput = true}
					class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors mr-2"
				>
					Masukkan Manual
				</button>
				<button 
					onclick={getLocation}
					class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
				>
					Coba Lagi
				</button>
			{/if}
		</div>
	{/if}
	
	{#if showManualInput}
		<div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
			<h3 class="font-semibold text-yellow-800 mb-3">📍 Masukkan Lokasi Manual</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
				<div>
					<label class="block text-sm font-medium text-yellow-700 mb-1">Latitude</label>
					<input 
						type="number" 
						step="any"
						bind:value={manualLat}
						placeholder="Contoh: -6.2088"
						class="w-full px-3 py-2 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
					/>
				</div>
				<div>
					<label class="block text-sm font-medium text-yellow-700 mb-1">Longitude</label>
					<input 
						type="number" 
						step="any"
						bind:value={manualLon}
						placeholder="Contoh: 106.8456"
						class="w-full px-3 py-2 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
					/>
				</div>
			</div>
			<div class="flex flex-wrap gap-2">
				<button 
					onclick={setManualLocation}
					class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors"
				>
					Tetapkan Lokasi
				</button>
				<button 
					onclick={() => showManualInput = false}
					class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
				>
					Batal
				</button>
			</div>
		</div>
	{/if}
	
	{#if isLocationAvailable}
		<div class="text-center mb-6">
			<div class="inline-block bg-emerald-50 rounded-full px-4 py-2 mb-4">
				<p class="text-emerald-700 font-semibold">
					Lokasi Anda: {formatCoordinates(userLat, userLon)}
				</p>
			</div>
			
			<!-- Qibla Direction Display -->
			<div class="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white mb-6">
				<div class="text-5xl font-bold mb-2">{Math.round(qiblaDirection)}°</div>
				<div class="text-xl font-semibold mb-1">Arah Kiblat</div>
				<div class="text-lg">{formatDirection(qiblaDirection)}</div>
			</div>
			
			<!-- Compass Visualization -->
			<div class="relative mx-auto w-64 h-64 mb-8">
				<!-- Outer circle -->
				<div class="absolute inset-0 rounded-full border-4 border-emerald-200"></div>
				
				<!-- Direction labels -->
				{#each directions as dir}
					<div 
						class="absolute text-emerald-700 font-bold text-sm"
						style="transform: translate(-50%, -50%) rotate({dir.deg}deg); left: 50%; top: 10px;"
					>
						<div style="transform: rotate({-dir.deg}deg);">{dir.label}</div>
					</div>
				{/each}
				
				<!-- Qibla arrow -->
				<div 
					class="absolute top-1/2 left-1/2 w-1 h-1/2 origin-top"
					style="transform: translate(-50%, -100%) rotate({qiblaDirection}deg);"
				>
					<div class="w-0 h-0 border-l-8 border-r-8 border-b-12 border-l-transparent border-r-transparent border-b-red-600 mx-auto"></div>
				</div>
				
				<!-- Center point -->
				<div class="absolute top-1/2 left-1/2 w-4 h-4 bg-emerald-600 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
			</div>
			
			<!-- Instructions -->
			<div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
				<h3 class="font-semibold text-blue-800 mb-2">📱 Cara Menggunakan:</h3>
				<ol class="text-blue-700 text-sm list-decimal list-inside space-y-1">
					<li>Hadapkan perangkat Anda ke arah yang ditunjukkan oleh panah merah</li>
					<li>Pastikan perangkat Anda tidak dalam mode landscape</li>
					<li>Untuk hasil yang lebih akurat, gunakan di luar ruangan</li>
				</ol>
			</div>
			
			<!-- Action buttons -->
			<div class="flex flex-wrap justify-center gap-3">
				<button 
					onclick={getLocation}
					class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
				>
					<span class="mr-2">🔄</span> Perbarui Lokasi
				</button>
				<button 
					onclick={resetLocation}
					class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
				>
					<span class="mr-2">🗑️</span> Reset
				</button>
			</div>
		</div>
	{:else if !isLoading && !errorMessage}
		<div class="text-center py-8">
			<div class="text-6xl mb-4">🕌</div>
			<p class="text-emerald-700 mb-6">Klik tombol di bawah untuk mendapatkan arah kiblat berdasarkan lokasi Anda.</p>
			<button 
				onclick={getLocation}
				class="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full text-lg font-semibold transition-colors flex items-center mx-auto"
			>
				<span class="mr-2">📍</span> Dapatkan Arah Kiblat
			</button>
		</div>
	{/if}
	
	<!-- Information section -->
	<div class="mt-8 pt-6 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-3">ℹ️ Informasi Kiblat</h3>
		<div class="bg-emerald-50 rounded-lg p-4 text-emerald-700 text-sm">
			<p class="mb-2">Arah kiblat menunjuk ke Ka'bah di Masjidil Haram, Mekkah, Arab Saudi.</p>
			<p>Koordinat Ka'bah: {KAABA_LAT}° LU, {KAABA_LON}° BT</p>
		</div>
	</div>
</div>