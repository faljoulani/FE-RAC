// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './src/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  // tailwind.config.js
  // safelist: ['bg-surface-error', 'bg-surface-warning', 'bg-surface-info', 'bg-surface-success'],

  theme: {
    extend: {
      fontFamily: {
        frutiger: ['"Frutiger LT Arabic"', 'system-ui', 'sans-serif'],
      },
      colors: {
        statusText: {
          error: '#982314',
          warning: '#8E3400',
          info: '#045978',
          success: '#035E4C',
        },
        surface: {
          error: 'rgb(var(--Colors-Surface-Error) / <alpha-value>)',
          warning: 'rgb(var(--Colors-Surface-Warning) / <alpha-value>)',
          info: 'rgb(var(--Colors-Surface-Info) / <alpha-value>)',
          success: 'rgb(var(--Colors-Surface-Success) / <alpha-value>)',
        },
        tertiary_press: '#E4E2DF',
        tertiary_hover: '#F2F0EE',
        tertiary_action: '#3B3D3C',
        border_focus: '#0B2741',
        tertiary_default: '#A6A29F',
        tertiary_hover_2: '#666765',

        text: {
          primary: '#303231',
          secondary: '#4E504F',
        },
        icon: {
          secondary: '#1F619B',
          secondary_hover: '#164772',
          secondary_action_disabled: '#CDC9C5',
          // Added for success dot bg (spec mentions "Icon-Success")
          success: '#00B08B',
        },

        // NEW: surfaces for the badge backgrounds

        // NEW: status dot fills
        status: {
          error: '#F93822',
          warning: '#FF5E00',
          info: '#00A9E0',
          success: '#00B08B', // same as icon.success
        },

        // (your existing palettes)
        ocean: {
          800: '#0b2741',
          700: '#164772',
          600: '#1f619b',
          500: '#2574bb',
          400: '#4b8cc7',
          300: '#81aed8',
          200: '#a6c6e3',
          100: '#d0e1f0',
          50: '#edf4fb',
        },
        indigoBrand: {
          600: '#502c84',
          500: '#654593',
          400: '#7f65a5',
          300: '#b0a0c8',
          100: '#d3cae0',
          50: '#f5f2f8',
        },
        grayScale: {
          900: '#303030',
          800: '#484848',
          700: '#787878',
          600: '#909090',
          500: '#a8a8a8',
          400: '#c0c0c0',
          300: '#dcdcdc',
          200: '#eaeaea',
          100: '#f9f9f9',
          50: '#fbf9f9',
          0: '#ffffff',
        },
        error: {
          500: '#e23a14',
          400: '#f38282',
          300: '#f5a5a8',
          200: '#f6c8cf',
          100: '#f1d4d4',
          50: '#fdebe9',
        },
        warning: {
          600: '#8a3400',
          500: '#c9510b',
          400: '#ff6e00',
          300: '#ff792b',
          200: '#ffa26b',
          100: '#ffbd96',
          50: '#ffe6e6',
        },
      },
      backgroundImage: {
        'gradient-ocean': 'linear-gradient(180deg, #2574bb 0%, #164772 60%, #0b2741 100%)',
        'gradient-indigo': 'linear-gradient(180deg, #654593 0%, #7f65a5 60%, #502c84 100%)',
      },
    },
  },
  plugins: [],
};

