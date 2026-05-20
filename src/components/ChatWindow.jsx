import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

const SUGGESTIONS = [
  'Total fee for MCA?',
  'CSE AIML department details',
  'MCA semester 2 subjects',
  'Academic calendar 2025-26',
  'Placement companies',
  'Library facilities',
  'Admission process for BTech',
  'Latest notice board link',
];

export default function ChatWindow({ messages, isLoading, onSuggestion }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="chat-window">
      {messages.length === 0 && (
        <div className="welcome">
          <div className="welcome-logo-wrap">
            <div className="welcome-logo-ring welcome-logo-ring-1" />
            <div className="welcome-logo-ring welcome-logo-ring-2" />
            <div className="welcome-logo-ring welcome-logo-ring-3" />
            <div className="welcome-logo-glow" />
            <img src="/jis-logo.png" alt="JIS College of Engineering" className="welcome-logo-img" />
          </div>
          <h2>College Assistant AI for JISCE</h2>
          <p className="welcome-tagline">
            Ask about admissions, fees, departments, faculty, syllabus, exams, facilities, notices, and placements.
          </p>
          <div className="welcome-stats">
            <div className="stat-pill">RAG Search</div>
            <div className="stat-pill">Domain Guard</div>
            <div className="stat-pill">SLM Ready</div>
          </div>
          <p className="suggestions-label">Quick Questions</p>
          <div className="suggestions">
            {SUGGESTIONS.map((text) => (
              <button key={text} className="chip" onClick={() => onSuggestion(text)}>
                {text}
              </button>
            ))}
          </div>
        </div>
      )}

      {messages.map((msg, i) => (
        <MessageBubble key={`${msg.role}-${i}`} message={msg} />
      ))}

      {isLoading && (
        <div className="message-row bot-row">
          <div className="avatar bot-avatar">
            <img src="/jis-logo.png" alt="AI" className="avatar-logo" />
          </div>
          <div className="bubble bot-bubble typing">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
