
import { useEffect, useRef, useState } from "react";
import "./Chatbot.css";

function Chatbot({ eventContext = {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! Welcome to EventAI Assistant. How can I help you plan your event today?"
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text = input) => {
    const question = text.trim();

    if (!question || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: question }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: question,
          history: updatedMessages.slice(-10),
          eventContext
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI service error");
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply
        }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "Sorry, I cannot connect to the AI service right now. Please check the backend configuration."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-chatbot">

      {isOpen && (
        <div className="chatbot-panel">

          <div className="chatbot-header">
            <div>
              <h3>EventAI Assistant</h3>
              <p>Smart Event Planning Support</p>
            </div>

            <button onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="chatbot-messages">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.role}`}
              >
                {message.content}
              </div>
            ))}

            {loading && (
              <div className="chat-message assistant">
                Thinking...
              </div>
            )}

            <div ref={bottomRef} />

          </div>

          <form
            className="chatbot-input"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your event..."
            />

            <button type="submit" disabled={loading}>
              Send
            </button>
          </form>

        </div>
      )}

      <button
        className="chatbot-launcher"
        onClick={() => setIsOpen(!isOpen)}
      >
        ✦ {isOpen ? "Close" : "Ask EventAI"}
      </button>

    </div>
  );
}

export default Chatbot;
