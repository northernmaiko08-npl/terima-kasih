const CACHE_NAME = 'dejicho-app-v2';
const APP_SHELL = ['./', 'index.html', 'manifest.json', 'icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const urls = APP_SHELL.map(path => new URL(path, self.registration.scope).href);
    // 存在しない任意ファイルでインストール全体が失敗しないよう、個別にキャッシュする。
    await Promise.all(urls.map(async url => {
      try {
        const response = await fetch(url, { cache: 'reload' });
        if (response.ok) await cache.put(url, response);
      } catch (error) {
        // オフライン時などは取得できたファイルだけを保存する。
      }
    }));
  })());
  // skipWaiting は行わず、アプリ側でユーザーが「今すぐ更新」を選ぶまで待機する。
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => (key.startsWith('dejicho-app-') || key === 'pwa-cache-v1') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    // 既存タブも新しいWorkerの制御下にするが、全タブへ再読み込み命令は送らない。
    // 再読み込みは、更新ボタンを押したタブ自身が controllerchange を受けた場合だけ行う。
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // HTMLはネットワーク優先。新しいHTMLを取得できない場合のみ保存済み画面を使う。
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) || (await caches.match(new URL('./', self.registration.scope).href));
      }
    })());
    return;
  }

  // アプリと同一オリジンの静的ファイルのみキャッシュ対象にする。
  const isStaticAsset = ['script', 'style', 'image', 'font'].includes(request.destination) ||
    /\.(?:js|css|png|jpg|jpeg|webp|svg|woff2?)$/i.test(url.pathname);
  if (!isStaticAsset) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
