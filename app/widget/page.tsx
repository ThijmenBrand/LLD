"use client";

import { useCallback, useEffect, useState } from "react";
import { getNextUpcomingEvent } from "../events/actions";
import { Event } from "../lib/types";
import { calculateDaysLeft, formatEventDate } from "../ui/components/comingUp/time-convert";

const CACHE_KEY = "comingUpEventCache";

export default function WidgetPage() {
  const [comingUpEvent, setComingUpEvent] = useState<Event | null>(null);

  const handleEventFetch = useCallback(async () => {
    const event = await getNextUpcomingEvent();
    if (!event) {
      return;
    }

    setComingUpEvent(event);
    localStorage.setItem(CACHE_KEY, JSON.stringify(event));
  }, []);

  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsedEvent = JSON.parse(cached) as Event;
      setComingUpEvent(parsedEvent);
    }
  }, []);

  useEffect(() => {
    handleEventFetch();
  }, [handleEventFetch]);

  const daysLeft = comingUpEvent ? calculateDaysLeft(comingUpEvent.eventDate) : 0;
  // simple progress for ring (assumes 30 days full circle)
  const progress = Math.max(0, Math.min(1, daysLeft / 30));
  const truncatedTitle = (maxLength: number, title?: string) => {
    if (!title) return "";

    if (title.length <= maxLength) return title;
    return title.slice(0, maxLength - 1) + "…";
  };

  return (
    <div className="p-6">
      <h1>Select a widget</h1>
      <p>These are all widgets you can choose baby ❤️</p>
      {/* Home screen widget */}
      <div className="mt-5">
        <div className="w-80 h-80 rounded-3xl overflow-hidden relative shadow-lg">
          {/* Background image — replace /widget.jpg with your image in /public */}
          <img src="/widget.jpeg" alt="widget background" className="absolute inset-0 w-full h-full object-cover" />

          {/* soft radial darkening so white text is readable */}
          <div className="absolute inset-0 bg-black/40" />

          {/* large countdown number top-left */}
          <div className="absolute top-4 left-4 text-white">
            <div className="text-6xl font-extrabold leading-none drop-shadow-md">{daysLeft}</div>
            <div className="mt-1 text-sm opacity-80">days</div>
          </div>

          {/* bottom gradient and text */}
          <div className="absolute left-0 right-0 bottom-0 px-5 pb-6 pt-20 bg-gradient-to-t from-black/60 to-transparent">
            <div className="text-white text-2xl font-bold drop-shadow-md flex items-center gap-2">{comingUpEvent?.title}</div>
            <div className="text-white/90 mt-1 text-lg">
              {comingUpEvent?.eventType} • {formatEventDate(comingUpEvent?.eventDate || "")}
            </div>
          </div>
        </div>
        {/* Lock screen preview */}
        <div className="mt-4 flex items-center gap-4">
          {/* small square representing lock-screen widget */}
          <div className="w-20 h-20 rounded-2xl flex flex-col bg-black items-center justify-center text-white shadow-md">
            {/* Circular progress + number */}
            <div className="relative w-12 h-12">
              <svg viewBox="0 0 36 36" className="w-12 h-12">
                <defs />
                <circle cx="18" cy="18" r="16" className="text-white" strokeWidth="3" fill="none" stroke="rgba(199, 199, 199, 0.64)" />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  strokeWidth="3"
                  fill="none"
                  stroke="#ffffffff"
                  strokeDasharray={`${Math.round(100 * progress)}, 100`}
                  strokeLinecap="round"
                  style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                />
              </svg>

              {/* number in center */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-xl font-semibold leading-none">{daysLeft}</span>
              </div>
            </div>
            {/* label next to the small widget (truncated like in the screenshot) */}
            <div className="max-w-[120px] overflow-hidden mt-2">
              <div>
                <p className="text-[10px] font-medium text-white truncate whitespace-nowrap">{truncatedTitle(15, comingUpEvent?.title)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
