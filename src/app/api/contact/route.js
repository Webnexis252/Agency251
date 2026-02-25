import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const { name, email, company, budget, message } = await req.json();

        // Validate required fields
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required.' },
                { status: 400 }
            );
        }

        // Create Gmail transporter using an App Password
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,       // e.g. webnexisbuilds@gmail.com
                pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (not your login password)
            },
        });

        await transporter.sendMail({
            from: `"Webnexis Contact Form" <${process.env.GMAIL_USER}>`,
            to: 'webnexisbuilds@gmail.com',
            replyTo: email,
            subject: `New Inquiry from ${name} — Webnexis`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0a0a0a; color: #ffffff; border-radius: 8px;">
                    <h1 style="font-size: 32px; font-weight: 900; text-transform: uppercase; letter-spacing: -1px; margin: 0 0 24px;">
                        New Inquiry
                    </h1>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #888; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; width: 120px;">Name</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222; font-weight: bold;">${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #888; font-size: 11px; text-transform: uppercase; letter-spacing: 2px;">Email</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222;"><a href="mailto:${email}" style="color: #ffffff;">${email}</a></td>
                        </tr>
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #888; font-size: 11px; text-transform: uppercase; letter-spacing: 2px;">Company</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222;">${company || 'Not provided'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #888; font-size: 11px; text-transform: uppercase; letter-spacing: 2px;">Budget</td>
                            <td style="padding: 12px 0; border-bottom: 1px solid #222;">${budget || 'Not specified'}</td>
                        </tr>
                    </table>
                    <div style="margin-top: 24px;">
                        <div style="color: #888; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px;">Message</div>
                        <p style="font-size: 16px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
                    </div>
                </div>
            `,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to send message. Please try again.' },
            { status: 500 }
        );
    }
}
