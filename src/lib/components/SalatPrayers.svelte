<script>
	import { onMount } from 'svelte';
	
	let selectedPrayer = $state('subuh');
	let currentSection = $state('niat');
	
	const salatPrayers = {
		subuh: {
			name: "Sholat Subuh",
			nameArabic: "صلاة الفجر",
			rakaat: 2,
			time: "Sebelum matahari terbit",
			sections: {
				niat: {
					title: "Niat Sholat Subuh",
					arabic: "أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
					latin: "Ushollii fardhos shubhi rok'ataini mustaqbilal qiblati adaa-an lillaahi ta'aalaa",
					translation: "Saya niat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta'ala"
				},
				doa_iftitah: {
					title: "Doa Iftitah",
					arabic: "اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا",
					latin: "Allaahu akbaru kabiiraw walhamdu lillaahi katsiirraw wa subhaanallaahi bukrataw wa ashiilaa",
					translation: "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan sebanyak-banyaknya, dan Maha Suci Allah pada pagi dan petang"
				},
				ruku: {
					title: "Doa Ruku'",
					arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ",
					latin: "Subhaana robbiyal 'azhiimi wa bihamdih",
					translation: "Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya"
				},
				iktidal: {
					title: "Doa I'tidal",
					arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ رَبَّنَا وَلَكَ الْحَمْدُ",
					latin: "Sami'allaahu liman hamidah, robbanaa wa lakal hamdu",
					translation: "Allah mendengar orang yang memuji-Nya, ya Tuhan kami, hanya untuk-Mu segala pujian"
				},
				sujud: {
					title: "Doa Sujud",
					arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ",
					latin: "Subhaana robbiyal a'laa wa bihamdih",
					translation: "Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya"
				},
				duduk_antara_sujud: {
					title: "Doa Duduk Antara Dua Sujud",
					arabic: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي",
					latin: "Robbighfir lii warhamnii wajburnii warfa'nii warzuqnii waahdinii wa 'aafinii wa'fu 'annii",
					translation: "Ya Tuhanku, ampunilah aku, sayangilah aku, cukupkanlah aku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan maafkanlah aku"
				},
				tasyahud_awal: {
					title: "Tasyahud Awal",
					arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ",
					latin: "Attahiyyaatu lillaahi wash sholawaatu wath thoyyibaatu. Assalaamu 'alaika ayyuhan nabiyyu wa rohmatullaahi wa barokaatuh. Assalaamu 'alainaa wa 'alaa 'ibaadillaahish shoolihiin. Asyhadu an laa ilaaha illallaahu wa asyhadu anna muhammadan rosuulullaah",
					translation: "Segala penghormatan, sholawat dan kebaikan hanya milik Allah. Semoga keselamatan tercurah kepadamu wahai Nabi, demikian pula rahmat Allah dan berkah-Nya. Semoga keselamatan tercurah kepada kami dan hamba-hamba Allah yang sholeh. Aku bersaksi bahwa tiada Tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah"
				},
				tasyahud_akhir: {
					title: "Tasyahud Akhir",
					arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
					latin: "Allaahumma sholli 'alaa muhammadin wa 'alaa aali muhammadin kamaa shollaita 'alaa ibraahiima wa 'alaa aali ibraahiima innaka hamiidun majiid. Allaahumma baarik 'alaa muhammadin wa 'alaa aali muhammadin kamaa baarokta 'alaa ibraahiima wa 'alaa aali ibraahiima innaka hamiidun majiid",
					translation: "Ya Allah, berikanlah sholawat kepada Muhammad dan keluarga Muhammad sebagaimana Engkau berikan sholawat kepada Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, berikanlah keberkahan kepada Muhammad dan keluarga Muhammad sebagaimana Engkau berikan keberkahan kepada Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia"
				}
			}
		},
		dzuhur: {
			name: "Sholat Dzuhur",
			nameArabic: "صلاة الظهر",
			rakaat: 4,
			time: "Setelah matahari condong ke barat",
			sections: {
				niat: {
					title: "Niat Sholat Dzuhur",
					arabic: "أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
					latin: "Ushollii fardhozh zhuhri arba'a roka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa",
					translation: "Saya niat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta'ala"
				}
			}
		},
		ashar: {
			name: "Sholat Ashar",
			nameArabic: "صلاة العصر",
			rakaat: 4,
			time: "Setelah bayang-bayang sama dengan bendanya",
			sections: {
				niat: {
					title: "Niat Sholat Ashar",
					arabic: "أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
					latin: "Ushollii fardhol 'ashri arba'a roka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa",
					translation: "Saya niat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta'ala"
				}
			}
		},
		maghrib: {
			name: "Sholat Maghrib",
			nameArabic: "صلاة المغرب",
			rakaat: 3,
			time: "Setelah matahari tenggelam",
			sections: {
				niat: {
					title: "Niat Sholat Maghrib",
					arabic: "أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
					latin: "Ushollii fardhol maghribi tsalaatsa roka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa",
					translation: "Saya niat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta'ala"
				}
			}
		},
		isya: {
			name: "Sholat Isya",
			nameArabic: "صلاة العشاء",
			rakaat: 4,
			time: "Setelah hilang cahaya merah di ufuk barat",
			sections: {
				niat: {
					title: "Niat Sholat Isya",
					arabic: "أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
					latin: "Ushollii fardhol 'isyaa-i arba'a roka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa",
					translation: "Saya niat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta'ala"
				}
			}
		}
	};
	
	// Add common sections to all prayers except Subuh (which already has all)
	Object.keys(salatPrayers).forEach(key => {
		if (key !== 'subuh') {
			salatPrayers[key].sections = {
				...salatPrayers[key].sections,
				...salatPrayers.subuh.sections
			};
			// Remove niat duplication
			delete salatPrayers[key].sections.niat.duplicate;
		}
	});
	
	let currentPrayer = $derived(salatPrayers[selectedPrayer]);
	let currentSectionData = $derived(currentPrayer?.sections[currentSection]);
	let availableSections = $derived(Object.keys(currentPrayer?.sections || {}));
	
	function changePrayer(prayer) {
		selectedPrayer = prayer;
		currentSection = 'niat';
	}
	
	function changeSection(section) {
		currentSection = section;
	}
	
	function copyPrayer() {
		if (currentSectionData) {
			const text = `${currentSectionData.title}

Arabic: ${currentSectionData.arabic}

Latin: ${currentSectionData.latin}

Artinya: ${currentSectionData.translation}`;
			navigator.clipboard.writeText(text).then(() => {
				alert('Doa sholat berhasil disalin ke clipboard! 📋');
			});
		}
	}
	
	const sectionNames = {
		niat: "Niat",
		doa_iftitah: "Doa Iftitah", 
		ruku: "Ruku'",
		iktidal: "I'tidal",
		sujud: "Sujud",
		duduk_antara_sujud: "Duduk Antara Sujud",
		tasyahud_awal: "Tasyahud Awal",
		tasyahud_akhir: "Tasyahud Akhir"
	};
