export interface User {
  id: string;
  username: string;
  email: string;
  isOnline?: boolean;
}

export interface Message {
  _id: string;
  sender: {
    _id: string;
    username: string;
  };
  content: string;
  room: string;
  createdAt: string;
}

export interface Room {
  _id: string;
  name: string;
  participants: User[];
  isPrivate: boolean;
  createdBy: User;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}