import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Search the local event planning knowledge base for entries matching the question.
 */
export async function searchKnowledge(question) {
  const filePath = path.join(__dirname, "knowledge", "events.json");
  const knowledge = JSON.parse(await readFile(filePath, "utf-8"));
  const words = question.toLowerCase().split(/\W+/);

  return knowledge
    .map((item) => {
      const searchableText = (
        item.category +
        " " +
        item.title +
        " " +
        item.content +
        " " +
        item.tags.join(" ")
      ).toLowerCase();

      const score = words.filter(
        (word) => word.length > 2 && searchableText.includes(word)
      ).length;

      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

/**
 * Generate a planning assistant reply using matched knowledge entries or event context rules.
 */
export function generateReply(message, eventContext = {}, knowledgeResults = []) {
  const text = message.toLowerCase();
  if (knowledgeResults.length > 0) {
    return (
      "Here is what I found in my event knowledge base:\n\n" +
      knowledgeResults.map((item) => `${item.title}\n${item.content}`).join("\n\n")
    );
  }

  const guests = eventContext.guests || 100;
  const budget = eventContext.budget || "Not specified";
  const eventType = eventContext.eventType || "Event";

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! I am EventAI. I can help you plan your event, manage your budget, choose venues, and organize catering.";
  }

  if (text.includes("budget") || text.includes("cost")) {
    return `For your ${eventType}, your current budget is ₹${budget}. With ${guests} guests, I recommend dividing your budget between the venue, catering, decoration, and photography. Tell me which service you want to estimate first.`;
  }

  if (text.includes("food") || text.includes("catering")) {
    return `For ${guests} guests, plan your catering based on the menu, dietary preferences, and per-person cost. You can consider vegetarian and non-vegetarian options.`;
  }

  if (text.includes("venue") || text.includes("hall")) {
    return "Choose a function hall based on guest capacity, location, parking, facilities, and rental cost. Always check the venue before confirming it.";
  }

  if (text.includes("decoration")) {
    return "For event decoration, consider a stage backdrop, entrance decoration, flowers, lighting, and table arrangements. Choose a theme that matches your event.";
  }

  if (text.includes("photography")) {
    return "For photography, consider hiring a professional photographer. Discuss event coverage, candid photography, group photos, and delivery time before booking.";
  }

  if (text.includes("engagement") || text.includes("wedding")) {
    return `For your ${text.includes("wedding") ? "wedding" : "engagement"} with ${guests} guests, start by confirming the function hall, catering, decoration, photography, and total budget. I can help you plan each part step by step.`;
  }

  if (text.includes("guest")) {
    return `Your current event guest count is ${guests}. Prepare a guest list, confirm attendance, and share the final count with the venue and caterer.`;
  }

  return `I can help with your ${eventType} planning. Ask me about budget, venues, catering, decoration, photography, or guest management.`;
}
