<script>
	export let rules = [
		{
			id: 1,
			title: "Hukum Nun Sukun dan Tanwin",
			subtitle: "أحكام النون الساكنة والتنوين",
			icon: "نْ",
			rules: [
				{
					name: "Idzhar Halqi",
					description: "Jelas tanpa suara dengung pada 6 huruf: ا ح خ ع غ ف ق ك",
					example: "اَلْحَمْدُ للهِ رَبِّ الْعَالَمِيْنَ",
					color: "bg-green-100 border-green-500"
				},
				{
					name: "Idgham Bilaghunnah",
					description: "Gabung tanpa dengung pada 4 huruf: ي ن م و",
					example: "مِنْ يَدِهِ الْخَيْرُ",
					color: "bg-blue-100 border-blue-500"
				},
				{
					name: "Idgham Bighunnah",
					description: "Gabung dengan dengung pada 2 huruf: م ن",
					example: "أَنْعَمْتَ عَلَيْنَا",
					color: "bg-purple-100 border-purple-500"
				},
				{
					name: "Iqlab",
					description: "Ubah menjadi mim dengan dengung pada huruf ب",
					example: "مِنْ بَعْدِهِمْ",
					color: "bg-yellow-100 border-yellow-500"
				},
				{
					name: "Ikhfa' Syafawi",
					description: "Sembunyi pada huruf م ketika didahului nun/tanwin",
					example: "تَنْمِيْقًا فِيْ الْمَسَاجِدِ",
					color: "bg-pink-100 border-pink-500"
				},
				{
					name: "Idzhar Syafawi",
					description: "Jelas pada huruf ب ketika didahului mim mati",
					example: "وَالضُّحٰى وَاللَّيْلِ اِذَا سَجٰى",
					color: "bg-indigo-100 border-indigo-500"
				}
			]
		},
		{
			id: 2,
			title: "Hukum Mim Sukun",
			subtitle: "أحكام الميم الساكنة",
			icon: "مْ",
			rules: [
				{
					name: "Idzhar Syafawi",
					description: "Jelas pada huruf ب ketika didahului mim mati",
					example: "وَالضُّحٰى وَاللَّيْلِ اِذَا سَجٰى",
					color: "bg-green-100 border-green-500"
				},
				{
					name: "Idgham Mitslayn Saghir",
					description: "Gabung pada huruf م ketika didahului mim mati",
					example: "اَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِاَصْحٰبِ الْفِيْلِ",
					color: "bg-blue-100 border-blue-500"
				},
				{
					name: "Ikhfa' Syafawi",
					description: "Sembunyi pada huruf ب ketika didahului mim mati",
					example: "تَنْمِيْقًا فِيْ الْمَسَاجِدِ",
					color: "bg-purple-100 border-purple-500"
				}
			]
		},
		{
			id: 3,
			title: "Hukum Lam",
			subtitle: "أحكام اللام",
			icon: "ل",
			rules: [
				{
					name: "Lam Ta'rif",
					description: "Lam yang disambung dengan alif, lam, atau ha (الله)",
					rules: [
						{
							name: "Tafkhim",
							description: "Disukunkan jika huruf sebelumnya adalah qomariyah (ا، و، ي)",
							example: "اَللّٰهُ",
							color: "bg-orange-100 border-orange-500"
						},
						{
							name: "Tarqiq",
							description: "Diringankan jika huruf sebelumnya adalah syamsiyah (ت، ث، د، ذ، ر، ز، س، ش، ص، ض، ط، ظ، ل، ن)",
							example: "الشَّمْسِ",
							color: "bg-cyan-100 border-cyan-500"
						}
					]
				}
			]
		},
		{
			id: 4,
			title: "Hukum Qolqolah",
			subtitle: "أحكام القلقلة",
			icon: "قَلْقَلَة",
			rules: [
				{
					name: "Qolqolah Kubra",
					description: "Getaran kuat saat waqaf (berhenti) pada 5 huruf: ق ط ب ج د",
					example: "وَالْقَارِعَةُ",
					color: "bg-red-100 border-red-500"
				},
				{
					name: "Qolqolah Sughra",
					description: "Getaran ringan saat wasl (lanjut) pada 5 huruf: ق ط ب ج د",
					example: "مِنَ الْجِنَّةِ وَالنَّاسِ",
					color: "bg-amber-100 border-amber-500"
				}
			]
		},
		{
			id: 5,
			title: "Hukum Madd",
			subtitle: "أحكام المدّ",
			icon: "مَدّ",
			rules: [
				{
					name: "Madd Ashli/Wajib",
					description: "Madd 2 harakat karena sukun asli",
					example: "يٰٓاَيُّهَا النَّبِيُّ",
					color: "bg-green-100 border-green-500"
				},
				{
					name: "Madd Far'i",
					description: "Madd 2 harakat karena sukun karena waqaf",
					example: "فَاصْبِرْ صَبْرًا جَمِيْلًا",
					color: "bg-blue-100 border-blue-500"
				},
				{
					name: "Madd Lihwa/Thabi'i",
					description: "Madd 2 harakat karena hamzah atau sukun bertemu",
					example: "قُلْ هُوَ اللّٰهُ اَحَدٌ",
					color: "bg-purple-100 border-purple-500"
				},
				{
					name: "Madd Muttashil",
					description: "Madd 4-5 harakat karena hamzah dalam satu kalimat",
					example: "يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوْا",
					color: "bg-yellow-100 border-yellow-500"
				},
				{
					name: "Madd Munfashil",
					description: "Madd 4-5 harakat karena hamzah di awal kalimat",
					example: "اَلْحَمْدُ للهِ رَبِّ الْعَالَمِيْنَ",
					color: "bg-pink-100 border-pink-500"
				},
				{
					name: "Madd Laazim",
					description: "Madd 6 harakat karena sukun atau hamzah berat",
					example: "اَلرَّحْمٰنُ",
					color: "bg-indigo-100 border-indigo-500"
				}
			]
		},
		{
			id: 6,
			title: "Hukum Waqaf (Berhenti Bacaan)",
			subtitle: "أحكام الوقوف",
			icon: "وقف",
			rules: [
				{
					name: "Waqaf Lazim",
					description: "Berhenti wajib, tidak boleh dilanjutkan",
					example: "الرَّحْمَنُ عَلَيْهِ",
					color: "bg-red-100 border-red-500"
				},
				{
					name: "Waqaf Ja'iz",
					description: "Berhenti boleh, bisa dilanjutkan",
					example: "الرَّحِيمِ الْعَالَمِينَ",
					color: "bg-green-100 border-green-500"
				},
				{
					name: "Waqaf Qabih",
					description: "Berhenti makruh, sebaiknya tidak dihentikan di sini",
					example: "الرَّحِيمِ / الْعَالَمِينَ",
					color: "bg-yellow-100 border-yellow-500"
				}
			]
		},
		{
			id: 7,
			title: "Hukum Hamzah",
			subtitle: "أحكام الهمزة",
			icon: "ء",
			rules: [
				{
					name: "Hamzah Washal",
					description: "Hamzah di awal kalimat yang dibaca ketika berhenti tapi tidak ketika lanjut",
					example: "اِذَا جَاۤءَ نَصْرُ اللّٰهِ",
					color: "bg-blue-100 border-blue-500"
				},
				{
					name: "Hamzah Qat'i",
					description: "Hamzah di tengah atau akhir kalimat yang selalu dibaca",
					example: "فَاسْتَعِيذُوا بِاللّٰهِ",
					color: "bg-purple-100 border-purple-500"
				}
			]
		}
	];
