import { decrypt, encrypt } from "@/app/lib/crypto";
import { db } from "../database"
import { Message } from "@/app/lib/types";

export const addMessage = async (sender: string, message: string) => {
    const encryptedMessage = encrypt(message);
    const query = `
        INSERT INTO messages (sender, message)
        VALUES (?, ?)
    `;
    const values = [sender, encryptedMessage];

    return new Promise((resolve, reject) => {
        db.run(query, values, (err) => {
            if (err) {
                console.error("Error adding message:", err.message);
                return reject(err);
            }

            return resolve({});
        });
    });
};

export const getAllMessages = async () => {
    const query = `
        SELECT * FROM messages
        ORDER BY createdAt DESC
    `;

    return new Promise((resolve, reject) => {
        db.all<Message>(query, [], (err, rows) => {
            if (err) {
                console.error("Error fetching messages:", err.message);
                return reject(err);
            }

            const decryptedRows = rows.map(row => ({
                ...row,
                message: decrypt(row.message)
            }))
            return resolve(decryptedRows);

        });
    });
};

export const getLatestMessagesFromAllUsers = async () => {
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