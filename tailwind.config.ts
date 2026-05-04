import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#F5C518',
        'gold-muted': '#C9A84C',
        'brand-black': '#0A0A0A',
        'brand-dark': '#1A1A1A',
        'brand-grey': '#9E9E9E',
        'brand-light': '#F5F5F5',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.2em',
        wide: '0.1em',
      },
    },
  },
  plugins: [],
}

export default config
