import { Subscription } from "@/app/lib/types";
import { apiGet, apiPost } from "../database";
import webpush from 'web-push'

export const addSubscription = async (sub: webpush.PushSubscription) => {
    const query = `
        INSERT INTO subscribers (name, endpoint, expirationTime, keys)
        VALUES (?, ?, ?, ?)
    `;
    const values = [
        sub.endpoint,
        sub.expirationTime || null,
        JSON.stringify(sub.keys)
    ];
    return apiPost(query, values);
};

export const removeSubscription = async (endpoint: string) => {
    const query = `DELETE FROM subscribers WHERE endpoint = ?`;
    return apiPost(query, [endpoint]);
};

export const getSubscriptions = async (): Promise<webpush.PushSubscription[]> => {
    const query = `SELECT * FROM subscribers`;
    const result = await apiGet<Subscription>(query);
    return result.map(x => { return { endpoint: x.endpoint, expirationTime: x.expirationTime, keys: JSON.parse(x.keys) } });
};
// ...existing code...