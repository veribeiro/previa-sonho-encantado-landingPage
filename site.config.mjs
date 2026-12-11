// ============================================================
//  ÚNICO lugar que muda de cliente para cliente
// ============================================================

// true  = template de DEMONSTRAÇÃO (não aparece no Google: noindex + robots bloqueando, sem sitemap)
// false = site FINAL do cliente (indexável, com sitemap, robots liberado e schema local)
export const EM_DEMO = true;

export const DADOS = {
  nome: 'Sonho Encantado',
  descricao:
    'Bolos caseiros, bento cake, bolo no copo e muito mais. Cada bolo é pensado sob medida para a sua celebração.',

  whatsapp: '5500000000000',          // só números: 55 + DDD + número
  telefone: '(0) 00000-0000',
  email: 'contato@gmail.com',
  instagramUsuario: 'sonhoencantado.confeitaria',

  endereco: 'Rua Aluizio de Azevedo, 25',
  cidade: 'Mauá',
  uf: 'SP',

  // Usado no schema local (Google). Mantenha igual ao que aparece no site.
  horarios: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '09:00', fecha: '19:00' },
    { dias: ['Saturday'], abre: '09:00', fecha: '17:00' },
  ],

  // Só vale quando EM_DEMO = false. Domínio final do cliente, sem barra no fim.
  dominioFinal: 'https://www.seusite.com.br',
};
