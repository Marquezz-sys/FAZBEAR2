
export enum GameState {
  WARNING = 'WARNING',
  TITLE = 'TITLE',
  NEWSPAPER = 'NEWSPAPER',
  NIGHT_START = 'NIGHT_START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
  WIN = 'WIN',
  JUMPSCARE = 'JUMPSCARE'
}

export enum AnimatronicId {
  FREDDY = 'FREDDY',
  BONNIE = 'BONNIE',
  CHICA = 'CHICA',
  FOXY = 'FOXY',
  PUPPET = 'PUPPET'
}

export enum CameraId {
  CAM_01 = 'Party Room 1',
  CAM_02 = 'Party Room 2',
  CAM_03 = 'Party Room 3',
  CAM_04 = 'Party Room 4',
  CAM_05 = 'Left Vent',
  CAM_06 = 'Right Vent',
  CAM_07 = 'Main Hall',
  CAM_08 = 'Parts/Service',
  CAM_09 = 'Show Stage',
  CAM_10 = 'Game Area',
  CAM_11 = 'Prize Corner',
  CAM_12 = 'Kids Cove'
}

export interface Animatronic {
  id: AnimatronicId;
  name: string;
  position: CameraId | 'OFFICE' | 'HALLWAY' | 'VENT_LEFT' | 'VENT_RIGHT';
  aggression: number;
  lastMoveTime: number;
}

export interface GameStatus {
  night: number;
  time: number; // 0 to 6
  battery: number; // 0 to 100
  musicBox: number; // 0 to 100
  maskOn: boolean;
  flashlightOn: boolean;
  cameraOpen: boolean;
  currentCamera: CameraId;
  officePanning: number; // -1 to 1 offset
  isDead: boolean;
  killer?: AnimatronicId;
}
