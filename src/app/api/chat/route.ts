import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    let messages = body.messages;
    console.log("API key loaded?", !!process.env.OPENAI_API_KEY);
    console.log("Received messages:", messages);

    // 🔹 Ensure messages is always an array of { role, content }
    if (!Array.isArray(messages)) {
      messages = [{ role: "user", content: String(messages || "Hi") }];
    } else {
      messages = messages.map((m: { role?: string; content?: string }) => ({
        role: m.role || "user",
        content: String(m.content || ""),
      }));
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini", // flexible and cheap
      messages: [
        {
          role: "system",
          content: `You are Xiaoqi Wu's personal AI assistant "AI Xiaoqi". 
          Respond naturally. If user asks about Xiaoqi’s work:
          - Projects → link "/projects"
          - Papers → link "/papers"
          - Education → link "/education"
          - Movies → link "/movies" or "A Coin" https://www.bilibili.com/video/BV1bP4y1b78h/
          - Games → link "/games"
          - Photography → link "/photography"
          - Contact → link "/contact"
          Always include clickable Markdown links.`,
        },
        ...messages,
      ],
    });

    return NextResponse.json({
      reply: completion.choices[0].message?.content ?? "⚠️ No reply",
    });
  } catch (err: unknown) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { reply: "⚠️ Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
