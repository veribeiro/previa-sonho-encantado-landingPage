# Sonho Encantado — landing page (Astro + Tailwind)

Template de demonstração da landing page, pronto para publicar no **GitHub Pages**.

## 1. Primeiros passos

```bash
npm install
npm run dev        # abre em http://localhost:4321
npm run build      # gera a pasta dist/ (site final estático)
npm run preview    # testa o build localmente
```

Requer Node 22 ou mais novo.

## 2. Suas imagens

Copie o conteúdo da sua pasta `imgs/` para **`public/imgs/`** (mantendo as subpastas:
`icons`, `decoracao`, `produtos`, `estabelecimento`, `logo`, `hero`).
Os caminhos do código (`imgs/...`) continuam os mesmos.

Crie também **`public/imgs/og-image.jpg`** (1200×630 px, até ~300 KB): é a imagem que aparece
quando o link do site é enviado no WhatsApp, Instagram ou Facebook.

## 3. Onde editar

| O que | Onde |
|---|---|
| Modo demo/final, WhatsApp, telefone, e-mail, Instagram, endereço, horários (schema), domínio final | `site.config.mjs` |
| Textos e HTML de cada seção | `src/components/*.astro` |
| Textos dos modais de evento | `src/components/Eventos.astro` (objeto `EVENTOS` no `<script>`) |
| Cores, fontes, animações do Tailwind | `tailwind.config.mjs` |
| CSS próprio (toldo, pingos, animações de rolagem) | `src/styles/global.css` |
| Página de erro | `src/pages/404.astro` |

## 4. Publicar o DEMO no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto (branch `main`).
2. No GitHub: **Settings → Pages → Source: GitHub Actions**.
3. A cada `git push` na `main`, o workflow `.github/workflows/deploy.yml` gera o build e publica.
4. O site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O `site` e o `base` do Astro são detectados automaticamente pelo GitHub Actions
(veja `astro.config.mjs`), então não precisa configurar nada.

Enquanto `EM_DEMO = true`:
- a página tem `noindex, nofollow` (o Google não indexa);
- o `robots.txt` bloqueia tudo;
- não há sitemap nem schema local.

## 5. Entrega ao cliente (checklist)

- [ ] Em `site.config.mjs`: `EM_DEMO = false`, `dominioFinal` com o domínio real, e todos os dados do cliente.
- [ ] Trocar textos, fotos, `og-image.jpg`, logo e links (WhatsApp, Instagram, mapa do Google em `Localizacao.astro`).
- [ ] Conferir o texto de endereço/horários nas seções (`Localizacao.astro`, `Footer.astro`) — o schema usa os dados de `site.config.mjs`.
- [ ] Política de privacidade (obrigatória se houver analytics, pixel ou coleta de dados).
- [ ] Hospedagem: de preferência Cloudflare Pages, Netlify ou Vercel (permitem cabeçalhos de segurança). Confira os termos do GitHub Pages antes de usá-lo para o site comercial do cliente.
- [ ] Apontar o domínio e confirmar o HTTPS.
- [ ] Cadastrar o site no Google Search Console (enviar `sitemap-index.xml`) e criar/atualizar o Google Meu Negócio.
- [ ] Testar no celular, no Lighthouse e em securityheaders.com.

Com `EM_DEMO = false` o build passa a gerar: `index, follow`, `robots.txt` liberado com a linha do
sitemap, `sitemap-index.xml` e o schema local (JSON-LD) com os dados do cliente. A página 404 nunca é indexada.

## 6. Observações

- **Imagens:** `<img>` com `loading="lazy"` (exceto navbar e hero, com `fetchpriority="high"`).
  Quando tiver as fotos finais, vale colocar `width` e `height` nelas para evitar "pulos" no carregamento.
- **Fontes:** Poppins e Oleo Script são instaladas no projeto (`@fontsource`), sem depender do Google Fonts.
- **Animações por rolagem** (`animation-timeline: view()`): funcionam no Chrome, Edge e Safari 26+.
  Em outros navegadores, o conteúdo aparece normalmente.
