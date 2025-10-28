import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1976d2',
          light: '#42a5f5',
          dark: '#1565c0',
        },
        calendar: {
          border: '#e0e0e0',
          text: '#202124',
          'text-secondary': '#5f6368',
          'bg-hover': '#f1f3f4',
          'current-time': '#ea4335',
        },
      },
    },
  },
  plugins: [],
};

export default config;

