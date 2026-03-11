/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#07040f',
          900: '#0d0918',
          800: '#171228',
          700: '#23193a',
        },
        neon: {
          violet: '#9f5bff',
          cyan: '#4de3ff',
          rose: '#ff67d3',
        },
      },
      boxShadow: {
        glass: '0 8px 40px rgba(99, 31, 255, 0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
