import { useState } from 'react';
import type { GroupInfo, Message, MediaItem, FileItem } from '../types';
import { BackIcon, CallIcon, VideoIcon, SearchIcon, PlusIcon, MicIcon, EmojiIcon, FlagIcon, SendIcon } from './Icons';
import './ChatArea.css';

interface ChatAreaProps {
  group: GroupInfo;
  messages: Message[];
  onBack?: () => void;
  showBackButton?: boolean;
}

const PlayButton = () => (
  <div className="play-button">
    <svg viewBox="0 0 24 24" fill="white">
      <path d="M8 5v14l11-7z" />
    </svg>
  </div>
);

const ReadReceipt = ({ light = false }: { light?: boolean }) => (
  <svg
    className="read-receipt"
    viewBox="0 0 24 24"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ stroke: light ? '#8FE88F' : '#4CAF50' }}
  >
    <path d="M18 7l-8.5 8.5-3.5-3.5" />
    <path d="M22 7l-8.5 8.5" />
  </svg>
);

const FileIcon = ({ type }: { type: string }) => {
  const colors: Record<string, string> = {
    pdf: '#E53935',
    doc: '#1E88E5',
    xls: '#43A047',
    zip: '#8E24AA',
    audio: '#FF7043',
  };

  return (
    <div className="file-icon" style={{ background: colors[type] || '#666' }}>
      <svg viewBox="0 0 24 24" fill="white">
        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z" />
      </svg>
    </div>
  );
};

const getPlaceholderClass = (placeholder?: string) => {
  const classes: Record<string, string> = {
    i1: 'ph-i1',
    i2: 'ph-i2',
    i3: 'ph-i3',
    i4: 'ph-i4',
    v1: 'ph-v1',
    v2: 'ph-v2',
  };
  return classes[placeholder || ''] || 'ph-i1';
};

const getGridClass = (count: number) => {
  if (count === 1) return 'grid-single';
  if (count === 2) return 'grid-1x2';
  if (count === 3) return 'grid-triple';
  return 'grid-2x2';
};

