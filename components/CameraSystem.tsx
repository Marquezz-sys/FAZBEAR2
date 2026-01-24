

import React, { useState } from 'react';
import { GameStatus, Animatronic, CameraId, AnimatronicId } from '../types';
import { CAMERA_LAYOUT } from '../constants';
import StaticOverlay from './StaticOverlay';
import AnimatronicSprite from './AnimatronicSprite';

interface CameraSystemProps {
  status: GameStatus;
  setStatus: React.Dispatch<React.SetStateAction<GameStatus>>;
  animatronics: Animatronic[];
  setAnimatronics: React.Dispatch<React.SetStateAction<Animatronic[]>>;
}

const CameraSystem: React.FC<CameraSystemProps> = ({ status, setStatus, animatronics, setAnimatronics }) => {
  const [winding, setWinding] = useState(false);

  const handleWindBox = () => {
    if (status.currentCamera === CameraId.CAM_11) {
      setStatus(prev => ({ ...prev, musicBox: Math.min(100, prev.musicBox + 10) }));
      setWinding(true);
      setTimeout(() => setWinding(false), 150);
    }
  };

  const currentCamLabel = CAMERA_LAYOUT.find(c => c.id === status.currentCamera)?.label;
  const spottedAnimatronics = animatronics.filter(a => a.position === status.currentCamera);

  return (
    <div className="absolute inset-0 bg-black z-30 flex flex-col p-6 border-[20px] border-[#1a1a1a]">
      <div className="flex-1 relative bg-zinc-950 border-4 border-zinc-800 overflow-hidden shadow-[inset_0_0_120px_rgba(0,0,0,0.9)]">
        {/* Background Estilizado do Feed */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle,#555_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        {/* Renderização dos Animatronics no Feed - VISIBILIDADE MELHORADA */}
        <div className="absolute inset-0 flex items-center justify-center space-x-12">
           {spottedAnimatronics.length === 0 ? (
             <div className="text-zinc-900 font-mono text-4xl opacity-10 uppercase tracking-[2em]">SIGNAL STABLE</div>
           ) : (
             spottedAnimatronics.map(a => (
               <div key={a.id} className="relative group">
                 {/* Luz auxiliar da câmera para destacar o sprite */}
                 <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full scale-150"></div>
                 <AnimatronicSprite 
                   id={a.id} 
                   scale={2} 
                   className="brightness-110 contrast-125 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                 />
               </div>
             ))
           )}
        </div>

        {/* HUD de Câmera */}
        <div className="absolute top-6 left-6 flex items-start flex-col z-10">
          <div className="bg-green-900/60 text-green-400 px-4 py-1 font-mono text-3xl border border-green-500/50 shadow-lg">
            CAM {status.currentCamera.split(' ')[0]}
          </div>
          <div className="text-white font-mono text-sm mt-3 uppercase bg-black/40 px-2 py-1">{currentCamLabel}</div>
        </div>
        
        <div className="absolute top-6 right-6 flex items-center space-x-3 bg-black/60 p-2 border border-white/20 z-10">
           <div className="w-5 h-5 bg-red-600 rounded-full animate-pulse shadow-[0_0_15px_red]"></div>
           <div className="text-white font-mono font-bold text-xl tracking-tighter">LIVE FEED</div>
        </div>

        {/* Music Box Control */}
        {status.currentCamera === CameraId.CAM_11 && (
          <div className="absolute bottom-10 right-10 flex flex-col items-center bg-black/80 p-8 border-2 border-zinc-600 rounded-lg z-10 backdrop-blur-sm">
             <div className="text-yellow-500 font-black text-2xl mb-4 tracking-widest animate-pulse">WINDING MECHANISM</div>
             <div className="w-72 h-8 bg-zinc-950 border-2 border-zinc-700 mb-6 relative overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${status.musicBox > 30 ? 'bg-blue-600' : 'bg-red-700 animate-[flash_0.5s_infinite]'}`}
                  style={{ width: `${status.musicBox}%` }}
                ></div>
             </div>
             <button 
               onMouseDown={handleWindBox}
               className={`w-72 py-8 text-3xl border-4 font-black transition-all active:scale-95 shadow-xl ${winding ? 'bg-blue-700 border-white text-white' : 'bg-zinc-800 border-zinc-500 text-zinc-300 hover:border-zinc-300'}`}
             >
               WIND MUSIC BOX
             </button>
          </div>
        )}

        <StaticOverlay intensity={0.08} /> {/* Reduzido o ruído para ver melhor os animatronics */}
      </div>

      {/* Grid de Seleção Map/Cam */}
      <div className="h-2/5 mt-6 grid grid-cols-4 gap-3 bg-[#0d0d0d] p-5 rounded-2xl border border-zinc-800 shadow-2xl">
        {CAMERA_LAYOUT.map(cam => (
          <button
            key={cam.id}
            onClick={() => setStatus(prev => ({ ...prev, currentCamera: cam.id }))}
            className={`relative flex flex-col items-center justify-center p-3 border-2 transition-all group overflow-hidden ${status.currentCamera === cam.id ? 'bg-zinc-800 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]' : 'bg-black border-zinc-900 hover:border-zinc-700'}`}
          >
            <div className={`text-2xl font-bold font-mono ${status.currentCamera === cam.id ? 'text-white' : 'text-zinc-700'}`}>
              {cam.id.split('_')[1]}
            </div>
            <div className={`text-[10px] uppercase tracking-tighter mt-1 text-center font-mono ${status.currentCamera === cam.id ? 'text-blue-400' : 'text-zinc-800 group-hover:text-zinc-500'}`}>
              {cam.label.split(' - ')[1]}
            </div>
          </button>
        ))}
      </div>

      <style>{`
        @keyframes flash {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default CameraSystem;
