export interface Chat {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  lastMessage: string;
  lastMessageType?: 'text' | 'audio' | 'image' | 'sticker' | 'video' | 'file';
  lastMessageSender?: string;
  timestamp: string;
  unreadCount?: number;
  isOnline?: boolean;
  hasCheckmark?: boolean;
}

export interface MediaItem {
  type: 'image' | 'video';
  url?: string;
  placeholder?: string;
  duration?: string;
}

export interface FileItem {
  name: string;
  size: string;
  type: 'pdf' | 'doc' | 'xls' | 'zip' | 'audio';
}

export interface Reaction {
  emoji: string;
  count: number;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  avatarColor?: string;
  content?: string;
  type: 'text' | 'media' | 'files' | 'media-files';
  media?: MediaItem[];
  files?: FileItem[];
  caption?: string;
  mention?: string;
  timestamp: string;
  isOwn: boolean;
  isRead?: boolean;
  reactions?: Reaction[];
}

export interface GroupInfo {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  memberCount: number;
}