</script>

<div class="space-y-6">
	<!-- Prayer Selection -->
	<div class="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
		<h3 class="text-lg font-semibold text-emerald-800 mb-3">🕌 Pilih Sholat</h3>
		<div class="grid grid-cols-2 md:grid-cols-5 gap-2">
			{#each Object.entries(salatPrayers) as [key, prayer]}
				<button
					onclick={() => changePrayer(key)}
					class="p-3 text-center rounded-lg transition-all {selectedPrayer === key ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-700'}"
				>
					<div class="font-semibold text-sm">{prayer.name}</div>
					<div class="text-xs opacity-75 font-amiri">{prayer.nameArabic}</div>
					<div class="text-xs opacity-75">{prayer.rakaat} Rakaat</div>
				</button>
			{/each}
		</div>
	</div>
	
	<!-- Current Prayer Info -->
	{#if currentPrayer}
		<div class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl">
			<div class="text-center">
				<h2 class="text-2xl font-bold mb-2">{currentPrayer.name}</h2>
				<p class="text-3xl font-amiri mb-2">{currentPrayer.nameArabic}</p>
				<p class="text-blue-200">Jumlah Rakaat: {currentPrayer.rakaat}</p>
				<p class="text-blue-100 text-sm mt-2">Waktu: {currentPrayer.time}</p>
			</div>
		</div>
	{/if}
	
	<!-- Section Selection -->
	{#if availableSections.length > 0}
		<div class="bg-white rounded-xl shadow-lg p-4 border-islamic">
			<h3 class="text-xl font-bold text-emerald-800 mb-4 text-center">
				📖 Bagian-Bagian Sholat
			</h3>
			<div class="grid grid-cols-2 md:grid-cols-4 gap-2">
				{#each availableSections as section}
					<button
						onclick={() => changeSection(section)}
						class="p-3 text-center rounded-lg transition-all {currentSection === section ? 'bg-emerald-600 text-white' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'}"
					>
						<div class="font-semibold text-xs">{sectionNames[section] || section}</div>
					</button>
				{/each}
			</div>
		</div>
	{/if}
	
	<!-- Selected Section Display -->
	{#if currentSectionData}
		<div class="bg-gradient-to-br from-purple-50 to-pink-100 rounded-xl p-6 border border-purple-200">
			<!-- Section Title -->
			<div class="text-center mb-6">
				<h2 class="text-2xl font-bold text-purple-800 mb-2">{currentSectionData.title}</h2>
				<span class="inline-block bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
					{currentPrayer.name}
				</span>
			</div>
			
			<!-- Arabic Text -->
			<div class="bg-white p-6 rounded-xl shadow-sm mb-4">
				<h4 class="text-sm font-semibold text-gray-600 mb-3">🕌 Teks Arab:</h4>
				<p class="text-xl md:text-2xl font-amiri leading-relaxed text-emerald-800 text-center">
					{currentSectionData.arabic}
				</p>
			</div>
			
			<!-- Latin Text -->
			<div class="bg-emerald-50 p-4 rounded-lg border border-emerald-200 mb-4">
				<h4 class="text-sm font-semibold text-emerald-700 mb-2">🔤 Bacaan Latin:</h4>
				<p class="text-emerald-700 italic leading-relaxed">
					{currentSectionData.latin}
				</p>
			</div>
			
			<!-- Translation -->
			<div class="bg-purple-50 p-4 rounded-lg border border-purple-200 mb-6">
				<h4 class="text-sm font-semibold text-purple-700 mb-2">🇮🇩 Artinya:</h4>
				<p class="text-purple-700 leading-relaxed">
					{currentSectionData.translation}
				</p>
			</div>
			
			<!-- Action Button -->
			<div class="text-center">
				<button
					onclick={copyPrayer}
					class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
				>
					📋 Salin Bacaan
				</button>
			</div>
		</div>
	{/if}
	
	<!-- Prayer Guidelines -->
	<div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
		<h4 class="font-semibold text-yellow-800 mb-2">💡 Tata Cara Sholat</h4>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-yellow-700 text-sm">
			<div>
				<p class="font-semibold mb-1">Urutan Sholat:</p>
				<ol class="list-decimal list-inside space-y-1">
					<li>Niat dalam hati</li>
					<li>Takbiratul Ihram</li>
					<li>Doa Iftitah</li>
					<li>Al-Fatihah + Surah</li>
					<li>Ruku' + Doa</li>
					<li>I'tidal + Doa</li>
					<li>Sujud + Doa (2x)</li>
					<li>Duduk antara 2 sujud</li>
				</ol>
			</div>
			<div>
				<p class="font-semibold mb-1">Rakaat Akhir:</p>
				<ol class="list-decimal list-inside space-y-1">
					<li>Tasyahud Awal (rakaat 2)</li>
					<li>Tasyahud Akhir (rakaat terakhir)</li>
					<li>Salam ke kanan</li>
					<li>Salam ke kiri</li>
				</ol>
			</div>
		</div>
	</div>
	
	<!-- Prayer Statistics -->
	<div class="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
		<div class="text-center">
			<p class="text-emerald-700 text-sm">
				📊 Total: <span class="font-semibold">5 Sholat Fardhu</span> | Bagian: <span class="font-semibold">8 Bacaan</span>
			</p>
			<p class="text-emerald-600 text-xs mt-1">
				Sedang melihat: {currentPrayer?.name || 'Pilih sholat'} - {sectionNames[currentSection] || currentSection}
			</p>
		</div>
	</div>
</div>