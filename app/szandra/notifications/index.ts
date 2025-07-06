"use server";

import { getSubscriptions } from "../subscriptions";
import { sendNotificationToUser } from "./sendNotification";

export async function sendMessageNotification(userId: string, message: string) {
    const subscriptions = await getSubscriptions();
    if (!subscriptions || subscriptions.length === 0) {
        return;
    }

    const sendTo = subscriptions.filter(sub => sub.userId !== userId);
    for (const sub of sendTo) {
        await sendNotificationToUser(sub, {
            title: `New message from ${userId}`,
            body: message,
        });
    };
}