import { useState } from 'react';
import type { Chat } from '../types';
import { SearchIcon, MoreVertIcon, ChatIcon, CallIcon, UsersIcon, GroupsIcon, CheckIcon, MicIcon, ReplyIcon } from './Icons';
import './Sidebar.css';

interface SidebarProps {
  chats: Chat[];
  selectedChatId: string;
  onSelectChat: (chatId: string) => void;
  isVisible: boolean;
}

export const Sidebar = ({ chats, selectedChatId, onSelectChat, isVisible }: SidebarProps) => {
  const [activeTab, setActiveTab] = useState('chats');

  const renderLastMessage = (chat: Chat) => {
    const prefix = chat.lastMessageSender ? `${chat.lastMessageSender}: ` : '';

    if (chat.hasCheckmark) {
      return (
        <span className="last-message">
          <CheckIcon /> {prefix}{chat.lastMessage}
        </span>
      );
    }

    if (chat.lastMessageType === 'audio') {
      return (
        <span className="last-message">
          {prefix}<MicIcon /> Audio
        </span>
      );
    }

    if (chat.lastMessageType === 'image') {
      return (
        <span className="last-message">
          {prefix}🖼️ Image
        </span>
      );
    }

    if (chat.lastMessageType === 'sticker') {
      return (
        <span className="last-message">
          {prefix}🏷️ Sticker
        </span>
      );
    }

    if (chat.lastMessage.includes('added')) {
      return (
        <span className="last-message">
          <span className="file-icon">📄</span> {chat.lastMessage}
        </span>
      );
    }

    if (chat.lastMessageSender === 'Nancy Grace' && chat.name === 'nabho-group1') {
      return (
        <span className="last-message">
          <ReplyIcon /> {prefix}<MicIcon /> Audio
        </span>
      );
    }

    return (
      <span className="last-message">
        {prefix}{chat.lastMessage}
      </span>
    );
  };

  return (
    <div className={`sidebar ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="sidebar-header">
        <h1>Chats</h1>
        <button className="icon-button">
          <MoreVertIcon />
        </button>
      </div>

      <div className="search-container">
        <SearchIcon />
        <input type="text" placeholder="Search" className="search-input" />
      </div>

      <div className="chat-list">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${selectedChatId === chat.id ? 'selected' : ''}`}
            onClick={() => onSelectChat(chat.id)}
          >
            <div className="avatar-container">
              <div className="avatar" style={{ backgroundColor: chat.avatarColor }}>
                {chat.avatar}
              </div>
              {chat.isOnline === false && (
                <div className="offline-indicator" />
              )}
            </div>
            <div className="chat-info">
              <div className="chat-header-row">
                <span className="chat-name">{chat.name}</span>
                <span className="chat-timestamp">{chat.timestamp}</span>
              </div>
              <div className="chat-message-row">
                {renderLastMessage(chat)}
                {chat.unreadCount && (
                  <span className="unread-badge">{chat.unreadCount}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-nav">
        <button
          className={`nav-item ${activeTab === 'chats' ? 'active' : ''}`}
          onClick={() => setActiveTab('chats')}
        >
          <ChatIcon filled={activeTab === 'chats'} />
          <span>Chats</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'calls' ? 'active' : ''}`}
          onClick={() => setActiveTab('calls')}
        >
          <CallIcon />
          <span>Calls</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <UsersIcon />
          <span>Users</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setActiveTab('groups')}
        >
          <GroupsIcon />
          <span>Groups</span>
        </button>
      </div>
    </div>
  );
};
