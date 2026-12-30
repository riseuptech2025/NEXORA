
const CACHE_NAME = 'nexora-app-v2';
const SHELL_URL = '/';
const ASSET_MANIFEST_URL = '/sw-assets.json';

const OFFLINE_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0B1635">
  <title>Nexora - Offline</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F4F7FE;color:#0B1635;font-family:Arial,sans-serif}
    main{max-width:560px;padding:32px;text-align:center}
    h1{margin-bottom:12px;font-size:28px}
    p{margin:0;color:#4B5563;line-height:1.6}
    button{margin-top:24px;padding:12px 20px;border:0;border-radius:10px;background:#00A3FF;color:#fff;font-size:16px;font-weight:700;cursor:pointer}
  </style>
</head>
<body>
  <main>
    <h1>You are offline</h1>
    <p>Nexora cannot reach the server right now. Reconnect to load fresh content, or retry when your connection returns.</p>
    <button onclick="location.reload()">Retry</button>
  </main>
</body>
</html>`;

const offlineResponse = () =>
  new Response(OFFLINE_HTML, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const cacheAsset = async (cache, url) => {
  try {
    const response = await fetch(url);
    if (response.ok) {
      await cache.put(url, response);
    }
  } catch {
    // A missing optional asset should not prevent the app shell from installing.
  }
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const shellResponse = await fetch(SHELL_URL, {
        cache: 'reload',
      });

      if (!shellResponse.ok) {
        throw new Error(`Unable to cache app shell: ${shellResponse.status}`);
      }

      await cache.put(SHELL_URL, shellResponse.clone());
      await cache.put('/index.html', shellResponse.clone());

      const shellHtml = await shellResponse.text();
      const assetUrls = Array.from(
        shellHtml.matchAll(/(?:src|href)=["']([^"']+)["']/g),
        (match) => match[1]
      ).filter((url) => url.startsWith('/') && !url.startsWith('//'));

      let manifestUrls = [];
      try {
        const manifestResponse = await fetch(ASSET_MANIFEST_URL, {
          cache: 'reload',
        });
        if (manifestResponse.ok) {
          manifestUrls = await manifestResponse.json();
        }
      } catch {
        // The shell still works if the optional build manifest is unavailable.
      }

      await Promise.all(
        [...new Set([...assetUrls, ...manifestUrls])]
          .map((url) => cacheAsset(cache, url))
      );
    })().then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  if (url.pathname.startsWith('/api/')) {
    return;
  }

  if (request.destination === 'document') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (!response.ok) {
            throw new Error(`Navigation failed: ${response.status}`);
          }

          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
          await cache.put(SHELL_URL, response.clone());
          await cache.put('/index.html', response.clone());
          return response;
        } catch {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(request)) ||
            (await cache.match(SHELL_URL)) ||
            (await cache.match('/index.html')) ||
            offlineResponse()
          );
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(request);
      if (cachedResponse) {
        return cachedResponse;
      }

      const response = await fetch(request);
      if (response.ok) {
        await cache.put(request, response.clone());
      }
      return response;
    })()
  );
});
