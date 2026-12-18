/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        arctic: {
          blue: '#1769AA',
          navy: '#17344D',
          midnight: '#102B40',
        },
        aqua: {
          fresh: '#22B8B3',
          mint: '#CDEFEA',
          pale: '#E0F5F4',
        },
        frost: {
          white: '#F8FCFE',
          mist: '#EAF4FA',
        },
        slate: {
          deep: '#223746',
          cool: '#647987',
        },
        ice: {
          grey: '#D7E5EB',
        },
        amber: {
          warm: '#E8B35B',
        },
      },
      fontFamily: {
        heading: ['Urbanist', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        tech: ['IBM Plex Sans', 'sans-serif'],
      },
      maxWidth: {
        container: '1360px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(16, 43, 64, 0.06)',
        card: '0 12px 36px rgba(23, 52, 77, 0.08)',
        elevated: '0 20px 50px rgba(16, 43, 64, 0.12)',
      },
    },
  },
  plugins: [],
};
