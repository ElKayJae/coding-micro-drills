module.exports = {
  content: ['./index.html', './question-bank.js', './question-bank/**/*.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      colors: {
        duo: {
          bg: '#131F24',
          card: '#1D2C33',
          cardHover: '#24363F',
          border: '#37464F',
          green: '#58CC02',
          greenShadow: '#46A302',
          blue: '#1CB0F6',
          blueShadow: '#1899D6',
          red: '#FF4B4B',
          redShadow: '#D33131',
          amber: '#FFC800',
          amberShadow: '#E5A500',
          purple: '#CE82FF',
          purpleShadow: '#A55EEA'
        }
      }
    }
  },
  plugins: []
};
