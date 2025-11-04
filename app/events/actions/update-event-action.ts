"use server";

import { db } from "@/app/lib/database";
import { Event, UpdateEventRequest } from "@/app/lib/types";
import { getEventById } from "./get-events-action";
import { getUser } from "@/app/actions/auth";

export async function updateEvent(id: number, eventData: UpdateEventRequest): Promise<Event> {
    const userId = await getUser();
    if (!userId) {
        throw new Error("Unauthorized");
    }

    // Check if event exists and user has permission
    const existingEvent = await getEventById(id);
    if (!existingEvent) {
        throw new Error("Event not found");
    }

    if (existingEvent.createdBy !== userId) {
        throw new Error("Permission denied");
    }

    const { title, description, eventDate, eventType, isActive } = eventData;

    // Validate eventType if provided
    if (eventType) {
        const validTypes = ['meeting', 'milestone', 'reminder', 'celebration'];
        if (!validTypes.includes(eventType)) {
            throw new Error("Invalid event type");
        }
    }

    // Validate date if provided
    if (eventDate) {
        const parsedDate = new Date(eventDate);
        if (isNaN(parsedDate.getTime())) {
            throw new Error("Invalid date format");
        }
    }

    // Build update query dynamically
    const updateFields: string[] = [];
    const updateValues: (string | number)[] = [];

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
        throw new Error("No fields to update");
    }

    updateFields.push("updatedAt = datetime('now', 'localtime', '+2 hours')");
    updateValues.push(id);

    const query = `UPDATE events SET ${updateFields.join(", ")} WHERE id = ?`;

    return new Promise((resolve, reject) => {
        db.run(query, updateValues, async function (err) {
            if (err) {
                console.error("Error updating event:", err.message);
                return reject(err);
            }

            try {
                const updatedEvent = await getEventById(id);
                if (!updatedEvent) {
                    throw new Error("Failed to retrieve updated event");
                }
                resolve(updatedEvent);
            } catch (fetchErr) {
                reject(fetchErr);
            }
        });
    });
}