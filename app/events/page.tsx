import { getEvents } from "@/app/actions/events";
import EventsClient from "./EventsClient";
import type { Event } from "@/app/lib/types";

export default async function EventsPage() {
    let events: Event[] = [];

    try {
        events = await getEvents();
    } catch (err) {
        console.error('Error loading events:', err);
    }

    return <EventsClient initialEvents={events} />;
}