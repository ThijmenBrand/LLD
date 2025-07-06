"use server"

import { dbQuery } from "@/app/lib/database";
import { s3InternalConfig } from "@/app/lib/s3";
import { PutObjectAclCommandOutput, PutObjectCommand } from "@aws-sdk/client-s3";
import { sendMessageNotification } from "../notifications";

export async function uploadFile(formData: FormData) {
    const file = formData.get("image") as File;
    const userId = formData.get("userId") as string;
    if (!file) {
        throw new Error("File not found in form data");
    }
    if (!userId) {
        throw new Error("User ID not found in form data");
    }

    const key = getS3Key(file.name);

    const output = await uploadToS3(file, key);
    if (output.$metadata.httpStatusCode !== 200) {
        throw new Error(`Failed to upload file: ${output.$metadata.httpStatusCode}`);
    }

    await insertFileRecord(userId, key);

    sendMessageNotification(userId, `${userId} posted a picture! ❤️`)
}

function getS3Key(fileName: string): string {
    return `uploads/${Date.now()}-${fileName}`;
}

async function uploadToS3(file: File, key: string): Promise<PutObjectAclCommandOutput> {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return s3InternalConfig.send(new PutObjectCommand({
        Bucket: process.env.GARAGE_BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: file.type,
    }));
}

async function insertFileRecord(userId: string, key: string) {
    const query = `INSERT INTO images (userId, imageKey) VALUES (?, ?)`;
    const values = [userId, key];

    return await dbQuery(query, values);
}