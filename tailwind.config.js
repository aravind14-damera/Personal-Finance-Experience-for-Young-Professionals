/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zorvyn: {
          950: '#020617', // Deepest navy
          900: '#0f172a',
          800: '#1e293b',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          cyan: '#22d3ee',
          green: '#10b981',
          orange: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'zorvyn-primary': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        'zorvyn-glow': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #22d3ee 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%)',
      },
      animation: {
        'pulse-slow': 'pulseGlow 4s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'mesh-flow': 'meshFlow 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'blur(40px)' },
          '50%': { opacity: '0.7', filter: 'blur(60px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        meshFlow: {
           '0%': { backgroundPosition: '0% 50%' },
           '100%': { backgroundPosition: '200% 50%' },
        }
      },
      boxShadow: {
        'zorvyn-purple': '0 0 30px rgba(139, 92, 246, 0.4)',
        'zorvyn-blue': '0 0 30px rgba(59, 130, 246, 0.4)',
        'zorvyn-cyan': '0 0 25px rgba(34, 211, 238, 0.4)',
        'glass-border': 'inset 0 1px 1px rgba(255,255,255,0.1)',
        'glow-border': '0 0 10px rgba(59, 130, 246, 0.3), inset 0 0 1px rgba(255,255,255,0.2)',
      }
    },
  },
  plugins: [],
}
