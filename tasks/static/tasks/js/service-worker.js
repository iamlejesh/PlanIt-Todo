
const CACHE_NAME = "planit-static-v1";

// Activate the new service worker immediately.
self.addEventListener("install", (event) => {
    self.skipWaiting();
});

// Remove older PlanIt caches and take control of the website.
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter(
                        (name) =>
                            name.startsWith("planit-static-") &&
                            name !== CACHE_NAME
                    )
                    .map((name) => caches.delete(name))
            );
        }).then(() => self.clients.claim())
    );
});

// Return a simple offline page when a page cannot be reached.
function offlinePage() {
    return new Response(
        `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <meta name="theme-color" content="#2563eb">
            <title>Offline | PlanIt-Todo</title>
            <style>
                body {
                    margin: 0;
                    min-height: 100vh;
                    display: grid;
                    place-items: center;
                    padding: 24px;
                    box-sizing: border-box;
                    background: #f8fafc;
                    color: #172033;
                    font-family: Arial, sans-serif;
                    text-align: center;
                }
                main { max-width: 360px; }
                h1 { font-size: 25px; }
                p { line-height: 1.6; color: #64748b; }
                button {
                    padding: 12px 20px;
                    border: 0;
                    border-radius: 8px;
                    background: #2563eb;
                    color: white;
                    font-size: 15px;
                    cursor: pointer;
                }
            </style>
        </head>
        <body>
            <main>
                <h1>You're currently offline</h1>
                <p>
                    PlanIt-Todo needs an internet connection to load
                    your tasks. Please reconnect and try again.
                </p>
                <button onclick="location.reload()">Try again</button>
            </main>
        </body>
        </html>`,
        {
            headers: {
                "Content-Type": "text/html; charset=utf-8"
            }
        }
    );
}

// Handle requests without caching private pages or user data.
self.addEventListener("fetch", (event) => {
    const request = event.request;

    // Only handle GET requests from this website.
    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) {
        return;
    }

    // Website pages are never cached.
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request).catch(() => offlinePage())
        );
        return;
    }

    // Cache only static files.
    if (url.pathname.startsWith("/static/")) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response.ok && response.type === "basic") {
                        const responseToCache = response.clone();

                        event.waitUntil(
                            caches.open(CACHE_NAME).then((cache) => {
                                return cache.put(request, responseToCache);
                            })
                        );
                    }

                    return response;
                })
                .catch(async () => {
                    const cachedResponse = await caches.match(request);

                    if (cachedResponse) {
                        return cachedResponse;
                    }

                    return new Response("Offline: resource unavailable.", {
                        status: 503,
                        headers: {
                            "Content-Type": "text/plain; charset=utf-8"
                        }
                    });
                })
        );
    }
});
