"use server";

import { cookies } from "next/headers";
import { createSession, decrypt } from "../lib/session";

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

export async function getUser(): Promise<string | null> {
    const cookieStore = await cookies();
    const session = cookieStore.get('session')?.value;

    if (!session) {
        console.error("No session found");
        return null;
    }

    const user = await decrypt(session) as { userId: string } | null;
    if (!user) {
        console.error("Failed to decrypt session");
        return null;
    }

    return user.userId;
}

export async function getAllUsers(): Promise<string[]> {
    const users = process.env.USERS?.split(',').map(user => {
        const [name] = user.split(':');
        return name;
    });

    if (!users) {
        console.error("No users configured");
        return [];
    }

    return users;
}