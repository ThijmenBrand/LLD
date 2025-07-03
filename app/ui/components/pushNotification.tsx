"use client"

import api from "@/app/lib/api"
import { urlBase64ToUint8Array } from "@/app/lib/util"
import { useAuth } from "@/app/providers/authProvider"
import { useEffect, useState } from "react"



export default function PushNotificationManager({ children }: { children: React.ReactNode }) {
    const [isSupported, setIsSupported] = useState(true);
    const [subscription, setSubscription] = useState<PushSubscription | null>(null);
    const { userId } = useAuth();

    async function subscribeUser(sub: PushSubscription) {
        const serializedSub = JSON.parse(JSON.stringify(sub));
        serializedSub["userId"] = userId;

        const response = await api.post('/subscriptions', {
            subscription: serializedSub,
        });

        if (!response) {
            throw new Error('Failed to subscribe user');
        }

        return response;
    }

    async function subscribeToPush() {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;

        const registration = await navigator.serviceWorker.ready
        const sub = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(
                process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
            ),
        })
        setSubscription(sub)

        await subscribeUser(sub)
    }


    async function manageSubscription(): Promise<void> {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
            return setIsSupported(false);
        };

        const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/',
            updateViaCache: 'none',
        })

        // check if the user has already subscribed
        const sub = await registration.pushManager.getSubscription();
        if (sub) {
            setSubscription(sub);
            await subscribeUser(sub);
            return;
        }

        // if not subscribed, prompt the user
        await subscribeToPush();
    }

    useEffect(() => {
        manageSubscription();
    }, []);

    if (!isSupported) {
        return <p>Push notifications are not supported in this browser.</p>
    }

    if (!subscription) {
        return (
            <div>
                <button
                    className="rounded bg-fuchsia-600 px-4 py-2 text-white"
                    onClick={subscribeToPush}
                >
                    Enable Notifications
                </button>
                {children}
            </div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}