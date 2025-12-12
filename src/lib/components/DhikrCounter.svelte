<script>
	let count = $state(0);
	let selectedDhikr = $state('SubhanAllah');
	
	const dhikrOptions = {
		'SubhanAllah': {
			arabic: 'سُبْحَانَ اللَّهِ',
			translation: 'Glory be to Allah',
			target: 33
		},
		'Alhamdulillah': {
			arabic: 'الْحَمْدُ لِلَّهِ',
			translation: 'Praise be to Allah',
			target: 33
		},
		'Allahu Akbar': {
			arabic: 'اللَّهُ أَكْبَرُ',
			translation: 'Allah is Greatest',
			target: 34
		},
		'La ilaha illa Allah': {
			arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
			translation: 'There is no god but Allah',
			target: 100
		},
		'Astaghfirullah': {
			arabic: 'أَسْتَغْفِرُ اللَّهَ',
			translation: 'I seek forgiveness from Allah',
			target: 100
		}
	};
	
	function increment() {
		count++;
	}
	
	function reset() {
		count = 0;
	}
	
	function changeDhikr(dhikr) {
		selectedDhikr = dhikr;
		count = 0;
	}
	
	let currentDhikr = $derived(dhikrOptions[selectedDhikr]);
	let progress = $derived((count / currentDhikr.target) * 100);
	let isComplete = $derived(count >= currentDhikr.target);
</script>

<div class="space-y-6">
	<!-- Dhikr Selection -->
	<div class="grid grid-cols-2 gap-2">
		{#each Object.keys(dhikrOptions) as dhikr}
			<button
				onclick={() => changeDhikr(dhikr)}
				class="p-2 text-sm rounded-lg transition-colors {selectedDhikr === dhikr ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'}"
			>
				{dhikr}
			</button>
		{/each}
	</div>
	
	<!-- Current Dhikr Display -->
	<div class="text-center space-y-3">
		<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl">
			<p class="text-2xl font-amiri text-emerald-800 mb-2">
				{currentDhikr.arabic}
			</p>
			<p class="text-emerald-700 italic">
				{currentDhikr.translation}
			</p>
		</div>
		
		<!-- Counter Display -->
		<div class="relative">
			<div class="text-6xl font-bold text-emerald-800 {isComplete ? 'animate-pulse-islamic text-yellow-600' : ''}">
				{count}
			</div>
			<div class="text-emerald-600 text-sm">
				Target: {currentDhikr.target}
			</div>
		</div>
		
		<!-- Progress Bar -->
		<div class="w-full bg-emerald-100 rounded-full h-3">
			<div 
				class="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full transition-all duration-300 {isComplete ? 'glow-islamic' : ''}"
				style="width: {Math.min(progress, 100)}%"
			></div>
		</div>
		
		<!-- Action Buttons -->
		<div class="flex space-x-3 justify-center">
			<button
				onclick={increment}
				class="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 active:scale-95"
			>
				📿 Count
			</button>
			<button
				onclick={reset}
				class="px-4 py-4 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200"
			>
				🔄 Reset
			</button>
		</div>
		
		{#if isComplete}
			<div class="bg-yellow-100 border border-yellow-300 text-yellow-800 p-3 rounded-lg">
				<p class="font-semibold">🎉 Masha'Allah! Target completed!</p>
				<p class="text-sm">May Allah accept your dhikr</p>
			</div>
		{/if}
	</div>
</div>