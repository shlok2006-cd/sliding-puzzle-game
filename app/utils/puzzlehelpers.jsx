// Shuffle tiles randomly
export const shuffleTiles = () => {
  let arr = Array.from({ length: 16 }, (_, i) => i);
  
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  
  return arr;
};

// Check if two tiles are adjacent
export const isAdjacent = (index1, index2) => {
  const row1 = Math.floor(index1 / 4);
  const col1 = index1 % 4;
  const row2 = Math.floor(index2 / 4);
  const col2 = index2 % 4;
  
  return (
    (row1 === row2 && Math.abs(col1 - col2) === 1) ||
    (col1 === col2 && Math.abs(row1 - row2) === 1)
  );
};

// Check if puzzle is solved
export const checkWin = (currentTiles) => {
  for (let i = 0; i < currentTiles.length; i++) {
    if (currentTiles[i] !== i) {
      return false;
    }
  }
  return true;
};

// Get background style for image tile
export const getTileStyle = (tileNumber, imageUrl) => {
  if (tileNumber === 15) return {}; // Empty tile
  
  const row = Math.floor(tileNumber / 4);
  const col = tileNumber % 4;
  
  return {
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: '400px 400px',
    backgroundPosition: `-${col * 100}px -${row * 100}px`
  };
};