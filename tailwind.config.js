module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
	  colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",
        background: "var(--color-background)",
        text: "var(--color-text)",
        "text-light": "var(--color-text-light)",
      },
	  fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
      },
      screens: {
        'mobile-screen': { 'raw': '(max-width: 650px) and (min-width: 350px)' },
      },
      animation: {
        'gradient-text': 'gradientText 2s ease infinite',
      },
      keyframes: {
        gradientText: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'gradient-text': 'linear-gradient(90deg, #ff0000, #ed4618, #f5761b, #ff6a00, #ff0000)',
		'main-gradient': 'linear-gradient(to right, #ed4618 40%, #FFD900 100%)',
      },
      // Adding 3D perspective for card flip effect
      perspective: {
        1000: '1000px',
      },
      // Using Tailwind's built-in transform utilities for rotate-y
      transform: {
        'rotate-y': 'rotateY(180deg)', // Custom rotateY for flip effect
      },
      // Adding backface visibility utility
      backfaceVisibility: {
        hidden: 'hidden', // Hide the back side of the card during flip
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
