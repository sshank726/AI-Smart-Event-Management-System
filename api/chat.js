import { metric } from "@vercel/functions";
import { searchKnowledge, generateReply } from "../backend/chatService.js";

/**
 * Vercel Serverless Function handler for POST /api/chat.
 */
export async function POST(request) {
  const startedAt = performance.now();

  try {
    const body = await request.json();
    const { message, eventContext = {} } = body || {};

    if (!message || typeof message !== "string") {
      metric("chat.requests", 1, { outcome: "invalid" });
      return Response.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const knowledgeResults = await searchKnowledge(message);
    const reply = generateReply(message, eventContext, knowledgeResults);

    metric("chat.requests", 1, { outcome: "success" });
    return Response.json({ reply }, { status: 200 });
  } catch {
    metric("chat.requests", 1, { outcome: "error" });
    return Response.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  } finally {
    metric("chat.duration_ms", performance.now() - startedAt);
  }
}
