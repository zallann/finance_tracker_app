/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#49e619",
                "background-light": "#f6f8f6",
                "background-dark": "#152111",
                "surface-dark": "#1E2A1C",
                "input-bg": "#2c3829",
                "card-dark": "#1E2B1A",
                "border-dark": "#41533c",
                "surface-highlight": "#2c3829",
                "card-hover": "#253320",
                "secondary-text": "#a4b89d",
            },
            fontFamily: {
                "display": ["Manrope", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "1rem",
                "lg": "1.5rem",
                "xl": "2rem",
                "2xl": "2.5rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
