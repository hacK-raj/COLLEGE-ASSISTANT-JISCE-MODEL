import React from 'react';

export default function Header({ darkMode, toggleDark, showAdmin, toggleAdmin }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo-wrap">
          <div className="header-logo-ring" />
          <div className="header-logo-ring header-logo-ring-2" />
          <img src="/jis-logo.png" alt="JIS College of Engineering" className="header-logo-img" />
        </div>
        <div className="header-text">
          <h1>JISCE Assistant SLM</h1>
          <p>RAG powered college helpdesk</p>
        </div>
      </div>

      <div className="header-right">
        <div className="live-badge">
          <span className="live-dot" />
          Domain Restricted
        </div>
        <button className="theme-toggle" onClick={toggleAdmin} title="Admin upload panel">
          {showAdmin ? 'x' : '+'}
        </button>
        <button className="theme-toggle" onClick={toggleDark} title="Toggle dark/light mode">
          {darkMode ? 'L' : 'D'}
        </button>
      </div>
    </header>
  );
}
