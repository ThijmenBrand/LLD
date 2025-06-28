"use server";

import { createSession } from "../lib/session";

export async function authenticate(code: string, clientId: string): Promise<boolean> {
    const users = process.env.USERS?.split(',').map(user => {
        const [name, password] = user.split(':');
        return { name, password };
    });

    if (!users) {
        throw new Error("No users configured");
    }

    const user = users.find(u => u.password === code);
    if (!user) {
        console.error(`Authentication failed for clientId ${clientId}: Invalid code`);
        return Promise.resolve(false);
    }

    console.log(`User ${user.name} authenticated with clientId ${clientId}`);
    await createSession(user.name);
    return Promise.resolve(true);
}