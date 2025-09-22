"use client";
import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { role: "user" as "user", content: input }
    ];
    setMessages(newMessages);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          ...newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        ],
      }),
    });

    const data = await res.json();

    setMessages([
      ...newMessages,
      { role: "assistant", content: data.reply || "..." },
    ]);
    setInput("");
  }

  return (
    <div className="w-full max-w-xl mx-auto p-4 border rounded-xl shadow bg-white">
      <div className="h-64 overflow-y-scroll mb-3 bg-gray-50 p-2 rounded">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.role === "user" ? "text-right text-blue-700" : "text-left text-gray-800"}
          >
            <b>{m.role === "user" ? "You" : "AI Xiaoqi"}:</b> {m.content}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me about Xiaoqi..."
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
