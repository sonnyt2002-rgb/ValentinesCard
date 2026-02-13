import React, { useState, useEffect } from 'react';
import { BROWN_BEAR_URL, HEART_URL, VALENTINES_CARD_TEXTS } from '../constants';

interface ValentinesCardProps {
  onFinish: () => void;
}

const ValentinesCard: React.FC<ValentinesCardProps> = ({ onFinish }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isTextFading, setIsTextFading] = useState(false);
  const [animationStep, setAnimationStep] = useState(0); // 0: text, 1: heart, 2: steal, 3: finish
  const [isCardVisible, setIsCardVisible] = useState(false);

  const [compliment, setCompliment] = useState('');
  const [noButtonScale, setNoButtonScale] = useState(1);
  const [yesButtonScale, setYesButtonScale] = useState(1);

  const isFinalMessage = messageIndex === VALENTINES_CARD_TEXTS.MESSAGES.length - 1;

  // Effect for the initial fade-in of the card
  useEffect(() => {
    const fadeInTimer = setTimeout(() => {
      setIsCardVisible(true);
    }, 100); // Small delay to ensure CSS transition applies
    return () => clearTimeout(fadeInTimer);
  }, []);

  // Effect to progress through the animation steps (heart -> steal -> finish)
  useEffect(() => {
    const timers: number[] = [];
    if (animationStep === 1) { // Heart appears
      timers.push(window.setTimeout(() => setAnimationStep(2), 10000)); // Increased delay to 5s for reading text
    } else if (animationStep === 2) { // Bear steals
      timers.push(window.setTimeout(() => setAnimationStep(3), 3100)); // Wait for animation
    } else if (animationStep === 3) {
      onFinish();
    }
    return () => timers.forEach(clearTimeout);
  }, [animationStep, onFinish]);

  const handleClick = () => {
    if (isFinalMessage || animationStep > 0 || isTextFading) return;

    setIsTextFading(true);
    setTimeout(() => {
      setMessageIndex(prevIndex => prevIndex + 1);
      setIsTextFading(false);
    }, 1000);
  };
  
  const handleYesClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (animationStep > 0) return;
    setAnimationStep(1);
  };

  const handleNoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const randomIndex = Math.floor(Math.random() * VALENTINES_CARD_TEXTS.COMPLIMENTS.length);
    setCompliment(VALENTINES_CARD_TEXTS.COMPLIMENTS[randomIndex]);
    setNoButtonScale(prev => Math.max(0.1, prev * 0.9));
    setYesButtonScale(prev => prev + 0.15);
  };
  
  const showText = animationStep === 0;
  const showHeart = animationStep >= 1;
  const startTheft = animationStep >= 2;

  return (
    <div 
      className={`w-full h-full flex flex-col items-center justify-center p-8 bg-rose-100 text-center overflow-hidden cursor-pointer transition-opacity duration-1000 ${isCardVisible ? 'opacity-100' : 'opacity-0'}`}
      onClick={handleClick}
    >
      <div className={`transition-opacity duration-1000 ${!showText || isTextFading ? 'opacity-0' : 'opacity-100'}`}>
        <h1 className="text-4xl md:text-5xl text-rose-800 mb-6" style={{ fontFamily: "'Great Vibes', 'cursive'" }}>
          {VALENTINES_CARD_TEXTS.GREETING}
        </h1>
        <p 
          className="text-lg md:text-xl text-rose-700 max-w-lg min-h-[100px]" 
          style={{ 
            fontFamily: isFinalMessage ? "'Great Vibes', 'cursive'" : "'Georgia', 'serif'",
            fontSize: isFinalMessage ? '2.5rem' : '1.25rem',
            color: isFinalMessage ? 'rgb(159 18 57)' : 'rgb(190 18 60)',
            fontWeight: isFinalMessage ? 'bold' : 'normal',
            transition: 'font-size 0.5s, color 0.5s',
          }}
        >
          {VALENTINES_CARD_TEXTS.MESSAGES[messageIndex]}
        </p>

        {isFinalMessage && showText && (
          <div className="mt-8">
            <div className="mt-12 flex items-center justify-center space-x-6 z-20">
              <button
                onClick={handleYesClick}
                className="px-8 py-3 bg-rose-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-rose-600 transition-transform duration-200"
                style={{ transform: `scale(${yesButtonScale})` }}
              >
                {VALENTINES_CARD_TEXTS.YES_BUTTON}
              </button>
              <button
                onClick={handleNoClick}
                className="px-8 py-3 bg-rose-300 text-rose-800 text-xl font-bold rounded-full shadow-lg hover:bg-rose-400 transition-transform duration-200"
                style={{ transform: `scale(${noButtonScale})` }}
              >
                {VALENTINES_CARD_TEXTS.NO_BUTTON}
              </button>
            </div>
          </div>
        )}

        {!isFinalMessage && (
          <p className="absolute bottom-10 left-0 right-0 text-rose-500 animate-pulse">
            {VALENTINES_CARD_TEXTS.CONTINUE_PROMPT}
          </p>
        )}
      </div>

      {showHeart && (
        <>
          <p 
            className="absolute text-4xl text-rose-800 transition-opacity duration-500 z-10" 
            style={{ 
              fontFamily: "'Great Vibes', 'cursive'",
              top: 'calc(50% - 170px)',
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: startTheft ? 0 : 1,
            }}
          >
            {VALENTINES_CARD_TEXTS.THANK_YOU}
          </p>
          <img
            src={HEART_URL}
            alt={VALENTINES_CARD_TEXTS.ALT_HEART}
            className="absolute"
            style={{
              width: '200px',
              height: '200px',
              top: 'calc(50% - 100px)',
              left: 'calc(50% - 100px)',
              transform: startTheft ? 'translateX(calc(50vw + 150px)) scale(0.4)' : 'scale(1)',
              transition: startTheft ? 'transform 1.5s linear 1.5s' : 'none',
            }}
          />
        </>
      )}

      <img
        src={BROWN_BEAR_URL}
        alt={VALENTINES_CARD_TEXTS.ALT_STEALING_BEAR}
        className="absolute"
        style={{
          width: '100px',
          height: '100px',
          top: 'calc(50% - 50px)',
          transform: startTheft ? 'translateX(calc(50vw + 100px))' : 'translateX(calc(-50vw - 100px))',
          transition: 'transform 3s linear',
        }}
      />
      
      {compliment && (
        <p className="absolute bottom-20 left-0 right-0 text-2xl text-rose-600 animate-pulse" style={{ fontFamily: "'Great Vibes', 'cursive'" }}>
          {compliment}
        </p>
      )}
    </div>
  );
};

export default ValentinesCard;