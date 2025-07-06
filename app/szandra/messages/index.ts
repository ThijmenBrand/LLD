"use server";

import { decrypt, encrypt } from "@/app/lib/crypto";
import { db } from "@/app/lib/database";
import { Message } from "@/app/lib/types";


export async function getMessageById(id: number): Promise<Message | null> {
    const query = `
        SELECT id, sender, message, createdAt 
        FROM messages 
        WHERE id = ?
    `;

    return new Promise<Message | null>((resolve, reject) => {
        db.get(query, [id], (err, row) => {
            if (err) {
                console.error("Error fetching message by ID:", err.message);
                return reject(err);
            }
            resolve(row ? (row as Message) : null);
        });
    });
}