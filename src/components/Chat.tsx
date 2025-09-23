import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // comes from Amplify env vars
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",  // or gpt-4.1-mini if available
      messages,
    });

    // ✅ IMPORTANT: format reply so Chat.tsx can read `data.reply`
    const reply = completion.choices[0].message.content || "";

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("OpenAI API error:", err);
    return NextResponse.json(
      { reply: "Sorry, something went wrong." },
      { status: 500 }
    );
  }
}