export const ChatArea = ({ group, messages, onBack, showBackButton }: ChatAreaProps) => {
  const [inputValue, setInputValue] = useState('');
  const [expandedFiles, setExpandedFiles] = useState<Set<string>>(new Set());

  const toggleFiles = (messageId: string) => {
    setExpandedFiles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(messageId)) {
        newSet.delete(messageId);
      } else {
        newSet.add(messageId);
      }
      return newSet;
    });
  };

  const renderMediaGrid = (media: MediaItem[], isOwn: boolean, timestamp: string, isRead?: boolean, hasCaption?: boolean) => {
    const gridClass = getGridClass(media.length);
    const showOverlayTs = !hasCaption;

    return (
      <div className="media-section">
        <div className={`media-grid ${gridClass}`}>
          {media.slice(0, 4).map((item, index) => (
            <div key={index} className="grid-item">
              <div className={`placeholder ${getPlaceholderClass(item.placeholder)}`}>
                {item.type === 'video' ? 'VID' : 'IMG'}
              </div>
              {item.type === 'video' && (
                <>
                  <div className="video-overlay">
                    <PlayButton />
                  </div>
                  {item.duration && <div className="duration-badge">{item.duration}</div>}
                </>
              )}
              {media.length > 4 && index === 3 && (
                <div className="more-overlay">+{media.length - 4}</div>
              )}
            </div>
          ))}
          {showOverlayTs && (
            <div className="media-ts-overlay">
              <span className="ts">{timestamp}</span>
              {isOwn && isRead && <ReadReceipt light />}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderFilesSection = (files: FileItem[], _isOwn: boolean, messageId: string) => {
    const visibleCount = 3;
    const hasHidden = files.length > visibleCount;
    const isExpanded = expandedFiles.has(messageId);
    const visibleFiles = hasHidden && !isExpanded ? files.slice(0, visibleCount) : files;
    const hiddenFiles = hasHidden ? files.slice(visibleCount) : [];
    const hiddenCount = hiddenFiles.length;

    return (
      <div className="files-section">
        <div className="visible-files">
          {visibleFiles.map((file, index) => (
            <div key={index} className="file-card">
              <FileIcon type={file.type} />
              <div className="file-info">
                <div className="file-name">{file.name}</div>
                <div className="file-meta">{file.size} • {file.type.toUpperCase()}</div>
              </div>
            </div>
          ))}
        </div>
        {hasHidden && !isExpanded && (
          <button className="show-more-btn" onClick={() => toggleFiles(messageId)}>
            <span>+{hiddenCount} more</span>
            <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        )}
        {isExpanded && hiddenFiles.length > 0 && (
          <div className="hidden-files show">
            {hiddenFiles.map((file, index) => (
              <div key={index} className="file-card">
                <FileIcon type={file.type} />
                <div className="file-info">
                  <div className="file-name">{file.name}</div>
                  <div className="file-meta">{file.size} • {file.type.toUpperCase()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {isExpanded && (
          <button className="show-more-btn expanded" onClick={() => toggleFiles(messageId)}>
            <span>Show less</span>
            <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        )}
      </div>
    );
  };

  const renderMessage = (message: Message) => {
    const bubbleClass = message.isOwn ? 'sent-bubble' : 'received-bubble';
    const contentClass = message.isOwn ? 'sent-content' : 'received-content';

    // Text message
    if (message.type === 'text') {
      return (
        <div key={message.id} className={`message-row ${message.isOwn ? 'sent' : 'received'}`}>
          {!message.isOwn && (
            <div className="msg-avatar" style={{ background: message.avatarColor }}>
              {message.senderAvatar}
            </div>
          )}
          <div className={`msg-content ${contentClass}`}>
            {!message.isOwn && <div className="sender-name">{message.senderName}</div>}
            <div className={`text-bubble ${bubbleClass}`}>
              <p className="text">{message.content}</p>
              <div className="text-footer">
                <span className="ts">{message.timestamp}</span>
                {message.isOwn && message.isRead && <ReadReceipt />}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Media only message
    if (message.type === 'media' && message.media) {
      const hasCaption = !!message.caption;
      return (
        <div key={message.id} className={`message-row ${message.isOwn ? 'sent' : 'received'}`}>
          {!message.isOwn && (
            <div className="msg-avatar" style={{ background: message.avatarColor }}>
              {message.senderAvatar}
            </div>
          )}
          <div className={`msg-content ${contentClass}`}>
            {!message.isOwn && <div className="sender-name">{message.senderName}</div>}
            <div className="bubble-group">
              <div className={`media-bubble ${bubbleClass}`}>
                {renderMediaGrid(message.media, message.isOwn, message.timestamp, message.isRead, hasCaption)}
                {hasCaption && (
                  <>
                    <div className={`bubble-divider ${message.isOwn ? 'sent' : 'received'}`} />
                    <div className="bubble-caption">
                      <p className="text">
                        {message.caption}
                        {message.mention && <span className={`mention ${message.isOwn ? 'sent' : 'received'}`}> {message.mention}</span>}
                      </p>
                    </div>
                    <div className="inside-footer">
                      <span className="ts">{message.timestamp}</span>
                      {message.isOwn && message.isRead && <ReadReceipt />}
                    </div>
                  </>
                )}
              </div>
            </div>
            {message.reactions && (
              <div className="reactions">
                {message.reactions.map((reaction, index) => (
                  <div key={index} className="reaction">
                    <span>{reaction.emoji}</span>
                    <span className="count">{reaction.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    // Files only message
    if (message.type === 'files' && message.files) {
      return (
        <div key={message.id} className={`message-row ${message.isOwn ? 'sent' : 'received'}`}>
          {!message.isOwn && (
            <div className="msg-avatar" style={{ background: message.avatarColor }}>
              {message.senderAvatar}
            </div>
          )}
          <div className={`msg-content ${contentClass}`}>
            {!message.isOwn && <div className="sender-name">{message.senderName}</div>}
            <div className="bubble-group">
              <div className={`files-bubble ${bubbleClass}`}>
                {renderFilesSection(message.files, message.isOwn, message.id)}
                <div className="inside-footer">
                  <span className="ts">{message.timestamp}</span>
                  {message.isOwn && message.isRead && <ReadReceipt />}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Media + Files combined message
    if (message.type === 'media-files' && message.media && message.files) {
      const hasCaption = !!message.caption;
      return (
        <div key={message.id} className={`message-row ${message.isOwn ? 'sent' : 'received'}`}>
          {!message.isOwn && (
            <div className="msg-avatar" style={{ background: message.avatarColor }}>
              {message.senderAvatar}
            </div>
          )}
          <div className={`msg-content ${contentClass}`}>
            {!message.isOwn && <div className="sender-name">{message.senderName}</div>}
            <div className="bubble-group">
              <div className={`media-bubble ${bubbleClass}`}>
                {renderMediaGrid(message.media, message.isOwn, message.timestamp, message.isRead, hasCaption)}
                {hasCaption && (
                  <>
                    <div className={`bubble-divider ${message.isOwn ? 'sent' : 'received'}`} />
                    <div className="bubble-caption">
                      <p className="text">
                        {message.caption}
                        {message.mention && <span className={`mention ${message.isOwn ? 'sent' : 'received'}`}> {message.mention}</span>}
                      </p>
                    </div>
                    <div className="inside-footer">
                      <span className="ts">{message.timestamp}</span>
                      {message.isOwn && message.isRead && <ReadReceipt />}
                    </div>
                  </>
                )}
              </div>
              <div className={`files-bubble ${bubbleClass}`}>
                {renderFilesSection(message.files, message.isOwn, message.id)}
                <div className="inside-footer">
                  <span className="ts">{message.timestamp}</span>
                  {message.isOwn && message.isRead && <ReadReceipt />}
                </div>
              </div>
            </div>
            {message.reactions && (
              <div className="reactions">
                {message.reactions.map((reaction, index) => (
                  <div key={index} className="reaction">
                    <span>{reaction.emoji}</span>
                    <span className="count">{reaction.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="chat-area">
      <div className="chat-header">
        <div className="header-left">
          {showBackButton && (
            <button className="back-button" onClick={onBack}>
              <BackIcon />
            </button>
          )}
          <div className="group-avatar" style={{ backgroundColor: group.avatarColor }}>
            {group.avatar}
          </div>
          <div className="group-info">
            <h2 className="group-name">{group.name}</h2>
            <span className="member-count">{group.memberCount} Members</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="action-button">
            <CallIcon />
          </button>
          <button className="action-button">
            <VideoIcon />
          </button>
          <button className="action-button">
            <SearchIcon />
          </button>
        </div>
      </div>

      <div className="messages-container">
        <div className="date-separator">
          <span>02 Feb, 2026</span>
        </div>

        <div className="section-label">Images Only</div>
        {messages.slice(0, 2).map(renderMessage)}

        <div className="section-label">Videos Only</div>
        {messages.slice(2, 3).map(renderMessage)}

        <div className="section-label">Images + Videos Mixed</div>
        {messages.slice(3, 5).map(renderMessage)}

        <div className="section-label">Files Only</div>
        {messages.slice(5, 7).map(renderMessage)}

        <div className="section-label">Images + Files (Detached)</div>
        {messages.slice(7, 8).map(renderMessage)}

        <div className="section-label">Videos + Files (Detached)</div>
        {messages.slice(8, 9).map(renderMessage)}

        <div className="section-label">Full Combo (Images + Videos + Files)</div>
        {messages.slice(9, 11).map(renderMessage)}

        {messages.slice(11).map(renderMessage)}
      </div>

      <div className="message-input-container">
        <input
          type="text"
          placeholder="Enter your message here"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="message-input"
        />
        <div className="input-actions">
          <button className="input-action-button">
            <PlusIcon />
          </button>
          <button className="input-action-button">
            <MicIcon />
          </button>
          <button className="input-action-button">
            <EmojiIcon />
          </button>
          <button className="input-action-button desktop-only">
            <FlagIcon />
          </button>
        </div>
        <button className="send-button">
          <SendIcon />
        </button>
      </div>
    </div>
  );
};