</script>

<div class="space-y-8">
	{#each rules as section}
		<div class="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
			<div class="bg-gradient-to-r from-emerald-600 to-teal-600 p-4 text-white">
				<div class="flex items-center gap-3">
					<span class="text-2xl">{section.icon}</span>
					<div>
						<h3 class="text-xl font-bold">{section.title}</h3>
						<p class="text-emerald-100">{section.subtitle}</p>
					</div>
				</div>
			</div>
			
			<div class="p-4 bg-white">
				{#if section.rules}
					{#each section.rules as rule}
						<div class="mb-4 last:mb-0 border-l-4 border-emerald-500 pl-4 py-1">
							<h4 class="font-bold text-lg text-emerald-800">{rule.name}</h4>
							<p class="text-gray-700 mt-1">{rule.description}</p>
							{#if rule.example}
								<div class="{rule.color} border rounded-lg p-3 mt-2">
									<p class="font-arabic text-right text-xl leading-loose">{rule.example}</p>
								</div>
							{/if}
							
							{#if rule.rules}
								<div class="mt-3 space-y-3 ml-2">
									{#each rule.rules as subrule}
										<div class="{subrule.color} border rounded-lg p-3">
											<h5 class="font-bold text-emerald-700">{subrule.name}</h5>
											<p class="text-gray-700 mt-1">{subrule.description}</p>
											{#if subrule.example}
												<div class="mt-2">
													<p class="font-arabic text-right text-lg leading-loose">{subrule.example}</p>
												</div>
											{/if}
										</div>
									{/each}
								</div>
							{/if}
						</div>
					{/each}
				{/if}
			</div>
		</div>
	{/each}
</div>

<style>
	.font-arabic {
		font-family: 'Amiri', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	}
</style>