import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { chats, currentGroup, messages } from './data/mockData';
import './App.css';

function App() {
  const [selectedChatId, setSelectedChatId] = useState('1');
  const [showSidebar, setShowSidebar] = useState(true);

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId);
    // Hide sidebar on mobile when chat is selected
    if (window.innerWidth <= 768) {
      setShowSidebar(false);
    }
  };

  const handleBackToChats = () => {
    setShowSidebar(true);
  };

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={handleSelectChat}
        isVisible={showSidebar}
      />
      <ChatArea
        group={currentGroup}
        messages={messages}
        onBack={handleBackToChats}
        showBackButton={!showSidebar}
      />
    </div>
  );
}

export default App;
