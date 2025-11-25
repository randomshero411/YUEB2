import React from 'react';

export default function Tile({ tile, index, onClick, isWinning }) {
  return (
    <div 
      className={`tile ${tile.marked ? 'marked' : ''} ${isWinning ? 'bingo-line' : ''}`}
      onClick={() => onClick(index)}
    >
      {tile.prediction}
    </div>
  );
}