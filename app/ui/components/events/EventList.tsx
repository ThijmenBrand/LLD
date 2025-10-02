'use client';

import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { fetchEvents, deleteEvent } from "@/app/lib/events";
import type { Event } from "@/app/lib/types";

interface EventListProps {
    onRefresh?: () => void;
}

export default function EventList({ onRefresh }: EventListProps) {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const loadEvents = async () => {
        try {
            setLoading(true);
            const eventsData = await fetchEvents();
            setEvents(eventsData);
            setError(null);
        } catch (err) {
            setError('Failed to load events');
            console.error('Error loading events:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEvents();
    }, []);

    const handleDelete = async (eventId: number) => {
        if (!confirm('Are you sure you want to delete this event?')) {
            return;
        }

        try {
            setDeletingId(eventId);
            await deleteEvent(eventId);
            await loadEvents(); // Reload the list
            onRefresh?.();
        } catch (err) {
            console.error('Error deleting event:', err);
            alert('Failed to delete event');
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    };

    const getEventTypeColor = (type: string) => {
        switch (type) {
            case 'meeting': return 'bg-blue-100 text-blue-800';
            case 'milestone': return 'bg-green-100 text-green-800';
            case 'reminder': return 'bg-yellow-100 text-yellow-800';
            case 'celebration': return 'bg-pink-100 text-pink-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const isEventPast = (dateString: string) => {
        return new Date(dateString) < new Date();
    };

    if (loading) {
        return (
            <Card className="max-w-4xl mx-auto">
                <CardBody>
                    <div className="text-center py-8">
                        <span className="text-gray-500">Loading events...</span>
                    </div>
                </CardBody>
            </Card>
        );
    }

    if (error) {
        return (
            <Card className="max-w-4xl mx-auto">
                <CardBody>
                    <div className="text-center py-8">
                        <span className="text-red-500">{error}</span>
                        <Button
                            variant="ghost"
                            onPress={loadEvents}
                            className="mt-4 block mx-auto"
                        >
                            Try Again
                        </Button>
                    </div>
                </CardBody>
            </Card>
        );
    }

    return (
        <Card className="max-w-4xl mx-auto">
            <CardHeader className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">All Events</h3>
                <Button variant="ghost" onPress={loadEvents} size="sm">
                    Refresh
                </Button>
            </CardHeader>
            <CardBody>
                {events.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        No events found. Create your first event!
                    </div>
                ) : (
                    <div className="space-y-3">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className={`border rounded-lg p-4 ${isEventPast(event.eventDate) ? 'bg-gray-50 opacity-75' : 'bg-white'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <h4 className={`font-semibold ${isEventPast(event.eventDate) ? 'text-gray-600' : 'text-gray-900'
                                                }`}>
                                                {event.title}
                                            </h4>
                                            <span className={`px-2 py-1 text-xs rounded-full capitalize ${getEventTypeColor(event.eventType)
                                                }`}>
                                                {event.eventType}
                                            </span>
                                            {isEventPast(event.eventDate) && (
                                                <span className="px-2 py-1 text-xs rounded-full bg-gray-200 text-gray-600">
                                                    Past
                                                </span>
                                            )}
                                        </div>
                                        {event.description && (
                                            <p className={`text-sm mb-2 ${isEventPast(event.eventDate) ? 'text-gray-500' : 'text-gray-600'
                                                }`}>
                                                {event.description}
                                            </p>
                                        )}
                                        <p className={`text-xs ${isEventPast(event.eventDate) ? 'text-gray-400' : 'text-gray-500'
                                            }`}>
                                            📅 {formatDate(event.eventDate)}
                                        </p>
                                    </div>
                                    <div className="ml-4">
                                        <Button
                                            color="danger"
                                            variant="ghost"
                                            size="sm"
                                            onPress={() => handleDelete(event.id)}
                                            isLoading={deletingId === event.id}
                                            disabled={deletingId !== null}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardBody>
        </Card>
    );
}