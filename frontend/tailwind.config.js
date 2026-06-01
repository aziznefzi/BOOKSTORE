/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          150: '#eef2f6',
          450: '#94a3b8',
          650: '#4b5563',
          850: '#1e293b',
        },
        indigo: {
          550: '#4f46e5',
          650: '#4338ca',
        },
        rose: {
          455: '#f43f5e',
          550: '#e11d48',
        },
        emerald: {
          450: '#10b981',
          550: '#059669',
        }
      }
    },
  },
  plugins: [],
}