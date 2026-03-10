/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",              // чтобы Tailwind видел классы в index.html
    "./src/**/*.{js,ts,jsx,tsx}", // чтобы видел классы во всех файлах src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}