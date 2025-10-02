import { NextRequest, NextResponse } from "next/server";
import { dbQuery } from "@/app/lib/database";
import type { Event, CreateEventRequest } from "@/app/lib/types";
import { getUser } from "@/app/actions/auth";

export async function GET() {
    try {
        const events = await dbQuery<Event>(
            `SELECT 
        id, 
        title, 
        description, 
        eventDate, 
        eventType, 
        isActive, 
        createdBy, 
        createdAt, 
        updatedAt 
      FROM events 
      WHERE isActive = 1 
      ORDER BY eventDate ASC`
        );

        return NextResponse.json({ success: true, events });
    } catch (error) {
        console.error("Error fetching events:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch events" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const userId = await getUser();
        if (!userId) {
            return NextResponse.json(
                { success: false, error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body: CreateEventRequest = await request.json();
        const { title, description, eventDate, eventType } = body;

        // Validate required fields
        if (!title || !eventDate || !eventType) {
            return NextResponse.json(
                { success: false, error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Validate eventType
        const validTypes = ['meeting', 'milestone', 'reminder', 'celebration'];
        if (!validTypes.includes(eventType)) {
            return NextResponse.json(
                { success: false, error: "Invalid event type" },
                { status: 400 }
            );
        }

        // Validate date
        const parsedDate = new Date(eventDate);
        if (isNaN(parsedDate.getTime())) {
            return NextResponse.json(
                { success: false, error: "Invalid date format" },
                { status: 400 }
            );
        }

        // Insert the event
        await dbQuery(
            `INSERT INTO events (title, description, eventDate, eventType, createdBy) 
       VALUES (?, ?, ?, ?, ?)`,
            [title, description || null, eventDate, eventType, userId]
        );

        // Fetch the created event
        const [newEvent] = await dbQuery<Event>(
            `SELECT * FROM events WHERE id = last_insert_rowid()`
        );

        return NextResponse.json({ success: true, event: newEvent });
    } catch (error) {
        console.error("Error creating event:", error);
        return NextResponse.json(
            { success: false, error: "Failed to create event" },
            { status: 500 }
        );
    }
}