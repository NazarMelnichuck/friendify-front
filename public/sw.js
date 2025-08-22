// public/sw.js
const STATIC = "static-v1";
const PAGES  = "pages-v1";
const ASSETS = "assets-v1";

const isHTMLNavigate = (req) =>
	req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");

const isAssetURL = (url) =>
	url.origin === self.location.origin &&
	(url.pathname.startsWith("/_next/static/") ||
		url.pathname.endsWith(".css")   ||
		url.pathname.endsWith(".js")    ||
		url.pathname.endsWith(".woff2") ||
		url.pathname.endsWith(".woff")  ||
		url.pathname.endsWith(".ttf")   ||
		url.pathname.endsWith(".png")   ||
		url.pathname.endsWith(".jpg")   ||
		url.pathname.endsWith(".svg"));

self.addEventListener("install", (event) => {
	event.waitUntil((async () => {
		const cache = await caches.open(STATIC);
		// 1) одразу кладемо офлайн-сторінку (SSG /offline або статичний /offline.html)
		try {
			const resp = await fetch("/offline", { credentials: "omit" });
			if (resp.ok) await cache.put("/offline", resp.clone());
		} catch (_) {}
		// 2) (опціонально) базові стилі/шрифти, якщо їх шлях відомий заздалегідь
		// await cache.addAll(['/fonts/inter.woff2']);
	})());
	self.skipWaiting();
});

self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// HTML навігації: network-first + офлайн-фолбек (БЕЗ редиректів)
async function handleHTML(event) {
	try {
		const res = await fetch(event.request);
		// кешуємо валідні відповіді, щоб мати їх офлайн (для публічних сторінок)
		if (res.ok) {
			const copy = res.clone();
			const c = await caches.open(PAGES);
			c.put(event.request, copy);
		}
		return res.ok
			? res
			: (await caches.match(event.request)) || (await caches.match("/offline")) || res;
	} catch {
		// офлайн
		return (await caches.match(event.request)) || (await caches.match("/offline"));
	}
}

// Асети: stale-while-revalidate (щоб стилі/скрипти були і офлайн)
async function handleAsset(event) {
	const c = await caches.open(ASSETS);
	const cached = await c.match(event.request);
	const net = fetch(event.request).then((res) => {
		if (res.ok || res.type === "opaque") c.put(event.request, res.clone());
		return res;
	}).catch(() => null);

	return cached || (await net) || new Response("", { status: 504 });
}

self.addEventListener("fetch", (event) => {
	if (event.request.method !== "GET") return;

	const url = new URL(event.request.url);

	// 1) HTML
	if (isHTMLNavigate(event.request)) {
		event.respondWith(handleHTML(event));
		return;
	}
	// 2) Асети (включно з /_next/static/... CSS/JS)
	if (isAssetURL(url)) {
		event.respondWith(handleAsset(event));
		return;
	}
	// 3) Інше — обережний cache-first із підкладанням
	event.respondWith((async () => {
		const c = await caches.open(ASSETS);
		const hit = await c.match(event.request);
		if (hit) return hit;
		try {
			const res = await fetch(event.request);
			if (res.ok || res.type === "opaque") c.put(event.request, res.clone());
			return res;
		} catch {
			return new Response("Offline", { status: 503 });
		}
	})());
});
