import { NextRequest, NextResponse } from "next/server";
import { getSubscriptions } from "../subscriptions";
import { sendNotificationToUser } from "@/app/lib/notifications/send";

export async function POST(req: NextRequest): Promise<NextResponse<unknown>> {
    const { sender, message } = await req.json();
    if (!sender || !message) {
        return new NextResponse("Sender and message are required", { status: 400 });
    }

    const subscriptions = await getSubscriptions();
    if (!subscriptions || subscriptions.length === 0) {
        return new NextResponse("No subscriptions found", { status: 404 });
    }

    const sendTo = subscriptions.filter(sub => sub.userId !== sender);
    if (sendTo.length === 0) {
        return new NextResponse("No subscriptions found for other users", { status: 404 });
    }

    for (const sub of sendTo) {
        await sendNotificationToUser(sub.userId, {
            title: `New message from ${sender}`,
            body: message,
        });
    }

    return NextResponse.json({ success: true }, { status: 201 });
}
