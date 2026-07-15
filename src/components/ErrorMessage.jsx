import React, { useEffect, useRef } from 'react';
import $ from 'jquery';

export default function ErrorMessage({ message, onClose }) {
  const errorRef = useRef(null);

  // jQuery animation for displaying the error card
  useEffect(() => {
    if (message && errorRef.current) {
      $(errorRef.current)
        .stop(true, true)
        .hide()
        .slideDown(300)
        .animate({ opacity: 1 }, 200);
    }
  }, [message]);

  const handleDismiss = () => {
    if (errorRef.current) {
      $(errorRef.current).animate({ opacity: 0 }, 200, function() {
        $(this).slideUp(200, () => {
          if (onClose) onClose();
        });
      });
    } else {
      if (onClose) onClose();
    }
  };

  if (!message) return null;

  return (
    <div ref={errorRef} className="error-card" style={{ display: 'none', opacity: 0 }}>
      <div className="error-card-body">
        <div className="error-icon-wrapper">
          <svg className="error-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" stroke="#ef4444" fill="rgba(239, 68, 68, 0.15)"/>
            <line x1="12" y1="8" x2="12" y2="12" stroke="#ef4444"/>
            <line x1="12" y1="16" x2="12.01" y2="16" stroke="#ef4444" strokeWidth="3"/>
          </svg>
        </div>
        <div className="error-info">
          <span className="error-title">City Not Found</span>
          <span className="error-desc">{message}</span>
        </div>
        <button className="error-close-button" onClick={handleDismiss} title="Dismiss">
          &times;
        </button>
      </div>
    </div>
  );
}
