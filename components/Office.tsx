
import React, { useState, useEffect, useRef } from 'react';
import { GameStatus, Animatronic, AnimatronicId } from '../types';
import AnimatronicSprite from './AnimatronicSprite';
import { playSound } from './AudioManager';

interface OfficeProps {
  status: GameStatus;
  animatronics: Animatronic[];
  onPan: (offset: number) => void;
}

const Office: React.FC<OfficeProps> = ({ status, animatronics, onPan }) => {
  const [offsetX, setOffsetX] = useState(0);
  const spottedRef = useRef<Set<AnimatronicId>>(new Set());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (status.cameraOpen) return;
      const x = (e.clientX / window.innerWidth) - 0.5;
      setOffsetX(x * -300);
      onPan(x);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [status.cameraOpen, onPan]);

  const inOffice = animatronics.filter(a => a.position === 'OFFICE');
  const inLeftVent = animatronics.find(a => a.position === 'VENT_LEFT');
  const inRightVent = animatronics.find(a => a.position === 'VENT_RIGHT');
  const inHallway = animatronics.find(a => a.position === 'HALLWAY');

  useEffect(() => {
    if (status.flashlightOn) {
      let foundNew = false;
      const currentSpotted = new Set<AnimatronicId>();
      if (inLeftVent) currentSpotted.add(inLeftVent.id);
      if (inRightVent) currentSpotted.add(inRightVent.id);
      if (inHallway) currentSpotted.add(inHallway.id);

      currentSpotted.forEach(id => {
        if (!spottedRef.current.has(id)) foundNew = true;
      });

      if (foundNew) {
        playSound('stinger');
      }
      spottedRef.current = currentSpotted;
    } else {
      spottedRef.current.clear();
    }
  }, [status.flashlightOn, inLeftVent, inRightVent, inHallway]);

  const displayHour = status.time === 0 ? 12 : status.time;

  return (
    <div 
      className="h-full relative transition-transform duration-75 ease-out flex items-center justify-center bg-black"
      style={{ 
        width: '140vw', 
        marginLeft: '-20vw',
        transform: `translateX(${offsetX}px)`,
        filter: status.maskOn ? 'sepia(0.8) brightness(0.4) contrast(1.2)' : 'none'
      }}
    >
      <div className="absolute inset-0 bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-[35%] h-[75%] bg-black border-x-8 border-zinc-900 shadow-[0_0_80px_rgba(0,0,0,1)] relative overflow-hidden">
          {status.flashlightOn && (
            <div className="absolute inset-0 bg-yellow-500/10 flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,200,0.2)_0%,transparent_75%)]"></div>
              {inHallway && (
                <AnimatronicSprite 
                  id={inHallway.id} 
                  scale={8} 
                  className="brightness-[0.4] contrast-150 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                />
              )}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 w-full flex justify-between px-32 pb-10 z-10">
        <div className="relative">
          <div className="w-80 h-72 bg-zinc-900 border-t-8 border-zinc-800 shadow-2xl"></div>
          <div className="absolute -right-24 bottom-0 w-48 h-48 bg-black border-4 border-zinc-900">
             {status.flashlightOn && inLeftVent && (
               <div className="w-full h-full bg-yellow-100/15 flex items-center justify-center">
                 <AnimatronicSprite id={inLeftVent.id} scale={4} className="brightness-75 contrast-125" />
               </div>
             )}
          </div>
        </div>

        <div className="relative">
          <div className="w-80 h-72 bg-zinc-900 border-t-8 border-zinc-800 shadow-2xl"></div>
          <div className="absolute -left-24 bottom-0 w-48 h-48 bg-black border-4 border-zinc-900">
             {status.flashlightOn && inRightVent && (
               <div className="w-full h-full bg-yellow-100/15 flex items-center justify-center">
                 <AnimatronicSprite id={inRightVent.id} scale={4} className="brightness-75 contrast-125" />
               </div>
             )}
          </div>
        </div>
      </div>

      {inOffice.length > 0 && !status.maskOn && !status.cameraOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
          <AnimatronicSprite id={inOffice[0].id} scale={15} className="animate-[jumpscare_0.1s_infinite]" />
          <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay"></div>
        </div>
      )}

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-12 bg-zinc-800 border-t-4 border-zinc-700 z-20 flex justify-around items-center px-10">
         <div className="w-12 h-16 bg-zinc-700 rounded-t-lg -mt-16 border-2 border-zinc-600"></div>
         <div className="w-20 h-12 bg-zinc-600 rounded -mt-10 flex items-center justify-center text-sm text-green-400 font-mono font-bold tracking-widest">{displayHour} AM</div>
         <div className="w-8 h-24 bg-zinc-700 rounded-t-full -mt-20 border-2 border-zinc-600 animate-[fan_0.1s_linear_infinite]"></div>
      </div>

      <style>{`
        @keyframes fan {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Office;
