import React from 'react';

interface MobileControlsProps {
  onPress: (key: string) => void;
  onRelease: (key: string) => void;
}

const ControlButton: React.FC<{
  onPress: () => void;
  onRelease: () => void;
  children: React.ReactNode;
}> = ({ onPress, onRelease, children }) => {
  const handlePress = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    onPress();
  };

  const handleRelease = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    onRelease();
  };

  return (
    <button
      onMouseDown={handlePress}
      onMouseUp={handleRelease}
      onMouseLeave={handleRelease}
      onTouchStart={handlePress}
      onTouchEnd={handleRelease}
      onTouchCancel={handleRelease}
      className="w-16 h-16 bg-rose-400 bg-opacity-50 rounded-full flex items-center justify-center text-white text-3xl font-bold active:bg-rose-500 active:bg-opacity-75 select-none focus:outline-none"
      aria-hidden="true"
    >
      {children}
    </button>
  );
};

const MobileControls: React.FC<MobileControlsProps> = ({ onPress, onRelease }) => {
  return (
    <div className="absolute bottom-8 left-8 z-20 grid grid-cols-3 grid-rows-3 gap-2 w-48 h-48" aria-label="Game controls">
      <div className="col-start-2 flex justify-center">
        <ControlButton onPress={() => onPress('w')} onRelease={() => onRelease('w')}>
          ▲
        </ControlButton>
      </div>
      <div className="row-start-2 flex justify-center">
        <ControlButton onPress={() => onPress('a')} onRelease={() => onRelease('a')}>
          ◀
        </ControlButton>
      </div>
      <div className="row-start-2 col-start-3 flex justify-center">
        <ControlButton onPress={() => onPress('d')} onRelease={() => onRelease('d')}>
          ▶
        </ControlButton>
      </div>
      <div className="row-start-3 col-start-2 flex justify-center">
        <ControlButton onPress={() => onPress('s')} onRelease={() => onRelease('s')}>
          ▼
        </ControlButton>
      </div>
    </div>
  );
};

export default MobileControls;
