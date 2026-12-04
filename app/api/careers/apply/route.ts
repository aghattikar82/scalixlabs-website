import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim();
        const phone = String(body.phone || "").trim();
        const jobTitle = String(body.jobTitle || "General Application").trim();

        if (!name || !email || !phone) {
            return NextResponse.json(
                { success: false, error: "Name, email, and phone are required." },
                { status: 400 }
            );
        }

        let applicationId = "fallback-application-id";

        try {
            const application = await prisma.jobApplication.create({
                data: {
                    jobId: body.jobId || null,
                    jobTitle,
                    name,
                    email,
                    phone,
                    experience: body.experience ? String(body.experience).trim() : null,
                    portfolioUrl: body.portfolioUrl ? String(body.portfolioUrl).trim() : null,
                    linkedinUrl: body.linkedinUrl ? String(body.linkedinUrl).trim() : null,
                    coverNote: body.coverNote ? String(body.coverNote).trim() : null,
                    status: "New"
                }
            });
            applicationId = application.id;
        } catch (dbErr) {
            console.warn("Could not save job application to DB:", dbErr);
        }

        try {
            if (process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD) {
                const transporter = nodemailer.createTransport({
                    service: "gmail",
                    auth: {
                        user: process.env.EMAIL_USER,
                        pass: process.env.EMAIL_APP_PASSWORD
                    }
                });

                const summary = Object.entries(body)
                    .map(([k, v]) => `${k}: ${v || "N/A"}`)
                    .join("\n");

                await transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: "contact.scalixlabs@gmail.com",
                    subject: `New Job Application (${jobTitle}): ${name}`,
                    text: `New candidate application on Scalix Labs Careers:\n\n${summary}`
                });
            }
        } catch (mailErr) {
            console.error("Failed to send career notification email:", mailErr);
        }

        return NextResponse.json({ success: true, applicationId }, { status: 200 });
    } catch (err) {
        console.error("Career application error:", err);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}
