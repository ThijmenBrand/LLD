import { getUser } from "@/app/actions/auth";
import Api from "@/app/lib/api";
import { addToast } from "@heroui/react";

export default async function sendMessage(message: string): Promise<boolean> {
    const userId = await getUser();
    if (!userId) {
        throw new Error("User not authenticated");
    }

    const messageSent = await Api.post<{ sender: string; message: string }, { success: boolean }>(
        'messages',
        {
            sender: userId,
            message,
        }
    );

    if (!messageSent.success) {
        return false; // Indicate that the message was not sent successfully
    }

    const notificationSent = await Api.post<{ sender: string; message: string }, { success: boolean }>(
        'notifications',
        {
            sender: userId,
            message: message,
        });

    if (!notificationSent.success) {
        addToast({
            title: "Notification Error",
            description: "Failed to send notification, but the message was sent.",
            color: "warning",
        })
    } else {
        addToast({
            title: "Message Sent",
            description: "Your message has been sent successfully",
            color: "success",
        });
    }

    return true;
}