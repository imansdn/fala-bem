/**
 * sw.js — Fala Bem 🇵🇹 Service Worker
 *
 * Strategy: Cache-first for all lesson assets.
 * On install: pre-cache every lesson + shared file so the whole app works offline.
 * On fetch: serve from cache if available, else go to network and cache the result.
 * On activate: delete old caches so stale files don't linger after updates.
 *
 * To force users to get new content, bump CACHE_VERSION below.
 */

var CACHE_VERSION = 'fala-bem-v43';

var PRECACHE_URLS = [
  '/index.html',
  '/leitner.html',
  '/explore.html',
  '/settings.html',
  '/shared.css',
  '/shared.js',
  '/lesson-render.js',
  '/storage.js',
  '/vocab-data.json',
  '/vocab-data.js',
  '/lessons.json',
  '/lessons-data.js',
  '/manifest.json',
  '/icon-32.png',
  '/icon-192.png',
  '/icon-512.png',
  '/lesson-01-sintra.html',
  '/lesson-02-sef.html',
  '/lesson-03-festividades.html',
  '/lesson-04-turismo.html',
  '/lesson-05-vocabulario.html',
  '/lesson-06-preposicoes.html',
  '/lesson-07-preposicoes-contraidas.html',
  '/lesson-08-destino.html',
  '/lesson-09-transportes.html',
  '/lesson-10-de-origem.html',
  '/lesson-11-em-localizacao.html',
  '/lesson-12-locucoes-lugar.html',
  '/lesson-13-corpo-humano.html',
  '/lesson-14-saude-servicos.html',
  '/lesson-15-preterito-perfeito.html',
  '/lesson-16-imperativo.html',
  '/lesson-17-profissoes.html',
  '/lesson-18-identificacao-pessoal.html',
  '/lesson-19-vida-quotidiana.html',
  '/lesson-20-alimentacao.html',
  '/lesson-21-festas-tempos-livres.html',
  '/lesson-22-compras-servicos.html',
  '/lesson-23-saude-sns.html',
  '/lesson-24-trabalho-gramatica.html',
  '/lesson-25-estudos-experiencia.html',
  '/lesson-26-passado-presente.html',
  '/lesson-27-habitos-recentes.html',
  '/lesson-28-noticias-textos.html',
  '/lesson-29-cidadania.html',
  '/lesson-30-vf-familia-joao.html',
  '/lesson-31-presente-ar-familia.html',
  '/lesson-32-vocabulario-trabalho.html',
  '/lesson-33-presente-ar-estagio.html',
  '/lesson-34-rotina-sara-santos.html',
  '/lesson-35-email-preterito-perfeito.html',
  '/lesson-36-carta-apresentacao.html',
  '/lesson-37-entrevista-emprego.html',
  '/lesson-38-escritorio-presente-continuo.html',
  '/lesson-39-entrevista-jornalista.html',
  '/lesson-40-profissoes-candidatura.html',
  '/lesson-41-adjetivos-superlativo-imperfeito.html',
  '/lesson-42-descricao-lugares-passado.html',
  '/lesson-43-descricao-pessoas-passado.html',
  '/lesson-43-descricao-pessoas-passado.json',
  '/lesson-43-descricao-pessoas-passado.js',
  '/images/lesson-40-fotos-profissoes-1-12.jpg',
  '/images/lesson-40-fotos-profissoes-13-14.jpg',
  '/images/lesson-43-fotos-carla.jpg'
];

// ── Install: pre-cache everything ────────────────────────────────────────────
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      // Take control immediately without waiting for old SW to die
      return self.skipWaiting();
    })
  );
});

// ── Activate: clean up old cache versions ────────────────────────────────────
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_VERSION; })
            .map(function (key) { return caches.delete(key); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// ── Fetch: cache-first, fallback to network ───────────────────────────────────
self.addEventListener('fetch', function (event) {
  // Only handle GET requests for same-origin assets
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;

      // Not in cache — fetch from network and cache for next time
      return fetch(event.request).then(function (response) {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        var toCache = response.clone();
        caches.open(CACHE_VERSION).then(function (cache) {
          cache.put(event.request, toCache);
        });
        return response;
      });
    })
  );
});
