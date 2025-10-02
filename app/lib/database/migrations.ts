"use server";

import { db } from ".";

export const migrate = async () => {
    console.log("------------ Starting migrations ------------");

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
        });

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
        });

        db.run(
            `
            CREATE TABLE IF NOT EXISTS images (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                userId TEXT NOT NULL,
                imageKey TEXT NOT NULL,
                createdAt TIMESTAMP DEFAULT (datetime('now', 'localtime', '+2 hours')),
                UNIQUE(userId, imageKey, createdAt)
            );
            `, (err: Error) => {
            if (err) {
                console.error(err.message);
                errors++;
            }
        });

        db.run(
            `
            CREATE TABLE IF NOT EXISTS events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                eventDate DATETIME NOT NULL,
                eventType TEXT DEFAULT 'meeting',
                isActive INTEGER DEFAULT 1,
                createdBy TEXT NOT NULL,
                createdAt TIMESTAMP DEFAULT (datetime('now', 'localtime', '+2 hours')),
                updatedAt TIMESTAMP DEFAULT (datetime('now', 'localtime', '+2 hours'))
            );
            `, (err: Error) => {
            if (err) {
                console.error(err.message);
                errors++;
            }
        });
    });

    console.log("------------ Migrations finished ------------");
    if (errors > 0) {
        console.warn(`migration finished with ${errors} errors`);
    }
}