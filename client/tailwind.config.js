/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                forest: {
                    50: '#f2f9f5',
                    100: '#d8f3dc', // Text Primary
                    200: '#b7e4c7',
                    300: '#95d5b2', // Text Secondary
                    400: '#74c69d', // Highlight
                    500: '#52b788', // Accent
                    600: '#40916c', // Secondary
                    700: '#2d6a4f', // Primary
                    800: '#1b4332', // Surface
                    900: '#081c15', // Background
                    950: '#040d0a',
                },
                // Mapping abstract names to specific palette colors
                primary: '#2D6A4F',
                secondary: '#40916C',
                accent: '#52B788',
                background: '#081C15',
                surface: '#1B4332',
            },
            fontFamily: {
                sans: ['Inter', 'Segoe UI', 'Roboto', 'sans-serif'],
                mono: ['Fira Code', 'Consolas', 'monospace'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
