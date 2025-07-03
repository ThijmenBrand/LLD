import { getTimeUntilNextMeeting } from "@/app/lib/clock";
import { Card, CardBody } from "@heroui/card"
import { useMemo } from "react";

export default function ComingUp() {
    const meeting = {
        name: "Hungary!",
        date: new Date('2025-07-21T09:00:00'),
    }

    const formatted = meeting.date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
    });

    const displayTimeUntil = useMemo(() => {
        const time = getTimeUntilNextMeeting(new Date(), meeting.date);
        const appendS = (value: number, text: string) => {
            return value === 1 ? text : `${text}s`;
        }
        if (time.weeks > 0) {
            return `${time.weeks} ${appendS(time.weeks, 'week')} and ${time.days} ${appendS(time.days, 'day')}`;
        }

        if (time.days > 0) {
            return `${time.days} ${appendS(time.days, 'day')} and ${time.hours} ${appendS(time.hours, 'hour')}`;
        }

        if (time.hours > 0) {
            return `${time.hours} ${appendS(time.hours, 'hour')} and ${time.minutes} ${appendS(time.minutes, 'minute')}`;
        }

        if (time.minutes > 0) {
            return `${time.minutes} ${appendS(time.minutes, 'minute')} and ${time.seconds} ${appendS(time.seconds, 'second')}`;
        }

        return `${time.seconds} ${appendS(time.seconds, 'second')}`;
    }, [meeting.date]);

    return (
        <div>
            <h1 className='font-semibold mb-4'>Next big thing!</h1>
            <Card shadow='none' radius='sm' className='mb-4 w-full max-w-md border border-gray-200 dark:border-gray-700'>
                <CardBody className='flex flex-col'>
                    <p className='text-gray-500 mb-2'><span className='text-fuchsia-500 font-semibold'>on {formatted}</span> ✈️ {displayTimeUntil} </p>
                    <p className='font-normal'>{meeting.name}</p>
                </CardBody>
            </Card>
        </div >
    )
}