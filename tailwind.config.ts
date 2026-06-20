import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2540',
          50: '#E6EDF4',
          100: '#C2D2E3',
          200: '#8FAAC7',
          300: '#5C82AB',
          400: '#2E5582',
          500: '#0A2540',
          600: '#081E34',
          700: '#061728',
          800: '#04101C',
          900: '#020810',
        },
        ocean: {
          DEFAULT: '#0066CC',
          50: '#E5F0FB',
          100: '#CCE0F7',
          200: '#99C2EF',
          300: '#66A3E7',
          400: '#3385DF',
          500: '#0066CC',
          600: '#0052A3',
          700: '#003D7A',
          800: '#002952',
          900: '#001429',
        },
        accent: {
          DEFAULT: '#FF8C00',
          50: '#FFF3E5',
          100: '#FFE3BF',
          200: '#FFCC80',
          300: '#FFB347',
          400: '#FF9E1F',
          500: '#FF8C00',
          600: '#CC7000',
          700: '#995400',
          800: '#663800',
          900: '#331C00',
        },
        light: '#F5F7FA',
        darkgray: '#1F2937',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-sora)', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '1.5rem',
          lg: '2rem',
          xl: '4rem',
        },
        screens: {
          '2xl': '1280px',
        },
      },
      boxShadow: {
        premium: '0 20px 50px -12px rgba(10, 37, 64, 0.18)',
        card: '0 10px 40px -15px rgba(10, 37, 64, 0.20)',
        glow: '0 0 40px -8px rgba(255, 140, 0, 0.45)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'ocean-gradient': 'linear-gradient(135deg, #0A2540 0%, #0052A3 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
