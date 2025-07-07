'use client';

import ComingUp from '../ui/components/comingUp';
import ShowMessage from '../ui/components/message/showMessage';
import TextInput from '../ui/components/input';
import sendMessage from '../ui/components/message/sendmessage';
import { useMessageEvent } from '../providers/MessageEventProvider';
import { useAuth } from '../providers/authProvider';
import { uploadFile } from './images/upload-action';
import UserPicture from '../ui/components/userPicture';
import { compressImage } from './images/compression';
import { useState } from 'react';

export default function HomePage() {
  const [message, setMessage] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const { setRefreshFlag } = useMessageEvent();
  const { userId } = useAuth();

  const handleSend = async () => {
    if (!message.trim()) return; // Prevent sending empty messages

    setSending(true);

    await sendMessage(message);

    setConfirmation('Message sent!'); // Set confirmation message

    setMessage(''); // Clear the input after sending
    setSending(false);
    setRefreshFlag(true); // Trigger a refresh to show the new message
  }


  const handleImageUpload = async (file: File) => {
    const formData = new FormData();

    const compressedFile = await compressImage(file);

    formData.append("image", compressedFile);
    formData.append("userId", userId || "");

    uploadFile(formData);

    setConfirmation('Image sent!'); // Set confirmation message for image upload
    setRefreshFlag(true); // Trigger a refresh to show the new image message
  }

  return (
    <main className="relative p-5 flex flex-col min-h-screen overflow-x-hidden">
      <div className='flex-1 overflow-y-auto'>
        {/* Header section */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[260px] bg-cyan-100 rounded-b-[30px] z-0" />

        <UserPicture />

        {/* Coming up */}
        <ComingUp />

        <ShowMessage />
      </div>

      <TextInput
        value={message}
        onPress={handleSend}
        onImageUpload={handleImageUpload}
        onChange={setMessage}
        disabled={sending}
        confirmation={confirmation}
        onConfirmationClear={setConfirmation} />
    </main >
  );
}