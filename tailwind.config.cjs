/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores do tema claro do Instagram
        'insta-blue': '#0095f6',             // Azul principal dos botões (ativado)
        'insta-blue-disabled': '#b2dffc',    // Azul dos botões desativados
        'insta-link': '#00376b',             // Azul dos links e texto de termos
        'insta-border': '#dbdbdb',           // Borda sutil dos cards
        'insta-bg': '#fafafa',               // Fundo da página (quase branco)
        'insta-input-bg': '#fafafa',         // Fundo do input (claro)
        'insta-input-border': '#dbdbdb',     // Borda do input (claro)
      },
    },
  },
  plugins: [],
}