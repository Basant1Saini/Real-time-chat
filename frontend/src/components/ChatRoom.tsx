import React, { useState, useEffect, useRef } from 'react';
import { Message, Room } from '../types';
import { messageAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import useSocket from '../hooks/useSocket';

interface ChatRoomProps {
  room: Room;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ room }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const { user } = useAuth();
  const socket = useSocket('http://localhost:5000');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();
    if (socket && user) {
      socket.emit('join-room', room._id, user.id);
    }
  }, [room._id, socket, user]);

  useEffect(() => {
    if (socket) {
      socket.on('receive-message', (message: Message) => {
        setMessages(prev => [...prev, message]);
      });

      return () => {
        socket.off('receive-message');
      };
    }
  }, [socket]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      const response = await messageAPI.getMessages(room._id);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const messageData = {
        content: newMessage,
        room: room._id
      };

      const response = await messageAPI.sendMessage(messageData);
      const message = response.data;

      setMessages(prev => [...prev, message]);
      setNewMessage('');

      if (socket) {
        socket.emit('send-message', message);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="chat-room">
      <div className="chat-header">
        <h3>{room.name}</h3>
      </div>
      
      <div className="messages-container">
        {messages.map((message) => (
          <div key={message._id} className="message">
            <span className="sender">{message.sender.username}:</span>
            <span className="content">{message.content}</span>
            <span className="timestamp">
              {new Date(message.createdAt).toLocaleTimeString()}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} className="message-form">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="message-input"
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatRoom;