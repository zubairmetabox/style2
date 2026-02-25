import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0E14',
        neon: '#59B4A3'
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif']
      },
      boxShadow: {
        neon: '0 0 24px rgba(89, 180, 163, 0.45)',
        panel: '0 10px 40px rgba(0, 0, 0, 0.55)'
      }
    }
  },
  plugins: []
};

export default config;
