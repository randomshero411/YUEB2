import React from 'react';

export default function MainMenu({ 
  pulls, 
  hasGold, 
  onNavigate, 
  onWatchAd 
}) {
  return (
    <div className="menu-stack">
      <button className="primary-btn" onClick={() => onNavigate('mixedCard')}>
        Generate Mixed Card
      </button>
      
      <button onClick={() => onNavigate('categorySelect')}>
        Generate Category Card
      </button>
      
      <button onClick={() => onNavigate('savedCards')}>
        Saved Cards
      </button>
      
      <button onClick={() => onNavigate('store')}>
        Store
      </button>

      {!hasGold && pulls === 0 && (
        <button onClick={onWatchAd} style={{ border: '2px dashed var(--primary)'}}>
          📺 Watch Ad (+3 Pulls)
        </button>
      )}
    </div>
  );
}