// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './src/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true, // centers the container automatically
      padding: '1rem', // default horizontal padding
      screens: {
        sm: '540px', // small
        md: '720px', // medium
        lg: '960px', // large
        xl: '1140px', // extra large
        '2xl': '1400px', // optional
      },
    },
    extend: {
      fontFamily: {
        frutiger: ['"Frutiger LT Arabic"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // (kept your existing tokens)
        borderAction: {
          secondary_hover: 'var(--Colors-Border-Action-Secondary-Hover, #164772)',
          secondary_pressed: 'var(--Colors-Border-Action-Secondary-Pressed, #0B2741)',
          /** default for focus on selected */
          secondary_default: 'var(--Colors-Border-Action-Secondary-Default, #1F619B)',
        },

        /** Surface tokens */
        surfaceAction: {
          // already present
          secondary_hover: 'var(--Colors-Surface-Action-Secondary-Hover, #D0E1F0)',
          secondary_pressed: 'var(--Colors-Surface-Action-Secondary-Press, #A6C6E3)',
          tertiary_hover: 'var(--Colors-Surface-Action-Tertiary-Hover, #F2F0EE)',

          // ✅ ADDED (used by selected default state)
          secondary_default: 'var(--Colors-Surface-Action-Secondary-Default, #EDF4FB)',
          // ✅ ADDED (used by unselected press/active)
          tertiary_press: 'var(--Colors-Surface-Action-Tertiary-Press, #E4E2DF)',
          // ✅ ADDED (used by focus background)
          focus_bg: '#FBF9F7',
        },

        statusText: { error: '#982314', warning: '#8E3400', info: '#045978', success: '#035E4C' },
        surface: {
          error: 'rgb(var(--Colors-Surface-Error) / <alpha-value>)',
          warning: 'rgb(var(--Colors-Surface-Warning) / <alpha-value>)',
          info: 'rgb(var(--Colors-Surface-Info) / <alpha-value>)',
          success: 'rgb(var(--Colors-Surface-Success) / <alpha-value>)',
        },
        text: { primary: '#303231', secondary: '#4E504F' },
        icon: {
          secondary: '#1F619B',
          secondary_hover: '#164772',
          secondary_action_disabled: '#CDC9C5',
          success: '#00B08B',
          secondary_pressed: '#0B2741',
        },
        status: { error: '#F93822', warning: '#FF5E00', info: '#00A9E0', success: '#00B08B' },

        // (duplicate borderAction kept as-is in your original file)
        borderAction: {
          secondary_hover: 'var(--Colors-Border-Action-Secondary-Hover, #164772)',
          secondary_pressed: 'var(--Colors-Border-Action-Secondary-Pressed, #0B2741)',
          focus: 'var(--Colors-Border-Action-Focus, #0B2741)', // ✅ add
        },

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

        pagination: {
          hover_bg: '#F2F0EE',
          press_bg: '#E4E2DF',
          focus_bg: '#0B2741',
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
