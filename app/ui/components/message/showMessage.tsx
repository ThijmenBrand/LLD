import { useEffect, useState } from "react";
import { getLastMessages } from "./fetchMessage";
import { useMessageEvent } from "@/app/providers/MessageEventProvider";
import { Card, CardBody } from "@heroui/card";
import { Message } from "@/app/lib/types";
import { useAuth } from "@/app/providers/authProvider";

const CACHE_KEY = "latestMessagesCache";

export default function ShowMessage() {
    const { refreshFlag, setRefreshFlag } = useMessageEvent();
    const [latestMessages, setMessage] = useState<Message[] | null>(null);
    const { userId } = useAuth();

    const handleMessageFetch = async () => {
        const latestMessages = await getLastMessages();
        if (!latestMessages) {
            return;
        }

        setMessage(latestMessages);
        localStorage.setItem(CACHE_KEY, JSON.stringify(latestMessages));
    }

    const formatDate = (date: string) => {
        // If date is less then 1 minute old, return "just now"
        const messageDate = new Date(date);
        const now = new Date();
        const diff = now.getTime() - messageDate.getTime();
        const minutesDiff = Math.floor(diff / (1000 * 60));
        if (minutesDiff < 1) {
            return "just now";
        }

        // If date is less then 1 hour old, return "X minutes ago"
        if (minutesDiff < 60) {
            return `${minutesDiff} minute${minutesDiff > 1 ? 's' : ''} ago`;
        }

        // if date is less than 24 hours old, return "X hours ago"
        if (minutesDiff < 1440) {
            const hoursDiff = Math.floor(minutesDiff / 60);
            return `${hoursDiff} hour${hoursDiff > 1 ? 's' : ''} ago`;
        }

        // Otherwise, return date in YYYY-MM-DD format
        return " at " + messageDate.toISOString().split('T')[0];
    }

    useEffect(() => {
        if (refreshFlag) {
            handleMessageFetch().then(() => {
                setRefreshFlag(false); // Reset the flag after fetching
            });
        }
    }, [refreshFlag]);

    useEffect(() => {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsedMessages = JSON.parse(cached) as Message[];
            setMessage(parsedMessages);
        }
    }, []);

    useEffect(() => {
        handleMessageFetch();
    }, []);

    return (
        <div className='flex flex-col items-center justify-center text-center mt-8' >
            <p className='text-xs text-gray-500 mb-4'>personal message ❤️</p>
            <div className="flex flex-col gap-4 w-full max-w-md p-4">
                {latestMessages && latestMessages.length === 0 && (
                    <p className="text-gray-500 text-sm">No messages yet. Send me something!</p>
                )}

                {latestMessages && latestMessages.length > 0 && latestMessages.map((msg, idx) => {
                    const isCurrentUser = msg.sender === userId;
                    return (
                        <div
                            key={msg.id || idx}
                            className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
                        >
                            <Card
                                shadow="none"
                                className={`w-fit max-w-xs border border-gray-200 ${isCurrentUser ? "bg-violet-50" : ""
                                    }`}
                            >
                                <CardBody>
                                    <p className="text-xs">{isCurrentUser ? "You" : msg.sender} {formatDate(msg.createdAt)}</p>
                                    <h2 className="text-violet-500">{msg.message}</h2>
                                </CardBody>
                            </Card>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}