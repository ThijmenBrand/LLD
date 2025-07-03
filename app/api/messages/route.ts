import { NextRequest, NextResponse } from "next/server";
import { addMessage, getAllMessages, getLatestMessagesFromAllUsers } from ".";

export async function POST(req: NextRequest): Promise<NextResponse<unknown>> {
    const { sender, message } = await req.json();
    if (!sender || !message) {
        return new NextResponse("Sender and message are required", { status: 400 });
    }

    try {
        await addMessage(sender, message);
        return NextResponse.json({ success: true }, { status: 201 });
    } catch (error) {
        console.error("Error adding message:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}

export async function GET(): Promise<NextResponse<unknown>> {
    try {
        const messages = await getLatestMessagesFromAllUsers();
        return NextResponse.json(messages, { status: 200 });
    } catch (error) {
        console.error("Error fetching messages:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}