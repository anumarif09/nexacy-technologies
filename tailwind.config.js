/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#FAFBFC',
          alt: '#F3F5F8',
        },
        ink: {
          DEFAULT: '#0B0F19',
          soft: '#333A47',
          muted: '#5B6472',
          faint: '#8A93A3',
        },
        line: {
          DEFAULT: '#E4E7EC',
          soft: '#EDEFF3',
        },
        accent: {
          DEFAULT: '#3B82F6',
          dim: '#2563EB',
          deep: '#1D4ED8',
          light: '#93C5FD',
          glow: '#60A5FA',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-schematic':
          'linear-gradient(rgba(11,15,25,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(11,15,25,0.045) 1px, transparent 1px)',
        'radial-fade':
          'radial-gradient(circle at 50% 0%, rgba(59,130,246,0.10), transparent 60%)',
      },
      backgroundSize: {
        grid: '44px 44px',
      },
      boxShadow: {
        glass: '0 1px 1px rgba(11,15,25,0.02), 0 8px 30px rgba(11,15,25,0.06)',
        'glass-lg': '0 20px 60px rgba(11,15,25,0.08)',
        'accent-glow': '0 0 0 1px rgba(59,130,246,0.15), 0 12px 40px rgba(59,130,246,0.18)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
        pulseSignal: {
          '0%': { opacity: 0, transform: 'scale(0.6)' },
          '40%': { opacity: 0.6 },
          '100%': { opacity: 0, transform: 'scale(1.8)' },
        },
        dash: {
          to: { strokeDashoffset: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        pulseSignal: 'pulseSignal 2.4s cubic-bezier(0.2,0.6,0.4,1) infinite',
        dash: 'dash 1.6s ease forwards',
        marquee: 'marquee 30s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}
