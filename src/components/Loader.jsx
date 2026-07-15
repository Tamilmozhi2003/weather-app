import React, { useEffect, useRef, useState } from 'react';
import $ from 'jquery';

export default function Loader({ loading }) {
  const loaderRef = useRef(null);
  const [currentTip] = useState('Syncing atmospheric sensors...');

  const tips = [
    'Gathering current cloud coverage...',
    'Analyzing wind vector velocities...',
    'Estimating solar UV index values...',
    'Consulting local barometer levels...',
    'Checking humidity and dew point...',
    'Calculating 5-day weather trends...'
  ];

  // Animate and cycle loading tips using jQuery
  useEffect(() => {
    if (!loading) return;
    
    const interval = setInterval(() => {
      const randomTip = tips[Math.floor(Math.random() * tips.length)];
      const $tip = $(loaderRef.current).find('.loader-tip');
      
      if ($tip.length) {
        $tip.fadeOut(250, function() {
          $(this).text(randomTip).fadeIn(250);
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [loading]);

  // Animate the parent overlay transition using jQuery
  useEffect(() => {
    const $overlay = $(loaderRef.current);
    if (loading) {
      $overlay.stop(true, true).css({ display: 'flex', opacity: 0 }).animate({ opacity: 1 }, 300);
    } else {
      $overlay.stop(true, true).animate({ opacity: 0 }, 400, function() {
        $(this).css('display', 'none');
      });
    }
  }, [loading]);

  return (
    <div ref={loaderRef} className="loader-overlay">
      <div className="loader-content">
        <div className="spinner-wrapper">
          <div className="loader-spinner"></div>
          <div className="loader-pulse"></div>
        </div>
        <h3 className="loader-heading">AURA CloudSync</h3>
        <p className="loader-tip">{currentTip}</p>
      </div>
    </div>
  );
}
