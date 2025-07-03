'use client';

import React, { useEffect, useState } from 'react';
import { Button, Image, Input } from "@heroui/react";
import { getUser } from '../actions/auth';
import ComingUp from '../ui/components/comingUp';
import ShowMessage from '../ui/components/message/showMessage';

export default function HomePage() {
  const [message, setMessage] = React.useState<string>('');
  const [sending, setSending] = React.useState<boolean>(false);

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
        method: 'POST',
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
  }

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
      <ComingUp />

      <ShowMessage />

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
    </main >
  );
}