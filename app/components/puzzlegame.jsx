'use client'
import { useState, useEffect } from 'react';
import { shuffleTiles, isAdjacent, checkWin, getTileStyle } from '../utils/puzzlehelpers';

export default function PuzzleGame({ selectedImage, onBackToSelection }) {
  const [tiles, setTiles] = useState(() => shuffleTiles());
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    if (tiles.length > 0 && checkWin(tiles)) {
      setIsWon(true);
    }
  }, [tiles]);

  const handleTileClick = (clickedIndex) => {
    if (isWon) return;
    
    const emptyIndex = tiles.indexOf(15);
    
    if (isAdjacent(clickedIndex, emptyIndex)) {
      const newTiles = [...tiles];
      [newTiles[clickedIndex], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[clickedIndex]];
      setTiles(newTiles);
      setMoves(moves + 1);
    }
  };

  const resetGame = () => {
    setTiles(shuffleTiles());
    setMoves(0);
    setIsWon(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-black text-3xl font-bold mb-4">Sliding Puzzle Game</h1>
        
        <div className="text-black mb-4 text-xl font-semibold">
          Moves: <span className="text-blue-600">{moves}</span>
        </div>

        {isWon && (
          <div className="mb-4 p-4 bg-green-500 text-white rounded-lg text-xl font-bold animate-bounce">
            🎉 Congratulations! You solved it in {moves} moves! 🎉
          </div>
        )}
        
        <div className="grid grid-cols-4 gap-1 bg-gray-800 p-1 w-[400px] h-[400px] mx-auto">
          {tiles.map((tile, index) => (
            <div
              key={index}
              onClick={() => handleTileClick(index)}
              style={getTileStyle(tile, selectedImage.url)}
              className={`w-[98px] h-[98px] transition-all
                ${tile === 15 ? 'bg-gray-800' : 'cursor-pointer hover:opacity-80 border-2 border-white'}
                ${isWon && tile !== 15 ? 'border-green-500 border-4' : ''}`}
            />
          ))}
        </div>

        <div className="mt-6 flex gap-4 justify-center">
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Restart Puzzle
          </button>
          <button
            onClick={onBackToSelection}
            className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors"
          >
            Choose Different Image
          </button>
        </div>
      </div>
    </div>
  );
}