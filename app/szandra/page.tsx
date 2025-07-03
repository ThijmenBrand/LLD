'use client';

import React from 'react';
import { Image } from "@heroui/react";
import ComingUp from '../ui/components/comingUp';
import ShowMessage from '../ui/components/message/showMessage';
import TextInput from '../ui/components/input';
import sendMessage from '../ui/components/message/sendmessage';
import { useMessageEvent } from '../providers/MessageEventProvider';
import { useAuth } from '../providers/authProvider';

export default function HomePage() {
  const [message, setMessage] = React.useState<string>('');
  const [sending, setSending] = React.useState<boolean>(false);
  const { setRefreshFlag } = useMessageEvent();
  const { userId } = useAuth();

  const handleSend = async () => {
    if (!message.trim()) return; // Prevent sending empty messages

    setSending(true);

    await sendMessage(message);

    setMessage(''); // Clear the input after sending
    setSending(false);
    setRefreshFlag(true); // Trigger a refresh to show the new message
  }

  return (
    <main className='relative h-lvh p-5 flex flex-col min-h-screen'>

      <div className='flex-1 overflow-y-auto'>
        {/* Header section */}
        <div className="flex justify-center mb-8 w-full max-w-md relative">
          <Image
            src={userId?.toLowerCase() + "-pf.jpeg"}
            alt="Szandra"
            className="rounded-full w-24 h-24 object-cover"
            width={96}
            height={96}
          />
        </div>

        {/* Coming up */}
        <ComingUp />

        <ShowMessage />
      </div>

      <TextInput value={message} onPress={handleSend} onChange={setMessage} disabled={sending} />
    </main >
  );
}