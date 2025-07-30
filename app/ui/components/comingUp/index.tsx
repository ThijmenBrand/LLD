import { Card, CardBody } from "@heroui/card"
import { useMemo } from "react";
import { getTimeUntilNextMeeting } from "./time-convert";

export default function ComingUp() {
    const meeting = {
        name: "Reunited in the Netherlands!!",
        date: new Date('2025-08-10T16:00:00'),
    }

    const formatted = meeting.date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
    });

    // Calculate days left
    const daysLeft = useMemo(() => {
        const now = new Date();
        const diff = meeting.date.getTime() - now.getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    }, [meeting.date]);

    return (
        <div className="flex justify-center w-full mt-4">
            <div className="z-10 flex items-center bg-white rounded-2xl shadow-md px-8 py-6 w-full max-w-2xl">
                {/* Days left */}
                <div className="flex flex-col items-center justify-center mr-8">
                    <span className="text-4xl font-bold text-fuchsia-500 leading-none">{daysLeft}</span>
                    <span className="text-gray-400 text-sm font-semibold mt-1">days left</span>
                </div>
                {/* Event name */}
                <div className="flex-1 flex items-center">
                    <span className="text-xl font-semibold text-gray-700">{meeting.name}</span>
                </div>
            </div>
        </div >
    )
}