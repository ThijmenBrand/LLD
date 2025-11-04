"use client";

import { createEvent, deleteEvent, getEvents } from "@/app/events/actions";
import type { CreateEventRequest, Event } from "@/app/lib/types";
import EventList from "../ui/components/events/EventList";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@heroui/button";
import EventCreationForm from "../ui/components/events/EventCreationForm";

const CACHE_KEY = 'events_cache';

export default function EventsPage() {
    const [latestEvents, setEvents] = useState<Event[] | null>(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleEventsFetch = useCallback(async () => {
        const events = await getEvents();
        if (!events) {
            return;
        }

        setEvents(events);
        localStorage.setItem(CACHE_KEY, JSON.stringify(events));
    }, []);

    const handleCreateEvent = async (data: CreateEventRequest) => {
        setLoading(true);

        try {
            await createEvent(data);
        } catch (error) {
            console.error('Error creating event:', error);
            alert('Failed to create event');
            return;
        } finally {
            setLoading(false);
        }

        setShowCreateForm(false);
        handleEventsFetch();
    }

    const handleDeleteEvent = async (eventId: number) => {
        if (!confirm('Are you sure you want to delete this event?')) {
            return;
        }

        setLoading(true);
        try {
            await deleteEvent(eventId);
            handleEventsFetch();
        } catch (error) {
            console.error('Error deleting event:', error);
            alert('Failed to delete event');
        } finally {
            setLoading(false);
        }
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
                <div className="flex items-center justify-center gap-4 mb-4">
                    <Button color="secondary" onPress={() => (window.location.href = '/')}>
                        ← Back to Home
                    </Button>
                    <h1 className="text-3xl font-bold text-gray-900">Event Management</h1>
                </div>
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
                        loading={loading}
                    />
                </div>
            )}

            {/* Events List */}
            <EventList events={events} onRefresh={handleEventsFetch} onEventDelete={handleDeleteEvent} />
        </div>
    );
}