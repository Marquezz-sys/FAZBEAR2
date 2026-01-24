
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameStatus, Animatronic, CameraId, AnimatronicId } from '../types';
import { CAMERA_LAYOUT } from '../constants';
import Office from './Office';
import CameraSystem from './CameraSystem';
import StaticOverlay from './StaticOverlay';
import { playSound, stopSound } from './AudioManager';

interface GameViewProps {
  status: GameStatus;
  setStatus: React.Dispatch<React.SetStateAction<GameStatus>>;
  animatronics: Animatronic[];
  setAnimatronics: React.Dispatch<React.SetStateAction<Animatronic[]>>;
}

const GameView: React.FC<GameViewProps> = ({ status, setStatus, animatronics, setAnimatronics }) => {
  const [panning, setPanning] = useState(0);

  useEffect(() => {
    playSound('ambiance');
    return () => stopSound('ambiance');
  }, []);

  const toggleMask = () => {
    if (status.cameraOpen) return;
    const nextState = !status.maskOn;
    setStatus(prev => ({ ...prev, maskOn: nextState }));
    if (nextState) playSound('maskOn');
    else stopSound('maskOn');
  };

  const toggleCamera = () => {
    if (status.maskOn) return;
    playSound('cameraOpen');
    setStatus(prev => ({ ...prev, cameraOpen: !prev.cameraOpen }));
  };

  const toggleFlashlight = (on: boolean) => {
    if (on !== status.flashlightOn) {
      playSound('flashlight');
    }
    setStatus(prev => ({ ...prev, flashlightOn: on }));
  };

  // Convert internal 0-5 hour to 12-5 display
  const displayHour = status.time === 0 ? 12 : status.time;

  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-950">
      {/* Office View */}
      <Office 
        status={status} 
        animatronics={animatronics}
        onPan={setPanning}
      />

      {/* Camera System Overlay */}
      {status.cameraOpen && (
        <CameraSystem 
          status={status}
          setStatus={setStatus}
          animatronics={animatronics}
          setAnimatronics={setAnimatronics}
        />
      )}

      {/* Static effect when swapping cameras or low battery */}
      {(status.cameraOpen || status.battery < 5) && <StaticOverlay intensity={status.battery < 5 ? 0.4 : 0.15} />}

      {/* UI Controls */}
      <div className="absolute bottom-0 left-0 w-full p-4 flex justify-between items-end pointer-events-none z-40">
        <div className="space-y-2">
           <div className="bg-black/80 px-4 py-2 border border-zinc-700 text-green-500 font-mono">
             <div className="text-xl font-bold">{displayHour} AM</div>
             <div>BATT: {Math.ceil(status.battery)}%</div>
             <div>NIGHT: {status.night}</div>
           </div>
           
           {/* Mask Button */}
           <button 
             onMouseDown={toggleMask}
             className={`pointer-events-auto w-48 h-12 border-2 transition-all ${status.maskOn ? 'bg-red-900/50 border-red-500 text-red-100' : 'bg-zinc-900 border-zinc-500 text-zinc-300'} uppercase font-bold text-lg`}
           >
             {status.maskOn ? 'MASK ON' : 'PUT ON MASK'}
           </button>
        </div>

        <div className="space-y-2 flex flex-col items-end">
           {/* Flashlight toggle */}
           <button 
             onMouseDown={() => toggleFlashlight(true)}
             onMouseUp={() => toggleFlashlight(false)}
             onMouseLeave={() => toggleFlashlight(false)}
             className={`pointer-events-auto w-48 h-12 border-2 transition-all ${status.flashlightOn ? 'bg-yellow-900/50 border-yellow-500 text-yellow-100' : 'bg-zinc-900 border-zinc-500 text-zinc-300'} uppercase font-bold text-lg`}
           >
             FLASHLIGHT
           </button>

           {/* Camera Toggle */}
           <button 
             onClick={toggleCamera}
             className={`pointer-events-auto w-48 h-12 border-2 transition-all ${status.cameraOpen ? 'bg-blue-900/50 border-blue-500 text-blue-100' : 'bg-zinc-900 border-zinc-500 text-zinc-300'} uppercase font-bold text-lg`}
           >
             {status.cameraOpen ? 'CLOSE MONITOR' : 'OPEN MONITOR'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default GameView;
