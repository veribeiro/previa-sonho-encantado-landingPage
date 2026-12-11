import type { APIRoute } from 'astro';
import { EM_DEMO } from '../../site.config.mjs';
import { asset } from '../lib/asset';

export const GET: APIRoute = ({ site }) => {
  const linhas = EM_DEMO
    ? ['User-agent: *', 'Disallow: /']
    : [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${new URL(asset('sitemap-index.xml'), site ?? 'http://localhost').href}`,
      ];

  return new Response(linhas.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
