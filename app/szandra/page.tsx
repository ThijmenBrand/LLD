'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, CardBody, Image, Input } from "@heroui/react";
import { getTimeUntilNextMeeting } from '../lib/clock';
import { getUser } from '../actions/auth';

export default function HomePage() {
  const [message, setMessage] = React.useState<string>('');
  const [sending, setSending] = React.useState<boolean>(false);
  const [latestMessage, setLatestMessage] = React.useState<string>("");
  const [getMessage, setGetMessage] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'REFRESH_PAGE') {
          setGetMessage(true);
        }
      });
    }
  }, []);

  const handleSend = async () => {
    if (!message.trim()) return; // Prevent sending empty messages

    setSending(true);

    const userId = await getUser();
    if (!userId) {
      console.error("User not authenticated");
      setSending(false);
      return;
    }

    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: userId,
          message,
        }),
      });
      setMessage(''); // Clear input after sending

      //send notification
      await fetch('/api/notifications', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: userId,
          message: message,
        })
      })

    } catch (error) {
      console.error("Failed to send message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }

    console.log("Sending message:", message, "from user:", userId);
  }

  const getLatestMessageForOpositeUser = async () => {
    const userId = await getUser();
    if (!userId) {
      console.error("User not authenticated");
      return;
    }

    try {
      const response = await fetch('/api/messages');
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }

      const messages = await response.json();
      const latestMessage = messages.find((msg: any) => msg.sender !== userId);
      setLatestMessage(latestMessage ? latestMessage.message : "No messages found");
    } catch (error) {
      console.error("Error fetching latest message:", error);
      setLatestMessage("Error fetching message");
    }
  }

  useEffect(() => {
    // Fetch the latest message from the opposite user when the component mounts
    getLatestMessageForOpositeUser();
  }, [getMessage]);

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
    <main className='relative h-lvh p-5 flex flex-col'>

      {/* Header section */}
      <div className="flex justify-center mb-8 w-full max-w-md relative">
        <Image
          src="/szandra-pf.jpeg"
          alt="Szandra"
          className="rounded-full w-24 h-24 object-cover"
          width={96}
          height={96}
        />
      </div>

      {/* Coming up */}
      <div>
        <h1 className='font-semibold mb-4'>Next big thing!</h1>
        <Card shadow='none' radius='sm' className='mb-4 w-full max-w-md border border-gray-200 dark:border-gray-700'>
          <CardBody className='flex flex-col'>
            <p className='text-gray-500 mb-2'><span className='text-fuchsia-500 font-semibold'>on {formatted}</span> ✈️ {displayTimeUntil} </p>
            <p className='font-normal'>{meeting.name}</p>
          </CardBody>
        </Card>
      </div >

      <div className='flex flex-col items-center justify-center text-center mt-8'>
        <p className='text-xs text-gray-500 mb-4'>personal message ❤️</p>
        <h2 className='text-violet-500'>{latestMessage}</h2>
      </div>

      {/* Keyboard-aware input bar for better PWA/mobile UX */}
      <div className="fixed inset-x-0 bottom-0 flex justify-center z-50">
        <div className="w-full max-w-md p-4 bg-white dark:bg-gray-800 flex flex-row items-center gap-2">
          <Input
            placeholder="Enter your message here"
            className="flex-1 h-10"
            inputMode="text"
            style={{ fontSize: '16px' }} // Prevents iOS zoom on input focus
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={sending}
          />
          <Button
            className="h-10 px-4 min-w-0 w-auto"
            onPress={handleSend}
            disabled={sending || !message.trim()}>Send</Button>
        </div>
      </div>

      {/* <div className='absolute bottom-0 bg-white dark:bg-gray-800 flex'>
        <Input placeholder="Enter your message here" className='mr-4' />
        <Button>Send</Button>
      </div> */}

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
    </main >
  );
}