import React from "react";
import PushNotificationManager from "../ui/components/pushNotification";

export default function SzandraLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (<PushNotificationManager>
        {children}
    </PushNotificationManager>)
}