'use client';

import { useState } from "react";
import { Button } from "@heroui/button";
import EventCreationForm from "@/app/ui/components/events/EventCreationForm";
import EventList from "@/app/ui/components/events/EventList";

export default function EventsPage() {
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleEventCreated = () => {
        setShowCreateForm(false);
        setRefreshKey(prev => prev + 1); // Trigger refresh of event list
    };

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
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
            <EventList key={refreshKey} onRefresh={handleRefresh} />
        </div>
    );
}