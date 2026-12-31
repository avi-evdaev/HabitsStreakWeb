// Replaces the service worker of the app that used to live here. That one answers from files saved
// on the device, so without this an installed copy would never notice the move.
// It does not touch the saved files: the app at the new address shares the same storage.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) {
      const rest = client.url.startsWith(self.registration.scope) ? client.url.slice(self.registration.scope.length) : "";
      await client.navigate("/PROductive/" + rest);
    }
  })());
});
