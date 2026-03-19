import React, { useState, useEffect } from 'react';
import { Avatar, IconButton } from '@mui/material';
import { AttachFile, MoreVert, SearchOutlined, InsertEmoticon } from '@mui/icons-material';
import './Chat.css';
import axios from 'axios';
import { useStateValue } from "../ContextApi/StateProvider";
import { useParams } from 'react-router-dom';
import Pusher from 'pusher-js';

const Chat = () => {
  const [seed, setSeed] = useState('');
  const [input, setInput] = useState("");
  const [{ user }] = useStateValue();
  const { roomId } = useParams();
  const [roomName, setRoomName] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");
  const [messages, setMessages] = useState([]);

  // Avatar seed
  useEffect(() => {
    setSeed(Math.floor(Math.random() * 5000));
  }, []);

  // Fetch room + messages
  useEffect(() => {
    if (roomId) {
      // Room info
      axios.get(`http://localhost:5000/room/${roomId}`)
        .then(res => {
          setRoomName(res.data.name);
          setUpdatedAt(res.data.updatedAt);
        })
        .catch(err => console.log(err));

      // Messages
      axios.get(`http://localhost:5000/messages/${roomId}`)
        .then(res => setMessages(res.data))
        .catch(err => console.log(err));
    }
  }, [roomId]);

  useEffect(()=>{
      const pusher = new Pusher('0a78fa0233f592d7c884', {
        cluster: 'ap2'
      });
      var channel = pusher.subscribe('messages');
      channel.bind('inserted', function(messages) {
        setMessages((prevMessage)=>[...prevMessage,messages]);
      });
    },[]);

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input) return;

    const newMessage = {
      message: input,
      name: user?.displayName,
      timestamp: new Date().toISOString(),
      uid: user?.uid,
      roomId: roomId,
    };

    try {
      await axios.post("http://localhost:5000/messages/new", newMessage);

      const res = await axios.get(`http://localhost:5000/messages/${roomId}`);
      setMessages(res.data);

      setInput("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className='chat'>
      <div className='chat-header'>
        <Avatar src={`https://api.dicebear.com/9.x/human/${seed}.svg`} />
        <div className='chat-header-info'>
          <h3>{roomName || "Welcome to WhatsApp"}</h3>
          <p>
            {updatedAt
              ? `Last seen at ${new Date(updatedAt).toLocaleString()}`
              : "Select a group"}
          </p>
        </div>
        <div className='chat-headerright'>
          <IconButton><SearchOutlined /></IconButton>
          <IconButton><AttachFile /></IconButton>
          <IconButton><MoreVert /></IconButton>
        </div>
      </div>

      <div className='chat-body'>
        {messages.map((msg, idx) => (
          <p
            key={idx}
            className={`chat-message ${msg.uid === user?.uid && 'chat-receiver'}`}
          >
            <span className='chat-name'>{msg.name}</span>
            {msg.message}
            <span className='chat-message-time'>
              {new Date(msg.timestamp).toLocaleTimeString()}
            </span>
          </p>
        ))}
      </div>

      {roomName && <div className='chat-footer'>
        <InsertEmoticon />
        <form onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Type a message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>}
    </div>
  );
};

export default Chat;