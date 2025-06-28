self.addEventListener('push', function (event) {
    const data = event.data ? event.data.json() : {};
    const title = data.title || 'Notification';
    const options = {
        body: data.body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: '2',
        },
    };

    event.waitUntil(self.registration.showNotification(title, options))

    self.clients.matchAll({ type: 'window' }).then(function (clients) {
        clients.forEach(function (client) {
            client.postMessage({ type: 'REFRESH_PAGE' });
        })
    })
})

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({ type: 'window' }).then(function (clients) {
            if (clients.length > 0) {
                clients[0].focus();
                clients[0].postMessage({ type: REFRESH_PAGE });
            } else {
                self.clients.openWindow('/');
            }
        })
    )
})