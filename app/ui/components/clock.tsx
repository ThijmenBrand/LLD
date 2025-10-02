'use client';

import { useEffect, useMemo, useState } from "react";
import { Conditional } from "./conditional"
import { getTimeUntilNextMeeting } from "./comingUp/time-convert";
import { fetchEvents, getNextUpcomingEvent } from "@/app/lib/events";
import type { Event } from "@/app/lib/types";

export function Clock() {
    const [time, setTime] = useState<Date>(new Date());
    const [mounted, setMounted] = useState<boolean>(false);
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setMounted(true);
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        async function loadEvents() {
            try {
                const eventsData = await fetchEvents();
                setEvents(eventsData);
            } catch (err) {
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

    const formattedTime = useMemo<{ weeks: number, days: number, hours: number, minutes: number, seconds: number }>(() => {
        if (!mounted || !nextEvent) {
            return {
                weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0
            };
        }

        const eventDate = new Date(nextEvent.eventDate);
        return getTimeUntilNextMeeting(time, eventDate);
    }, [time, mounted, nextEvent]);

    const together = useMemo(() => {
        if (!nextEvent) return false;
        const eventDate = new Date(nextEvent.eventDate);
        return eventDate.getTime() <= time.getTime();
    }, [nextEvent, time]);

    if (loading) {
        return (
            <div className='flex flex-col items-center justify-center mt-4'>
                <span className='text-gray-500'>Loading events...</span>
            </div>
        );
    }

    if (!nextEvent) {
        return (
            <div className='flex flex-col items-center justify-center mt-4'>
                <span className='text-gray-500'>No upcoming events</span>
            </div>
        );
    }

    return (
        <div>
            <Conditional showWhen={together}>
                <span className='flex flex-col items-center justify-center mt-4'>
                    <h1 className='text-2xl'>🎉</h1>
                    <h2 className='text-2xl'>{nextEvent.title}</h2>
                    <p className='text-sm text-gray-600 mt-2'>The event is happening now!</p>
                </span>
            </Conditional>

            <Conditional showWhen={!together}>
                <span className='flex flex-col items-center justify-center mt-4'>
                    <h1 className='text-lg'>Time until {nextEvent.title}</h1>
                    <span className='flex flex-row items-center justify-center gap-4 mt-2 text-center'>
                        <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.weeks}</div><p className='font-semibold mr-1'>weeks</p></span>
                        <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.days}</div><p className='font-semibold mr-1'>days</p></span>
                        <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.hours}</div><p className='font-semibold mr-1'>hours</p></span>
                        <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.minutes}</div><p className='font-semibold mr-1'>minutes</p></span>
                        <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.seconds}</div><p className='font-semibold mr-1'>seconds</p></span>
                    </span>
                </span>
            </Conditional>
        </div>
    );
}