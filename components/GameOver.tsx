
import React from 'react';

interface GameOverProps {
  onRetry: () => void;
  onMenu: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ onRetry, onMenu }) => {
  return (
    <div className="absolute inset-0 bg-black z-[250] flex flex-col items-center justify-center">
      <h1 className="text-8xl text-red-700 font-bold mb-4 tracking-tighter italic">GAME OVER</h1>
      <div className="h-1 w-96 bg-red-900/50 mb-12"></div>
      
      <div className="space-y-4 flex flex-col">
        <button 
          onClick={onRetry}
          className="px-12 py-4 text-3xl font-bold text-gray-300 border-2 border-zinc-700 hover:text-white hover:border-red-600 transition-all uppercase"
        >
          Try Again
        </button>
        <button 
          onClick={onMenu}
          className="px-12 py-4 text-xl font-bold text-zinc-600 border border-zinc-800 hover:text-gray-400 transition-all uppercase"
        >
          Return to Menu
        </button>
      </div>
      
      <div className="mt-20 text-zinc-800 text-xs text-center max-w-md">
        "Your contribution to the Fazbear legacy has been noted. We appreciate your short-lived service."
      </div>
    </div>
  );
};

export default GameOver;
