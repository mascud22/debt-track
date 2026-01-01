module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  // Safelist commonly-used rounded classes so they are always generated
  safelist: [
    'rounded-2xl',
    'rounded-3xl',
    'rounded-4xl',
  ],
  plugins: [],
}
