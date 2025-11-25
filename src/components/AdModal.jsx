import React, { useState, useEffect } from 'react';

export default function AdModal({ isOpen, onClose, onReward, rewardText }) {
  const [timeLeft, setTimeLeft] = useState(5);
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeLeft(5);
      setCanClose(false);
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setCanClose(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFinish = () => {
    if (canClose) {
      onReward();
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Playing Ad...</h3>
        <p>Please wait to receive: {rewardText}</p>
        <div style={{ margin: '20px 0', fontSize: '2rem', fontWeight: 'bold' }}>
           {timeLeft > 0 ? timeLeft : "✓"}
        </div>
        <p style={{fontStyle: 'italic', fontSize: '0.8rem', color: '#888'}}>
          (This is a simulated ad)
        </p>
        <button 
          onClick={handleFinish} 
          disabled={!canClose}
          className="primary-btn"
          style={{ width: '100%', marginTop: '10px' }}
        >
          {canClose ? "Collect Reward" : `Wait ${timeLeft}s`}
        </button>
      </div>
    </div>
  );
}