/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        rosa: '#FF65BD',
        choco: '#924E05',
        creme: '#F2E8DF',
        bege: '#F0DFD0',       // degradê dos cards "O que você encontrará"
        rosaclaro: '#FFC5D3',
        areia: '#EEC9A8',      // blur de fundo da seção Pedido
      },
      fontFamily: {
        display: ['Oleo Script', 'cursive'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: { glow: '0 0 24px 8px rgba(255,101,189,.7)' },
      keyframes: {
        // Cada grupo de texto mede no mínimo 100% da tela e anda 100% de si mesmo:
        // o próximo grupo entra exatamente onde o anterior saiu (sem lacuna)
        marqueeReverse: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marqueeReverse 32s linear infinite',
      },
    },
  },
};
