module.exports = {
  mode: 'jit',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}', "./node_modules/flowbite/**/*.js"],
  darkMode: 'media',
  theme: {
    extend: {
      screens: {
        mobile: { max: '480px' },
        tablet: { min: '481px', max: '768px' },
        laptop: { min: '769px', max: '1024px' },
        desktop: { min: '1025px' },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ]
};
