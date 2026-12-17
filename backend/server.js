
import http from "node:http";
import { searchKnowledge, generateReply } from "./chatService.js";

const PORT = 3001;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST" || req.url !== "/api/chat") {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: "Not found" }));
  }

  let body = "";

  req.on("data", chunk => {
    body += chunk;
  });

  req.on("end", async () => {
    try {
      const { message, eventContext = {} } = JSON.parse(body);

      if (!message || typeof message !== "string") {
        res.writeHead(400);
        return res.end(JSON.stringify({
          error: "Please enter a message."
        }));
      }

      const knowledgeResults = await searchKnowledge(message);

const reply = generateReply(
  message,
  eventContext,
  knowledgeResults
);

      res.writeHead(200);
      res.end(JSON.stringify({ reply }));

    } catch (error) {
      res.writeHead(400);
      res.end(JSON.stringify({
        error: "Invalid request."
      }));
    }
  });
});

server.listen(PORT, () => {
  console.log(`EventAI Demo Mode running on port ${PORT}`);
});
