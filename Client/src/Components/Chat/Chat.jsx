import React, { useState, useEffect } from 'react';
import { Avatar, IconButton } from '@mui/material';
import { AttachFile, MoreVert, SearchOutlined, InsertEmoticon } from '@mui/icons-material';
import './Chat.css';
import axios from 'axios';
import { useStateValue } from "../ContextApi/StateProvider";
import { useParams } from 'react-router-dom';

const Chat = () => {
  const [seed, setSeed] = useState('');
  const [input, setInput] = useState("");
  const [{ user }] = useStateValue();
  const { roomId } = useParams();
  const [roomName, setRoomName] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");
  const [messages, setMessages] = useState([]);

  // Random avatar seed
  useEffect(() => {
    setSeed(Math.floor(Math.random() * 5000));
  }, []);

  // Fetch room info
  useEffect(() => {
    if (roomId) {
      const fetchRoom = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/room/${roomId}`);
          setRoomName(res.data.name);
          setUpdatedAt(res.data.updatedAt);
        } catch (err) {
          console.error("Failed to fetch room:", err);
        }
      };
      fetchRoom();
    }
  }, [roomId]);

  // Fetch messages for this room
  useEffect(() => {
    if (roomId) {
      const fetchMessages = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/messages/sync?roomId=${roomId}`);
          setMessages(res.data);
        } catch (err) {
          console.error("Failed to fetch messages:", err);
        }
      };
      fetchMessages();
    }
  }, [roomId]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input) return;

    try {
      const newMessage = {
        message: input,
        name: user.displayName,
        timestamp: new Date().toISOString(),
        uid: user.uid,
        roomId: roomId,
      };

      await axios.post("http://localhost:5000/messages/new", newMessage);
      setMessages(prev => [...prev, newMessage]);
      setInput("");
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };
  console.log(roomName);
  return (
    <div className='chat'>
      <div className='chat-header'>
        <Avatar src={`https://api.dicebear.com/9.x/human/${seed}.svg`} />
        <div className='chat-header-info'>
          <h3>{roomName || "Welcome to WhatsApp"}</h3>
          <p>{updatedAt ? `Last seen at ${new Date(updatedAt).toString().slice(0,25)}` : "Select a group"}</p>
        </div>
        <div className='chat-headerright'>
          <IconButton><SearchOutlined /></IconButton>
          <IconButton><AttachFile /></IconButton>
          <IconButton><MoreVert /></IconButton>
        </div>
      </div>

      <div className='chat-body'>
        {messages.map((msg, idx) => (
          <p key={idx} className={`chat-message ${msg.uid === user.uid ? 'chat-receiver' : ''}`}>
            <span className='chat-name'>{msg.name}</span>
            {msg.message}
            <span className='chat-message-time'>
              {new Date(msg.timestamp).toLocaleTimeString()}
            </span>
          </p>
        ))}
      </div>

      <div className='chat-footer'>
        <InsertEmoticon />
        <form onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Type a message"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Chat;