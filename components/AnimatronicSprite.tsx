

import React from 'react';
import { AnimatronicId } from '../types';

interface AnimatronicSpriteProps {
  id: AnimatronicId;
  scale?: number;
  className?: string;
}

/**
 * Cada animatrônico é definido por uma matriz de strings (pixels).
 * . = transparente
 * Cores hexadecimais ou nomes de cores para os pixels.
 */
const PIXEL_ART_DATA: Record<AnimatronicId, string[][]> = {
  [AnimatronicId.FREDDY]: [
    ["..", "..", "..", "#000", "#000", "#000", "#000", "..", "..", ".."], // Chapéu
    ["..", "..", "..", "#000", "#000", "#000", "#000", "..", "..", ".."],
    ["#4b2c20", "#4b2c20", "..", "#000", "#000", "#000", "#000", "..", "#4b2c20", "#4b2c20"], // Orelhas
    ["#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20"],
    ["#4b2c20", "#fff", "#000", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#fff", "#000", "#4b2c20"], // Olhos
    ["#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#000", "#000", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20"], // Nariz
    ["#4b2c20", "#2a1810", "#2a1810", "#2a1810", "#2a1810", "#2a1810", "#2a1810", "#2a1810", "#2a1810", "#4b2c20"], // Focinho
    ["#4b2c20", "#fff", "#4b2c20", "#fff", "#4b2c20", "#fff", "#4b2c20", "#fff", "#4b2c20", "#4b2c20"], // Dentes
    ["..", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", ".."], // Mandíbula
    ["..", "..", "..", "#4b2c20", "#4b2c20", "#4b2c20", "#4b2c20", "..", "..", ".."],
  ],
  [AnimatronicId.BONNIE]: [
    ["#3f3f74", "..", "..", "..", "..", "..", "..", "..", "..", "#3f3f74"], // Orelhas longas
    ["#3f3f74", "..", "..", "..", "..", "..", "..", "..", "..", "#3f3f74"],
    ["#3f3f74", "..", "..", "..", "..", "..", "..", "..", "..", "#3f3f74"],
    ["#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74"],
    ["#3f3f74", "#f00", "#fff", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#f00", "#fff", "#3f3f74"], // Olhos vermelhos (Withered)
    ["#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#000", "#000", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74"],
    ["#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74"],
    ["#3f3f74", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#3f3f74"], // Dentes
    ["..", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", "#3f3f74", ".."],
  ],
  [AnimatronicId.CHICA]: [
    ["..", "..", "..", "#d4af37", "#d4af37", "#d4af37", "..", "..", "..", ".."], // Cabelinho
    ["..", "..", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "..", "..", ".."],
    ["#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37"],
    ["#d4af37", "#f0f", "#fff", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#f0f", "#fff", "#d4af37"], // Olhos rosas
    ["#d4af37", "#d4af37", "#d4af37", "#f57c00", "#f57c00", "#f57c00", "#f57c00", "#d4af37", "#d4af37", "#d4af37"], // Bico superior
    ["#d4af37", "#d4af37", "#f57c00", "#000", "#000", "#000", "#000", "#f57c00", "#d4af37", "#d4af37"], // Boca aberta
    ["#d4af37", "#d4af37", "#d4af37", "#f57c00", "#f57c00", "#f57c00", "#f57c00", "#d4af37", "#d4af37", "#d4af37"], // Bico inferior
    ["#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff"], // Babador
    ["#fff", "#e91e63", "#e91e63", "#fff", "#e91e63", "#e91e63", "#fff", "#e91e63", "#e91e63", "#fff"], // Texto do babador
    ["..", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", "#d4af37", ".."],
  ],
  [AnimatronicId.FOXY]: [
    ["#8b0000", "#8b0000", "..", "..", "..", "..", "..", "..", "#8b0000", "#8b0000"], // Orelhas pontudas
    ["#8b0000", "#8b0000", "#8b0000", "..", "..", "..", "..", "#8b0000", "#8b0000", "#8b0000"],
    ["#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000"],
    ["#8b0000", "#f00", "#fff", "#8b0000", "#8b0000", "#000", "#000", "#000", "#000", "#8b0000"], // Olho e Tapa-olho
    ["#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#000", "#000", "#000", "#000", "#8b0000"],
    ["..", "#8b0000", "#8b0000", "#000", "#000", "#000", "#000", "#8b0000", "#8b0000", ".."], // Focinho
    ["..", "..", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "..", ".."], // Dentes afiados
    ["..", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", "#8b0000", ".."],
  ],
  [AnimatronicId.PUPPET]: [
    ["..", "..", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "..", ".."], // Máscara
    ["..", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", ".."],
    ["#fff", "#000", "#000", "#fff", "#fff", "#fff", "#fff", "#000", "#000", "#fff"], // Olhos pretos
    ["#fff", "#9c27b0", "#9c27b0", "#fff", "#fff", "#fff", "#fff", "#9c27b0", "#9c27b0", "#fff"], // Lágrimas roxas
    ["#fff", "#f00", "#f00", "#fff", "#fff", "#fff", "#fff", "#f00", "#f00", "#fff"], // Bochechas vermelhas
    ["#fff", "#fff", "#fff", "#000", "#000", "#000", "#000", "#fff", "#fff", "#fff"], // Boca
    ["..", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", ".."],
    ["..", "..", "#000", "#000", "#000", "#000", "#000", "#000", "..", ".."], // Pescoço fino
    ["..", "..", "#000", "#fff", "#fff", "#fff", "#fff", "#000", "..", ".."], // Corpo listrado
    ["..", "..", "#000", "#000", "#000", "#000", "#000", "#000", "..", ".."],
  ],
};

const AnimatronicSprite: React.FC<AnimatronicSpriteProps> = ({ id, scale = 1, className = "" }) => {
  const pixelGrid = PIXEL_ART_DATA[id] || PIXEL_ART_DATA[AnimatronicId.FREDDY];
  
  // Tamanho do "pixel" individual na grid
  const pixelSize = 4; 

  /**
   * Converte a grid em uma string de box-shadow CSS.
   * Cada caractere na grid representa um pixel colorido.
   */
  const generateBoxShadow = () => {
    const shadowParts: string[] = [];
    pixelGrid.forEach((row, y) => {
      row.forEach((color, x) => {
        if (color !== "..") {
          shadowParts.push(`${x * pixelSize}px ${y * pixelSize}px 0 ${color}`);
        }
      });
    });
    return shadowParts.join(", ");
  };

  return (
    <div 
      className={`relative inline-block ${className}`} 
      style={{ 
        width: pixelGrid[0].length * pixelSize, 
        height: pixelGrid.length * pixelSize,
        transform: `scale(${scale})`,
        transformOrigin: 'center',
        imageRendering: 'pixelated'
      }}
    >
      <div 
        style={{
          width: pixelSize,
          height: pixelSize,
          backgroundColor: 'transparent',
          boxShadow: generateBoxShadow(),
        }}
      />
    </div>
  );
};

export default AnimatronicSprite;
