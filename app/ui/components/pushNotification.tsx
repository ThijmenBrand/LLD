"use client"

import { getUser } from "@/app/actions/auth"
import { addSubscription } from "@/app/api/subscriptions";
import { Subscription } from "@/app/lib/types";
import { urlBase64ToUint8Array } from "@/app/lib/util"
import { useEffect, useState } from "react"

export async function subscribeUser(sub: Subscription) {
    console.log('Subscribing user:', sub.userId);
    await addSubscription(sub);
    return { success: true };
}

export default function PushNotificationManager({ children }: { children: React.ReactNode }) {
    const [isSupported, setIsSupported] = useState(true)
    const [subscription, setSubscription] = useState<PushSubscription | null>(
        null
    )
    const [prompted, setPrompted] = useState(false);


    useEffect(() => {
        if (subscription) {
            console.log("Current subscription:", subscription)
        }

        if (isSupported && !subscription) {
            console.log("No subscription found, prompting user to subscribe.")
            subscribeToPush()
        }
    }, [subscription, isSupported])

    useEffect(() => {
        if ('serviceWorker' in navigator && 'PushManager' in window) {
            setIsSupported(true)
            registerServiceWorker()
        }
    }, [])

    async function registerServiceWorker() {
        const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/',
            updateViaCache: 'none',
        })

        const sub = await registration.pushManager.getSubscription()
        setSubscription(sub)
    }

    async function subscribeToPush() {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
            return;
        }

        const registration = await navigator.serviceWorker.ready
        const sub = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(
                process.env.VAPID_PUBLIC_KEY!
            ),
        })
        setSubscription(sub)

        const userId = await getUser();
        if (!userId) {
            throw new Error("user not authenticated!");
        }

        const serializedSub = JSON.parse(JSON.stringify(sub))
        serializedSub["userId"] = userId;

        await subscribeUser(serializedSub)
    }

    if (!isSupported) {
        return <p>Push notifications are not supported in this browser.</p>
    }

    if (!subscription && !prompted) {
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