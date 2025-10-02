"use client";

import React, { useState } from "react";
import PushNotificationManager from "../ui/components/pushNotification";
import { useAuth } from "../providers/authProvider";
import { useRouter } from "next/navigation";

export default function SzandraLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [isNavigating, setIsNavigating] = useState<boolean>(false);
    const [isLoaded, setIsLoaded] = useState<boolean>(false);
    const { loading } = useAuth();

    React.useEffect(() => {
        router.prefetch('/games');

        setIsLoaded(true);
    }, []);

    const handleDragEnd = (event: any, info: any) => {
        if (loading) return;

        const swipeThreshold = -100; // Minimum distance to trigger page change

        if (info.offset.x < swipeThreshold) {
            setIsNavigating(true);

            setTimeout(() => {
                router.push('/games');
            }, 150);
        }
    }

    if (loading) {
        return (
            <div>
                <p className="text-center text-gray-500 mt-20">Loading...</p>
                <div className="flex justify-center mt-4">
                    <img
                        src="/szandra-pf.jpeg"
                        alt="Szandra"
                        className="rounded-full w-24 h-24 object-cover"
                        width={96}
                        height={96}
                    />
                </div>
            </div>
        )
    }

    return (
        <PushNotificationManager>
            {children}
        </PushNotificationManager>
    )
}