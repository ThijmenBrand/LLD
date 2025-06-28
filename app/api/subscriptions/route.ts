import { NextRequest, NextResponse } from "next/server";
import { addSubscription, getSubscriptions } from ".";

export async function POST(req: NextRequest): Promise<NextResponse<unknown>> {
    const { subscription } = await req.json();
    if (!subscription) {
        return new NextResponse("Subscription is required", { status: 400 });
    }

    try {
        // Here you would typically save the subscription to your database
        // For this example, we just log it

        console.log("Received subscription:", subscription);
        addSubscription(subscription);

        return NextResponse.json({ success: true }, { status: 201 });
    } catch (error) {
        console.error("Error saving subscription:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}

export async function GET(): Promise<NextResponse<unknown>> {
    try {
        const subscriptions = await getSubscriptions();
        return NextResponse.json(subscriptions, { status: 200 });
    } catch (error) {
        console.error("Error fetching subscriptions:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}