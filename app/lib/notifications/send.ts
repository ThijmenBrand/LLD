import webpush from 'web-push';
import { getSubscriptions } from "@/app/api/subscriptions";

export async function sendNotificationToUser(userId: string, payload: { title: string, body: string }) {
    webpush.setVapidDetails(
        'mailto:thijmen@ik.nu',
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
        process.env.VAPID_PRIVATE_KEY!
    )

    const subscriptions = await getSubscriptions();
    if (!subscriptions || subscriptions.length === 0) {
        throw new Error("No subscriptions found");
    }

    const userSubscriptions = subscriptions.filter(sub => sub.userId === userId).map(sub => ({
        endpoint: sub.endpoint,
        expirationTime: sub.expirationTime,
        keys: sub.keys,
    }));

    if (userSubscriptions.length === 0) {
        throw new Error(`No subscriptions found for user ${userId}`);
    }

    const notificationPayload = JSON.stringify({
        title: payload.title,
        body: payload.body,
    });

    for (const sub of userSubscriptions) {
        try {
            console.log(`sending notification to ${userId}`);
            await webpush.sendNotification(sub, notificationPayload);
        } catch (error) {
            console.error(`Failed to send notification to user ${userId}:`, error);
        }
    }
};