importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAytxNhUuV0E5_y9q17ubbuKZvX82nid4g",
  authDomain: "medvaid.firebaseapp.com",
  projectId: "medvaid",
  storageBucket: "medvaid.firebasestorage.app",
  messagingSenderId: "1047873063498",
  appId: "1:1047873063498:web:6c9b48a2f8952c00b0b4b3",
  measurementId: "G-E0GWVE6M5T"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "MedVaid New Case";
  const options = {
    body: payload.notification?.body || "Navo case aavi gayo chhe! Open karine solve karo.",
  };
  self.registration.showNotification(title, options);
});
