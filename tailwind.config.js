/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111715',
        panel: '#1A2320',
        line: '#34423B',
        accent: '#A8C5A2',
        accentHi: '#C5DFC0',
        white: '#F1F0E8',
        zinc: {
          200: '#E2E5DC',
          300: '#CDD5CC',
          400: '#A9B6AC',
          500: '#95A499',
          600: '#87978C',
          700: '#46574D',
        },
      },
      fontFamily: {
        display: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
