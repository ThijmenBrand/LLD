import { useEffect, useState } from "react";
import { getLatestMessageForOpositeUser } from "./fetchMessage";
import { useMessageEvent } from "@/app/providers/MessageEventProvider";

export default function ShowMessage() {
    const { refreshFlag, setRefreshFlag } = useMessageEvent();
    const [message, setMessage] = useState<string>('');

    const handleMessageFetch = async () => {
        const latestMessage = await getLatestMessageForOpositeUser();
        if (latestMessage) {
            setMessage(latestMessage.message);
        } else {
            setMessage("No messages found");
        }
    }

    useEffect(() => {
        if (refreshFlag) {
            handleMessageFetch().then(() => {
                setRefreshFlag(false); // Reset the flag after fetching
            });
        }
    }, [refreshFlag]);

    useEffect(() => {
        getLatestMessageForOpositeUser().then((latestMessage) => {
            if (latestMessage) {
                setMessage(latestMessage.message);
            } else {
                setMessage("No messages found");
            }
        })
    }, []);

    return (
        <div className='flex flex-col items-center justify-center text-center mt-8' >
            <p className='text-xs text-gray-500 mb-4'>personal message ❤️</p>
            <h2 className='text-violet-500'>{message}</h2>
        </div>
    );
}