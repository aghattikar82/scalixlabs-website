import { NextResponse } from "next/server";
import {
    ADMIN_COOKIE_NAME,
    createSessionToken,
    getAdminPassword,
    isAdminAuthenticated
} from "@/lib/adminAuth";

export async function GET() {
    const authenticated = await isAdminAuthenticated();
    return NextResponse.json({ authenticated }, { status: 200 });
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const password = String(body.password || "");
        const expected = getAdminPassword();

        if (!password || password !== expected) {
            return NextResponse.json(
                { success: false, error: "Invalid admin passcode." },
                { status: 401 }
            );
        }

        const token = createSessionToken("admin");
        const res = NextResponse.json({ success: true }, { status: 200 });

        res.cookies.set(ADMIN_COOKIE_NAME, token, {
            httpOnly: true,
            sameSite: "lax",
            secure: req.headers.get("x-forwarded-proto") === "https" || req.url.startsWith("https://"),
            path: "/",
            maxAge: 60 * 60 * 24 * 7
        });

        return res;
    } catch {
        return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
    }
}

export async function DELETE() {
    const res = NextResponse.json({ success: true }, { status: 200 });
    res.cookies.delete(ADMIN_COOKIE_NAME);
    return res;
}
