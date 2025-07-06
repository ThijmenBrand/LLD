import { GetObjectCommand, S3Client, S3ClientConfig } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const s3BaseConfig: S3ClientConfig = {
    region: process.env.GARAGE_REGION,
    credentials: {
        accessKeyId: process.env.GARAGE_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.GARAGE_ACCESS_KEY || ""
    },
    forcePathStyle: true, // Required for Garage
}

export const s3InternalConfig = new S3Client({
    endpoint: process.env.GARAGE_INTERNAL_ENDPOINT,
    ...s3BaseConfig,
})

export const s3PublicConfig = new S3Client({
    endpoint: process.env.GARAGE_PUBLIC_ENDPOINT,
    ...s3BaseConfig,
});

export async function getSignedImageUrl(key: string, expiresInSeconds = 300) {
    const command = new GetObjectCommand({
        Bucket: process.env.GARAGE_BUCKET_NAME!,
        Key: key,
    });

    return getSignedUrl(s3PublicConfig, command, { expiresIn: expiresInSeconds });
}