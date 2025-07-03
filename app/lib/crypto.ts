'server only'

import bcrypt from 'bcrypt';
import crypto from "crypto";

const ALGORITHM = 'aes-256-cbc';
const SECRET_KEY = process.env.MESSAGE_SECRET_KEY
const IV_LENGTH = 16; // For AES, this is always 16 bytes

export const hashPassword = async (password: string): Promise<string> => {
    return await bcrypt.hash(password, 12);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash);
};

export const encrypt = (text: string): string => {
    const iv = crypto.randomBytes(IV_LENGTH);
    if (!SECRET_KEY) {
        throw new Error("SECRET_KEY is not defined");
    }
    const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(SECRET_KEY, "base64"), iv);
    let encrypted = cipher.update(text, "utf-8", "hex");
    encrypted += cipher.final("hex");
    return iv.toString("hex") + ':' + encrypted;
}

export const decrypt = (encryptedText: string): string => {
    if (!SECRET_KEY) {
        throw new Error("SECRET_KEY is not defined");
    }

    const [ivHex, encrypted] = encryptedText.split(':');
    if (!ivHex || !encrypted) {
        throw new Error("Invalid encrypted text format");
    }
    const iv = Buffer.from(ivHex, 'hex');
    if (iv.length !== 16) {
        throw new Error("Invalid IV length");
    }
    const decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(SECRET_KEY, "base64"), iv);
    let decrypted = decipher.update(encrypted, "hex", "utf-8");
    decrypted += decipher.final("utf-8");
    return decrypted;
}