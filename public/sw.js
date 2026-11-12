/* Service worker „Oddech i Ciało”.
 *
 * Cel: pierwsza pomoc ma działać BEZ INTERNETU (las, piwnica, wyjazd bez zasięgu).
 *  - przy instalacji zapisuje stronę offline, hub pierwszej pomocy i ściągawkę,
 *  - gdy ktoś wejdzie do działu pierwszej pomocy, strona prosi o zapisanie wszystkich kart
 *    (lista adresów z /offline-pages.json) razem z ich skryptami, stylami i czcionkami,
 *  - karty pierwszej pomocy: najpierw sieć, ale przy słabym zasięgu po 3 s pokazujemy zapisaną wersję,
 *  - pozostałe strony: zwykła sieć; bez internetu – zapisana kopia albo strona /offline.
 *
 * Wersja (?v=...) zmienia się przy każdym wdrożeniu, więc stare pliki są sprzątane automatycznie.
 */

const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const PREFIX = 'oddech-';
const PAGES = PREFIX + 'pages-' + VERSION;
const ASSETS = PREFIX + 'assets-' + VERSION;
const FULL_FLAG = '/__oddech-pelna-pierwsza-pomoc';
const LIST_URL = '/offline-pages.json';
const CORE = ['/offline', '/pierwsza-pomoc', '/pierwsza-pomoc/sciagawka'];
const SLOW_NETWORK_MS = 3000;

// Ścieżki do plików Next.js w HTML-u i w CSS (także w osadzonych danych strony, bez prefiksu /_next/).
const ASSET_RE = /(?:\/_next\/)?(static\/(?:chunks|css|media)\/[A-Za-z0-9_\-.~%@[\]/]+?\.(?:js|css|woff2?|png|svg|jpg|webp))/g;

function assetUrls(text) {
  const out = new Set();
  for (const m of text.matchAll(ASSET_RE)) out.add('/_next/' + m[1]);
  return [...out];
}

function isAidPath(pathname) {
  return pathname === '/offline' || pathname === '/pierwsza-pomoc' || pathname.startsWith('/pierwsza-pomoc/');
}

async function cacheAssets(urls, cache) {
  await Promise.all(
    urls.map(async (u) => {
      try {
        if (await cache.match(u)) return;
        const res = await fetch(u);
        if (!res.ok) return;
        if (u.endsWith('.css')) {
          const css = await res.clone().text();
          await cacheAssets(assetUrls(css), cache);
        }
        await cache.put(u, res);
      } catch (_) {
        /* pojedynczy plik się nie udał – trudno, reszta i tak zadziała */
      }
    }),
  );
}

async function cachePage(path, pages, assets) {
  const res = await fetch(path, { credentials: 'same-origin', cache: 'no-cache' });
  const type = res.headers.get('content-type') || '';
  if (!res.ok || res.redirected || !type.includes('text/html')) return false;
  const html = await res.clone().text();
  await pages.put(path, res);
  await cacheAssets(assetUrls(html), assets);
  return true;
}

async function anyCacheHas(key) {
  const names = await caches.keys();
  for (const name of names) {
    if (!name.startsWith(PREFIX + 'pages-')) continue;
    const c = await caches.open(name);
    if (await c.match(key)) return true;
  }
  return false;
}

let fullRun = null;

function cacheAllAid() {
  if (fullRun) return fullRun;
  fullRun = (async () => {
    const [pages, assets] = await Promise.all([caches.open(PAGES), caches.open(ASSETS)]);
    const res = await fetch(LIST_URL, { cache: 'no-cache' });
    const list = (await res.json()).pages || [];
    let ok = 0;
    for (const path of list) {
      try {
        if ((await pages.match(path)) || (await cachePage(path, pages, assets))) ok++;
      } catch (_) {
        /* brak sieci w trakcie – dokończymy przy następnej wizycie */
      }
    }
    if (list.length && ok === list.length) await pages.put(FULL_FLAG, new Response('1'));
    return { ok, total: list.length };
  })().finally(() => {
    fullRun = null;
  });
  return fullRun;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Jeśli poprzednia wersja miała zapisaną całą pierwszą pomoc – zapisz ją od razu ponownie.
      const hadFull = await anyCacheHas(FULL_FLAG);
      const [pages, assets] = await Promise.all([caches.open(PAGES), caches.open(ASSETS)]);
      for (const path of CORE) {
        try {
          await cachePage(path, pages, assets);
        } catch (_) {
          /* offline podczas instalacji */
        }
      }
      if (hadFull) {
        try {
          await cacheAllAid();
        } catch (_) {
          /* spróbujemy przy następnej wizycie */
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.filter((n) => n.startsWith(PREFIX) && n !== PAGES && n !== ASSETS).map((n) => caches.delete(n)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  const reply = (msg) => {
    if (event.source && 'postMessage' in event.source) event.source.postMessage(msg);
  };
  if (data.type === 'cache-aid') {
    event.waitUntil(
      cacheAllAid()
        .then((r) => reply({ type: 'aid-cached', ...r }))
        .catch(() => reply({ type: 'aid-failed' })),
    );
  }
});

async function cacheFirst(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) {
    const cache = await caches.open(ASSETS);
    cache.put(request, res.clone());
  }
  return res;
}

async function offlineFallback() {
  return (
    (await caches.match('/offline')) ||
    new Response('Brak internetu. W nagłym wypadku dzwoń 112.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  );
}

async function navigate(request, url) {
  const aid = isAidPath(url.pathname);
  const cached = await caches.match(url.pathname);

  const network = fetch(request).then(async (res) => {
    if (aid && res.ok && !res.redirected) {
      const cache = await caches.open(PAGES);
      await cache.put(url.pathname, res.clone());
    }
    return res;
  });

  if (aid && cached) {
    // Słaby zasięg w nagłej sytuacji: nie każ czekać – po 3 s pokaż zapisaną kartę.
    const timeout = new Promise((resolve) => setTimeout(() => resolve(null), SLOW_NETWORK_MS));
    const winner = await Promise.race([network.catch(() => null), timeout]);
    return winner || cached;
  }

  try {
    return await network;
  } catch (_) {
    return cached || offlineFallback();
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/recenzja')) return;

  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(navigate(request, url));
  }
});
