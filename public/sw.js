self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      if (typeof caches !== "undefined") {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      }
      await self.registration.unregister();
      const windowClients = await self.clients.matchAll({ type: "window" });
      for (const client of windowClients) {
        if ("navigate" in client && typeof client.navigate === "function") {
          client.navigate(client.url);
        }
      }
    })()
  );
});
