import React, { useState, useEffect } from 'react';

interface TitleScreenProps {
  onFinish: () => void;
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onFinish }) => {
  const [isFading, setIsFading] = useState(false);

  const handleClick = () => {
    if (!isFading) {
      setIsFading(true);
    }
  };

  useEffect(() => {
    if (isFading) {
      const timer = setTimeout(() => {
        onFinish();
      }, 1000); // Corresponds to the duration-1000 class
      return () => clearTimeout(timer);
    }
  }, [isFading, onFinish]);

  return (
    <div 
      className={`w-full h-full flex flex-col items-center justify-center p-8 bg-rose-100 text-center cursor-pointer transition-opacity duration-1000 ${isFading ? 'opacity-0' : 'opacity-100'}`}
      onClick={handleClick}
    >
      <div className="border-4 border-rose-300 p-8 rounded-lg shadow-lg bg-white">
        <h1 className="text-3xl md:text-4xl text-rose-800 mb-4" style={{ fontFamily: "'Great Vibes', 'cursive'" }}>
          To: My baby, the love of my life
        </h1>
        <h2 className="text-2xl md:text-3xl text-rose-700 mt-8" style={{ fontFamily: "'Great Vibes', 'cursive'" }}>
          From: Yo baby
        </h2>
      </div>
      <p className="absolute bottom-10 left-0 right-0 text-rose-500 animate-pulse">
        Click to open
      </p>
    </div>
  );
};

export default TitleScreen;