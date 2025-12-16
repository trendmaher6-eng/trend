importScripts(
    'https://www.gstatic.com/firebasejs/9.10.0/firebase-app-compat.js'
)
importScripts(
    'https://www.gstatic.com/firebasejs/9.10.0/firebase-messaging-compat.js'
)
firebase.initializeApp({
    "apiKey": "AIzaSyBNKlRc9m314fRjhnmCGxgYFBruVZgFLCE",
    "authDomain": "mahertrends.firebaseapp.com",
    "projectId": "mahertrends",
    "storageBucket": "mahertrends.firebasestorage.app",
    "messagingSenderId": "1019482839305",
    "appId": "1:1019482839305:web:f7c36249b9b1c351d75bd8",
    "measurementId": "G-Z1TK6WFNS9"
})

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging()

self.addEventListener('notificationclick', function(event) {
    event.notification.close()
    self.clients.openWindow(event.notification.data.data.url)
})

self.addEventListener('push', (event) => {
    let data = {}

    if (event.data) {
        try {
            data = event.data.json()
        } catch {}
    }

    if (data.data && data.data.title) {
        self.registration.showNotification(data.data.title, {
            body: data.data.body,
            icon: data.data.icon,
            data
        })
    }
})