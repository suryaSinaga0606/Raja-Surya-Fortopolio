/* ==========================================================================
   Raja Surya Sinaga — Personal Portfolio
   Tailwind CSS Play CDN Configuration (assets/js/tailwind.config.js)
   Theme: Full Stack Engineer (Obsidian + Sky Cyan #38BDF8 + Electric Blue #2563EB + Emerald #10B981)
   ========================================================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: {
                    950: '#09090B',
                    900: '#0E1117',
                    850: '#13161F',
                    800: '#1E293B',
                    700: '#334155'
                },
                brand: {
                    blue: '#2563EB',
                    'blue-hover': '#1D4ED8',
                    cyan: '#38BDF8',
                    emerald: '#10B981',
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
