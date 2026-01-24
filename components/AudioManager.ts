
// Use Howler to manage sounds
declare const Howl: any;

const sounds: Record<string, any> = {
  ambiance: new Howl({ src: ['https://actions.google.com/sounds/v1/foley/ambience_hum_loop.ogg'], loop: true, volume: 0.3 }),
  scream: new Howl({ src: ['https://actions.google.com/sounds/v1/human/human_scream_01.ogg'], volume: 1.0 }),
  stinger: new Howl({ src: ['https://actions.google.com/sounds/v1/horror/horror_stinger.ogg'], volume: 0.7 }),
  cameraOpen: new Howl({ src: ['https://actions.google.com/sounds/v1/foley/camera_shutter.ogg'], volume: 0.5 }),
  flashlight: new Howl({ src: ['https://actions.google.com/sounds/v1/foley/button_click.ogg'], volume: 0.4 }),
  maskOn: new Howl({ src: ['https://actions.google.com/sounds/v1/foley/breath_heavy.ogg'], volume: 0.2 }),
  musicBox: new Howl({ src: ['https://actions.google.com/sounds/v1/science_fiction/low_frequency_pulsating_hum.ogg'], loop: true, volume: 0.2 }),
  blip: new Howl({ src: ['https://cdn.pixabay.com/audio/2022/03/15/audio_7306915f01.mp3'], volume: 0.3 }), // Som curto de menu
  select: new Howl({ src: ['https://cdn.pixabay.com/audio/2021/08/04/audio_bbd1316bdf.mp3'], volume: 0.5 }) // Som de seleção
};

export const playSound = (name: string) => {
  if (sounds[name]) sounds[name].play();
};

export const stopSound = (name: string) => {
  if (sounds[name]) sounds[name].stop();
};

export const setVolume = (name: string, vol: number) => {
  if (sounds[name]) sounds[name].volume(vol);
};
