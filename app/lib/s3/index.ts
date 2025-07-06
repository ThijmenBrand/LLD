import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const s3 = new S3Client({
    endpoint: process.env.GARAGE_ENDPOINT,
    region: process.env.GARAGE_REGION,
    credentials: {
        accessKeyId: process.env.GARAGE_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.GARAGE_ACCESS_KEY || ""
    },
    forcePathStyle: true, // Required for Garage
});

export async function getSignedImageUrl(key: string, expiresInSeconds = 300) {
    const command = new GetObjectCommand({
        Bucket: process.env.GARAGE_BUCKET_NAME!,
        Key: key,
    });

    return getSignedUrl(s3, command, { expiresIn: expiresInSeconds });
}