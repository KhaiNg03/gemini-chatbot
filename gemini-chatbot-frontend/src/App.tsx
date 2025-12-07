import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/chat";

function App() {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setLoading(true);
    try {
      const res = await axios.post(API_URL, { prompt: input });
      setMessages((msgs) => [
        ...msgs,
        { role: "assistant", text: res.data.reply || "Không có phản hồi." },
      ]);
    } catch (err) {
      setMessages((msgs) => [
        ...msgs,
        { role: "assistant", text: "Có lỗi xảy ra khi gửi tin nhắn." },
      ]);
    }
    setInput("");
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Gemini Chatbot</h2>
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 16,
          minHeight: 300,
          background: "#fafafa",
          marginBottom: 16,
        }}
      >
        {messages.map((msg, idx) => (
          <div key={idx} style={{ margin: "8px 0", textAlign: msg.role === "user" ? "right" : "left" }}>
            <b>{msg.role === "user" ? "Bạn" : "Chatbot"}:</b> {msg.text}
          </div>
        ))}
        {loading && <div>Đang trả lời...</div>}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Nhập tin nhắn..."
        style={{ width: "80%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
        disabled={loading}
      />
      <button onClick={sendMessage} disabled={loading || !input.trim()} style={{ marginLeft: 8 }}>
        Gửi
      </button>
    </div>
  );
}

export default App;