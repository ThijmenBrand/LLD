"use client";

import { getUser } from "@/app/actions/auth";
import { insertMessage } from "@/app/szandra/messages/insert-message-action";
import { sendMessageNotification } from "@/app/szandra/notifications";

export default async function sendMessage(message: string): Promise<boolean> {
    const userId = await getUser();
    if (!userId) {
        throw new Error("User not authenticated");
    }

    await insertMessage(userId, message);
    await sendMessageNotification(userId, message);

    return true;
}