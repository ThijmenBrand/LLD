"use server";

import { decrypt } from "@/app/lib/crypto";
import { db } from "@/app/lib/database";
import { Message } from "@/app/lib/types";

export async function getLatestMessagesFromAllUsers(): Promise<Message[]> {
    const query = `
        SELECT m.*
        FROM messages m
        INNER JOIN (
            SELECT sender, MAX(createdAt) as maxCreatedAt
            FROM messages
            GROUP BY sender
        ) grouped
        ON m.sender = grouped.sender AND m.createdAt = grouped.maxCreatedAt
        ORDER BY m.createdAt DESC
    `;

    return new Promise((resolve, reject) => {
        db.all<Message>(query, (err, rows) => {
            if (err) {
                console.error("Error fetching latest messages:", err.message);
                return reject(err);
            }

            const decryptedRows = rows.map(row => ({
                ...row,
                message: decrypt(row.message)
            }))
            resolve(decryptedRows);

        });
    });
}