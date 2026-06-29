/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      colors: {
        ink: '#020617',
        panel: '#08111f',
        cyanNix: '#22d3ee',
        blueNix: '#38bdf8',
        purpleNix: '#a855f7'
      },
      boxShadow: {
        glow: '0 0 35px rgba(34, 211, 238, 0.18)',
        purpleGlow: '0 0 35px rgba(168, 85, 247, 0.16)'
      },
      backgroundImage: {
        'nixo-radial': 'radial-gradient(circle at top left, rgba(34,211,238,.18), transparent 35%), radial-gradient(circle at top right, rgba(168,85,247,.16), transparent 32%), linear-gradient(135deg, #020617 0%, #07111f 48%, #020617 100%)'
      }
    }
  },
  plugins: []
}
