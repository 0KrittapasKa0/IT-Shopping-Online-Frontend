/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111111", // สีดำหลัก
        secondary: "#6B7280", // สีเทา
        accent: "#DC2626", // สีแดง (Red-600)
        danger: "#DC2626", // สีแดง
        success: "#10B981", // สีเขียว
        error: "#EF4444", // สีแดงอ่อน
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}