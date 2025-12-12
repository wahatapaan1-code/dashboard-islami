<script>
	let { title, subtitle, children, icon = '🕌', gradient = 'from-emerald-500 to-teal-600' } = $props();
</script>

<div class="bg-white rounded-2xl shadow-lg border-islamic p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
	<!-- Header -->
	<div class="flex items-center space-x-3 mb-4">
		<div class="text-2xl">{icon}</div>
		<div>
			<h3 class="text-xl font-bold text-emerald-800">{title}</h3>
			{#if subtitle}
				<p class="text-emerald-600 text-sm">{subtitle}</p>
			{/if}
		</div>
	</div>
	
	<!-- Content -->
	<div class="space-y-4">
		{@render children?.()}
	</div>
	
	<!-- Bottom Gradient Line -->
	<div class="mt-6 h-1 bg-gradient-to-r {gradient} rounded-full"></div>
</div>