import React from 'react';
import { BROWN_BEAR_URL, GAME_OVER_SCREEN_TEXTS, GAME_TEXTS } from '../constants';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-rose-100 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-rose-800 mb-4" style={{ fontFamily: "'Pacifico', 'cursive'" }}>
        {GAME_OVER_SCREEN_TEXTS.TITLE}
      </h1>
      <img src={BROWN_BEAR_URL} alt={GAME_TEXTS.ALT_BROWN_BEAR} className="w-32 h-32 object-contain my-4 animate-bounce" />
      <p className="text-3xl md:text-4xl text-rose-600 mb-2">
        {GAME_OVER_SCREEN_TEXTS.SCORE_LABEL}
      </p>
      <p className="text-7xl font-bold text-rose-700 mb-8">
        {score}
      </p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-rose-500 text-white text-2xl font-bold rounded-full shadow-lg hover:bg-rose-600 transform hover:scale-105 transition-transform duration-200"
      >
        {GAME_OVER_SCREEN_TEXTS.RESTART_BUTTON}
      </button>
    </div>
  );
};

export default GameOverScreen;