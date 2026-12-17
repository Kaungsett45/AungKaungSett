/** @type {import('tailwindcss').Config} */

// Colours come from the CSS variables in src/index.css. Add a token
// there, then map it here.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: 'rgb(var(--paper-rgb) / <alpha-value>)', 2: 'var(--paper-2)' },
        ink: { DEFAULT: 'rgb(var(--ink-rgb) / <alpha-value>)', 2: 'var(--ink-2)', 3: 'var(--ink-3)' },
        line: 'var(--line)',
        accent: { DEFAULT: 'var(--accent)', deep: 'var(--accent-deep)', ink: 'var(--accent-ink)' },
        'on-accent': 'var(--on-accent)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        display: 'var(--font-display)',
        my: 'var(--font-my)',
        mono: 'var(--font-mono)',
      },
      spacing: {
        section: 'var(--section-space)',
        gutter: 'var(--gutter)',
      },
    },
  },
  plugins: [],
}
