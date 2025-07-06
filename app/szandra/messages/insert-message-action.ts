"use server"

import { encrypt } from "@/app/lib/crypto";
import { db } from "@/app/lib/database";
import { Message } from "@/app/lib/types";
import { getMessageById } from ".";

export async function insertMessage(sender: string, message: string): Promise<Message> {
    const encryptedMessage = encrypt(message);
    const query = `
            INSERT INTO messages (sender, message)
            VALUES (?, ?)
        `;
    const values = [sender, encryptedMessage];

    return new Promise((resolve, reject) => {
        db.run(query, values, async function (err) {
            if (err) {
                console.error("Error adding message:", err.message);
                return reject(err);
            }

            return await getMessageById(this.lastID).then((message) => {
                return resolve(message!);
            });
        });
    });
}