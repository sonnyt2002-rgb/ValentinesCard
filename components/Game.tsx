import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Position } from '../types';
import { 
  GAME_DURATION, 
  BEAR_SIZE, 
  WHITE_BEAR_URL, 
  BROWN_BEAR_URL, 
  WHITE_BEAR_SPEED,
  POWERUP_URL,
  POWERUP_SIZE,
  WHITE_BEAR_BOOST_SPEED,
  BOOST_DURATION,
  POWERUP_SPAWN_INTERVAL,
  GAME_TEXTS,
  WINNING_SCORE
} from '../constants';
import MobileControls from './MobileControls';

interface GameProps {
  onGameOver: (score: number) => void;
}

const Game: React.FC<GameProps> = ({ onGameOver }) => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [whiteBearPos, setWhiteBearPos] = useState<Position>({ x: 100, y: 100 });
  const [brownBearPos, setBrownBearPos] = useState<Position>({ x: 300, y: 300 });
  const [isCaught, setIsCaught] = useState(false);
  const [powerupPos, setPowerupPos] = useState<Position | null>(null);
  const [isBoosted, setIsBoosted] = useState(false);
  
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const boostTimeoutId = useRef<number | null>(null);
  const powerupSpawnTimeoutId = useRef<number | null>(null);
  const scoreRef = useRef(score);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  const resetBrownBear = useCallback(() => {
    if (!gameAreaRef.current) return;
    const { width, height } = gameAreaRef.current.getBoundingClientRect();
    const newPos = {
      x: Math.random() * (width - BEAR_SIZE),
      y: Math.random() * (height - BEAR_SIZE),
    };
    setBrownBearPos(newPos);
  }, []);

  const spawnPowerup = useCallback(() => {
    if (!gameAreaRef.current) return;
    const { width, height } = gameAreaRef.current.getBoundingClientRect();
    const newPos = {
      x: Math.random() * (width - POWERUP_SIZE),
      y: Math.random() * (height - POWERUP_SIZE),
    };
    setPowerupPos(newPos);
  }, []);

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0) {
      onGameOver(scoreRef.current);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onGameOver]);
  
  // Initialize positions
  useEffect(() => {
    resetBrownBear();
    // Spawn the first power-up after a small delay
    powerupSpawnTimeoutId.current = window.setTimeout(spawnPowerup, 2000);
    
    return () => {
      if (powerupSpawnTimeoutId.current) clearTimeout(powerupSpawnTimeoutId.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game loop effect for player movement
  useEffect(() => {
    const gameLoop = () => {
      if (!gameAreaRef.current) return;
      const { width, height } = gameAreaRef.current.getBoundingClientRect();

      setWhiteBearPos(prevPos => {
        let { x, y } = prevPos;
        const speed = isBoosted ? WHITE_BEAR_BOOST_SPEED : WHITE_BEAR_SPEED;
        if (keysPressed.current['w']) y -= speed;
        if (keysPressed.current['s']) y += speed;
        if (keysPressed.current['a']) x -= speed;
        if (keysPressed.current['d']) x += speed;

        x = Math.max(0, Math.min(width - BEAR_SIZE, x));
        y = Math.max(0, Math.min(height - BEAR_SIZE, y));
        
        return { x, y };
      });

      animationFrameId.current = requestAnimationFrame(gameLoop);
    };
    animationFrameId.current = requestAnimationFrame(gameLoop);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isBoosted]);

  // Bear collision detection effect
  useEffect(() => {
    const whiteBearRight = whiteBearPos.x + BEAR_SIZE;
    const whiteBearBottom = whiteBearPos.y + BEAR_SIZE;
    const brownBearRight = brownBearPos.x + BEAR_SIZE;
    const brownBearBottom = brownBearPos.y + BEAR_SIZE;

    const overlapX = whiteBearPos.x < brownBearRight && whiteBearRight > brownBearPos.x;
    const overlapY = whiteBearPos.y < brownBearBottom && whiteBearBottom > brownBearPos.y;

    if (overlapX && overlapY && !isCaught) {
      setScore((s) => s + 1);
      setIsCaught(true);
      resetBrownBear();
      setTimeout(() => setIsCaught(false), 200);
    }
  }, [whiteBearPos, brownBearPos, resetBrownBear, isCaught]);

  // Power-up collision detection effect
  useEffect(() => {
    if (!powerupPos) return;

    const whiteBearRight = whiteBearPos.x + BEAR_SIZE;
    const whiteBearBottom = whiteBearPos.y + BEAR_SIZE;
    const powerupRight = powerupPos.x + POWERUP_SIZE;
    const powerupBottom = powerupPos.y + POWERUP_SIZE;

    const overlapX = whiteBearPos.x < powerupRight && whiteBearRight > powerupPos.x;
    const overlapY = whiteBearPos.y < powerupBottom && whiteBearBottom > powerupPos.y;

    if (overlapX && overlapY) {
      setPowerupPos(null);
      setIsBoosted(true);

      if (boostTimeoutId.current) clearTimeout(boostTimeoutId.current);
      boostTimeoutId.current = window.setTimeout(() => setIsBoosted(false), BOOST_DURATION);
      
      if (powerupSpawnTimeoutId.current) clearTimeout(powerupSpawnTimeoutId.current);
      powerupSpawnTimeoutId.current = window.setTimeout(spawnPowerup, POWERUP_SPAWN_INTERVAL);
    }
  }, [whiteBearPos, powerupPos, spawnPowerup]);

  const handleMobilePress = useCallback((key: string) => {
    keysPressed.current[key.toLowerCase()] = true;
  }, []);

  const handleMobileRelease = useCallback((key: string) => {
    keysPressed.current[key.toLowerCase()] = false;
  }, []);

  return (
    <div ref={gameAreaRef} className="w-full h-full bg-rose-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between text-2xl font-bold bg-black bg-opacity-10 z-10">
        <div className="text-rose-600">{GAME_TEXTS.SCORE_PREFIX}{score}</div>
        <div className="text-rose-800 font-extrabold">{GAME_TEXTS.GOAL_PREFIX}{WINNING_SCORE}</div>
        <div className="text-rose-600">{GAME_TEXTS.TIME_PREFIX}{timeLeft}</div>
      </div>

      <img
        src={WHITE_BEAR_URL}
        alt={GAME_TEXTS.ALT_WHITE_BEAR}
        className="absolute"
        style={{
          width: `${BEAR_SIZE}px`,
          height: `${BEAR_SIZE}px`,
          left: `${whiteBearPos.x}px`,
          top: `${whiteBearPos.y}px`,
          pointerEvents: 'none',
          transition: 'filter 0.2s ease-in-out',
          filter: isBoosted ? 'drop-shadow(0 0 12px #f43f5e)' : 'none',
        }}
      />

      <img
        src={BROWN_BEAR_URL}
        alt={GAME_TEXTS.ALT_BROWN_BEAR}
        className={`absolute transition-all duration-200 ${isCaught ? 'transform scale-150 opacity-0' : 'transform scale-100 opacity-100'}`}
        style={{
          width: `${BEAR_SIZE}px`,
          height: `${BEAR_SIZE}px`,
          left: `${brownBearPos.x}px`,
          top: `${brownBearPos.y}px`,
          pointerEvents: 'none',
        }}
      />

      {powerupPos && (
        <img
          src={POWERUP_URL}
          alt={GAME_TEXTS.ALT_POWERUP}
          className="absolute"
          style={{
            width: `${POWERUP_SIZE}px`,
            height: `${POWERUP_SIZE}px`,
            left: `${powerupPos.x}px`,
            top: `${powerupPos.y}px`,
            pointerEvents: 'none',
          }}
        />
      )}
      <MobileControls onPress={handleMobilePress} onRelease={handleMobileRelease} />
    </div>
  );
};

export default Game;