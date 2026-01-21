
import React, { useEffect, useState } from 'react';

interface TitleScreenProps {
  onStart: () => void;
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
  const [flicker, setFlicker] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlicker(prev => !prev);
      setTimeout(() => setFlicker(prev => !prev), 50 + Math.random() * 100);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-black">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=5" 
          className="w-full h-full object-cover grayscale brightness-50 contrast-125"
          alt="Office Background"
        />
      </div>

      <div className={`z-10 text-center transition-opacity duration-75 ${flicker ? 'opacity-50' : 'opacity-100'}`}>
        <h1 className="text-6xl font-bold text-gray-400 mb-2 tracking-tighter">FIVE NIGHTS</h1>
        <h1 className="text-5xl font-bold text-gray-500 mb-2 tracking-widest">AT FREDDY'S 2</h1>
        <div className="h-1 w-full bg-red-900 mb-12 shadow-[0_0_15px_rgba(255,0,0,0.5)]"></div>
        
        <button 
          onClick={onStart}
          className="group relative px-8 py-4 text-3xl font-bold text-gray-300 border-2 border-gray-600 hover:text-white hover:border-white transition-all duration-300 overflow-hidden"
        >
          <span className="relative z-10">START GAME</span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </button>

        <p className="mt-12 text-gray-600 text-sm tracking-widest uppercase">© 2025 FAZBEAR ENTERTAINMENT</p>
      </div>

      <div className="absolute bottom-10 left-10 text-xs text-gray-800 space-y-1">
        <p>V1.0.0-CLONE</p>
        <p>RE-IMAGINED IN REACT</p>
      </div>
    </div>
  );
};

export default TitleScreen;
