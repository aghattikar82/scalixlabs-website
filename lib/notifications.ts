import nodemailer from "nodemailer";

export interface NotificationPayload {
    event: "new_lead" | "new_application";
    subject: string;
    source: string;
    name: string;
    email: string;
    phone?: string | null;
    fields: Record<string, unknown>;
}

export async function sendAdminNotification(payload: NotificationPayload): Promise<{
    emailSent: boolean;
    webhookSent: boolean;
}> {
    let emailSent = false;
    let webhookSent = false;

    // 1. Email Notification via Gmail SMTP (Nodemailer)
    if (process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD) {
        try {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_APP_PASSWORD
                }
            });

            const formattedData = Object.entries(payload.fields)
                .map(([key, value]) => `${key}: ${value || "N/A"}`)
                .join("\n");

            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: process.env.NOTIFY_EMAIL || "contact.scalixlabs@gmail.com",
                replyTo: payload.email || undefined,
                subject: payload.subject,
                text: `Scalix Labs Notification (${payload.event})\nSource: ${payload.source}\n\nDetails:\n-------------------------\n${formattedData}\n-------------------------\nView in Admin CRM: https://www.scalixlabs.in/admin`
            });
            emailSent = true;
        } catch (emailError) {
            console.error("Failed to send email notification via SMTP:", emailError);
        }
    } else {
        console.info("Email notification skipped: EMAIL_USER / EMAIL_APP_PASSWORD not configured.");
    }

    // 2. Optional Instant Webhook Notification (n8n / Slack / Discord / WhatsApp bridge)
    if (process.env.NOTIFY_WEBHOOK_URL) {
        try {
            const res = await fetch(process.env.NOTIFY_WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    event: payload.event,
                    title: payload.subject,
                    source: payload.source,
                    name: payload.name,
                    email: payload.email,
                    phone: payload.phone || null,
                    fields: payload.fields,
                    adminUrl: "https://www.scalixlabs.in/admin",
                    timestamp: new Date().toISOString()
                })
            });
            webhookSent = res.ok;
        } catch (webhookError) {
            console.error("Failed to send webhook notification:", webhookError);
        }
    }

    return { emailSent, webhookSent };
}
