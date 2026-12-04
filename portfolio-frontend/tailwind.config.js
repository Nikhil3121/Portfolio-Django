/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm paper background, near-black ink, one spice accent.
        paper: {
          DEFAULT: '#F3EEE4', // page
          tile: '#FBF8F1', // default tile
          sand: '#EAE3D5', // quieter tile
          line: '#DED5C4', // hairlines
        },
        ink: {
          DEFAULT: '#1C1A16',
          soft: '#4A453C',
          muted: '#6E675A',
          onDark: '#B9B09F', // secondary text on ink tiles
        },
        spice: {
          DEFAULT: '#C2461A', // tile background, white text passes AA
          dark: '#A63B15', // accent text on paper
          tint: '#F6DCCB',
        },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        tile: '20px',
      },
    },
  },
  plugins: [],
}
