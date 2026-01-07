/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'avengers-dark': '#0f0f0f',
        'avengers-red': '#e52027',
        'avengers-gold': '#f3a21f',
        'avengers-orange': '#ec682c',
      },
      boxShadow: {
        'avengers-glow': '0 0 15px rgba(229, 32, 39, 0.7)',
        'avengers-glow-sm': '0 0 8px rgba(229, 32, 39, 0.5)',
      }
    },
  },
  plugins: [],
}