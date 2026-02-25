import nodemailer from 'nodemailer';

export async function POST(req) {
    try {
        const { name, email, time } = await req.json();

        // 1. Email Notification
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: 'webnexisbuilds@gmail.com',
            subject: `🚀 New Google Meet Booking: ${name}`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px;">
                    <h2 style="color: #333; margin-top: 0;">New AI ChatBot Booking</h2>
                    <p style="font-size: 16px; color: #555;">You have a new meeting request from your website chatbot.</p>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                    <table style="width: 100%;">
                        <tr>
                            <td style="padding: 5px 0;"><strong>Name:</strong></td>
                            <td>${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 5px 0;"><strong>Email:</strong></td>
                            <td><a href="mailto:${email}">${email}</a></td>
                        </tr>
                        <tr>
                            <td style="padding: 5px 0;"><strong>Preferred Time:</strong></td>
                            <td style="color: #d39a6e; font-weight: bold;">${time}</td>
                        </tr>
                    </table>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                    <p style="font-size: 12px; color: #999;">This booking was captured by Webnexis AI Assistant.</p>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);

        // 2. WhatsApp Notification (Placeholder for API integration)
        // If you have a WhatsApp API (like Twilio, Gupshup, etc.), you would trigger it here.
        // For now, the email notification is the primary verified delivery.

        console.log(`Booking confirmed for ${name} at ${time}. Email sent.`);

        return Response.json({ success: true });

    } catch (error) {
        console.error("Booking Error:", error);
        return Response.json({ error: "Failed to process booking" }, { status: 500 });
    }
}
