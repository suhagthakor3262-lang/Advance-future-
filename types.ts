export type Phase = "menu" | "play" | "pause" | "dead" | "win";

export type RunCard = {
  score: number;
  explore: number;
  time: number;
  kills: number;
  best: number;
  pylons: number;
  win: boolean;
};

export type HudSnapshot = {
  hull: number;
  shield: number;
  heat: number;
  overheated: boolean;
  energy: number;
  speed: number;
  heading: number;
  objective: string;
  sub: string;
  cue: string;
  toast: string;
  score: number;
  explore: number;
  pylons: number;
  bossRatio: number;
  bossShown: boolean;
  reticleX: number;
  reticleY: number;
  reticleOn: boolean;
  hitMark: boolean;
  damage: number;
  region: string;
  scanning: number;
  scanLabel: string;
  boost: boolean;
  time: number;
};

export type ExternalInput = {
  throttle: number;
  steer: number;
  fire: boolean;
  boost: boolean;
  pulseEdge: boolean;
};

export type GameApi = {
  dispose: () => void;
  start: () => void;
  restart: () => void;
  briefing: () => void;
  togglePause: () => void;
  toggleMuted: () => boolean;
};

export type ControlsProbe = {
  getYaw: () => number;
  getSpeed: () => number;
  setSteer?: (v: number) => void;
  setKeys?: (codes: string[]) => void;
};

declare global {
  interface Window {
    __controlsTest?: ControlsProbe;
  }
}
