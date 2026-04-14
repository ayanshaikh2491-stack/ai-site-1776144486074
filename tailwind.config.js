/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {primary:'#786C3B',secondary:'#F7F5DC',accent:'#8B9467'}
    }
  },
  plugins: [],
}