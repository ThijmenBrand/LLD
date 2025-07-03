"use server";

import { Subscription } from '@/app/lib/types';
import webpush from 'web-push';

export async function sendNotificationToUser(subscription: Subscription, payload: { title: string, body: string }) {
    webpush.setVapidDetails(
        'mailto:thijmen@ik.nu',
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
        process.env.VAPID_PRIVATE_KEY!
    )

    console.log(`Sending notification to user ${subscription.userId} with endpoint: ${subscription.endpoint}`);

    const sub = {
        endpoint: subscription.endpoint,
        expirationTime: subscription.expirationTime,
        keys: subscription.keys,
    }

    const notificationPayload = JSON.stringify({
        title: payload.title,
        body: payload.body,
    });

    try {
        console.log(`sending notification to ${subscription.userId} with payload:`, notificationPayload);
        await webpush.sendNotification(sub, notificationPayload);
    } catch (error) {
        console.error(`Failed to send notification to user ${subscription.userId}:`, error);
    }
};