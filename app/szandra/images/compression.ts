import imageCompression from "browser-image-compression";

export async function compressImage(file: File): Promise<File> {
    return await imageCompression(file, {
        maxSizeMB: 3,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
    });
}