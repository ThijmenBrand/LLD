"use client";

import { createEvent, getEvents } from "@/app/events/actions";
import type { CreateEventRequest, Event } from "@/app/lib/types";
import EventList from "../ui/components/events/EventList";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@heroui/button";
import EventCreationForm from "../ui/components/events/EventCreationForm";

const CACHE_KEY = 'events_cache';

export default function EventsPage() {
    const [latestEvents, setEvents] = useState<Event[] | null>(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [creatingEvent, setCreatingEvent] = useState(false);

    const handleEventsFetch = useCallback(async () => {
        const events = await getEvents();
        if (!events) {
            return;
        }

        setEvents(events);
        localStorage.setItem(CACHE_KEY, JSON.stringify(events));
    }, []);

    const handleCreateEvent = async (data: CreateEventRequest) => {
        setCreatingEvent(true);

        await createEvent(data);

        setCreatingEvent(false);
        setShowCreateForm(false);
        handleEventsFetch();
    }

    const events = latestEvents ?? [];

    useEffect(() => {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsedEvents = JSON.parse(cached) as Event[];
            setEvents(parsedEvents);
        }
    }, []);

    useEffect(() => {
        handleEventsFetch();
    }, [handleEventsFetch]);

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
                        onCreateEvent={handleCreateEvent}
                        onCancel={() => setShowCreateForm(false)}
                        loading={creatingEvent}
                    />
                </div>
            )}

            {/* Events List */}
            <EventList events={events} onRefresh={handleEventsFetch} />
        </div>
    );
}