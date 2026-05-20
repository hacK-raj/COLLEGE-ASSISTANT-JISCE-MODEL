import React from 'react';
import ReactMarkdown from 'react-markdown';

function PdfLinkCard({ href, children }) {
  if (href && href.toLowerCase().endsWith('.pdf')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="pdf-link-card">
        <span className="pdf-icon">PDF</span>
        <span className="pdf-text">{children || 'Download PDF'}</span>
        <span className="pdf-arrow">open</span>
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`message-row ${isUser ? 'user-row' : 'bot-row'}`}>
      {!isUser && (
        <div className="avatar bot-avatar">
          <img src="/jis-logo.png" alt="JISCE AI" className="avatar-logo" />
        </div>
      )}
      <div className={`bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`}>
        {isUser ? (
          <p>{message.content}</p>
        ) : (
          <>
            <ReactMarkdown components={{ a: ({ href, children }) => <PdfLinkCard href={href}>{children}</PdfLinkCard> }}>
              {message.content}
            </ReactMarkdown>
            {typeof message.confidence === 'number' && (
              <div className="confidence">Confidence: {Math.round(message.confidence * 100)}%</div>
            )}
            {message.sources?.length > 0 && (
              <div className="source-list">
                {message.sources.slice(0, 3).map((source, index) => (
                  <span key={`${source}-${index}`}>{source}</span>
                ))}
              </div>
            )}
          </>
        )}
        <span className="timestamp">{message.time}</span>
      </div>
      {isUser && <div className="avatar user-avatar">You</div>}
    </div>
  );
}
