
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
import TitleScreen from './components/TitleScreen';
import GameView from './components/GameView';
import NightStart from './components/NightStart';
import JumpScare from './components/JumpScare';
import GameOver from './components/GameOver';
import WinScreen from './components/WinScreen';
import { playSound, stopSound } from './components/AudioManager';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.TITLE);
  const [night, setNight] = useState(1);
  const [status, setStatus] = useState<GameStatus>({
    night: 1,
    time: 1,
    battery: 100,
    musicBox: 100,
    maskOn: false,
    flashlightOn: false,
    cameraOpen: false,
    currentCamera: CameraId.CAM_09,
    officePanning: 0,
    isDead: false
  });
  const [animatronics, setAnimatronics] = useState<Animatronic[]>([]);

  const gameLoopRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);

  const startGame = useCallback((startNight: number = 1) => {
    setNight(startNight);
    setGameState(GameState.NIGHT_START);
    setStatus({
      night: startNight,
      time: 1,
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
      aggression: Math.min(20, a.aggression + (startNight - 1) * 4)
    })));
  }, []);

  const handleDeath = useCallback((killer: AnimatronicId) => {
    setGameState(prev => {
      if (prev === GameState.JUMPSCARE || prev === GameState.GAME_OVER) return prev;
      setStatus(s => ({ ...s, isDead: true, killer }));
      return GameState.JUMPSCARE;
    });
  }, []);

  const moveAnimatronics = useCallback(() => {
    setAnimatronics(prev => prev.map(a => {
      if (a.id === AnimatronicId.PUPPET) return a;
      
      const moveRoll = Math.random() * 20;
      if (moveRoll > a.aggression) return a;

      let newPos = a.position;
      
      if (a.position === CameraId.CAM_09) {
        newPos = Math.random() > 0.5 ? CameraId.CAM_07 : CameraId.CAM_10;
      } else if (a.position === CameraId.CAM_07 || a.position === CameraId.CAM_10) {
        newPos = 'HALLWAY';
      } else if (a.position === 'HALLWAY') {
        newPos = 'OFFICE';
      } else if (a.position === CameraId.CAM_08) {
        newPos = a.id === AnimatronicId.BONNIE ? CameraId.CAM_05 : CameraId.CAM_06;
      } else if (a.position === CameraId.CAM_05) {
        newPos = 'VENT_LEFT';
      } else if (a.position === CameraId.CAM_06) {
        newPos = 'VENT_RIGHT';
      } else if (a.position === 'VENT_LEFT' || a.position === 'VENT_RIGHT') {
        newPos = 'OFFICE';
      }

      return { ...a, position: newPos, lastMoveTime: Date.now() };
    }));
  }, []);

  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;
    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      if (now - lastTickRef.current >= TICK_RATE_MS) {
        lastTickRef.current = now;
        
        setStatus(prev => {
          const elapsed = now - startTimeRef.current;
          const currentHour = 1 + Math.floor(elapsed / (HOUR_DURATION_MS * 1.2)); 
          
          if (currentHour >= 6) {
            setGameState(GameState.WIN);
            return prev;
          }

          let drain = BATTERY_DRAIN_BASE;
          if (prev.flashlightOn) drain += BATTERY_DRAIN_FLASHLIGHT;
          if (prev.cameraOpen) drain += BATTERY_DRAIN_CAMERA;
          
          const nextMusicBox = Math.max(0, prev.musicBox - (0.6 + night * 0.25));
          if (nextMusicBox === 0 && Math.random() > 0.9) {
            handleDeath(AnimatronicId.PUPPET);
          }

          return {
            ...prev,
            time: currentHour,
            battery: Math.max(0, prev.battery - drain),
            musicBox: nextMusicBox
          };
        });

        moveAnimatronics();
      }
      gameLoopRef.current = requestAnimationFrame(tick);
    };

    gameLoopRef.current = requestAnimationFrame(tick);
    return () => { if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current); };
  }, [gameState, moveAnimatronics, night, handleDeath]);

  // Detector de morte ultra-sensível
  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;
    
    const checkDeath = () => {
      const officeInvader = animatronics.find(a => a.position === 'OFFICE');
      
      if (officeInvader) {
        // Se o monitor estiver fechado e você estiver sem máscara na frente dele
        if (!status.cameraOpen) {
          if (!status.maskOn) {
            handleDeath(officeInvader.id);
          } else {
            // Se estiver de máscara, o animatrônico sai após um tempo tenso
            const survivalTimer = setTimeout(() => {
              setAnimatronics(prev => prev.map(pa => 
                pa.id === officeInvader.id ? { ...pa, position: CameraId.CAM_09 } : pa
              ));
            }, 3000);
            return () => clearTimeout(survivalTimer);
          }
        }
      }

      // Lógica do Foxy no corredor
      const foxyHall = animatronics.find(a => a.id === AnimatronicId.FOXY && a.position === 'HALLWAY');
      if (foxyHall && !status.flashlightOn && Math.random() > 0.99) {
        handleDeath(AnimatronicId.FOXY);
      }
    };

    const interval = setInterval(checkDeath, 50); // Checagem a cada 50ms para precisão total
    return () => clearInterval(interval);
  }, [animatronics, status.maskOn, status.cameraOpen, status.flashlightOn, gameState, handleDeath]);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden select-none">
      <div className="scanline"></div>
      {gameState === GameState.TITLE && <TitleScreen onStart={() => startGame(1)} />}
      {gameState === GameState.NIGHT_START && <NightStart night={night} onComplete={() => setGameState(GameState.PLAYING)} />}
      {gameState === GameState.PLAYING && <GameView status={status} setStatus={setStatus} animatronics={animatronics} setAnimatronics={setAnimatronics} />}
      {gameState === GameState.JUMPSCARE && status.killer && <JumpScare killer={status.killer} onComplete={() => setGameState(GameState.GAME_OVER)} />}
      {gameState === GameState.GAME_OVER && <GameOver onRetry={() => startGame(night)} onMenu={() => setGameState(GameState.TITLE)} />}
      {gameState === GameState.WIN && <WinScreen night={night} onNext={() => startGame(night + 1)} />}
    </div>
  );
};

export default App;
