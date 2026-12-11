import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { EM_DEMO, DADOS } from './site.config.mjs';

// ---- site e base --------------------------------------------------------
// Site FINAL (EM_DEMO = false): usa o domínio próprio do cliente, sem "base".
// DEMO no GitHub Pages: o endereço é usuario.github.io/nome-do-repositorio/,
// detectado automaticamente pelas variáveis do GitHub Actions.
const naAction = process.env.GITHUB_ACTIONS === 'true';
const [dono = '', repo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');

let site;
let base = '/';

if (!EM_DEMO && DADOS.dominioFinal) {
  site = DADOS.dominioFinal;
} else if (naAction && dono && repo) {
  site = `https://${dono}.github.io`;
  // repositório "usuario.github.io" fica na raiz; os demais ficam em /nome-do-repo
  if (repo.toLowerCase() !== `${dono}.github.io`.toLowerCase()) base = `/${repo}`;
}

export default defineConfig({
  site,
  base,
  integrations: EM_DEMO ? [] : [sitemap()],
  devToolbar: { enabled: false },
});
