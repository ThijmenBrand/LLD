'use client';

import { Card, CardBody } from "@heroui/card"
import { useMemo, useState, useEffect } from "react";
import { getTimeUntilNextMeeting } from "./time-convert";
import { fetchEvents, getNextUpcomingEvent } from "@/app/lib/events";
import type { Event } from "@/app/lib/types";

export default function ComingUp() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadEvents() {
            try {
                const eventsData = await fetchEvents();
                setEvents(eventsData);
            } catch (err) {
                setError('Failed to load events');
                console.error('Error loading events:', err);
            } finally {
                setLoading(false);
            }
        }

        loadEvents();
    }, []);

    const nextEvent = useMemo(() => {
        return getNextUpcomingEvent(events);
    }, [events]);

    // Calculate days left
    const daysLeft = useMemo(() => {
        if (!nextEvent) return 0;
        const now = new Date();
        const eventDate = new Date(nextEvent.eventDate);
        const diff = eventDate.getTime() - now.getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    }, [nextEvent]);

    if (loading) {
        return (
            <div className="flex justify-center w-full mt-4">
                <div className="z-10 flex items-center bg-white rounded-2xl shadow-md px-8 py-6 w-full max-w-2xl">
                    <div className="flex items-center justify-center w-full">
                        <span className="text-gray-500">Loading upcoming events...</span>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !nextEvent) {
        return (
            <div className="flex justify-center w-full mt-4">
                <div className="z-10 flex items-center bg-white rounded-2xl shadow-md px-8 py-6 w-full max-w-2xl">
                    <div className="flex items-center justify-center w-full">
                        <span className="text-gray-500">
                            {error || 'No upcoming events scheduled'}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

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
                        <span className="text-xl font-semibold text-gray-700">{nextEvent.title}</span>
                        {nextEvent.description && (
                            <span className="text-sm text-gray-500 mt-1">{nextEvent.description}</span>
                        )}
                        <span className="text-xs text-gray-400 mt-2 capitalize">
                            {nextEvent.eventType} • {new Date(nextEvent.eventDate).toLocaleDateString('en-US', {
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