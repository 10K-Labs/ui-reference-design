/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#1f6f5c', soft: '#e3f1ec' },
        ink: '#18201d',
        paper: '#f7f5ef',
      },
      fontFamily: { sans: ['"Inter Tight"', 'system-ui', 'sans-serif'], display: ['"Fraunces"', 'Georgia', 'serif'] },
      borderRadius: { card: '14px' },
    },
  },
  plugins: [],
};
