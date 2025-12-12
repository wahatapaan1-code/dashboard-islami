# Dashboard Islami

A beautiful Islamic dashboard featuring prayer times, Quran verses, dhikr counter, and various Islamic resources.

## Features

- 🕌 Prayer Times - Accurate prayer schedules
- 📖 Quran Reader - Daily verses and Surah browsing
- 📿 Dhikr Counter - Digital tasbih for remembrance
- 🕋 Qibla Compass - Direction finder for prayer
- 📅 Islamic Calendar - Hijri date converter
- 🤲 Islamic Prayers - Collection of supplications
- 📚 Tajweed Rules - Guide to proper Quranic recitation
- 📜 Islamic History - Historical information and figures
- 🕌 Historical Mosques - Information about significant mosques
- 📖 Pondok Books - Traditional Islamic educational texts

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment to Netlify

This project is configured for easy deployment to Netlify:

1. Connect your GitHub repository to Netlify
2. Set the build command to: `npm run build`
3. Set the publish directory to: `.netlify/build`
4. Deploy!

Alternatively, you can deploy manually:

```bash
# Install Netlify CLI globally (first time only)
npm install -g netlify-cli

# Deploy to production
npm run deploy
```

## Technical Stack

- Svelte 5
- SvelteKit
- Tailwind CSS
- hijri-date library

## Components

All components are located in `src/lib/components/`:
- DhikrCounter.svelte - Digital tasbih counter
- PrayerTimes.svelte - Prayer schedule display
- QuranReader.svelte - Quran verse reader
- IslamicCalendar.svelte - Hijri calendar
- QiblaCompass.svelte - Qibla direction finder
- And many more Islamic components

## License

This project is open source for educational and spiritual purposes.