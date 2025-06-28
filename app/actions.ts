'use server'

import webpush from 'web-push'
import { addSubscription, getSubscriptions, removeSubscription } from './api/subscriptions'
import { Subscription } from './lib/types';

export async function subscribeUser(sub: Subscription) {
    console.log('Subscribing user:', sub.userId);
    await addSubscription(sub);
    return { success: true };
}

export async function unsubscribeUser(sub: webpush.PushSubscription | null) {
    if (!sub) {
        throw new Error("could not unsubscribe user");
    }

    await removeSubscription(sub.endpoint);
    return { success: true };
}

export async function sendNotification(message: string) {
    const subscriptions: Subscription[] = await getSubscriptions();
    if (!subscriptions.length) {
        throw new Error('No subscriptions available');
    }

    const results: { endpoint: string, success: boolean, error?: string }[] = [];
    for (const sub of subscriptions) {
        try {
            await webpush.sendNotification({
                endpoint: sub.endpoint,
                expirationTime: sub.expirationTime,
                keys: sub.keys
            }, JSON.stringify({
                title: "Test notification",
                body: message,
                icon: "icon-192.png",
            }));
            results.push({ endpoint: sub.endpoint, success: true });
        } catch (error) {
            console.error('Error sending push notification:', error);
            results.push({ endpoint: sub.endpoint, success: false, error: 'Failed to send notification' });

        }
    }

    return results;
}