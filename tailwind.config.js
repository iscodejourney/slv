/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark base with violet and blue accents
        'sl-dark': {
          50: '#0f0f1a',   // Deepest dark blue-black (background)
          100: '#16162e',  // Dark background
          200: '#1e1e3b',  // Slightly lighter dark
          300: '#282852',  // Mid-dark tone with violet hint
        },
        'sl-violet': {
          50: '#4b0082',   // Deep indigo/violet
          100: '#6a00c5',  // Bright violet
          200: '#8a00ff',  // Vibrant violet accent
          300: '#a359ff',  // Light violet highlight
        },
        'sl-blue': {
          50: '#0a1a5e',   // Deep blue
          100: '#1e3a8a',  // Rich blue
          200: '#3452e0',  // Bright blue
          300: '#4f74ff',  // Light blue accent
        },
        'sl-gray': {
          50: '#6b7280',   // Neutral medium gray
          100: '#9ca3af',  // Light gray
          200: '#d1d5db',  // Very light gray
        },
        'sl-accent': {
          50: '#0c1638',   // Dark blue accent for sections
          100: '#1c1a42',  // Dark violet accent for sections
        }
      },
      fontFamily: {
        'display': ['Bebas Neue', 'Impact', 'sans-serif'],
        'title': ['Montserrat', 'Helvetica', 'sans-serif'],
        'body': ['Roboto', 'Arial', 'sans-serif'],
        'status': ['Orbitron', 'Courier New', 'monospace'],
        'system': ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        'status': ['0.9rem', { lineHeight: '1.1' }],
        'rank': ['1.1rem', { letterSpacing: '0.05em', fontWeight: '700' }],
        'power': ['1.4rem', { letterSpacing: '0.02em', fontWeight: '800' }],
        'system': ['0.8rem', { lineHeight: '1.3', letterSpacing: '0.03em' }],
      },
      letterSpacing: {
        'title': '0.15em',
        'status': '0.1em',
      },
      backgroundImage: {
        'hunter-gradient': 'linear-gradient(to right, #0f0f1a, #4b0082)',
        'text-gradient': 'linear-gradient(to right, #ffff, #4b0082)',
        'loading-gradient': 'linear-gradient(45deg, #16162e, #3452e0)',
        'card-gradient': 'linear-gradient(135deg, #1e1e3b, #0a1a5e)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 5s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { textShadow: '0 0 5px rgba(138, 0, 255, 0.5), 0 0 10px rgba(138, 0, 255, 0.2)' },
          '100%': { textShadow: '0 0 10px rgba(138, 0, 255, 0.8), 0 0 20px rgba(138, 0, 255, 0.5)' },
        }
      }
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        '.text-shadow': {
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
        },
        '.text-shadow-lg': {
          textShadow: '0 4px 6px rgba(0, 0, 0, 0.5)',
        },
        '.text-shadow-violet': {
          textShadow: '0 0 5px rgba(138, 0, 255, 0.8), 0 0 10px rgba(138, 0, 255, 0.5)',
        },
        '.text-shadow-blue': {
          textShadow: '0 0 5px rgba(52, 82, 224, 0.8), 0 0 10px rgba(52, 82, 224, 0.5)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}