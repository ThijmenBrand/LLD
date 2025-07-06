"use server";

import { dbQuery } from "@/app/lib/database";
import { getSignedImageUrl } from "@/app/lib/s3";
import { Story } from "@/app/lib/types";

export async function getLatestFileUrlForUserBeforeMaxAge(userId: string, maxAge: number): Promise<Story[]> {
    const query = `
        SELECT id, imageKey, createdAt FROM images
        WHERE userId != ?
        AND createdAt > datetime('now', ?)
        ORDER BY createdAt DESC
    `;
    const maxAgeParam = `-${Math.floor(Number(maxAge))} seconds`;

    const result = await dbQuery<{ id: number, imageKey: string, createdAt: string }>(query, [userId, maxAgeParam]);

    console.log(result);

    if (result.length > 0) {
        return await Promise.all(result.map(async row => ({
            url: await getSignedImageUrl(row.imageKey, 300),
            ...row
        })).reverse()); // 5 minutes
    }

    return [];
}