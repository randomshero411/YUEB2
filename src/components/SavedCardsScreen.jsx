import React from 'react';

export default function SavedCardsScreen({ 
  savedMixed, 
  savedCategories, 
  onOpen, 
  onDelete, 
  onBack 
}) {
  const [tab, setTab] = React.useState('mixed');

  return (
    <div>
      <button onClick={onBack}>← Back</button>
      <h2>Saved Cards</h2>
      
      <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
        <button 
          onClick={() => setTab('mixed')} 
          className={tab === 'mixed' ? 'primary-btn' : ''}
        >
          Mixed
        </button>
        <button 
          onClick={() => setTab('category')}
          className={tab === 'category' ? 'primary-btn' : ''}
        >
          Category
        </button>
      </div>

      {tab === 'mixed' && (
        <div>
          {savedMixed.length === 0 && <p>No saved mixed cards.</p>}
          {savedMixed.map(card => (
            <div key={card.id} className="saved-card">
              <div>
                <strong>Mixed Card</strong><br/>
                <small>{new Date(card.createdAt).toLocaleDateString()}</small>
              </div>
              <div style={{gap: '5px', display: 'flex'}}>
                <button onClick={() => onOpen(card)}>Open</button>
                <button className="danger-btn" onClick={() => onDelete(card.id, 'mixed')}>🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'category' && (
        <div>
          {Object.keys(savedCategories).map(cat => (
            <div key={cat}>
              {savedCategories[cat].length > 0 && <h4>{cat}</h4>}
              {savedCategories[cat].map(card => (
                 <div key={card.id} className="saved-card">
                 <div>
                   <small>{new Date(card.createdAt).toLocaleDateString()}</small><br/>
                   <small style={{opacity: 0.8}}>{card.tiles[0].prediction.substring(0, 20)}...</small>
                 </div>
                 <div style={{gap: '5px', display: 'flex'}}>
                   <button onClick={() => onOpen(card)}>Open</button>
                   <button className="danger-btn" onClick={() => onDelete(card.id, 'category', cat)}>🗑</button>
                 </div>
               </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}