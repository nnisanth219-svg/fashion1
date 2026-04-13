/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.css',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#1a1f2e',
          deep: '#0f1419',
          light: '#252b3d',
        },
        stone: {
          DEFAULT: '#8b8f98',
          light: '#a8acb5',
          muted: '#6b7280',
        },
        sand: {
          DEFAULT: '#e8e2d9',
          warm: '#d4ccc0',
          soft: '#f5f3ef',
        },
        coral: {
          DEFAULT: '#c97b63',
          soft: '#d4957d',
          deep: '#a85d46',
        },
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};