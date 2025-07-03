'use server'

import { db } from "../database";

export const migrate = async () => {
    let errors = 0;
    db.serialize(() => {
        db.run(
            `
            CREATE TABLE IF NOT EXISTS subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                userId TEXT NOT NULL,
                endpoint TEXT NOT NULL,
                expirationTime BIGINT,
                keys TEXT,
                UNIQUE(userId, endpoint)
            );
            `, (err: Error) => {
            if (err) {
                console.error(err.message);
                errors++;
            }
        }
        );

        db.run(
            `
            CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sender TEXT NOT NULL,
            message TEXT NOT NULL,
            createdAt TIMESTAMP DEFAULT (datetime('now', 'localtime', '+2 hours'))
            );
            `, (err: Error) => {
            if (err) {
                console.error(err.message);
                errors++;
            }
        }
        )
    });

    console.log("------------ Migrations finished ------------");
    if (errors > 0) {
        console.warn(`migration finished with ${errors} errors`);
    }
}