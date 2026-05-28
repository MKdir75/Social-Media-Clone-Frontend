import React, { useState, useEffect } from "react";
import API from "../utils/api";

const ChatBox = ({ socket, history }) => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState(history || []);

  // Listen for incoming messages
  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setChat((prevChat) => [...prevChat, msg]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [socket]);

  // Send message to socket + save to backend
  const sendMessage = async () => {
    if (!message.trim()) return;

    socket.emit("sendMessage", message);

    try {
      await API.post("/chat/save", { text: message });
    } catch (err) {
      console.error("Error saving chat:", err);
    }

    setMessage("");
  };

  return (
    <div className="p-4">
      <div className="border h-64 overflow-y-auto mb-4 bg-white rounded shadow">
        {chat.map((msg, i) => (
          <p key={i} className="p-2 border-b">{msg}</p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
