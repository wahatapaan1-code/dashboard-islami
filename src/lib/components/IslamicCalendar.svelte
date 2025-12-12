<script>
	import { onMount } from 'svelte';
	import HijriDate from 'hijri-date';

	// State variables
	let currentDate = $state(new Date());
	let currentHijriDate = $state(null);
	let currentMonth = $state(new Date().getMonth());
	let currentYear = $state(new Date().getFullYear());
	let currentHijriMonth = $state(0);
	let currentHijriYear = $state(0);
	let selectedDate = $state(null);
	let islamicMonths = $state([
		'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir',
		'Jumadil Awal', 'Jumadil Akhir', 'Rajab', 'Syaban',
		'Ramadhan', 'Syawal', 'Dzulqaidah', 'Dzulhijjah'
	]);
	let islamicMonthDays = $state([30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29]);
	let gregorianMonths = $state([
		'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
		'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
	]);
	let daysOfWeek = $state(['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']);
	let islamicEvents = $state({});
	let isLoading = $state(false);

	// Initialize the calendar
	onMount(() => {
		updateCurrentHijriDate();
		loadIslamicEvents();
	});

	// Update current Hijri date
	function updateCurrentHijriDate() {
		try {
			const hijri = new HijriDate(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
			currentHijriDate = hijri;
			currentHijriMonth = hijri.getMonth();
			currentHijriYear = hijri.getFullYear();
		} catch (error) {
			console.error('Error calculating Hijri date:', error);
			// Fallback to approximate calculation
			calculateApproximateHijri();
		}
	}

	// Fallback Hijri calculation
	function calculateApproximateHijri() {
		const gregorianYear = currentDate.getFullYear();
		const hijriYear = Math.floor((gregorianYear - 622) * 1.030684) + 1;
		const hijriMonth = currentDate.getMonth();
		const hijriDay = currentDate.getDate();
		currentHijriYear = hijriYear;
		currentHijriMonth = hijriMonth;
	}

	// Load Islamic events and holidays
	function loadIslamicEvents() {
		islamicEvents = {
			'1-1': 'Tahun Baru Hijriyah',
			'1-9': 'Puasa Ashura',
			'1-10': 'Puasa Ashura',
			'7-27': 'Lailatul Mi\'raj',
			'8-15': 'Puasa Syaban',
			'9-1': 'Awal Ramadhan',
			'9-27': 'Lailatul Qadar',
			'10-1': 'Idul Fitri',
			'10-2': 'Idul Fitri',
			'12-10': 'Idul Adha',
			'12-11': 'Idul Adha',
			'12-12': 'Idul Adha',
			'12-13': 'Idul Adha'
		};
	}

	// Get days in Gregorian month
	function getDaysInMonth(year, month) {
		return new Date(year, month + 1, 0).getDate();
	}

	// Get first day of Gregorian month
	function getFirstDayOfMonth(year, month) {
		return new Date(year, month, 1).getDay();
	}

	// Convert Gregorian to Hijri
	function gregorianToHijri(date) {
		try {
			const hijri = new HijriDate(date.getFullYear(), date.getMonth(), date.getDate());
			return {
				day: hijri.getDate(),
				month: hijri.getMonth(),
				year: hijri.getFullYear()
			};
		} catch (error) {
			// Fallback to approximate conversion
			const gregorianYear = date.getFullYear();
			const hijriYear = Math.floor((gregorianYear - 622) * 1.030684) + 1;
			return {
				day: date.getDate(),
				month: date.getMonth(),
				year: hijriYear
			};
		}
	}

	// Check if a date is today
	function isToday(date) {
		const today = new Date();
		return date.getDate() === today.getDate() &&
			   date.getMonth() === today.getMonth() &&
			   date.getFullYear() === today.getFullYear();
	}

	// Check if a date is selected
	function isSelected(date) {
		if (!selectedDate) return false;
		return date.getDate() === selectedDate.getDate() &&
			   date.getMonth() === selectedDate.getMonth() &&
			   date.getFullYear() === selectedDate.getFullYear();
	}

	// Check if a date is a special Islamic event
	function isIslamicEvent(gregorianDate) {
		const hijriDate = gregorianToHijri(gregorianDate);
		const key = `${hijriDate.month + 1}-${hijriDate.day}`;
		return islamicEvents[key] || null;
	}

	// Navigate to previous month
	function prevMonth() {
		if (currentMonth === 0) {
			currentMonth = 11;
			currentYear--;
		} else {
			currentMonth--;
		}
	}

	// Navigate to next month
	function nextMonth() {
		if (currentMonth === 11) {
			currentMonth = 0;
			currentYear++;
		} else {
			currentMonth++;
		}
	}

	// Navigate to previous Hijri month
	function prevHijriMonth() {
		if (currentHijriMonth === 0) {
			currentHijriMonth = 11;
			currentHijriYear--;
		} else {
			currentHijriMonth--;
		}
	}

	// Navigate to next Hijri month
	function nextHijriMonth() {
		if (currentHijriMonth === 11) {
			currentHijriMonth = 0;
			currentHijriYear++;
		} else {
			currentHijriMonth++;
		}
	}

	// Select a date
	function selectDate(date) {
		selectedDate = date;
	}

	// Go to today
	function goToToday() {
		currentDate = new Date();
		currentMonth = currentDate.getMonth();
		currentYear = currentDate.getFullYear();
		updateCurrentHijriDate();
		selectedDate = null;
	}

	// Format Hijri date
	function formatHijriDate(date) {
		const hijri = gregorianToHijri(date);
		return `${hijri.day} ${islamicMonths[hijri.month]} ${hijri.year} H`;
	}
</script>

<div class="bg-white rounded-2xl shadow-lg p-6 border-islamic">
	<div class="mb-6">
		<h2 class="text-2xl font-bold text-emerald-800 mb-2 text-center">📅 Kalender Islam</h2>
		<p class="text-emerald-600 text-center mb-4">التقويم الهجري</p>
		
		<!-- Calendar Navigation -->
		<div class="flex justify-between items-center mb-4">
			<button 
				onclick={prevMonth}
				class="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 p-2 rounded-lg transition-colors"
			>
				&lt; Bulan Sebelumnya
			</button>
			
			<div class="text-center">
				<h3 class="text-xl font-bold text-emerald-800">
					{gregorianMonths[currentMonth]} {currentYear}
				</h3>
				{#if currentHijriDate}
					<p class="text-emerald-600 font-amiri">
						{islamicMonths[currentHijriMonth]} {currentHijriYear} H
					</p>
				{/if}
			</div>
			
			<button 
				onclick={nextMonth}
				class="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 p-2 rounded-lg transition-colors"
			>
				Bulan Berikutnya &gt;
			</button>
		</div>
		
		<!-- Today Button -->
		<div class="text-center mb-4">
			<button 
				onclick={goToToday}
				class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors"
			>
				Hari Ini
			</button>
		</div>
	</div>

	<!-- Gregorian Calendar -->
	<div class="mb-8">
		<!-- Days of week header -->
		<div class="grid grid-cols-7 gap-1 mb-2">
			{#each daysOfWeek as day}
				<div class="text-center font-bold text-emerald-700 py-2">
					{day}
				</div>
			{/each}
		</div>
		
		<!-- Calendar days -->
		<div class="grid grid-cols-7 gap-1">
			{#each Array(getFirstDayOfMonth(currentYear, currentMonth)).fill(null) as _, i}
				<div class="h-12"></div>
			{/each}
			
			{#each Array(getDaysInMonth(currentYear, currentMonth)).fill(null) as _, i}
				{@const day = i + 1}
				{@const date = new Date(currentYear, currentMonth, day)}
				{@const hijriDate = gregorianToHijri(date)}
				{@const event = isIslamicEvent(date)}
				{@const today = isToday(date)}
				{@const selected = isSelected(date)}
				
				<div 
					class={`h-12 flex flex-col items-center justify-center rounded-lg cursor-pointer transition-colors relative
						${today ? 'bg-emerald-500 text-white' : ''}
						${selected ? 'ring-2 ring-emerald-300' : ''}
						${event ? 'bg-yellow-100 border border-yellow-300' : 'hover:bg-emerald-50'}
						${today && event ? 'bg-emerald-600' : ''}`}
					onclick={() => selectDate(date)}
				>
					<span class={`text-sm ${today ? 'text-white font-bold' : 'text-gray-700'}`}>
						{day}
					</span>
					<span class={`text-xs ${today ? 'text-emerald-100' : 'text-gray-500'}`}>
						{hijriDate.day}
					</span>
					
					{#if event}
						<div class="absolute bottom-0 w-1 h-1 bg-red-500 rounded-full"></div>
					{/if}
				</div>
			{/each}
		</div>
	</div>

	<!-- Selected Date Info -->
	{#if selectedDate}
		<div class="border-t border-emerald-200 pt-4">
			<h3 class="text-lg font-bold text-emerald-800 mb-2">
				Informasi Tanggal
			</h3>
			<div class="bg-emerald-50 p-4 rounded-lg">
				<p class="font-bold text-emerald-700">
					{selectedDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
				</p>
				<p class="font-amiri text-emerald-600 mt-1">
					{formatHijriDate(selectedDate)}
				</p>
				
				{#if isIslamicEvent(selectedDate)}
					<div class="mt-3 p-2 bg-yellow-100 rounded border border-yellow-300">
						<p class="text-yellow-800 font-semibold">
							🗓️ {isIslamicEvent(selectedDate)}
						</p>
					</div>
				{/if}
			</div>
		</div>
	{:else}
		<div class="border-t border-emerald-200 pt-4">
			<h3 class="text-lg font-bold text-emerald-800 mb-2">
				Tanggal Hari Ini
			</h3>
			<div class="bg-emerald-50 p-4 rounded-lg">
				<p class="font-bold text-emerald-700">
					{currentDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
				</p>
				{#if currentHijriDate}
					<p class="font-amiri text-emerald-600 mt-1">
						{currentHijriDate.getDate()} {islamicMonths[currentHijriDate.getMonth()]} {currentHijriDate.getFullYear()} H
					</p>
				{/if}
			</div>
		</div>
	{/if}

	<!-- Islamic Events Legend -->
	<div class="mt-6 pt-4 border-t border-emerald-200">
		<h3 class="text-lg font-bold text-emerald-800 mb-2">
			Keterangan
		</h3>
		<div class="grid grid-cols-2 gap-2 text-sm">
			<div class="flex items-center">
				<div class="w-4 h-4 bg-emerald-500 rounded mr-2"></div>
				<span>Hari Ini</span>
			</div>
			<div class="flex items-center">
				<div class="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded mr-2"></div>
				<span>Peristiwa Islam</span>
			</div>
			<div class="flex items-center">
				<div class="w-4 h-4 rounded mr-2 relative">
					<div class="absolute inset-0 bg-white rounded"></div>
					<div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full"></div>
				</div>
				<span>Tanggal Penting</span>
			</div>
		</div>
	</div>
</div>