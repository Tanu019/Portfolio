/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Preferred Palette for Tanu Chaudhary Portfolio
        navy: {
          DEFAULT: '#1B263B',
          950: '#0B101B',
          900: '#111827',
          850: '#151D2E',
          800: '#1B263B',
          700: '#27354E',
          600: '#3A4C6E',
          500: '#52688F',
        },
        burgundy: {
          DEFAULT: '#462025',
          950: '#220D10',
          900: '#321519',
          800: '#462025',
          700: '#5D2B32',
          600: '#793842',
        },
        ivory: {
          DEFAULT: '#F4F1EA',
          light: '#FAF8F5',
          dark: '#E7E2D6',
          muted: '#D5CFC2',
        },
        gold: {
          DEFAULT: '#E7AF36',
          light: '#F3C561',
          dark: '#C79222',
          muted: '#DEC396',
          hover: '#D49B24',
        },
        // Titanium & neutral compatibility
        titanium: {
          bg: '#0B101B',
          card: '#111827',
          cardHover: '#1B263B',
          border: '#243047',
          borderLight: '#32415E',
          arch: '#1B263B',
          silver: '#F4F1EA',
          muted: '#94A3B8',
        },
        themeDark: {
          bg: '#0B101B',
          card: '#111827',
          cardLight: '#1B263B',
          border: '#243047',
          subtext: '#94A3B8',
        },
        emerald: {
          50: '#FAF8F5',
          100: '#F4F1EA',
          200: '#E7E2D6',
          300: '#DEC396',
          400: '#E7AF36',
          500: '#C79222',
          600: '#B58448',
          700: '#9B6D36',
          800: '#7E5528',
          900: '#462025',
          950: '#0B101B',
        },
        darkbg: {
          DEFAULT: '#0B101B',
          card: '#111827',
          cardLight: '#1B263B',
          border: '#243047',
          borderLight: '#32415E',
        }
      },
      fontFamily: {
        grotesk: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
