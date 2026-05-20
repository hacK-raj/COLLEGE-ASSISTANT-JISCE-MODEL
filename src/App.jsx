import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';
import AdminPanel from './components/AdminPanel';
import { useVoice } from './hooks/useVoice';
import { askCollegeAssistant, getChatHistory } from './services/api';
import './App.css';

const sessionId = localStorage.getItem('jisce_session_id') || crypto.randomUUID();
localStorage.setItem('jisce_session_id', sessionId);

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const messagesRef = useRef([]);

  useEffect(() => {
    getChatHistory(sessionId)
      .then((history) => {
        const formatted = history.map((m) => ({
          role: m.role,
          content: m.content,
          confidence: m.confidence,
          sources: m.sources || [],
          time: new Date(m.createdAt || Date.now()).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        }));
        messagesRef.current = formatted;
        setMessages(formatted);
      })
      .catch(() => {});
  }, []);

  const handleSend = async (userText) => {
    if (!userText.trim() || isLoading) return;

    const userMsg = { role: 'user', content: userText, time: now() };
    const updated = [...messagesRef.current, userMsg];
    messagesRef.current = updated;
    setMessages(updated);
    setIsLoading(true);

    try {
      const result = await askCollegeAssistant({
        query: userText,
        sessionId,
        history: updated.slice(-6).map(({ role, content }) => ({ role, content })),
      });

      const botMsg = {
        role: 'assistant',
        content: result.answer,
        confidence: result.confidence,
        sources: result.sources || [],
        time: now(),
      };
      const finalMessages = [...updated, botMsg];
      messagesRef.current = finalMessages;
      setMessages(finalMessages);
    } catch {
      const fallback = {
        role: 'assistant',
        content:
          "I could not reach the college AI service right now. Please ensure the backend and Python RAG service are running, then try again.",
        confidence: 0,
        sources: [],
        time: now(),
      };
      const finalMessages = [...updated, fallback];
      messagesRef.current = finalMessages;
      setMessages(finalMessages);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceTranscript = useCallback((text) => handleSend(text), [isLoading]);
  const { isListening, startListening, stopListening } = useVoice(handleVoiceTranscript);

  const handleClear = () => {
    messagesRef.current = [];
    setMessages([]);
  };

  return (
    <div className={`app min-h-screen ${darkMode ? 'dark' : 'light'}`}>
      <Header
        darkMode={darkMode}
        toggleDark={() => setDarkMode((d) => !d)}
        showAdmin={showAdmin}
        toggleAdmin={() => setShowAdmin((v) => !v)}
      />
      <main className="main">
        {showAdmin && <AdminPanel />}
        <ChatWindow messages={messages} isLoading={isLoading} onSuggestion={handleSend} />
        <InputBar
          onSend={handleSend}
          isLoading={isLoading}
          isListening={isListening}
          onVoiceStart={startListening}
          onVoiceStop={stopListening}
        />
        {messages.length > 0 && (
          <button className="clear-btn" onClick={handleClear}>
            Clear Chat
          </button>
        )}
      </main>
    </div>
  );
}
