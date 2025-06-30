import { db } from "../database"

export const addMessage = async (sender: string, message: string) => {
    const query = `
        INSERT INTO messages (sender, message)
        VALUES (?, ?)
    `;
    const values = [sender, message];

    return db.run(query, values, (err) => {
        if (err) {
            console.error("Error adding message:", err.message);
            throw err;
        }
    });
};

export const getMessages = async () => {
    const query = `
        SELECT * FROM messages
        ORDER BY createdAt DESC
    `;

    return new Promise((resolve, reject) => {
        db.all(query, [], (err, rows) => {
            if (err) {
                console.error("Error fetching messages:", err.message);
                reject(err);
            } else {
                console.log("hello!");
                console.log(rows);

                resolve(rows);
            }
        });
    });
};