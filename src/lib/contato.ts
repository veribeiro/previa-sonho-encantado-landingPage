import { DADOS } from '../../site.config.mjs';

export { DADOS };

/** Link do WhatsApp (com mensagem pronta opcional) */
export const whatsappUrl = (mensagem?: string): string =>
  `https://wa.me/${DADOS.whatsapp}` + (mensagem ? `?text=${encodeURIComponent(mensagem)}` : '');

export const instagramUrl = `https://instagram.com/${DADOS.instagramUsuario}`;
export const telefoneUrl = `tel:+${DADOS.whatsapp}`;
export const emailUrl = `mailto:${DADOS.email}`;
