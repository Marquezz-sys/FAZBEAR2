
import React, { useEffect, useState } from 'react';

interface NightStartProps {
  night: number;
  onComplete: () => void;
}

const NightStart: React.FC<NightStartProps> = ({ night, onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 500);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`absolute inset-0 bg-black z-[100] flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <h2 className="text-4xl text-gray-400 mb-2 font-mono">12:00 AM</h2>
      <h1 className="text-6xl text-white font-bold tracking-widest uppercase">Night {night}</h1>
      
      <div className="mt-12 flex space-x-2">
        <div className="w-2 h-2 bg-zinc-800 animate-bounce"></div>
        <div className="w-2 h-2 bg-zinc-800 animate-bounce [animation-delay:0.2s]"></div>
        <div className="w-2 h-2 bg-zinc-800 animate-bounce [animation-delay:0.4s]"></div>
      </div>
    </div>
  );
};

export default NightStart;
