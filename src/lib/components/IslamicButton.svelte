<script>
	let { text, onclick, type = 'primary', size = 'md', icon } = $props();
	
	const baseClasses = 'font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-4';
	
	const sizeClasses = {
		sm: 'px-4 py-2 text-sm',
		md: 'px-6 py-3 text-base',
		lg: 'px-8 py-4 text-lg'
	};
	
	const typeClasses = {
		primary: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 focus:ring-emerald-300',
		secondary: 'bg-white text-emerald-700 border-2 border-emerald-300 hover:bg-emerald-50 focus:ring-emerald-200',
		gold: 'bg-gradient-to-r from-yellow-500 to-amber-600 text-white hover:from-yellow-600 hover:to-amber-700 focus:ring-yellow-300'
	};
</script>

<button 
	class="{baseClasses} {sizeClasses[size]} {typeClasses[type]} flex items-center space-x-2 justify-center"
	{onclick}
>
	{#if icon}
		<span class="text-lg">{icon}</span>
	{/if}
	<span>{text}</span>
</button>