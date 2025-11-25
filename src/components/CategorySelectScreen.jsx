import React from 'react';

export default function CategorySelectScreen({ 
  categories, 
  unlockedCategories, 
  hasGold, 
  onUnlock, 
  onSelectCategory,
  onBack
}) {
  return (
    <div>
      <button onClick={onBack}>← Back</button>
      <h2>Select Category</h2>
      <div className="menu-stack">
        {categories.map(cat => {
          const isUnlocked = hasGold || unlockedCategories[cat];
          return (
            <div key={cat} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              {isUnlocked ? (
                <button 
                  style={{ flex: 1 }} 
                  onClick={() => onSelectCategory(cat)}
                >
                  {cat}
                </button>
              ) : (
                <div style={{ display: 'flex', flex: 1, gap: '5px' }}>
                  <button disabled style={{ flex: 1 }}>{cat} 🔒</button>
                  <button 
                    onClick={() => onUnlock(cat)}
                    style={{ backgroundColor: '#28a745', color: 'white' }}
                  >
                    Unlock ($1)
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}