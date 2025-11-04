"use server";

import { db } from "@/app/lib/database";
import { getUser } from "../../actions/auth";
import { getEventById } from "./get-events-action";

export async function deleteEvent(id: number): Promise<void> {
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

    const query = `
        UPDATE events 
        SET isActive = 0, updatedAt = datetime('now', 'localtime', '+2 hours') 
        WHERE id = ?
    `;

    return new Promise((resolve, reject) => {
        db.run(query, [id], function (err) {
            if (err) {
                console.error("Error deleting event:", err.message);
                return reject(err);
            }

            resolve();
        });
    });
}