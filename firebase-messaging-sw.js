// خدمة إشعارات Firebase لنسخة الويب.
//
// الملف ده بيتنسخ زي ما هو لجذر بناء الويب، فعلى GitHub Pages
// بيبقى تحت مسار التطبيق الفرعي /arabity-car/ وبيتسجل بنفس
// النطاق. التطبيق بيطلب التسجيل بمسار نسبي
// "firebase-messaging-sw.js" عشان ما يروحش لجذر الدومين.
//
// قيم الإعداد دي عامة للعميل، مش أسرار.

importScripts(
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyBxpnJAWe6i5kXXxq-a8soR0rXtbE3pcr0",
  authDomain: "arabity-app.firebaseapp.com",
  projectId: "arabity-app",
  storageBucket: "arabity-app.firebasestorage.app",
  messagingSenderId: "364610896546",
  appId: "1:364610896546:web:27a1532f54cb9ca7e78dfb",
});

const messaging = firebase.messaging();

// إشعار وصل والمتصفح مقفول أو التطبيق في الخلفية.
messaging.onBackgroundMessage((payload) => {
  const title =
    (payload.notification && payload.notification.title) ||
    (payload.data && payload.data.title) ||
    "عربيتي";
  const body =
    (payload.notification && payload.notification.body) ||
    (payload.data && payload.data.body) ||
    "عندك تذكير جديد من عربيتي.";
  const link =
    (payload.fcmOptions && payload.fcmOptions.link) ||
    (payload.data && payload.data.link) ||
    self.registration.scope;

  self.registration.showNotification(title, {
    body,
    icon: "icons/Icon-192.png",
    badge: "icons/Icon-192.png",
    dir: "rtl",
    lang: "ar",
    data: { link },
  });
});

// الضغط على الإشعار يفتح التطبيق، أو يركز على نافذته لو مفتوحة.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const link =
    (event.notification.data && event.notification.data.link) ||
    self.registration.scope;

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((windowClients) => {
        for (const client of windowClients) {
          if (client.url.startsWith(self.registration.scope)) {
            return client.focus();
          }
        }
        return clients.openWindow(link);
      })
  );
});
