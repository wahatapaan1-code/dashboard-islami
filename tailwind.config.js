/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      fontFamily: {
        'amiri': ['Amiri', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'islamic': {
          'green': '#0d8b5a',
          'gold': '#d4af37',
          'dark-green': '#065a3a',
          'light-green': '#e8f5e8',
          'blue': '#2563eb',
          'navy': '#1e3a8a',
        }
      },
      animation: {
        'pulse-islamic': 'pulse-islamic 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-islamic': {
          '0%, 100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '0.8',
            transform: 'scale(1.05)',
          },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}