/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0B1120',
        surface: '#111A2E',
        'surface-2': '#17223A',
        line: '#24314D',
        fg: '#F1F5F9',
        'muted-fg': '#94A3B8',
        accent: '#34D399',
        'accent-hover': '#6EE7B7',
        'on-accent': '#052E1C',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
