import { getUser } from "@/app/actions/auth";
import Api from "@/app/lib/api";

export default async function sendMessage(message: string) {
    const userId = await getUser();
    if (!userId) {
        throw new Error("User not authenticated");
    }

    Api.post<{ sender: string; message: string }, { success: boolean }>(
        'messages',
        {
            sender: userId,
            message,
        }
    );
}