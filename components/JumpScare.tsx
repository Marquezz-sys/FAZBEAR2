
import React, { useEffect } from 'react';
import { AnimatronicId } from '../types';
import AnimatronicSprite from './AnimatronicSprite';
import { playSound } from './AudioManager';

interface JumpScareProps {
  killer: AnimatronicId;
  onComplete: () => void;
}

const JumpScare: React.FC<JumpScareProps> = ({ killer, onComplete }) => {
  useEffect(() => {
    // Play the jumpscare scream immediately
    playSound('scream');
    
    const timer = setTimeout(onComplete, 2000);
    return () => {
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className="absolute inset-0 bg-black z-[200] flex items-center justify-center overflow-hidden">
      {/* Background flashing red */}
      <div className="absolute inset-0 bg-red-900/30 animate-pulse"></div>
      
      <div className="animate-jumpscare-pixel relative z-10">
         <AnimatronicSprite 
           id={killer} 
           scale={1} 
           className="contrast-150 brightness-125 shadow-[0_0_100px_rgba(255,255,255,0.5)]" 
         />
      </div>

      {/* Screen static overlay for extra intensity */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
         <div className="w-full h-full bg-[url('https://media.giphy.com/media/oEI9uWUeez9ZK/giphy.gif')] bg-cover"></div>
      </div>
    </div>
  );
};

export default JumpScare;
