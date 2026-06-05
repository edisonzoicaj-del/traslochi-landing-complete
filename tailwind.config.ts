import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './types/**/*.{ts,tsx}'],
  theme: {
    screens: {
      mobile: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        primary: { 900: '#0B1F3A', 700: '#123B66', 500: '#1E6AA8', 300: '#7FB7E5', 100: '#E8F3FB' },
        secondary: { 900: '#3A2614', 700: '#7A4E24', 500: '#C47A2C', 300: '#F0B36A', 100: '#FFF4E6' },
        accent: '#25D366',
        success: '#15803D',
        warning: '#D97706',
        error: '#DC2626',
        info: '#2563EB',
        neutral: {
          background: '#F8FAFC',
          surface: '#FFFFFF',
          border: '#E2E8F0',
          muted: '#F1F5F9',
          text: '#0F172A',
          'text-muted': '#475569'
        }
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        sm: '0 1px 2px rgba(15, 23, 42, 0.08)',
        md: '0 8px 24px rgba(15, 23, 42, 0.10)',
        lg: '0 16px 40px rgba(15, 23, 42, 0.14)',
        xl: '0 24px 64px rgba(15, 23, 42, 0.18)',
        brand: '0 18px 45px rgba(30, 106, 168, 0.22)'
      },
      borderRadius: { sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px' },
      keyframes: {
        'fade-in-up': { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'pulse-ring': { '0%': { transform: 'scale(0.9)', opacity: '0.7' }, '80%, 100%': { transform: 'scale(1.35)', opacity: '0' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } }
      },
      animation: {
        'fade-in-up': 'fade-in-up 700ms ease-out both',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        float: 'float 3s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
