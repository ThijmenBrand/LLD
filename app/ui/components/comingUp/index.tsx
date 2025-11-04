"use client"

import { getNextUpcomingEvent } from "@/app/events/actions";
import type { Event } from "@/app/lib/types";
import { useCallback, useEffect, useState } from "react";

function calculateDaysLeft(eventDate: string): number {
    const now = new Date();
    const event = new Date(eventDate);
    const diff = event.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

const CACHE_KEY = "comingUpEventCache";

export default function ComingUp() {
    const [comingUpEvent, setComingUpEvent] = useState<Event | null>(null);

    const handleEventFetch = useCallback(async () => {
        const event = await getNextUpcomingEvent();
        if (!event) {
            return;
        }

        setComingUpEvent(event);
        localStorage.setItem(CACHE_KEY, JSON.stringify(event));
    }, []);

    useEffect(() => {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsedEvent = JSON.parse(cached) as Event;
            setComingUpEvent(parsedEvent);
        }
    }, []);

    useEffect(() => {
        handleEventFetch();
    }, [handleEventFetch]);

    if (!comingUpEvent) {
        return (
            <div className="flex justify-center w-full mt-4">
                <div className="z-10 flex items-center bg-white rounded-2xl shadow-md px-8 py-6 w-full max-w-2xl">
                    <div className="flex items-center justify-center w-full">
                        <span className="text-gray-500">
                            {'No upcoming events scheduled'}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    const daysLeft = calculateDaysLeft(comingUpEvent.eventDate);

    return (
        <div className="flex justify-center w-full mt-4">
            <div className="z-10 flex items-center bg-white rounded-2xl shadow-md px-8 py-6 w-full max-w-2xl">
                {/* Days left */}
                <div className="flex flex-col items-center justify-center mr-8">
                    <span className="text-4xl font-bold text-fuchsia-500 leading-none">{daysLeft}</span>
                    <span className="text-gray-400 text-sm font-semibold mt-1">days left</span>
                </div>
                {/* Event details */}
                <div className="flex-1">
                    <div className="flex flex-col">
                        <span className="text-xl font-semibold text-gray-700">{comingUpEvent.title}</span>
                        {comingUpEvent.description && (
                            <span className="text-sm text-gray-500 mt-1">{comingUpEvent.description}</span>
                        )}
                        <span className="text-xs text-gray-400 mt-2 capitalize">
                            {comingUpEvent.eventType} • {new Date(comingUpEvent.eventDate).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                            })}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}