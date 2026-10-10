import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "../firebase";
import { API_URL } from "../constants/api";
import { onMessage } from "firebase/messaging";

export async function registerAdminForPushNotifications() {
  try {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) {
      console.log("Browser push notifications are not supported.");
      return null;
    }

    const adminString = localStorage.getItem("admin");

    if (!adminString) {
      console.log("Admin details not found.");
      return null;
    }

    const admin = JSON.parse(adminString);
    const adminId = Number(admin.id);

    if (!adminId) {
      console.log("Admin ID not found.", admin);
      return null;
    }

    let permission = Notification.permission;

    if (permission !== "granted") {
      permission = await Notification.requestPermission();
    }

    if (permission !== "granted") {
      console.log("Notification permission was not granted.");
      return null;
    }

    const messaging = await getFirebaseMessaging();

    if (!messaging) {
      console.log("Firebase Messaging is not supported in this browser.");
      return null;
    }

    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js"
    );

    await navigator.serviceWorker.ready;

    const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;

    if (!vapidKey || vapidKey === "YOUR_VAPID_PUBLIC_KEY") {
      console.error("Set the actual VAPID public key in .env.");
      return null;
    }

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration,
    });

    if (!token) {
      console.log("Firebase did not return an FCM token.");
      return null;
    }

    console.log("ADMIN FCM TOKEN:", token);

    const response = await fetch(
      `${API_URL}/api/notifications/device-token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          platform: "web",
          deviceType: "Admin Web Browser",
          adminId,
        }),
      }
    );

    const data = await response.json();

    console.log("ADMIN FCM TOKEN REGISTER RESPONSE:", response.status);
    console.log("ADMIN FCM TOKEN REGISTER DATA:", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to register Admin FCM token.");
    }

    return token;
  } catch (error) {
    console.error("Admin FCM registration error:", error);
    return null;
  }
}

export async function listenForAdminForegroundNotifications(
  onNotification: (title: string, body: string) => void
) {
  const messaging = await getFirebaseMessaging();

  if (!messaging) {
    return () => {};
  }

  return onMessage(messaging, (payload) => {
    const title = payload.notification?.title || "SalonApp Admin";
    const body = payload.notification?.body || "";

    onNotification(title, body);
  });
}