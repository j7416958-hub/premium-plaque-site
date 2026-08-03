/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:  { DEFAULT: '#0f1f4b', 2: '#162759', 3: '#1a3070' },
        gold:  { DEFAULT: '#f5a623', 2: '#e8930e' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      animation: {
        'float':         'float 6s ease-in-out infinite',
        'float-slow':    'float 8s ease-in-out infinite',
        'float-med':     'float 5s ease-in-out infinite',
        'ring-out':      'ringOut 2s ease-out infinite',
        'tap-toast':     'tapToast 3.5s ease-in-out infinite',
        'star-pop':      'starPop 0.5s cubic-bezier(.36,.07,.19,.97) both',
        'glow-gold':     'glowGold 2.8s ease-in-out infinite',
        'badge-pulse':   'badgePulse 2s ease-in-out infinite',
        'count-up':      'countUp 0.5s ease both',
        'slide-up':      'slideUp 0.6s ease both',
      },
      keyframes: {
        float:       { '0%,100%': { transform: 'translateY(0)' },           '50%': { transform: 'translateY(-14px)' } },
        ringOut:     { '0%': { transform: 'scale(1)', opacity: '0.55' },     '100%': { transform: 'scale(1.5)', opacity: '0' } },
        tapToast:    { '0%,100%': { opacity:'0', transform:'translateY(6px) scale(.95)' }, '15%,80%': { opacity:'1', transform:'translateY(0) scale(1)' } },
        starPop:     { '0%': { transform:'scale(0) rotate(-20deg)', opacity:'0' }, '60%': { transform:'scale(1.3) rotate(5deg)', opacity:'1' }, '100%': { transform:'scale(1) rotate(0)', opacity:'1' } },
        glowGold:    { '0%,100%': { boxShadow:'0 0 0 0 rgba(245,166,35,0)' }, '50%': { boxShadow:'0 0 30px 8px rgba(245,166,35,0.32)' } },
        badgePulse:  { '0%,100%': { boxShadow:'0 0 0 0 rgba(245,166,35,.5)' }, '50%': { boxShadow:'0 0 0 6px rgba(245,166,35,0)' } },
        countUp:     { from: { opacity:'0', transform:'translateY(10px)' }, to: { opacity:'1', transform:'translateY(0)' } },
        slideUp:     { from: { opacity:'0', transform:'translateY(18px)' }, to: { opacity:'1', transform:'translateY(0)' } },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
