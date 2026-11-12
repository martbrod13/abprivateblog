import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Manifest aplikacji: dzięki niemu stronę można „zainstalować” na telefonie,
// a pierwsza pomoc działa wtedy także bez internetu (patrz public/sw.js).

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: `${site.name} – lek. Arkadiusz Brodowski`,
    short_name: site.name,
    description: site.description,
    lang: 'pl',
    start_url: '/?zrodlo=aplikacja',
    scope: '/',
    display: 'standalone',
    background_color: '#FAF6EF',
    theme_color: '#1F5E5B',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      {
        name: 'Pierwsza pomoc',
        short_name: 'Pierwsza pomoc',
        description: 'Co robić krok po kroku – działa bez internetu',
        url: '/pierwsza-pomoc',
        icons: [{ src: '/icons/shortcut-aid.png', sizes: '96x96', type: 'image/png' }],
      },
      {
        name: 'Ściągawka pierwszej pomocy',
        short_name: 'Ściągawka',
        url: '/pierwsza-pomoc/sciagawka',
        icons: [{ src: '/icons/shortcut-aid.png', sizes: '96x96', type: 'image/png' }],
      },
      {
        name: 'Do kogo z tym?',
        short_name: 'Do kogo?',
        url: '/do-kogo',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
