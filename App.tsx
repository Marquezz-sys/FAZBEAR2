import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, GameStatus, CameraId, AnimatronicId, Animatronic } from './types';
import { 
  HOUR_DURATION_MS, 
  TICK_RATE_MS, 
  BATTERY_DRAIN_BASE, 
  BATTERY_DRAIN_FLASHLIGHT, 
  BATTERY_DRAIN_CAMERA,
  INITIAL_ANIMATRONICS
} from './constants';
import WarningScreen from './components/WarningScreen';
import TitleScreen from './components/TitleScreen';
import Newspaper from './components/Newspaper';
import GameView from './components/GameView';
import NightStart from './components/NightStart';
import JumpScare from './components/JumpScare';
import GameOver from './components/GameOver';
import WinScreen from './components/WinScreen';
import { playSound, stopSound } from './components/AudioManager';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.WARNING);
  const [night, setNight] = useState(1);
  const [status, setStatus] = useState<GameStatus>({
    night: 1,
    time: 0,
    battery: 100,
    musicBox: 100,
    maskOn: false,
    flashlightOn: false,
    cameraOpen: false,
    currentCamera: CameraId.CAM_09,
    officePanning: 0,
    isDead: false
  });
  const [animatronics, setAnimatronics] = useState<Animatronic[]>(INITIAL_ANIMATRONICS);

  const startTimeRef = useRef<number>(0);
  const foxyStunUntilRef = useRef<number>(0);

  const handleDeath = useCallback((killer: AnimatronicId) => {
    setStatus(s => {
      if (s.isDead) return s;
      return { ...s, isDead: true, killer };
    });
    setGameState(GameState.JUMPSCARE);
  }, []);

  const proceedToNight = (n: number) => {
    setNight(n);
    setStatus({
      night: n,
      time: 0,
      battery: 100,
      musicBox: 100,
      maskOn: false,
      flashlightOn: false,
      cameraOpen: false,
      currentCamera: CameraId.CAM_09,
      officePanning: 0,
      isDead: false
    });
    setAnimatronics(INITIAL_ANIMATRONICS.map(a => ({
      ...a,
      aggression: Math.min(20, a.aggression + (n * 1.5)),
      position: a.id === AnimatronicId.PUPPET ? CameraId.CAM_11 : CameraId.CAM_09
    })));
    setGameState(GameState.NIGHT_START);
  };

  // Movimentação da IA
  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;
    const interval = setInterval(() => {
      setAnimatronics(prev => prev.map(a => {
        if (a.id === AnimatronicId.PUPPET) return a;
        if (Math.random() * 20 > a.aggression) return a;

        let newPos = a.position;
        if (a.id === AnimatronicId.FOXY) {
           if (a.position === CameraId.CAM_08) newPos = 'HALLWAY';
           else if (a.position === 'HALLWAY') {
              if (Date.now() > foxyStunUntilRef.current && !status.cameraOpen && !status.maskOn && status.battery > 0) {
                 handleDeath(AnimatronicId.FOXY);
              }
           }
        } else if (a.id === AnimatronicId.BONNIE) {
           if (a.position === CameraId.CAM_09) newPos = CameraId.CAM_01;
           else if (a.position === CameraId.CAM_01) newPos = 'VENT_LEFT';
           else if (a.position === 'VENT_LEFT') newPos = 'OFFICE';
        } else if (a.id === AnimatronicId.CHICA) {
           if (a.position === CameraId.CAM_09) newPos = CameraId.CAM_02;
           else if (a.position === CameraId.CAM_02) newPos = 'VENT_RIGHT';
           else if (a.position === 'VENT_RIGHT') newPos = 'OFFICE';
        } else {
           if (a.position === CameraId.CAM_09) newPos = 'HALLWAY';
           else if (a.position === 'HALLWAY') newPos = 'OFFICE';
        }
        return { ...a, position: newPos, lastMoveTime: Date.now() };
      }));
    }, 5000 - (night * 400));
    return () => clearInterval(interval);
  }, [gameState, night, handleDeath, status.cameraOpen, status.maskOn, status.battery]);

  // Flashlight stun para o Foxy
  useEffect(() => {
    if (status.flashlightOn && !status.cameraOpen && status.battery > 0) {
       const foxy = animatronics.find(a => a.id === AnimatronicId.FOXY);
       if (foxy?.position === 'HALLWAY') {
          foxyStunUntilRef.current = Date.now() + 3000;
       }
    }
  }, [status.flashlightOn, status.cameraOpen, animatronics, status.battery]);

  // Loop principal do jogo (Tempo e Bateria)
  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;
    startTimeRef.current = Date.now();
    const interval = setInterval(() => {
      setStatus(prev => {
        const currentHour = Math.floor((Date.now() - startTimeRef.current) / HOUR_DURATION_MS);
        if (currentHour >= 6) { setGameState(GameState.WIN); return prev; }

        let drain = BATTERY_DRAIN_BASE;
        if (prev.flashlightOn && prev.battery > 0) drain += BATTERY_DRAIN_FLASHLIGHT;
        if (prev.cameraOpen && prev.battery > 0) drain += BATTERY_DRAIN_CAMERA;
        
        const nextBattery = Math.max(0, prev.battery - drain);
        const musicBoxDecay = 0.35 + (night * 0.15);
        const nextMusicBox = Math.max(0, prev.musicBox - musicBoxDecay);
        
        if (nextMusicBox <= 0 && Math.random() > 0.95) handleDeath(AnimatronicId.PUPPET);

        return { 
          ...prev, 
          time: currentHour, 
          battery: nextBattery, 
          musicBox: nextMusicBox,
          flashlightOn: nextBattery > 0 && prev.flashlightOn,
          cameraOpen: nextBattery > 0 && prev.cameraOpen
        };
      });
    }, TICK_RATE_MS);
    return () => clearInterval(interval);
  }, [gameState, night, handleDeath]);

  // Defesa do Escritório (Invasões)
  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;
    const interval = setInterval(() => {
      const invasion = animatronics.find(a => a.position === 'OFFICE');
      if (invasion && !status.cameraOpen) {
         if (!status.maskOn) {
            handleDeath(invasion.id);
         } else {
            setTimeout(() => {
              setAnimatronics(prev => prev.map(a => 
                a.id === invasion.id ? { ...a, position: CameraId.CAM_09 } : a
              ));
              playSound('stinger');
            }, 3500);
         }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [animatronics, status.maskOn, status.cameraOpen, gameState, handleDeath]);

  return (
    <div className="w-full h-full bg-black relative">
      <div className="scanline"></div>
      {gameState === GameState.WARNING && <WarningScreen onComplete={() => setGameState(GameState.TITLE)} />}
      {gameState === GameState.TITLE && <TitleScreen onStart={() => setGameState(GameState.NEWSPAPER)} />}
      {gameState === GameState.NEWSPAPER && <Newspaper onComplete={() => proceedToNight(1)} />}
      {gameState === GameState.NIGHT_START && <NightStart night={night} onComplete={() => setGameState(GameState.PLAYING)} />}
      {gameState === GameState.PLAYING && (
        <GameView 
          status={status} 
          setStatus={setStatus} 
          animatronics={animatronics} 
          setAnimatronics={setAnimatronics} 
        />
      )}
      {gameState === GameState.JUMPSCARE && status.killer && <JumpScare killer={status.killer} onComplete={() => setGameState(GameState.GAME_OVER)} />}
      {gameState === GameState.GAME_OVER && <GameOver onRetry={() => proceedToNight(night)} onMenu={() => setGameState(GameState.TITLE)} />}
      {gameState === GameState.WIN && <WinScreen night={night} onNext={() => proceedToNight(night + 1)} />}
    </div>
  );
};

export default App;