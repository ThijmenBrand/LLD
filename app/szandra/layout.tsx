"use client";

import React from "react";
import PushNotificationManager from "../ui/components/pushNotification";
import { useAuth } from "../providers/authProvider";

export default function SzandraLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { loading } = useAuth();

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