/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,mdx}',
    './pages/**/*.{js,jsx,mdx}',
    './components/**/*.{js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: '#3b82f6',
      },
      boxShadow: {
        glow: '0 0 40px rgba(59, 130, 246, 0.4)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.25), transparent 45%), radial-gradient(circle at 80% 35%, rgba(30,64,175,0.25), transparent 40%), linear-gradient(140deg, #030712 10%, #020617 45%, #0f172a 100%)',
      },
    },
  },
  plugins: [],
};
