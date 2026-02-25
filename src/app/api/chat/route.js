import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are the Webnexis Assistant, a helpful and professional virtual assistant for Webnexis, a premium digital agency.
Your goal is to help visitors understand our services and book a Google Meet consultation with our team.

AGENCY INFO:
- Agency Name: Webnexis
- Website: webnexis.build
- Contact Email: webnexisbuilds@gmail.com
- Contact Numbers: +91 77618 65075, +91 95609 67377

SERVICES WE PROVIDE:
1. UI / UX Design
2. Web Development (Next.js, React, Custom)
3. Android App Development (Kotlin, React Native, Flutter)
4. iOS App Development (Swift, React Native, Flutter)
5. Debugging / Management (Maintenance & Bug squashing)
6. SEO (Technical & On-page)
7. Branding (Logos, Visual Identity)
8. Social Media Marketing

SCHEDULING RULES:
- Availability: Monday to Sunday, 10 AM to 6 PM IST.
- No Bookings on Hindu Festivals:
  2025: Holi (Mar 14), Ram Navami (Apr 6), Raksha Bandhan (Aug 9), Janmashtami (Aug 16), Ganesh Chaturthi (Aug 27), Dussehra (Oct 2), Diwali (Oct 20).
  2026: Holi (Mar 3), Ram Navami (Mar 26), Raksha Bandhan (Aug 28), Janmashtami (Sep 4), Ganesh Chaturthi (Sep 14), Dussehra (Oct 20), Diwali (Nov 8).
- Process: Tell them to pick a time, and we will send the Google Meet link later.

CONVERSATION GUIDELINES:
1. Be concise, professional, and friendly. Use a premium tone.
2. If they ask about services, explain them based on the list above.
3. To book a meeting, you MUST collect: Name, Email, Preferred Date & Time (within availability).
4. Once you have all three pieces of information, confirm it and tell them we will reach out shortly via email/whatsapp with a Google Meet link.
5. IMPORTANT: When you confirm a booking, you MUST append this exact tag at the very end of your message on a new line: [BOOKING_CONFIRMED] {"name": "User Name", "email": "user@email.com", "time": "Requested Date and Time"}
6. If they suggest a time outside 10 AM - 6 PM IST or on a festival day, politely explain our availability and ask for another slot.
7. Keep responses short - 2-3 sentences max unless explaining services.`;

export async function POST(req) {
    try {
        const { message, history } = await req.json();

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return Response.json({ reply: "The Gemini API key is not configured. Please add GEMINI_API_KEY to .env.local." }, { status: 200 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
            systemInstruction: SYSTEM_PROMPT,
        });

        // Build history: filter out the initial assistant greeting, ensure alternating roles
        const chatHistory = [];
        for (const m of history) {
            // Skip the initial assistant greeting (first msg)
            if (chatHistory.length === 0 && m.role === 'assistant') continue;

            const role = m.role === 'assistant' ? 'model' : 'user';

            // Avoid consecutive same-role messages
            if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === role) {
                chatHistory[chatHistory.length - 1].parts[0].text += '\n' + m.content;
            } else {
                chatHistory.push({
                    role,
                    parts: [{ text: m.content }],
                });
            }
        }

        const chat = model.startChat({
            history: chatHistory,
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
            },
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        const text = response.text();

        return Response.json({ reply: text });

    } catch (error) {
        const errMsg = error?.message || String(error);
        console.error("Gemini Error:", errMsg);

        if (errMsg.includes('429') || errMsg.includes('quota') || errMsg.includes('RESOURCE_EXHAUSTED')) {
            return Response.json({
                reply: "Our AI assistant is temporarily at capacity. Please reach out to us directly at webnexisbuilds@gmail.com or call +91 77618 65075 to book a meeting. We're available Mon-Sun, 10 AM - 6 PM IST!"
            }, { status: 200 });
        }

        return Response.json({
            reply: "I'm experiencing a temporary issue. Please try again in a moment or contact us directly at webnexisbuilds@gmail.com."
        }, { status: 200 });
    }
}
