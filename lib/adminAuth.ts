import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "scalix_admin_session";

function getSecret(): string {
    return process.env.ADMIN_SESSION_SECRET || "scalix-labs-admin-session-2026";
}

export function getAdminPassword(): string {
    return process.env.ADMIN_PASSWORD || "ScalixAdmin@2026";
}

export function createSessionToken(username = "admin"): string {
    const payload = `${username}:${Date.now()}`;
    const signature = crypto
        .createHmac("sha256", getSecret())
        .update(payload)
        .digest("hex");
    return Buffer.from(`${payload}:${signature}`).toString("base64url");
}

export function verifySessionToken(token: string | undefined | null): boolean {
    if (!token) return false;
    try {
        const decoded = Buffer.from(token, "base64url").toString("utf8");
        const parts = decoded.split(":");
        if (parts.length !== 3) return false;
        const [username, issuedAtStr, signature] = parts;
        const issuedAt = Number(issuedAtStr);
        if (!username || Number.isNaN(issuedAt)) return false;

        // 7-day expiry
        const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
        if (Date.now() - issuedAt > sevenDaysMs) return false;

        const expectedSig = crypto
            .createHmac("sha256", getSecret())
            .update(`${username}:${issuedAtStr}`)
            .digest("hex");

        return crypto.timingSafeEqual(
            Buffer.from(signature, "utf8"),
            Buffer.from(expectedSig, "utf8")
        );
    } catch {
        return false;
    }
}

export async function isAdminAuthenticated(): Promise<boolean> {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifySessionToken(token);
}
