import React from 'react';

export default function SettingsScreen({ 
  darkMode, 
  toggleDarkMode, 
  onReset, 
  onBack 
}) {
  return (
    <div>
      <button onClick={onBack}>← Back</button>
      <h2>Settings</h2>
      
      <div className="menu-stack">
        <button onClick={toggleDarkMode}>
          Theme: {darkMode ? 'Dark 🌙' : 'Light ☀️'}
        </button>

        <button 
          onClick={() => {
            if(window.confirm('Reset all data? This cannot be undone.')) {
              onReset();
            }
          }}
          style={{borderColor: 'var(--danger)', color: 'var(--danger)'}}
        >
          Reset All Data
        </button>
      </div>
      
      <p style={{textAlign: 'center', marginTop: '40px', fontSize: '0.8rem', opacity: 0.6}}>
        Unlikely Events Bingo - Web Demo v1.0
      </p>
    </div>
  );
}