
import { CameraId, AnimatronicId } from './types';

export const NIGHT_DURATION_MS = 360000; // 6 minutes per night
export const HOUR_DURATION_MS = 60000; // 1 minute per hour
export const TICK_RATE_MS = 1000; // Logic tick every second

export const BATTERY_DRAIN_BASE = 0.05;
export const BATTERY_DRAIN_FLASHLIGHT = 0.2;
export const BATTERY_DRAIN_CAMERA = 0.1;

export const INITIAL_ANIMATRONICS = [
  { id: AnimatronicId.FREDDY, name: 'Freddy Fazbear', position: CameraId.CAM_09, aggression: 10, lastMoveTime: 0 },
  { id: AnimatronicId.BONNIE, name: 'Bonnie', position: CameraId.CAM_09, aggression: 10, lastMoveTime: 0 },
  { id: AnimatronicId.CHICA, name: 'Chica', position: CameraId.CAM_09, aggression: 10, lastMoveTime: 0 },
  { id: AnimatronicId.FOXY, name: 'Foxy', position: CameraId.CAM_08, aggression: 10, lastMoveTime: 0 },
  { id: AnimatronicId.PUPPET, name: 'The Puppet', position: CameraId.CAM_11, aggression: 10, lastMoveTime: 0 }
];

export const CAMERA_LAYOUT = [
  { id: CameraId.CAM_09, label: '09 - Show Stage' },
  { id: CameraId.CAM_10, label: '10 - Game Area' },
  { id: CameraId.CAM_11, label: '11 - Prize Corner' },
  { id: CameraId.CAM_12, label: '12 - Kids Cove' },
  { id: CameraId.CAM_01, label: '01 - Party Room 1' },
  { id: CameraId.CAM_02, label: '02 - Party Room 2' },
  { id: CameraId.CAM_03, label: '03 - Party Room 3' },
  { id: CameraId.CAM_04, label: '04 - Party Room 4' },
  { id: CameraId.CAM_05, label: '05 - Left Vent' },
  { id: CameraId.CAM_06, label: '06 - Right Vent' },
  { id: CameraId.CAM_07, label: '07 - Main Hall' },
  { id: CameraId.CAM_08, label: '08 - Parts/Service' }
];
