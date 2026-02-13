import React from 'react';
import { WHITE_BEAR_URL, BROWN_BEAR_URL, START_SCREEN_TEXTS, GAME_TEXTS } from '../constants';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-rose-100 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-rose-800 mb-4" style={{ fontFamily: "'Pacifico', 'cursive'" }}>
        {START_SCREEN_TEXTS.TITLE}
      </h1>
      <p className="text-lg md:text-xl text-rose-600 mb-8 max-w-md">
        {START_SCREEN_TEXTS.INSTRUCTIONS}
      </p>
      <div className="flex items-center justify-center space-x-8 mb-8">
        <img src={WHITE_BEAR_URL} alt={GAME_TEXTS.ALT_WHITE_BEAR} className="w-24 h-24 md:w-32 md:h-32 object-contain" />
        <span className="text-4xl text-rose-500 font-bold">❤️</span>
        <img src={BROWN_BEAR_URL} alt={GAME_TEXTS.ALT_BROWN_BEAR} className="w-24 h-24 md:w-32 md:h-32 object-contain" />
      </div>
      <button
        onClick={onStart}
        className="px-8 py-4 bg-rose-500 text-white text-2xl font-bold rounded-full shadow-lg hover:bg-rose-600 transform hover:scale-105 transition-transform duration-200"
      >
        {START_SCREEN_TEXTS.START_BUTTON}
      </button>
    </div>
  );
};

export default StartScreen;