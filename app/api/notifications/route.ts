import { NextRequest, NextResponse } from "next/server";
import { getSubscriptions, removeSubscription } from "../subscriptions";
import { sendNotificationToUser } from "./sendNotification";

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

    console.log(`Sending notification to ${sendTo.length} users`);

    for (const sub of sendTo) {
        await sendNotificationToUser(sub, {
            title: `New message from ${sender}`,
            body: message,
        });
    }

    return NextResponse.json({ success: true }, { status: 201 });
}

export async function DELETE(req: NextRequest): Promise<NextResponse<unknown>> {
    const { endpoint } = await req.json();
    if (!endpoint) {
        return new NextResponse("Endpoint is required", { status: 400 });
    }

    try {
        await removeSubscription(endpoint);
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Error removing subscription:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
