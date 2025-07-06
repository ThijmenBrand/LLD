"server only"

import path from "path";
import sqlite3 from "sqlite3";
import { existsSync, mkdirSync } from "fs";
import { migrate } from "./migrations";

const dataDir = path.join(process.cwd(), "data");
if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(process.cwd(), "data", "<3.db");

export const db = new sqlite3.Database(
    dbPath,
    sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
    (err) => {
        if (err) {
            console.error(err.message);
        }
        console.log("Connected to the profile database.");
    }
);

export const dbQuery = async <T = void>(query: string, values: (string | number | null)[] = []): Promise<T[]> => {
    return await new Promise((resolve, reject) => {
        db.all(query, values, (err: Error, row: T[]) => {
            if (err) {
                console.error(err);
                return reject(err);
            }

            return resolve(row);
        });
    });
};

await migrate()