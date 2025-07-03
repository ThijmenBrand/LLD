import { getUser } from "@/app/actions/auth";

export async function getLatestMessageForOpositeUser() {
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
        return latestMessage;
    } catch (error) {
        console.error("Error fetching latest message:", error);
    }
}