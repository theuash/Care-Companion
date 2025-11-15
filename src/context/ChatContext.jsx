import React, { createContext, useState, useContext } from 'react';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [currentSession, setCurrentSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const startNewSession = () => {
    const newSession = {
      id: Date.now().toString(),
      title: 'New Chat Session',
      createdAt: new Date().toISOString(),
      symptoms: []
    };
    
    setCurrentSession(newSession);
    setMessages([]);
    setSessions(prev => [newSession, ...prev]);
    
    return newSession;
  };

  const sendMessage = async (message) => {
    if (!currentSession) {
      startNewSession();
    }

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Mock AI response - replace with actual API call
      setTimeout(() => {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Based on your symptoms, I recommend considering these OTC options:\n\n1. **Ibuprofen** - For pain and inflammation\n2. **Acetaminophen** - For fever and pain relief\n3. **Antihistamines** - For allergy symptoms\n\n*Please consult with a healthcare professional before taking any medication.*`,
          timestamp: new Date().toISOString(),
          recommendations: [
            {
              name: 'Ibuprofen',
              reason: 'Pain and inflammation relief',
              dosage: '200-400mg every 4-6 hours',
              warnings: ['Take with food', 'Avoid if pregnant']
            }
          ]
        };
        
        setMessages(prev => [...prev, aiMessage]);
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
        isError: true
      };
      
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  const loadSession = (sessionId) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSession(session);
      // In real app, fetch messages for this session
      setMessages([]);
    }
  };

  const value = {
    currentSession,
    messages,
    sessions,
    isLoading,
    sendMessage,
    startNewSession,
    loadSession
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};