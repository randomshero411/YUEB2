import React from 'react';
import Tile from './Tile';
import { useBingoLogic } from '../hooks/useBingoLogic';

export default function CardGrid({ tiles, onToggleTile, onBingo }) {
  const { hasBingo, isTileInBingo } = useBingoLogic(tiles);

  // Trigger parent effect if bingo status changes
  React.useEffect(() => {
    if (hasBingo) onBingo();
  }, [hasBingo, onBingo]);

  return (
    <div className="grid-container">
      {tiles.map((tile, i) => (
        <Tile 
          key={i} 
          index={i}
          tile={tile} 
          onClick={onToggleTile}
          isWinning={isTileInBingo(i)}
        />
      ))}
    </div>
  );
}