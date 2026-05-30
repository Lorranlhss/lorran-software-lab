/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: '#050816',
        panel: '#0a1020',
        cyanx: '#49d6ff',
        violetx: '#8b5cf6',
        goldx: '#f8c76b',
      },
      boxShadow: {
        glow: '0 0 80px rgba(73, 214, 255, 0.18)',
        card: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'radial-grid':
          'radial-gradient(circle at top left, rgba(73,214,255,.20), transparent 30%), radial-gradient(circle at 80% 20%, rgba(139,92,246,.22), transparent 28%), radial-gradient(circle at 50% 90%, rgba(248,199,107,.12), transparent 30%)',
      },
    },
  },
  plugins: [],
};
