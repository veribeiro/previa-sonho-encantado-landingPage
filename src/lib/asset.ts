/**
 * Monta o caminho de um arquivo da pasta /public respeitando o "base" do Astro.
 * Necessário no GitHub Pages, onde o site fica em usuario.github.io/nome-do-repo/.
 *   asset('imgs/logo/logo.webp')  ->  /nome-do-repo/imgs/logo/logo.webp
 *   asset('')                     ->  /nome-do-repo/
 */
export function asset(caminho = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${caminho.replace(/^\/+/, '')}`;
}
