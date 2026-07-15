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
        'deep-black': '#0A0A0B',
        'charcoal': '#1C1C1E',
        'midnight-blue': '#0D1B2A',
        'graphite': '#2C2C2E',
        'royal-blue': '#1A56DB',
        'electric-cyan': '#06B6D4',
        'emerald': '#10B981',
        'purple': '#7C3AED',
        'gold': '#F59E0B',
        
        status: {
          available: '#10B981',
          sold: '#EF4444',
          reserved: '#F59E0B',
          rent: '#3B82F6',
          'sale-rent': '#7C3AED',
          inactive: '#6B7280',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass-sm': '0 2px 8px 0 rgba(0, 0, 0, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-lg': '0 12px 48px 0 rgba(0, 0, 0, 0.45)',
        'neon': '0 0 15px #06B6D4',
      },
      backdropBlur: {
        'glass': '16px',
      },
      borderRadius: {
        'premium': '16px',
        'premium-lg': '24px',
      }
    },
  },
  plugins: [],
};
