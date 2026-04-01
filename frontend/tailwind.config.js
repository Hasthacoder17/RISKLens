/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Background colors
        'void': 'var(--bg-void)',
        'base': 'var(--bg-base)',
        'surface': 'var(--bg-surface)',
        'raised': 'var(--bg-raised)',
        
        // Semantic colors
        'gold': 'var(--gold)',
        'navy': 'var(--navy)',
        'navy2': 'var(--navy2)',
        'green': 'var(--green)',
        'amber': 'var(--amber)',
        'red': 'var(--red)',
        
        // Border colors
        'border-1': 'var(--border-1)',
        'border-2': 'var(--border-2)',
        
        // Text colors
        'text-1': 'var(--text-1)',
        'text-2': 'var(--text-2)',
        'text-3': 'var(--text-3)',
        'text-4': 'var(--text-4)',
      },
      fontFamily: {
        'sora': ['Sora', 'sans-serif'],
        'mono': ['DM Mono', 'monospace'],
      },
      boxShadow: {
        'glow-gold': 'var(--glow-gold)',
        'glow-red': 'var(--glow-red)',
        'glow-green': 'var(--glow-green)',
        'glow-amber': 'var(--glow-amber)',
        'glow-navy': 'var(--glow-navy)',
      },
    },
  },
  plugins: [],
}
