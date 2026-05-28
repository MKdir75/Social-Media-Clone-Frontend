import React, { useEffect, useState } from "react";
import ChatBox from "../components/ChatBox";
import { io } from "socket.io-client";
import API from "../utils/api";

const socket = io(process.env.REACT_APP_API_BASE_URL.replace("/api", "")); 

const Chat = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        const res = await API.get("/chat/history");
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchChatHistory();
  }, []);

  return (
    <div className="p-4">
      <ChatBox socket={socket} history={history} />
    </div>
  );
};

export default Chat;
