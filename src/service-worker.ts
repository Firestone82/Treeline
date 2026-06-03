/// <reference types="@sveltejs/kit" />
/// <reference lib="webworker" />

import { build, files, prerendered, version } from '$service-worker';

// `self` is the service worker global scope; cast it so we get the right types.
const sw = self as unknown as ServiceWorkerGlobalScope;

// A unique cache name per deployment so old assets are cleared on update.
const CACHE = `treeline-cache-${version}`;

// Everything we can confidently precache: the built app, static files, and
// the prerendered HTML pages produced by adapter-static.
const PRECACHE = [...build, ...files, ...prerendered];

sw.addEventListener('install', (event) => {
	async function addFilesToCache() {
		const cache = await caches.open(CACHE);
		await cache.addAll(PRECACHE);
	}

	event.waitUntil(addFilesToCache());
});

sw.addEventListener('activate', (event) => {
	async function deleteOldCaches() {
		for (const key of await caches.keys()) {
			if (key !== CACHE) {
				await caches.delete(key);
			}
		}
		await sw.clients.claim();
	}

	event.waitUntil(deleteOldCaches());
});

sw.addEventListener('fetch', (event) => {
	// Only handle GET requests; never cache mutations or cross-scheme requests.
	if (event.request.method !== 'GET') return;

	const url = new URL(event.request.url);
	if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

	async function respond() {
		const cache = await caches.open(CACHE);

		// Precached assets are immutable for a given version: cache-first.
		if (PRECACHE.includes(url.pathname)) {
			const cached = await cache.match(url.pathname);
			if (cached) return cached;
		}

		// Everything else: network-first, falling back to the cache offline.
		try {
			const response = await fetch(event.request);

			if (!(response instanceof Response)) {
				throw new Error('invalid response from fetch');
			}

			// Only cache successful, same-origin, basic responses.
			if (response.status === 200 && url.origin === sw.location.origin) {
				cache.put(event.request, response.clone());
			}

			return response;
		} catch (err) {
			const cached = await cache.match(event.request);
			if (cached) return cached;

			// Offline navigation fallback: serve the cached app shell.
			if (event.request.mode === 'navigate') {
				const fallback = (await cache.match('/en')) ?? (await cache.match('/'));
				if (fallback) return fallback;
			}

			throw err;
		}
	}

	event.respondWith(respond());
});

// Allow the page to trigger an immediate activation of a new service worker.
sw.addEventListener('message', (event) => {
	if (event.data === 'SKIP_WAITING') {
		sw.skipWaiting();
	}
});
