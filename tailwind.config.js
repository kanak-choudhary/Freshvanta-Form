/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          light: '#BFE6E0',
          DEFAULT: '#A8D5CF',
          dark: '#87B5AF',
        },
        navy: {
          light: '#1B4775',
          DEFAULT: '#0D2B4D',
          dark: '#05162B',
        },
        cream: {
          light: '#FCFAF6',
          DEFAULT: '#F8F6EE',
          dark: '#ECE9DD',
        },
        silver: {
          DEFAULT: '#D9D9D9',
        },
        tealAccent: {
          light: '#4D948F',
          DEFAULT: '#3D7C78',
          dark: '#2A5C59',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #A8D5CF, #F8F6EE)',
        'btn-gradient': 'linear-gradient(135deg, #0D2B4D, #3D7C78)',
        'btn-hover-gradient': 'linear-gradient(135deg, #3D7C78, #A8D5CF)',
        'card-hover-gradient': 'linear-gradient(135deg, #BFE6E0, #FFFFFF)',
      },
      boxShadow: {
        'mint-glow': '0 0 20px rgba(168, 213, 207, 0.4)',
        'teal-glow': '0 0 25px rgba(61, 124, 120, 0.25)',
        'white-glow': '0 0 20px rgba(255, 255, 255, 0.4)',
      }
    },
  },
  plugins: [],
}
