import { useState, useEffect } from 'react';

// Winning lines (indices 0-8)
const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export function useBingoLogic(tiles) {
  const [bingoLines, setBingoLines] = useState([]);
  const [hasBingo, setHasBingo] = useState(false);

  useEffect(() => {
    if (!tiles || tiles.length !== 9) return;

    const newBingoLines = [];
    
    WINNING_LINES.forEach(line => {
      const [a, b, c] = line;
      if (tiles[a].marked && tiles[b].marked && tiles[c].marked) {
        newBingoLines.push(line);
      }
    });

    setBingoLines(newBingoLines);
    setHasBingo(newBingoLines.length > 0);

  }, [tiles]);

  const isTileInBingo = (index) => {
    return bingoLines.some(line => line.includes(index));
  };

  return { hasBingo, bingoLines, isTileInBingo };
}