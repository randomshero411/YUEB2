import React from 'react';

export default function StoreScreen({ 
  hasGold, 
  onBuyGold, 
  onBack 
}) {
  return (
    <div>
      <button onClick={onBack}>← Back</button>
      <h2>Store</h2>

      <div className="store-section" style={{borderColor: '#ffd700', background: hasGold ? 'rgba(255, 215, 0, 0.1)' : 'transparent'}}>
        <h3 style={{color: '#d4af37'}}>Gold Tier {hasGold && "(ACTIVE)"}</h3>
        <ul>
          <li>Unlock ALL 9 Categories</li>
          <li>Max 5 Saves for every card type</li>
          <li>No Ads</li>
        </ul>
        {!hasGold ? (
          <button className="gold-btn" style={{width: '100%'}} onClick={onBuyGold}>
            Upgrade ($9.99)
          </button>
        ) : (
          <button disabled style={{width: '100%'}}>Purchased</button>
        )}
      </div>

      <div className="store-section">
        <h3>About the Economy</h3>
        <p><strong>Pulls:</strong> You get +1 pull every hour.</p>
        {!hasGold && <p><strong>Ads:</strong> Watch ads for +3 pulls or extra save slots.</p>}
        <p><strong>Unlocks:</strong> Unlocking a category grants +10 pulls immediately.</p>
      </div>
    </div>
  );
}