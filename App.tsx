import React, { useState, useCallback } from 'react';
import Game from './components/Game';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import ValentinesCard from './components/ValentinesCard';
import CongratulationsScreen from './components/CongratulationsScreen';
import TitleScreen from './components/TitleScreen';
import { GameState } from './types';
import { WINNING_SCORE } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Title);
  const [score, setScore] = useState(0);

  const handleStart = useCallback(() => {
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const handleTitleFinish = useCallback(() => {
    setGameState(GameState.Card);
  }, []);
  
  const handleCardFinish = useCallback(() => {
     setGameState(GameState.Start);
  }, []);

  const handleGameOver = useCallback((finalScore: number) => {
    setScore(finalScore);
    if (finalScore >= WINNING_SCORE) {
      setGameState(GameState.Congratulations);
    } else {
      setGameState(GameState.GameOver);
    }
  }, []);

  const handleRestart = useCallback(() => {
    handleStart();
  }, [handleStart]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Title:
        return <TitleScreen onFinish={handleTitleFinish} />;
      case GameState.Card:
        return <ValentinesCard onFinish={handleCardFinish} />;
      case GameState.Playing:
        return <Game onGameOver={handleGameOver} />;
      case GameState.Congratulations:
        return <CongratulationsScreen score={score} onRestart={handleRestart} />;
      case GameState.GameOver:
        return <GameOverScreen score={score} onRestart={handleRestart} />;
      case GameState.Start:
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full font-sans text-gray-800">
      <div className="w-full h-screen max-w-screen-lg max-h-[800px] bg-rose-100 rounded-lg shadow-2xl overflow-hidden relative">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;