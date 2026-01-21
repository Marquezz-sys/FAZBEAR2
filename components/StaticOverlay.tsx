
import React from 'react';

interface StaticOverlayProps {
  intensity?: number;
}

const StaticOverlay: React.FC<StaticOverlayProps> = ({ intensity = 0.2 }) => {
  return (
    <div 
      className="absolute inset-0 pointer-events-none z-50 mix-blend-screen opacity-40 overflow-hidden"
      style={{ opacity: intensity }}
    >
      <div className="w-full h-full animate-[static_0.1s_infinite]">
         <svg className="w-full h-full">
           <filter id="noise">
             <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
           </filter>
           <rect width="100%" height="100%" filter="url(#noise)" />
         </svg>
      </div>
      <style>{`
        @keyframes static {
          0% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -5%); }
          20% { transform: translate(-10%, 5%); }
          30% { transform: translate(5%, -10%); }
          40% { transform: translate(-5%, 15%); }
          50% { transform: translate(-10%, 5%); }
          60% { transform: translate(15%, 0); }
          70% { transform: translate(0, 10%); }
          80% { transform: translate(-15%, 0); }
          90% { transform: translate(10%, 5%); }
          100% { transform: translate(5%, -10%); }
        }
      `}</style>
    </div>
  );
};

export default StaticOverlay;
