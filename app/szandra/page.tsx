'use client';

import React, { useEffect, useState } from 'react';
import { Button, Image, Input } from "@heroui/react";
import { getUser } from '../actions/auth';
import ComingUp from '../ui/components/comingUp';
import ShowMessage from '../ui/components/message/showMessage';
import TextInput from '../ui/components/input';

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

      <div className="fixed inset-x-0 bottom-5 flex justify-center z-50">
        <TextInput onPress={handleSend} disabled={sending} />
      </div>
    </main >
  );
}