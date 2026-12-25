// Earlier versions of this site installed a service worker at this address. It kept showing old
// pages after an update. This replacement removes it, deletes its stored pages and reloads the
// open tabs once. The site no longer registers a service worker.
// Keep this file: a browser that still has the old worker only gets rid of it by finding this one.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        for (const name of await caches.keys()) await caches.delete(name)
        await self.registration.unregister()
        for (const client of await self.clients.matchAll({type: 'window'})) {
            client.navigate(client.url).catch(() => {})
        }
    })())
})
