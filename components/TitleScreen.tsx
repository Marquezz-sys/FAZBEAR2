
import React, { useEffect, useState } from 'react';
import { playSound } from './AudioManager';

interface TitleScreenProps {
  onStart: () => void;
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
  const [flicker, setFlicker] = useState(false);
  const [hovered, setHovered] = useState<'new' | 'continue'>('new');
  const [isStarting, setIsStarting] = useState(false);

  // Efeito de estática/flicker (o susto visual do menu)
  useEffect(() => {
    const triggerFlicker = () => {
      setFlicker(true);
      setTimeout(() => setFlicker(false), 40 + Math.random() * 120);
      setTimeout(triggerFlicker, 2000 + Math.random() * 4000);
    };
    const timer = setTimeout(triggerFlicker, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleHover = (option: 'new' | 'continue') => {
    if (hovered !== option) {
      setHovered(option);
      playSound('blip');
    }
  };

  const handleSelect = () => {
    setIsStarting(true);
    playSound('select');
    setTimeout(onStart, 1000);
  };

  const fontStyle = { fontFamily: '"Courier New", Courier, monospace' };

  return (
    <div className={`flex w-full h-full bg-black relative overflow-hidden select-none transition-opacity duration-1000 ${isStarting ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Background - Buscando FNaF.jfif na raiz do projeto */}
      <div 
        className={`absolute inset-0 z-0 transition-opacity duration-75 ${flicker ? 'opacity-30' : 'opacity-100'}`}
        style={{
          backgroundImage: `url('FNaF.jfif')`, // Caminho relativo simples para o arquivo na mesma pasta do index.html
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          imageRendering: 'pixelated'
        }}
      ></div>

      {/* Camada de interferência de TV antiga */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none z-10 bg-[url('https://media.giphy.com/media/oEI9uWUeez9ZK/giphy.gif')] bg-cover"></div>

      {/* Conteúdo do Menu */}
      <div className="relative z-20 w-full h-full p-16 flex flex-col justify-start items-start">
        
        {/* Título */}
        <div className={`mt-4 mb-20 transition-opacity duration-75 ${flicker ? 'opacity-60' : 'opacity-100'}`}>
          <h1 className="text-white text-[5.5rem] font-bold tracking-tighter leading-[0.8] uppercase" style={fontStyle}>
            Five Nights<br />
            at Freddy's 2
          </h1>
        </div>

        {/* Menu Principal */}
        <div className="flex flex-col space-y-10 mt-12 ml-4">
          {/* Opção New Game */}
          <div 
            className="cursor-pointer flex items-center h-16 group"
            onMouseEnter={() => handleHover('new')}
            onClick={handleSelect}
          >
            <div className={`w-20 text-5xl font-bold text-white transition-opacity ${hovered === 'new' ? 'opacity-100 animate-pulse' : 'opacity-0'}`} style={fontStyle}>
              {">>"}
            </div>
            <h2 className="text-white text-[3.8rem] font-bold tracking-tight hover:text-gray-200 transition-colors" style={fontStyle}>
              New Game
            </h2>
          </div>

          {/* Opção Continue */}
          <div 
            className="cursor-pointer flex flex-col group"
            onMouseEnter={() => handleHover('continue')}
            onClick={handleSelect}
          >
            <div className="flex items-center h-16">
              <div className={`w-20 text-5xl font-bold text-white transition-opacity ${hovered === 'continue' ? 'opacity-100 animate-pulse' : 'opacity-0'}`} style={fontStyle}>
                {">>"}
              </div>
              <h2 className="text-white text-[3.8rem] font-bold tracking-tight hover:text-gray-200 transition-colors" style={fontStyle}>
                Continue
              </h2>
            </div>
            {/* Informação da Noite */}
            <p className="text-white text-3xl ml-20 mt-2 font-bold opacity-80" style={fontStyle}>
              Night 5
            </p>
          </div>
        </div>

        {/* Rodapé (Créditos) */}
        <div className="absolute bottom-12 right-16 text-right">
          <p className="text-white text-2xl font-bold mb-1 opacity-90" style={fontStyle}>v 1.03</p>
          <p className="text-white text-2xl font-bold opacity-90" style={fontStyle}>©2014 Scott Cawthon</p>
        </div>
      </div>

      <style>{`
        h1, h2, p {
          text-shadow: 6px 6px 12px rgba(0,0,0,1);
        }
      `}</style>
    </div>
  );
};

export default TitleScreen;
