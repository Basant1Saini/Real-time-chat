import React, { useState, useEffect } from 'react';
import { Room } from '../types';
import { roomAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import ChatRoom from '../components/ChatRoom';

const Chat: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [newRoomName, setNewRoomName] = useState('');
  const { user, logout } = useAuth();

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const response = await roomAPI.getRooms();
      setRooms(response.data);
      if (response.data.length > 0 && !selectedRoom) {
        setSelectedRoom(response.data[0]);
      }
    } catch (error) {
      console.error('Failed to load rooms:', error);
    }
  };

  const createRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;

    try {
      const response = await roomAPI.createRoom({ name: newRoomName });
      const newRoom = response.data;
      setRooms(prev => [newRoom, ...prev]);
      setSelectedRoom(newRoom);
      setNewRoomName('');
    } catch (error) {
      console.error('Failed to create room:', error);
    }
  };

  return (
    <div className="chat-container">
      <div className="sidebar">
        <div className="user-info">
          <h3>Welcome, {user?.username}</h3>
          <button onClick={logout}>Logout</button>
        </div>

        <form onSubmit={createRoom} className="create-room-form">
          <input
            type="text"
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            placeholder="New room name"
          />
          <button type="submit">Create Room</button>
        </form>

        <div className="rooms-list">
          <h4>Rooms</h4>
          {rooms.map((room) => (
            <div
              key={room._id}
              className={`room-item ${selectedRoom?._id === room._id ? 'active' : ''}`}
              onClick={() => setSelectedRoom(room)}
            >
              {room.name}
            </div>
          ))}
        </div>
      </div>

      <div className="main-chat">
        {selectedRoom ? (
          <ChatRoom room={selectedRoom} />
        ) : (
          <div className="no-room-selected">
            Select a room to start chatting
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;