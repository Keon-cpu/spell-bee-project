import { useRef, useEffect, useCallback, useState } from 'react';
import type { AnimationState, Wind, GrassBlade, Flower, CanvasSize } from '../types/animation';
import { ParticleManager } from '../utils/ParticleManager';
import { CanvasRenderer } from '../utils/CanvasRenderer';

interface UseCanvasAnimationProps {
  canvasSize: CanvasSize;
  mode: 'intro' | 'break' | 'outro';
}

interface PerformanceStats {
  fps: number;
  particleCount: number;
}

export const useCanvasAnimation = ({ canvasSize, mode }: UseCanvasAnimationProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const particleManagerRef = useRef<ParticleManager | undefined>(undefined);
  const rendererRef = useRef<CanvasRenderer | undefined>(undefined);
  
  // Animation state
  const [animationState, setAnimationState] = useState<AnimationState>({
    mode,
    isPlaying: true,
    currentTime: 0
  });
  
  // Performance monitoring
  const [performanceStats, setPerformanceStats] = useState<PerformanceStats>({
    fps: 60,
    particleCount: 0
  });
  
  // Physics state
  const windRef = useRef<Wind>({
    strength: 0.3,
    direction: 0,
    turbulence: 0.1,
    time: 0
  });
  
  // Scene elements
  const grassBladesRef = useRef<GrassBlade[]>([]);
  const flowersRef = useRef<Flower[]>([]);
  
  // Performance tracking
  const frameCountRef = useRef(0);
  const lastFPSUpdateRef = useRef(0);
  const startTimeRef = useRef(0);
  const lastTimeRef = useRef(0);
  
  // Break scene word animation
  const wordsRef = useRef(['SPELLING', 'CHAMPION', 'VICTORY', 'EXCELLENCE', 'WISDOM']);
  const currentWordIndexRef = useRef(0);
  const wordTimerRef = useRef(0);
  const wordAlphaRef = useRef(0);
  const fadingOutRef = useRef(false);
  
  // Initialize scene elements
  const initializeSceneElements = useCallback(() => {
    // Initialize grass blades
    grassBladesRef.current = Array.from({ length: 45 }, (_, i) => ({
      x: (i / 44) * canvasSize.width,
      baseHeight: 35 + Math.random() * 25,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.2, // Much slower speed
      amplitude: 3 + Math.random() * 3 // Much smaller amplitude
    }));
    
    // Initialize flowers
    flowersRef.current = [
      { x: canvasSize.width * 0.15, y: canvasSize.height * 0.75, type: 'daisy', size: 1.2 },
      { x: canvasSize.width * 0.82, y: canvasSize.height * 0.68, type: 'sunflower', size: 1.5 },
      { x: canvasSize.width * 0.25, y: canvasSize.height * 0.82, type: 'daisy', size: 0.9 },
      { x: canvasSize.width * 0.75, y: canvasSize.height * 0.85, type: 'tulip', size: 1.1 }
    ];
  }, [canvasSize]);
  
  // Update physics
  const updatePhysics = useCallback((dt: number) => {
    const wind = windRef.current;
    wind.time += dt;
    // Much gentler wind patterns
    wind.direction = Math.sin(wind.time * 0.1) * 0.3; // Slower direction change
    wind.strength = 0.1 + Math.sin(wind.time * 0.08) * 0.08; // Weaker overall strength
    wind.turbulence = 0.02 + Math.sin(wind.time * 0.15) * 0.02; // Less turbulence
  }, []);
  
  // Update word animation for break scene
  const updateWordAnimation = useCallback((dt: number) => {
    const speed = 3;
    wordTimerRef.current += dt;
    
    if (fadingOutRef.current) {
      wordAlphaRef.current -= dt * 1.2;
      if (wordAlphaRef.current <= 0) {
        fadingOutRef.current = false;
        currentWordIndexRef.current = (currentWordIndexRef.current + 1) % wordsRef.current.length;
      }
    } else {
      wordAlphaRef.current += dt * 1.2;
      if (wordAlphaRef.current >= 1) {
        wordAlphaRef.current = 1;
        if (wordTimerRef.current > speed) {
          fadingOutRef.current = true;
          wordTimerRef.current = 0;
        }
      }
    }
  }, []);
  
  // Update performance stats
  const updatePerformanceStats = useCallback(() => {
    frameCountRef.current++;
    const now = performance.now();
    
    if (now - lastFPSUpdateRef.current >= 1000) {
      const fps = Math.round(frameCountRef.current * 1000 / (now - lastFPSUpdateRef.current));
      const particleCount = particleManagerRef.current ? 
        Object.values(particleManagerRef.current.getParticles()).reduce((sum, arr) => sum + arr.length, 0) : 0;
      
      setPerformanceStats({ fps, particleCount });
      
      frameCountRef.current = 0;
      lastFPSUpdateRef.current = now;
    }
  }, []);
  
  // Draw current word for break scene
  const drawCurrentWord = useCallback((ctx: CanvasRenderingContext2D) => {
    if (animationState.mode !== 'break') return;
    
    ctx.save();
    ctx.globalAlpha = wordAlphaRef.current;
    ctx.fillStyle = '#3b2a24';
    ctx.font = '900 72px system-ui';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 3;
    ctx.strokeText(wordsRef.current[currentWordIndexRef.current], canvasSize.width * 0.5, canvasSize.height * 0.36);
    ctx.fillText(wordsRef.current[currentWordIndexRef.current], canvasSize.width * 0.5, canvasSize.height * 0.36);
    ctx.restore();
  }, [animationState.mode, canvasSize]);
  
  // Main animation loop
  const animate = useCallback(() => {
    if (!canvasRef.current || !particleManagerRef.current || !rendererRef.current) return;
    if (!animationState.isPlaying) return;
    
    const now = performance.now();
    if (startTimeRef.current === 0) {
      startTimeRef.current = now;
      lastTimeRef.current = now;
    }
    
    const t = (now - startTimeRef.current) / 1000;
    const dt = Math.min(0.033, (now - lastTimeRef.current) / 1000);
    lastTimeRef.current = now;
    
    // Update systems
    updatePhysics(dt);
    particleManagerRef.current.updateParticles(dt, windRef.current);
    updatePerformanceStats();
    
    // Update animation state
    setAnimationState(prev => ({ ...prev, currentTime: t }));
    
    // Clear and render
    const ctx = canvasRef.current.getContext('2d')!;
    const renderer = rendererRef.current;
    
    renderer.clearCanvas();
    renderer.drawBackground(animationState.mode, t);
    renderer.drawParticles(particleManagerRef.current.getParticles());
    renderer.drawGrass(grassBladesRef.current, t, windRef.current);
    renderer.drawFlowers(flowersRef.current, t);
    
    // Scene-specific rendering
    if (animationState.mode === 'intro') {
      // Hive
      renderer.drawHive(canvasSize.width * 0.86, canvasSize.height * 0.22, 0.75);
      
      // Left bee with gentle circular motion and book reading
      const leftX = canvasSize.width * 0.20 + Math.cos(t * 0.4) * 8;
      const leftY = canvasSize.height * 0.45 + Math.sin(t * 0.6) * 6;
      renderer.drawBee(leftX, leftY, 0.9, t, true, true, 'intro');
      
      // Right bee with figure-8 motion
      const rightBaseX = canvasSize.width * 0.84;
      const rightBaseY = canvasSize.height * 0.78;
      const rightX = rightBaseX + Math.cos(t * 0.5) * 12;
      const rightY = rightBaseY + Math.sin(t * 0.5) * Math.cos(t * 0.5) * 8;
      renderer.drawBee(rightX, rightY, 1.0, t + 1.1, false, true, 'intro');
      
    } else if (animationState.mode === 'break') {
      // Bee with natural movement
      const bx = canvasSize.width * 0.58 + Math.cos(t * 0.7) * 36;
      const by = canvasSize.height * 0.5 + Math.sin(t * 0.9) * 16;
      renderer.drawBee(bx, by, 1, t, false, true, 'break');
      
      // Update and draw word animation
      updateWordAnimation(dt);
      drawCurrentWord(ctx);
      
    } else if (animationState.mode === 'outro') {
      // Majestic hive
      renderer.drawHive(canvasSize.width * 0.76, canvasSize.height * 0.42, 1.0);
      
      // Orbiting bee
      const hx = canvasSize.width * 0.76;
      const hy = canvasSize.height * 0.42;
      const R = 90;
      const ang = t * 0.6;
      const x = hx + Math.cos(ang) * R;
      const y = hy + Math.sin(ang) * R;
      renderer.drawBee(x, y, 1.05, t, false, true, 'outro');
    }
    
    animationFrameRef.current = requestAnimationFrame(animate);
  }, [animationState, canvasSize, updatePhysics, updateWordAnimation, updatePerformanceStats, drawCurrentWord]);
  
  // Initialize canvas and managers
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    
    // Set canvas size
    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;
    
    // Initialize managers
    particleManagerRef.current = new ParticleManager(canvasSize.width, canvasSize.height);
    rendererRef.current = new CanvasRenderer(ctx, canvasSize.width, canvasSize.height);
    
    // Initialize scene elements
    initializeSceneElements();
    
    // Reset timing
    startTimeRef.current = 0;
    lastTimeRef.current = 0;
    lastFPSUpdateRef.current = performance.now();
    
    // Start animation
    if (animationState.isPlaying) {
      animate();
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [canvasSize, initializeSceneElements, animate, animationState.isPlaying]);
  
  // Update mode
  useEffect(() => {
    setAnimationState(prev => ({ ...prev, mode }));
    // Reset word animation when switching to break mode
    if (mode === 'break') {
      currentWordIndexRef.current = 0;
      wordTimerRef.current = 0;
      wordAlphaRef.current = 0;
      fadingOutRef.current = false;
    }
  }, [mode]);
  
  // Handle canvas click for interactive sparkles
  const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || !particleManagerRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvasSize.width / rect.width);
    const y = (event.clientY - rect.top) * (canvasSize.height / rect.height);
    
    particleManagerRef.current.addInteractiveSparkles(x, y, 5);
  }, [canvasSize]);
  
  // Control functions
  const toggleAnimation = useCallback(() => {
    setAnimationState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);
  
  const resetAnimation = useCallback(() => {
    startTimeRef.current = 0;
    lastTimeRef.current = 0;
    setAnimationState(prev => ({ ...prev, currentTime: 0 }));
  }, []);
  
  return {
    canvasRef,
    animationState,
    performanceStats,
    handleCanvasClick,
    toggleAnimation,
    resetAnimation
  };
};
