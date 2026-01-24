import React, { useState, useEffect } from 'react';
import { GameStatus, Animatronic } from '../types';
import AnimatronicSprite from './AnimatronicSprite';
import { playSound } from './AudioManager';

interface OfficeProps {
  status: GameStatus;
  animatronics: Animatronic[];
  onPan: (offset: number) => void;
}

const Office: React.FC<OfficeProps> = ({ status, animatronics, onPan }) => {
  const [offsetX, setOffsetX] = useState(0);
  const [lights, setLights] = useState({ left: false, right: false });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (status.cameraOpen) return;
      const x = (e.clientX / window.innerWidth) - 0.5;
      setOffsetX(x * -700);
      onPan(x);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [status.cameraOpen, onPan]);

  const toggleLight = (side: 'left' | 'right', on: boolean) => {
    if (on && status.battery > 0) playSound('flashlight');
    setLights(prev => ({ ...prev, [side]: on && status.battery > 0 }));
  };

  const inLeftVent = animatronics.find(a => a.position === 'VENT_LEFT');
  const inRightVent = animatronics.find(a => a.position === 'VENT_RIGHT');
  const inHallway = animatronics.find(a => a.position === 'HALLWAY');
  const inOffice = animatronics.find(a => a.position === 'OFFICE');

  return (
    <div 
      className="h-full relative transition-transform duration-75 flex items-center justify-center bg-zinc-950"
      style={{ 
        width: '220vw', 
        marginLeft: '-60vw',
        transform: `translateX(${offsetX}px)`,
        filter: status.maskOn ? 'brightness(0.3) sepia(0.4) contrast(1.2)' : 'none'
      }}
    >
      {/* DUTO ESQUERDO */}
      <div className={`absolute left-[12%] w-72 h-[500px] border-b-8 border-x-4 border-zinc-900 flex flex-col items-center justify-end pb-20 transition-all ${lights.left ? 'bg-zinc-800/20 shadow-[inset_0_0_80px_rgba(255,255,220,0.3)]' : 'bg-black'}`}>
         {lights.left && inLeftVent && (
            <div className="mb-10 scale-150 animate-pulse">
               <AnimatronicSprite id={inLeftVent.id} scale={5} className="brightness-110 drop-shadow-[0_0_15px_white]" />
            </div>
         )}
         <button 
           onMouseDown={() => toggleLight('left', true)} 
           onMouseUp={() => toggleLight('left', false)}
           onMouseLeave={() => toggleLight('left', false)}
           className="w-32 h-16 bg-zinc-800 border-4 border-zinc-700 text-sm font-black uppercase hover:bg-zinc-700 active:bg-blue-600 shadow-2xl rounded-lg select-none"
         >
           Light
         </button>
      </div>

      {/* CORREDOR CENTRAL */}
      <div className="w-[35%] h-[75%] bg-black border-x-[20px] border-zinc-900 relative shadow-[0_0_100px_rgba(0,0,0,1)]">
        {status.flashlightOn && inHallway && !status.maskOn && (
          <div className="absolute inset-0 flex items-center justify-center bg-yellow-50/5">
            <div className="relative">
               <div className="absolute inset-0 bg-white/5 blur-3xl scale-150"></div>
               <AnimatronicSprite id={inHallway.id} scale={7} className="opacity-40 grayscale brightness-75" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90"></div>
      </div>

      {/* DUTO DIREITO */}
      <div className={`absolute right-[12%] w-72 h-[500px] border-b-8 border-x-4 border-zinc-900 flex flex-col items-center justify-end pb-20 transition-all ${lights.right ? 'bg-zinc-800/20 shadow-[inset_0_0_80px_rgba(255,255,220,0.3)]' : 'bg-black'}`}>
         {lights.right && inRightVent && (
            <div className="mb-10 scale-150 animate-pulse">
               <AnimatronicSprite id={inRightVent.id} scale={5} className="brightness-110 drop-shadow-[0_0_15px_white]" />
            </div>
         )}
         <button 
           onMouseDown={() => toggleLight('right', true)} 
           onMouseUp={() => toggleLight('right', false)}
           onMouseLeave={() => toggleLight('right', false)}
           className="w-32 h-16 bg-zinc-800 border-4 border-zinc-700 text-sm font-black uppercase hover:bg-zinc-700 active:bg-blue-600 shadow-2xl rounded-lg select-none"
         >
           Light
         </button>
      </div>

      {/* INVASOR NO ESCRITÓRIO */}
      {inOffice && !status.cameraOpen && !status.maskOn && (
        <div className="absolute inset-0 z-50 flex items-center justify-center animate-[wiggle_0.4s_infinite] scale-150 pointer-events-none">
           <AnimatronicSprite id={inOffice.id} scale={11} className="drop-shadow-[0_0_60px_rgba(0,0,0,1)]" />
        </div>
      )}

      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg) scale(1.5); }
          50% { transform: rotate(3deg) scale(1.6); }
        }
      `}</style>
    </div>
  );
};

export default Office;