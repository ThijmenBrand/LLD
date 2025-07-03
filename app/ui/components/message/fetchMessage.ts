import { getUser } from "@/app/actions/auth";
import api from "@/app/lib/api";
import { Message } from "@/app/lib/types";

export async function getLastMessages(): Promise<Message[] | null> {
    const userId = await getUser();
    if (!userId) {
        console.error("User not authenticated");
        return null;
    }

    // Fetch messages from the API
    const messages = await api.get<Message[]>('/messages');
    if (!messages) {
        console.error("Failed to fetch messages");
        return null;
    }

    console.log(messages);

    const myMessage = messages.find(message => message.sender === userId);
    const oppositeUserMessage = messages.find(message => message.sender !== userId);
    const lastMessages = [myMessage, oppositeUserMessage].filter(Boolean) as Message[];

    // Sort messages by creation date
    lastMessages.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return lastMessages;

}