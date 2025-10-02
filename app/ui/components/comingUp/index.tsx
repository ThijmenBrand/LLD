import { Card, CardBody } from "@heroui/card"
import { getNextUpcomingEvent } from "@/app/actions/events";
import type { Event } from "@/app/lib/types";

function calculateDaysLeft(eventDate: string): number {
    const now = new Date();
    const event = new Date(eventDate);
    const diff = event.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export default async function ComingUp() {
    let nextEvent: Event | null = null;
    let error: string | null = null;

    try {
        nextEvent = await getNextUpcomingEvent();
    } catch (err) {
        error = 'Failed to load events';
        console.error('Error loading events:', err);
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

    const daysLeft = calculateDaysLeft(nextEvent.eventDate);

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