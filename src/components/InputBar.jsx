import React, { useState } from 'react';

export default function InputBar({ onSend, isLoading, isListening, onVoiceStart, onVoiceStop }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKey = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleChange = (event) => {
    setInput(event.target.value);
    event.target.style.height = 'auto';
    event.target.style.height = `${Math.min(event.target.scrollHeight, 120)}px`;
  };

  return (
    <div className="input-bar">
      <textarea
        className="input-field"
        placeholder={isListening ? 'Listening... speak now' : 'Ask a JISCE related question...'}
        value={input}
        onChange={handleChange}
        onKeyDown={handleKey}
        rows={1}
        disabled={isLoading || isListening}
      />
      <div className="input-actions">
        <button
          className={`action-btn voice-btn ${isListening ? 'listening' : ''}`}
          onClick={isListening ? onVoiceStop : onVoiceStart}
          title={isListening ? 'Stop listening' : 'Voice input'}
          disabled={isLoading}
        >
          {isListening ? 'S' : 'M'}
        </button>
        <button
          className="action-btn send-btn"
          onClick={handleSend}
          disabled={isLoading || !input.trim() || isListening}
          title="Send"
        >
          {isLoading ? <span className="spinner" /> : '>'}
        </button>
      </div>
    </div>
  );
}
