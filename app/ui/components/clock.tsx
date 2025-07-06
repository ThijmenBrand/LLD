import { useEffect, useMemo, useState } from "react";
import { Conditional } from "./conditional"
import { getTimeUntilNextMeeting } from "./comingUp/time-convert";

export function Clock() {
    const [time, setTime] = useState<Date>(new Date());
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
        setMounted(true);
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const dateWeSeeEachOther = new Date('2025-07-21:09:00:00'); // Example date, change as needed

    const formattedTime = useMemo<{ weeks: number, days: number, hours: number, minutes: number, seconds: number }>(() => {
        if (!mounted) {
            return {
                weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0
            };
        }

        return getTimeUntilNextMeeting(time, dateWeSeeEachOther);
    }, [time, mounted]);

    const together = useMemo(() => {
        return dateWeSeeEachOther.getTime() <= time.getTime();
    }, [dateWeSeeEachOther, time]);

    return (
        <div>
            <Conditional showWhen={together}>
                <span className='flex flex-col items-center justify-center mt-4'>
                    <h1 className='text-2xl'>🎉</h1>
                    <h2 className='text-2xl'>We are together!</h2>
                </span>
            </Conditional>

            <Conditional showWhen={!together}>
                <span className='flex flex-col items-center justify-center mt-4'>
                    <h1 className='text-lg'>Time until we see each other</h1>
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