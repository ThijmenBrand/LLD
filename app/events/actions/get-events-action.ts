"use server";

import { db } from "@/app/lib/database";
import { Event } from "@/app/lib/types";

export async function getEvents(): Promise<Event[]> {
    const query = `
        SELECT 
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
        ORDER BY eventDate ASC
    `;

    return new Promise((resolve, reject) => {
        db.all<Event>(query, (err, rows) => {
            if (err) {
                console.error("Error fetching events:", err.message);
                return reject(err);
            }

            resolve(rows);
        });
    });
}

export async function getEventById(id: number): Promise<Event | null> {
    const query = `
        SELECT 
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
        WHERE id = ? AND isActive = 1
    `;

    return new Promise((resolve, reject) => {
        db.get<Event>(query, [id], (err, row) => {
            if (err) {
                console.error("Error fetching event:", err.message);
                return reject(err);
            }

            resolve(row || null);
        });
    });
}

export async function getUpcomingEvents(limit: number = 5): Promise<Event[]> {
    const query = `
        SELECT 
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
        WHERE isActive = 1 AND eventDate > datetime('now') 
        ORDER BY eventDate ASC 
        LIMIT ?
    `;

    return new Promise((resolve, reject) => {
        db.all<Event>(query, [limit], (err, rows) => {
            if (err) {
                console.error("Error fetching upcoming events:", err.message);
                return reject(err);
            }

            resolve(rows);
        });
    });
}

export async function getNextUpcomingEvent(): Promise<Event | null> {
    const query = `
        SELECT 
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
        WHERE isActive = 1 AND eventDate > datetime('now') 
        ORDER BY eventDate ASC 
        LIMIT 1
    `;

    return new Promise((resolve, reject) => {
        db.get<Event>(query, (err, row) => {
            if (err) {
                console.error("Error fetching next upcoming event:", err.message);
                return reject(err);
            }

            resolve(row || null);
        });
    });
}