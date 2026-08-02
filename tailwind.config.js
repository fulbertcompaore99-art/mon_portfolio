/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          bg: 'var(--color-bg)',
          panel: 'var(--color-panel)',
          line: 'var(--color-line)',
          text: 'var(--color-text)',
          muted: 'var(--color-muted)',
        },
        brand: {
          navy: 'var(--color-navy)',
          navylight: 'var(--color-navy-light)',
          orange: 'var(--color-orange)',
          orangedark: 'var(--color-orange-dark)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
