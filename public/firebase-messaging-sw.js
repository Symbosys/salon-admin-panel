importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCHmu1GAvr6xnTrXX4j2AF-_7utzPc_kEo",
  authDomain: "salonapp-da00a.firebaseapp.com",
  projectId: "salonapp-da00a",
  storageBucket: "salonapp-da00a.firebasestorage.app",
  messagingSenderId: "937804848747",
  appId: "1:937804848747:web:2ed1ed1f68faac205b1b2e",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "SalonApp Admin";
  const options = {
    body: payload.notification?.body || "",
    icon: "/favicon.ico",
    data: payload.data || {},
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = event.notification.data?.screen
    ? `/${event.notification.data.screen}`
    : "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) {
          client.focus();
          client.navigate(targetUrl);
          return;
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});