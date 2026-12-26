/* eslint-disable no-undef */
importScripts("https://www.gstatic.com/firebasejs/11.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDuvfWxJFWkbY4sE54hroBF2kqLasE1_xQ",
  authDomain: "dentists-web.firebaseapp.com",
  databaseURL: "https://dentists-web-default-rtdb.firebaseio.com",
  projectId: "dentists-web",
  storageBucket: "dentists-web.firebasestorage.app",
  messagingSenderId: "979182041401",
  appId: "1:979182041401:web:878675b301e777b27d90e8",
  measurementId: "G-76XTY5LQJ4",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || "BrightNest Dental";
  const options = {
    body: payload?.notification?.body || "You have a new appointment update.",
    icon: "/favicon.ico",
    data: payload?.data || {},
  };

  self.registration.showNotification(title, options);
});
