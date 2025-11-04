import { Clock } from "./clock";
import { getNextUpcomingEvent } from "@/app/events/actions";

export default async function ClockWrapper() {
    let nextEvent = null;

    try {
        nextEvent = await getNextUpcomingEvent();
    } catch (err) {
        console.error('Error loading next event for clock:', err);
    }

    return <Clock nextEvent={nextEvent} />;
}