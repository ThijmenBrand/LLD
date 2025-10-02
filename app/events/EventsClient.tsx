'use client';

import { useState } from "react";
import { Button } from "@heroui/button";
import EventCreationForm from "@/app/ui/components/events/EventCreationForm";
import EventList from "@/app/ui/components/events/EventList";
import { useRouter } from "next/navigation";
import type { Event } from "@/app/lib/types";

interface EventsClientProps {
    initialEvents: Event[];
}

export default function EventsClient({ initialEvents }: EventsClientProps) {
    const [showCreateForm, setShowCreateForm] = useState(false);
    const router = useRouter();

    const handleEventCreated = () => {
        setShowCreateForm(false);
        router.refresh(); // Refresh server component data
    };

    const handleRefresh = () => {
        router.refresh(); // Refresh server component data
    };

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Event Management</h1>
                <p className="text-gray-600 mb-6">
                    Create and manage your events for countdowns and reminders
                </p>

                {!showCreateForm && (
                    <Button
                        color="primary"
                        onPress={() => setShowCreateForm(true)}
                        className="mb-8"
                    >
                        + Create New Event
                    </Button>
                )}
            </div>

            {/* Create Event Form */}
            {showCreateForm && (
                <div className="mb-8">
                    <EventCreationForm
                        onEventCreated={handleEventCreated}
                        onCancel={() => setShowCreateForm(false)}
                    />
                </div>
            )}

            {/* Events List */}
            <EventList events={initialEvents} onRefresh={handleRefresh} />
        </div>
    );
}