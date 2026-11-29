/* ==========================================================================
   Raja Surya Sinaga — Personal Portfolio
   Tailwind CSS Play CDN Configuration (assets/js/tailwind.config.js)
   ========================================================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: {
                    950: '#080D1A',
                    900: '#0D1527',
                    850: '#111827',
                    800: '#1E293B',
                    700: '#334155'
                },
                brand: {
                    indigo: '#4F46E5',
                    'indigo-hover': '#4338CA',
                    blue: '#3B82F6',
                    cyan: '#06B6D4',
                    violet: '#8B5CF6',
                    amber: '#F59E0B'
                }
            },
            fontFamily: {
                sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                heading: ['"Sora"', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                ambient: {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%': { opacity: '0.6', transform: 'scale(1.05)' }
                }
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                ambient: 'ambient 10s ease-in-out infinite'
            }
        }
    }
};
