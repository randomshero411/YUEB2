import React from 'react';
import GoldBadge from './GoldBadge';

export default function Header({ pulls, hasGold, goHome, goToSettings }) {
  return (
    <header>
      <div onClick={goHome} style={{ cursor: 'pointer', fontWeight: '800' }}>
        UE Bingo {hasGold && <GoldBadge />}
      </div>
      <div>
        <div className="pull-counter">Pulls: {pulls}</div>
        <div className="regen-timer">+1 every hr</div>
      </div>
      <button onClick={goToSettings} style={{marginLeft: '10px', padding: '5px 10px'}}>
        ⚙️
      </button>
    </header>
  );
}