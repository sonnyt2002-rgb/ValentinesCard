import React from 'react';
import { WHITE_BEAR_AND_BROWN_BEAR_CELEBRATE_URL, CONGRATULATIONS_SCREEN_TEXTS, GAME_TEXTS } from '../constants';

interface CongratulationsScreenProps {
  score: number;
  onRestart: () => void;
}

const CongratulationsScreen: React.FC<CongratulationsScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-yellow-100 text-center relative overflow-hidden">
      {/* Confetti-like elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute bg-rose-400 rounded-full animate-pulse" style={{
            width: `${Math.random() * 15 + 5}px`,
            height: `${Math.random() * 15 + 5}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: Math.random() * 0.5 + 0.3
          }}></div>
        ))}
         {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute bg-sky-400 rounded-full animate-pulse" style={{
            width: `${Math.random() * 15 + 5}px`,
            height: `${Math.random() * 15 + 5}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2 + 1}s`,
            opacity: Math.random() * 0.5 + 0.3
          }}></div>
        ))}
      </div>

      <h1 className="text-3xl md:text-5xl font-bold text-yellow-800 mb-4 z-10" style={{ fontFamily: "'Pacifico', 'cursive'" }}>
        {CONGRATULATIONS_SCREEN_TEXTS.TITLE}
      </h1>
      <img src={WHITE_BEAR_AND_BROWN_BEAR_CELEBRATE_URL} alt={GAME_TEXTS.ALT_WHITE_BEAR} className="w-32 h-32 object-contain my-4 animate-bounce z-10" />
      <p className="text-3xl md:text-4xl text-yellow-700 mb-2 z-10">
        {CONGRATULATIONS_SCREEN_TEXTS.SCORE_LABEL}
      </p>
      <p className="text-7xl font-bold text-yellow-800 mb-8 z-10">
        {score}
      </p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-rose-500 text-white text-2xl font-bold rounded-full shadow-lg hover:bg-rose-600 transform hover:scale-105 transition-transform duration-200 z-10"
      >
        {CONGRATULATIONS_SCREEN_TEXTS.RESTART_BUTTON}
      </button>
    </div>
  );
};

export default CongratulationsScreen;