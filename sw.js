const CACHE_NAME = 'portfolio-media-v1';
const MAX_CACHE_SIZE = 7 * 1024 * 1024; // 7 MB en bytes (7,340,032)

self.addEventListener('install', (event) => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.pathname.includes('/_media/')) return;

  // Caso 1: Peticiones parciales de video (Range)
  if (event.request.headers.has('range')) {
    event.respondWith(manejarVideoConRango(event.request));
    return;
  }

  // Caso 2: Imágenes, audios o archivos completos
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      if (cached) return cached;

      const response = await fetch(event.request);
      const contentLength = Number(response.headers.get('content-length') || 0);

      // Solo guarda en caché si pesa 7 MB o menos
      if (response.status === 200 && contentLength <= MAX_CACHE_SIZE) {
        cache.put(event.request, response.clone());
      }

      return response;
    })
  );
});

async function manejarVideoConRango(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request.url);

  // Si ya estaba cacheado (porque pesaba <= 7 MB), sirve el fragmento local
  if (cachedResponse) {
    const arrayBuffer = await cachedResponse.arrayBuffer();
    const rangeHeader = request.headers.get('range');
    const bytes = /^bytes\=(\d+)\-(\d+)?$/g.exec(rangeHeader);
    const start = Number(bytes[1]);
    const end = bytes[2] ? Number(bytes[2]) : arrayBuffer.byteLength - 1;

    return new Response(arrayBuffer.slice(start, end + 1), {
      status: 206,
      statusText: 'Partial Content',
      headers: [
        ['Content-Range', `bytes ${start}-${end}/${arrayBuffer.byteLength}`],
        ['Content-Length', String(end - start + 1)],
        ['Content-Type', cachedResponse.headers.get('Content-Type') || 'video/mp4']
      ]
    });
  }

  // Si no está en caché, hace la petición normal de streaming
  const networkResponse = await fetch(request);

  // Revisa el tamaño total del video en la cabecera Content-Range (ej: "bytes 0-1023/15400000")
  const contentRange = networkResponse.headers.get('content-range');
  const totalSize = contentRange ? Number(contentRange.split('/')[1]) : 0;

  // Solo si el video completo pesa <= 7 MB, lo descarga en segundo plano para guardarlo
  if (totalSize > 0 && totalSize <= MAX_CACHE_SIZE) {
    fetch(request.url).then((fullRes) => {
      if (fullRes.status === 200) cache.put(request.url, fullRes);
    });
  }

  return networkResponse;
}
