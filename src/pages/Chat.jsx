import { useState } from "react";

function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // 🎤 Voice Input
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (e) => {
      setInput(e.results[0][0].transcript);
    };
  };

  // 🔊 Voice Output
  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  };

  // 💬 Send Message
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    let reply = "I didn't understand that.";

    const msg = input.toLowerCase();

    if (msg.includes("hello")) {
      reply = "Hello 👋 How can I help you?";
    } else if (msg.includes("name")) {
      reply = "I'm AllRounder AI 🤖";
    } else if (msg.includes("help")) {
      reply = "I can chat, speak, and assist you 🚀";
    } else if (msg.includes("time")) {
      reply = "Time feature abhi add nahi hua ⏰";
    } else {
      reply = "🤖 AI is learning... try hello, name or help";
    }

    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: reply },
      ]);

      speak(reply);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial",
        color: "white",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: "15px",
          textAlign: "center",
          fontSize: "20px",
          fontWeight: "bold",
          borderBottom: "1px solid #334155",
        }}
      >
        🤖 AllRounder AI Chat
      </div>

      {/* CHAT AREA */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "15px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent:
                msg.role === "user" ? "flex-end" : "flex-start",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px",
                borderRadius: "15px",
                background:
                  msg.role === "user" ? "#3b82f6" : "#334155",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* ⏳ Typing indicator */}
        {isTyping && (
          <div style={{ color: "#cbd5e1", margin: "10px" }}>
            🤖 AI is typing...
          </div>
        )}
      </div>

      {/* INPUT AREA */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          padding: "12px",
          borderTop: "1px solid #334155",
          background: "#0f172a",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or speak..."
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
          }}
        />

        {/* 🎤 Voice Button */}
        <button
          onClick={startVoice}
          style={{
            padding: "12px",
            background: "#10b981",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            color: "white",
          }}
        >
          🎤
        </button>

        {/* Send Button */}
        <button
          onClick={sendMessage}
          style={{
            padding: "12px 18px",
            background: "#3b82f6",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            color: "white",
            fontWeight: "bold",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
