'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Image } from "@heroui/react";

export default function HomePage() {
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

    // Safari does not support 'YYYY-MM-DD:HH:mm:ss' format, so use 'T' as separator
    // and ensure the date string is in ISO 8601 format
    const safariSafeDate = new Date('2025-07-21T09:00:00');
    const targetDate = isNaN(safariSafeDate.getTime()) ? dateWeSeeEachOther : safariSafeDate;
    const timeDifference = targetDate.getTime() - time.getTime();

    const totalSeconds = Math.max(0, Math.floor(timeDifference / 1000));
    const weeks = Math.floor(totalSeconds / (7 * 24 * 60 * 60));
    const days = Math.floor((totalSeconds % (7 * 24 * 60 * 60)) / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    return {
      weeks: weeks >= 0 ? weeks : 0,
      days: days >= 0 ? days : 0,
      hours: hours >= 0 ? hours : 0,
      minutes: minutes >= 0 ? minutes : 0,
      seconds: seconds >= 0 ? seconds : 0
    };
  }, [time, mounted]);

  const together = useMemo(() => {
    return dateWeSeeEachOther.getTime() <= time.getTime();
  }, [dateWeSeeEachOther, time]);

  const randomMessageEveryDay = useMemo(() => {
    const messages = [
      "Love you Nyuszi 🐰",
      "I love you!",
      "We can do this!",
    ];

    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
    const messageIndex = new Date(today).getDate() % messages.length; // Use the day of the month to select a message
    return messages[messageIndex];
  }, []);

  const Conditional = ({ showWhen, children }: { showWhen: boolean, children: React.ReactNode }) => {
    return showWhen ? <>{children}</> : null;
  };

  return (
    <main>
      <div className='flex flex-col items-center justify-center text-center mt-8'>
        <Image
          alt="HeroUI hero Image"
          src="./kissing_cat.gif"
          width={300}
        />


        <span className='flex flex-col items-center justify-center mt-4'>
          <h1 className='text-6xl'>❤️</h1>
          <h2 className='text-2xl'>{randomMessageEveryDay}</h2>
        </span>

        <Conditional showWhen={together}>
          <span className='flex flex-col items-center justify-center mt-4'>
            <h1 className='text-2xl'>🎉</h1>
            <h2 className='text-2xl'>We are together!</h2>
          </span>
        </Conditional>

        <Conditional showWhen={!together}>
          <span className='flex flex-col items-center justify-center mt-4'>
            <h1 className='text-lg'>Time until we see each other</h1>
            <span className='flex flex-row items-center justify-center gap-4 mt-2'>
              <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.weeks}</div><p className='font-semibold mr-1'>weeks</p></span>
              <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.days}</div><p className='font-semibold mr-1'>days</p></span>
              <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.hours}</div><p className='font-semibold mr-1'>hours</p></span>
              <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.minutes}</div><p className='font-semibold mr-1'>minutes</p></span>
              <span className='flex flex-col'><div className='p-2 bg-gray-500 rounded-lg text-white'>{formattedTime.seconds}</div><p className='font-semibold mr-1'>seconds</p></span>
            </span>
          </span>
        </Conditional>
      </div>
      {/* <div className='flex flex-col items-center justify-center text-center'>
        <h1 className='text-2xl'>❤️</h1>
        <h2>I love you!</h2>
      </div>

      <div className='flex flex-col items-center justify-center text-center mt-8'>
        <div>
          <Card
            shadow="none"
            radius='sm'
            className='mb-4 w-full h-80 border border-gray-200 dark:border-gray-700'>
            <CardBody>
              <p>Make beautiful websites regardless of your design experience.</p>
            </CardBody>
          </Card>
        </div>

        <div className='flex flex-row items-center justify-center gap-2 w-full max-w-md'>
          <Input
            placeholder='Enter your message here'
            className='flex-1 h-10'
          />
          <Button
            className='h-10 px-4 min-w-0'
            color='primary'
            size='sm'
          >
            Send
          </Button>
        </div>
      </div> */}
    </main>
  );
}