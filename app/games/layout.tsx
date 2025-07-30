"use client";

import React, { useEffect } from "react";
import PushNotificationManager from "../ui/components/pushNotification";
import { useAuth } from "../providers/authProvider";
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function GamesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { loading } = useAuth();
    const [isNavigating, setIsNavigating] = React.useState<boolean>(false);
    const [isLoaded, setIsLoaded] = React.useState<boolean>(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const handleDragEnd = (event: any, info: any) => {
        const swipeThreshold = 100; // Positive threshold for right swipe

        if (info.offset.x > swipeThreshold) {
            setIsNavigating(true);

            setTimeout(() => {
                router.push('/szandra');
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
            <AnimatePresence mode="wait">
                <motion.main
                    key="games-page"
                    className="relative flex flex-col min-h-screen overflow-hidden"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.1}
                    onDragEnd={handleDragEnd}
                    initial={{ x: isLoaded ? 0 : '100%' }}
                    animate={{
                        x: isNavigating ? '100%' : 0,
                        opacity: isNavigating ? 0.7 : 1
                    }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        duration: 0.3
                    }}
                >
                    {children}
                </motion.main>
            </AnimatePresence>
        </PushNotificationManager>
    )
}