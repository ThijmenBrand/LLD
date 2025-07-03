import { DbSubscription, Subscription } from "@/app/lib/types";
import { apiGet, apiPost } from "../database";

export const addSubscription = async (sub: Subscription) => {
    // check if userId is already added
    const checkQuery = `
        SELECT id FROM subscribers WHERE userId = ?
    `;
    const existing = await apiGet<{ id: number }>(checkQuery, [sub.userId]);

    console.log(`Found ${existing.length} existing subscriptions for userId ${sub.userId}`);

    if (existing.length > 0) {
        return updateSubscription(sub);
    } else {
        return createSubscription(sub);
    }
};

const updateSubscription = async (sub: Subscription) => {
    const updateQuery = `
            UPDATE subscribers SET expirationTime = ?, keys = ? WHERE userId = ? AND endpoint = ?
        `;

    const updateValues = [
        sub.expirationTime || null,
        JSON.stringify(sub.keys),
        sub.userId,
        sub.endpoint,
    ];

    return apiPost(updateQuery, updateValues);
}

const createSubscription = async (sub: Subscription) => {
    const query = `
        INSERT INTO subscribers (userId, endpoint, expirationTime, keys)
        VALUES (?, ?, ?, ?)
    `;
    const values = [
        sub.userId,
        sub.endpoint,
        sub.expirationTime || null,
        JSON.stringify(sub.keys),
    ];
    return apiPost(query, values);
}

export const removeSubscription = async (endpoint: string) => {
    const query = `DELETE FROM subscribers WHERE endpoint = ?`;
    return apiPost(query, [endpoint]);
};

export const getSubscriptions = async (): Promise<Subscription[]> => {
    const query = `SELECT * FROM subscribers`;
    const result = await apiGet<DbSubscription>(query);
    return result.map(x => ({
        userId: x.userId,
        endpoint: x.endpoint,
        expirationTime: x.expirationTime,
        keys: JSON.parse(x.keys),
    }));
};

export const getSubscriptionByUserId = async (userId: string): Promise<Subscription | null> => {
    const query = `SELECT * FROM subscribers WHERE userId = ?`;
    const result = await apiGet<DbSubscription>(query, [userId]);
    if (result.length === 0) return null;
    const sub = result[0];
    return {
        userId: sub.userId,
        endpoint: sub.endpoint,
        expirationTime: sub.expirationTime,
        keys: JSON.parse(sub.keys),
    };
};