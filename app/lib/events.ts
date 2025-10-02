'use client';

import { Event, CreateEventRequest, UpdateEventRequest } from "@/app/lib/types";

const API_BASE = '/api/events';

export async function fetchEvents(): Promise<Event[]> {
    try {
        const response = await fetch(API_BASE);
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Failed to fetch events');
        }

        return data.events || [];
    } catch (error) {
        console.error('Error fetching events:', error);
        throw error;
    }
}

export async function fetchEvent(id: number): Promise<Event> {
    try {
        const response = await fetch(`${API_BASE}/${id}`);
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Failed to fetch event');
        }

        return data.event;
    } catch (error) {
        console.error('Error fetching event:', error);
        throw error;
    }
}

export async function createEvent(eventData: CreateEventRequest): Promise<Event> {
    try {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(eventData),
        });

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Failed to create event');
        }

        return data.event;
    } catch (error) {
        console.error('Error creating event:', error);
        throw error;
    }
}

export async function updateEvent(id: number, eventData: UpdateEventRequest): Promise<Event> {
    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(eventData),
        });

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Failed to update event');
        }

        return data.event;
    } catch (error) {
        console.error('Error updating event:', error);
        throw error;
    }
}

export async function deleteEvent(id: number): Promise<void> {
    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'DELETE',
        });

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Failed to delete event');
        }
    } catch (error) {
        console.error('Error deleting event:', error);
        throw error;
    }
}

export function getNextUpcomingEvent(events: Event[]): Event | null {
    const now = new Date();
    const upcomingEvents = events
        .filter(event => new Date(event.eventDate) > now)
        .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());

    return upcomingEvents.length > 0 ? upcomingEvents[0] : null;
}

export function getEventsForToday(events: Event[]): Event[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return events.filter(event => {
        const eventDate = new Date(event.eventDate);
        return eventDate >= today && eventDate < tomorrow;
    });
}

export function getUpcomingEvents(events: Event[], daysAhead = 7): Event[] {
    const now = new Date();
    const futureDate = new Date(now);
    futureDate.setDate(futureDate.getDate() + daysAhead);

    return events
        .filter(event => {
            const eventDate = new Date(event.eventDate);
            return eventDate > now && eventDate <= futureDate;
        })
        .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
}