import { NextRequest, NextResponse } from "next/server";
import { dbQuery } from "@/app/lib/database";
import type { Event, UpdateEventRequest } from "@/app/lib/types";
import { getUser } from "@/app/actions/auth";

interface RouteParams {
    params: {
        id: string;
    };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = params;

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                { success: false, error: "Invalid event ID" },
                { status: 400 }
            );
        }

        const [event] = await dbQuery<Event>(
            "SELECT * FROM events WHERE id = ? AND isActive = 1",
            [id]
        );

        if (!event) {
            return NextResponse.json(
                { success: false, error: "Event not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, event });
    } catch (error) {
        console.error("Error fetching event:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch event" },
            { status: 500 }
        );
    }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
    try {
        const userId = await getUser();
        if (!userId) {
            return NextResponse.json(
                { success: false, error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = params;

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                { success: false, error: "Invalid event ID" },
                { status: 400 }
            );
        }

        // Check if event exists and user has permission
        const [existingEvent] = await dbQuery<Event>(
            "SELECT * FROM events WHERE id = ? AND isActive = 1",
            [id]
        );

        if (!existingEvent) {
            return NextResponse.json(
                { success: false, error: "Event not found" },
                { status: 404 }
            );
        }

        if (existingEvent.createdBy !== userId) {
            return NextResponse.json(
                { success: false, error: "Permission denied" },
                { status: 403 }
            );
        }

        const body: UpdateEventRequest = await request.json();
        const { title, description, eventDate, eventType, isActive } = body;

        // Validate eventType if provided
        if (eventType) {
            const validTypes = ['meeting', 'milestone', 'reminder', 'celebration'];
            if (!validTypes.includes(eventType)) {
                return NextResponse.json(
                    { success: false, error: "Invalid event type" },
                    { status: 400 }
                );
            }
        }

        // Validate date if provided
        if (eventDate) {
            const parsedDate = new Date(eventDate);
            if (isNaN(parsedDate.getTime())) {
                return NextResponse.json(
                    { success: false, error: "Invalid date format" },
                    { status: 400 }
                );
            }
        }

        // Build update query dynamically
        const updateFields = [];
        const updateValues = [];

        if (title !== undefined) {
            updateFields.push("title = ?");
            updateValues.push(title);
        }
        if (description !== undefined) {
            updateFields.push("description = ?");
            updateValues.push(description);
        }
        if (eventDate !== undefined) {
            updateFields.push("eventDate = ?");
            updateValues.push(eventDate);
        }
        if (eventType !== undefined) {
            updateFields.push("eventType = ?");
            updateValues.push(eventType);
        }
        if (isActive !== undefined) {
            updateFields.push("isActive = ?");
            updateValues.push(isActive ? 1 : 0);
        }

        if (updateFields.length === 0) {
            return NextResponse.json(
                { success: false, error: "No fields to update" },
                { status: 400 }
            );
        }

        updateFields.push("updatedAt = datetime('now', 'localtime', '+2 hours')");
        updateValues.push(id);

        await dbQuery(
            `UPDATE events SET ${updateFields.join(", ")} WHERE id = ?`,
            updateValues
        );

        // Fetch the updated event
        const [updatedEvent] = await dbQuery<Event>(
            "SELECT * FROM events WHERE id = ?",
            [id]
        );

        return NextResponse.json({ success: true, event: updatedEvent });
    } catch (error) {
        console.error("Error updating event:", error);
        return NextResponse.json(
            { success: false, error: "Failed to update event" },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const userId = await getUser();
        if (!userId) {
            return NextResponse.json(
                { success: false, error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = params;

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                { success: false, error: "Invalid event ID" },
                { status: 400 }
            );
        }

        // Check if event exists and user has permission
        const [existingEvent] = await dbQuery<Event>(
            "SELECT * FROM events WHERE id = ? AND isActive = 1",
            [id]
        );

        if (!existingEvent) {
            return NextResponse.json(
                { success: false, error: "Event not found" },
                { status: 404 }
            );
        }

        if (existingEvent.createdBy !== userId) {
            return NextResponse.json(
                { success: false, error: "Permission denied" },
                { status: 403 }
            );
        }

        // Soft delete by setting isActive to 0
        await dbQuery(
            "UPDATE events SET isActive = 0, updatedAt = datetime('now', 'localtime', '+2 hours') WHERE id = ?",
            [id]
        );

        return NextResponse.json({ success: true, message: "Event deleted successfully" });
    } catch (error) {
        console.error("Error deleting event:", error);
        return NextResponse.json(
            { success: false, error: "Failed to delete event" },
            { status: 500 }
        );
    }
}