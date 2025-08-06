// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        fadeSlideIn: {
          '0%': { opacity: 0, transform: 'translateX(50%)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        fadeSlideOut: {
          '0%': { opacity: 1, transform: 'translateX(0)' },
          '100%': { opacity: 0, transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeSlideIn: 'fadeSlideIn 0.8s ease-out forwards',
        fadeSlideOut: 'fadeSlideOut 0.8s ease-in forwards',
      },
    },
  },
  plugins: [],
}
