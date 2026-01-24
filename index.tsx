import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * MODIFICADOR GLOBAL DE JOGO (HACK)
 * Interceptamos o setInterval nativo para permitir o controle de velocidade 
 * do jogo diretamente do ponto de entrada, sem tocar na lógica do App.
 */
const originalSetInterval = window.setInterval;
let gameSpeed = 1;

// @ts-ignore
window.setInterval = (handler: TimerHandler, timeout?: number, ...args: any[]) => {
  // Se o timeout for definido, nós o aceleramos com base no gameSpeed atual
  const adjustedTimeout = typeof timeout === 'number' ? timeout / gameSpeed : timeout;
  return originalSetInterval(handler, adjustedTimeout, ...args);
};

const RootWrapper = () => {
  const [isCursed, setIsCursed] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Pressione 'S' para alternar o modo amaldiçoado
      if (e.key.toLowerCase() === 's') {
        setIsCursed(prev => {
          const newState = !prev;
          gameSpeed = newState ? 2.5 : 1;
          console.log(`[SYSTEM] ${newState ? 'CURSE ACTIVATED - SPEED 2.5x' : 'REALITY RESTORED'}`);
          return newState;
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div 
      style={{ 
        width: '100vw', 
        height: '100vh',
        transition: 'filter 1.5s ease-in-out',
        filter: isCursed 
          ? 'contrast(1.8) brightness(0.7) sepia(1) hue-rotate(-50deg) saturate(4)' 
          : 'none',
        overflow: 'hidden',
        backgroundColor: '#000'
      }}
    >
      <App />
      
      {isCursed && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: '#ff0000',
          fontFamily: "'VT323', monospace",
          fontSize: '2.5rem',
          zIndex: 9999,
          pointerEvents: 'none',
          textShadow: '0 0 10px #000, 2px 2px 0 #500',
          letterSpacing: '5px',
          animation: 'glitch-text 0.2s infinite'
        }}>
          [ CRITICAL SYSTEM CORRUPTION - AGGRESSION MAX ]
        </div>
      )}

      <style>{`
        @keyframes glitch-text {
          0% { transform: translateX(-50%) skew(0deg); opacity: 1; }
          20% { transform: translateX(-51%) skew(-2deg); opacity: 0.8; }
          40% { transform: translateX(-49%) skew(2deg); opacity: 1; }
          60% { transform: translateX(-50%) translate(2px, -1px); opacity: 0.9; }
          80% { transform: translateX(-50%) translate(-2px, 1px); opacity: 1; }
          100% { transform: translateX(-50%) skew(0deg); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <RootWrapper />
  </React.StrictMode>
);