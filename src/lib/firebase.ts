import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAnalytics,
  isSupported as isAnalyticsSupported,
  type Analytics,
} from "firebase/analytics";
import {
  getMessaging,
  getToken,
  isSupported as isMessagingSupported,
  type Messaging,
} from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let appInstance: FirebaseApp | null = null;
let analyticsInstance: Analytics | null = null;

/**
 * Returns the singleton Firebase App instance, initializing it once.
 */
export function getFirebaseApp(): FirebaseApp {
  if (appInstance) return appInstance;
  appInstance = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return appInstance;
}

/**
 * Initializes and returns Firebase Analytics strictly on public browser pages.
 * Never collects or transmits patient or clinical PHI/PII data.
 */
export async function getPublicAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") {
    return null;
  }

  if (analyticsInstance) {
    return analyticsInstance;
  }

  try {
    const supported = await isAnalyticsSupported();
    if (!supported) {
      return null;
    }

    const app = getFirebaseApp();
    if (!firebaseConfig.measurementId) {
      return null;
    }

    analyticsInstance = getAnalytics(app);
    return analyticsInstance;
  } catch {
    return null;
  }
}

/**
 * Requests browser notification permission and returns an FCM registration token
 * when Firebase Messaging is supported and VAPID key is configured.
 */
export async function requestNotificationPermission(): Promise<string | null> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return null;
  }

  try {
    const supported = await isMessagingSupported();
    if (!supported) {
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      return null;
    }

    const app = getFirebaseApp();
    const messaging: Messaging = getMessaging(app);
    const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

    const registration =
      "serviceWorker" in navigator
        ? await navigator.serviceWorker.register("/firebase-messaging-sw.js")
        : undefined;

    const token = await getToken(messaging, {
      ...(vapidKey ? { vapidKey } : {}),
      ...(registration ? { serviceWorkerRegistration: registration } : {}),
    });

    return token || null;
  } catch {
    return null;
  }
}
