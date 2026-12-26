import { getAdminFirestore, getAdminMessaging } from "@/lib/firebase-admin";

export async function notifyStaffViaPush(payload: {
  title: string;
  body: string;
  url?: string;
}): Promise<{ sent: number }> {
  try {
    const db = getAdminFirestore();
    const snap = await db.collection("staffPushTokens").get();
    const tokens = snap.docs
      .map((d) => d.data()?.token as string | undefined)
      .filter((t): t is string => Boolean(t));

    if (tokens.length === 0) {
      return { sent: 0 };
    }

    const messaging = getAdminMessaging();
    const res = await messaging.sendEachForMulticast({
      tokens,
      notification: {
        title: payload.title,
        body: payload.body,
      },
      data: {
        url: payload.url || "/admin/notifications",
      },
    });

    return { sent: res.successCount };
  } catch (error) {
    console.error("[staff-push] Push send skipped/failed:", error);
    return { sent: 0 };
  }
}
