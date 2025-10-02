'use client';

import { useState } from 'react';
import { useMessageEvent } from '../providers/MessageEventProvider';
import { useAuth } from '../providers/authProvider';
import TextInput from '../ui/components/input';
import sendMessage from '../ui/components/message/sendmessage';
import { uploadFile } from './images/upload-action';
import { compressImage } from './images/compression';

export default function SzandraTextInput() {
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

        setTimeout(() => {
            setConfirmation(null); // Clear confirmation after 3 seconds
        }, 3000);

        setRefreshFlag(true);
    };

    const handleImageUpload = async (file: File) => {
        if (!file) return;

        setSending(true);

        try {
            // Compress the image
            const compressedFile = await compressImage(file);

            // Upload the compressed file  
            const formData = new FormData();
            formData.append("image", compressedFile);
            formData.append("userId", userId || "");
            await uploadFile(formData);

            setConfirmation('Image uploaded!');

            setTimeout(() => {
                setConfirmation(null);
            }, 3000);

            setRefreshFlag(true); // Trigger refresh to show new image
        } catch (error) {
            console.error('Error uploading image:', error);
            setConfirmation('Error uploading image');
            setTimeout(() => {
                setConfirmation(null);
            }, 3000);
        } finally {
            setSending(false);
        }
    };

    return (
        <TextInput
            value={message}
            onPress={handleSend}
            onImageUpload={handleImageUpload}
            onChange={setMessage}
            disabled={sending}
            confirmation={confirmation}
            onConfirmationClear={setConfirmation}
        />
    );
}