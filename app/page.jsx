'use client'
import { useState } from 'react';
import ImageSelection from './components/imageselection';
import PuzzleGame from './components/puzzlegame';

export default function Home() {
  const [gameState, setGameState] = useState('selection');
  const [selectedImage, setSelectedImage] = useState(null);

  const handleSelectImage = (image) => {
    setSelectedImage(image);
    setGameState('playing');
  };

  const handleBackToSelection = () => {
    setGameState('selection');
    setSelectedImage(null);
  };

  if (gameState === 'selection') {
    return <ImageSelection onSelectImage={handleSelectImage} />;
  }

  return (
    <PuzzleGame 
      selectedImage={selectedImage} 
      onBackToSelection={handleBackToSelection}
    />
  )
}
