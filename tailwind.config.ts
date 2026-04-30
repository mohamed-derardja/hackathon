import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        macula: {
          teal: '#0D6B6E',
          coral: '#F4845F',
          cloud: '#F9FBFD',
          surface: '#FFFFFF',
          mint: '#A7D2CB',
          charcoal: '#2E3A46',
          gray: '#E2E8F0',
        },
        navy: {
          DEFAULT: '#0a0f1e',
          light: '#0d1628',
          lighter: '#131d3b',
        },
        cyan: {
          DEFAULT: '#00d4ff',
          dim: 'rgba(0, 212, 255, 0.5)',
          glow: 'rgba(0, 212, 255, 0.15)',
        },
        emergency: {
          DEFAULT: '#ff2d55',
          dim: 'rgba(255, 45, 85, 0.5)',
          glow: 'rgba(255, 45, 85, 0.15)',
        },
        success: {
          DEFAULT: '#00ff88',
          dim: 'rgba(0, 255, 136, 0.5)',
          glow: 'rgba(0, 255, 136, 0.15)',
        },
        warning: {
          DEFAULT: '#ffb800',
          dim: 'rgba(255, 184, 0, 0.5)',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 212, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.4)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
