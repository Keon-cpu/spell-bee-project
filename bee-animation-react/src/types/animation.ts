export interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color?: { r: number; g: number; b: number };
  opacity?: number;
  rotation?: number;
  rotationSpeed?: number;
  glow?: number;
  twinkle?: number;
  twinkleSpeed?: number;
}

export interface Wind {
  strength: number;
  direction: number;
  turbulence: number;
  time: number;
}

export interface Lighting {
  sunAngle: number;
  intensity: number;
  ambientLight: number;
}

export interface GrassBlade {
  x: number;
  baseHeight: number;
  phase: number;
  speed: number;
  amplitude: number;
}

export interface Flower {
  x: number;
  y: number;
  type: 'daisy' | 'sunflower' | 'tulip';
  size: number;
}

export interface AnimationState {
  mode: 'intro' | 'break' | 'outro';
  isPlaying: boolean;
  currentTime: number;
}

export interface CanvasSize {
  width: number;
  height: number;
}

export interface ParticleSystem {
  pollen: Particle[];
  dust: Particle[];
  sparkles: Particle[];
}

export interface BeeAnimationConfig {
  canvas: {
    width: number;
    height: number;
  };
  particles: {
    pollenCount: number;
    dustCount: number;
    sparkleCount: number;
  };
  wind: {
    baseStrength: number;
    turbulenceAmount: number;
  };
  grass: {
    bladeCount: number;
    heightVariation: number;
  };
  performance: {
    targetFPS: number;
    enablePerformanceMonitoring: boolean;
  };
}
