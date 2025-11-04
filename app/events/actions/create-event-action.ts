"use server";

import { db } from "@/app/lib/database";
import { Event, CreateEventRequest } from "@/app/lib/types";
import { getUser } from "../../actions/auth";
import { getEventById } from "./get-events-action";

export async function createEvent(eventData: CreateEventRequest): Promise<Event> {
    const userId = await getUser();
    if (!userId) {
        throw new Error("Unauthorized");
    }

    const { title, description, eventDate, eventType } = eventData;

    // Validate required fields
    if (!title || !eventDate || !eventType) {
        throw new Error("Missing required fields");
    }

    // Validate eventType
    const validTypes = ['meeting', 'milestone', 'reminder', 'celebration'];
    if (!validTypes.includes(eventType)) {
        throw new Error("Invalid event type");
    }

    // Validate date
    const parsedDate = new Date(eventDate);
    if (isNaN(parsedDate.getTime())) {
        throw new Error("Invalid date format");
    }

    const query = `
        INSERT INTO events (title, description, eventDate, eventType, createdBy) 
        VALUES (?, ?, ?, ?, ?)
    `;
    const values = [title, description || null, eventDate, eventType, userId];

    return new Promise((resolve, reject) => {
        db.run(query, values, async function (err) {
            if (err) {
                console.error("Error creating event:", err.message);
                return reject(err);
            }

            try {
                const newEvent = await getEventById(this.lastID);
                if (!newEvent) {
                    throw new Error("Failed to retrieve created event");
                }
                resolve(newEvent);
            } catch (fetchErr) {
                reject(fetchErr);
            }
        });
    });
}