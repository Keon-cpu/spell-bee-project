import type { Particle, Wind, ParticleSystem } from '../types/animation';

export class ParticleManager {
  private particles: ParticleSystem;
  private canvasWidth: number;
  private canvasHeight: number;

  constructor(width: number, height: number) {
    this.canvasWidth = width;
    this.canvasHeight = height;
    this.particles = {
      pollen: [],
      dust: [],
      sparkles: []
    };
    this.initializeParticles();
  }

  private initializeParticles(): void {
    // Initialize pollen particles with high contrast colors
    for (let i = 0; i < 60; i++) {
      this.particles.pollen.push(this.createPollenParticle());
    }

    // Initialize dust particles for atmospheric depth
    for (let i = 0; i < 40; i++) {
      this.particles.dust.push(this.createDustParticle());
    }

    // Initialize sparkle particles for magical effects
    for (let i = 0; i < 25; i++) {
      this.particles.sparkles.push(this.createSparkleParticle());
    }
  }

  private createPollenParticle(): Particle {
    return {
      id: `pollen_${Math.random().toString(36).substr(2, 9)}`,
      x: Math.random() * this.canvasWidth,
      y: Math.random() * this.canvasHeight,
      vx: (Math.random() - 0.5) * 0.02, // Extremely slow horizontal movement
      vy: (Math.random() - 0.5) * 0.01, // Extremely slow vertical movement
      size: 2 + Math.random() * 3,
      life: Math.random(),
      maxLife: 0.8 + Math.random() * 0.4,
      color: this.getHighContrastPollenColor(),
      glow: Math.random() * 0.5 + 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.005 // Very slow rotation
    };
  }

  private createDustParticle(): Particle {
    return {
      id: `dust_${Math.random().toString(36).substr(2, 9)}`,
      x: Math.random() * this.canvasWidth,
      y: Math.random() * this.canvasHeight,
      vx: (Math.random() - 0.5) * 0.015, // Very slow movement
      vy: (Math.random() - 0.5) * 0.008, // Barely moving floating
      size: 1 + Math.random() * 2,
      life: Math.random(),
      maxLife: 1.2 + Math.random() * 0.8,
      opacity: 0.3 + Math.random() * 0.4
    };
  }

  private createSparkleParticle(): Particle {
    return {
      id: `sparkle_${Math.random().toString(36).substr(2, 9)}`,
      x: Math.random() * this.canvasWidth,
      y: Math.random() * this.canvasHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: 1 + Math.random() * 2,
      life: Math.random(),
      maxLife: 0.6 + Math.random() * 0.6,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.05 + Math.random() * 0.05
    };
  }

  private getHighContrastPollenColor(): { r: number; g: number; b: number } {
    const colors = [
      { r: 255, g: 140, b: 0 },    // Dark orange - highly visible
      { r: 220, g: 20, b: 60 },    // Crimson - stands out
      { r: 138, g: 43, b: 226 },   // Blue violet - contrasts yellow
      { r: 30, g: 144, b: 255 },   // Dodger blue - visible
      { r: 255, g: 69, b: 0 },     // Red orange - bright
      { r: 75, g: 0, b: 130 }      // Indigo - dark contrast
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  updateParticles(dt: number, wind: Wind): void {
    Object.keys(this.particles).forEach(type => {
      const particleArray = this.particles[type as keyof ParticleSystem];
      particleArray.forEach(particle => {
        this.updateParticle(particle, dt, wind, type);
      });
    });
  }

  private updateParticle(particle: Particle, dt: number, wind: Wind, type: string): void {
    // Apply very gentle wind physics for natural movement
    const windEffect = wind.strength * 0.1; // Much weaker wind effect
    particle.vx += wind.direction * windEffect * dt;
    
    // Add very gentle turbulence for natural floating
    const turbulenceEffect = Math.sin(wind.time * 0.2 + particle.x * 0.002) * wind.turbulence * 0.05;
    particle.vy += turbulenceEffect * dt;
    
    // Add gentle gravity effect for pollen
    if (type === 'pollen') {
      particle.vy += 0.005 * dt; // Even lighter gravity
    }

    // Update position with much slower movement multiplier
    particle.x += particle.vx * 8 * dt; // Drastically reduced from 30 to 8
    particle.y += particle.vy * 8 * dt;

    // Update lifecycle
    particle.life += dt / particle.maxLife;

    // Update type-specific properties
    if (type === 'pollen' && particle.rotationSpeed) {
      particle.rotation = (particle.rotation || 0) + particle.rotationSpeed;
    } else if (type === 'sparkles' && particle.twinkleSpeed) {
      particle.twinkle = (particle.twinkle || 0) + particle.twinkleSpeed;
    }

    // Respawn if needed
    if (particle.life >= 1 || particle.x < -50 || particle.x > this.canvasWidth + 50 || 
        particle.y < -50 || particle.y > this.canvasHeight + 50) {
      this.respawnParticle(particle, type);
    }
  }

  private respawnParticle(particle: Particle, type: string): void {
    const spawnSide = Math.random();
    if (spawnSide < 0.25) {
      particle.x = -20;
      particle.y = Math.random() * this.canvasHeight;
    } else if (spawnSide < 0.5) {
      particle.x = this.canvasWidth + 20;
      particle.y = Math.random() * this.canvasHeight;
    } else if (spawnSide < 0.75) {
      particle.x = Math.random() * this.canvasWidth;
      particle.y = -20;
    } else {
      particle.x = Math.random() * this.canvasWidth;
      particle.y = this.canvasHeight + 20;
    }

    particle.life = 0;
    
    // Set extremely slow respawn velocities based on particle type
    if (type === 'pollen') {
      particle.vx = (Math.random() - 0.5) * 0.02; // Extremely slow
      particle.vy = (Math.random() - 0.5) * 0.01;
    } else if (type === 'dust') {
      particle.vx = (Math.random() - 0.5) * 0.015; // Very gentle
      particle.vy = (Math.random() - 0.5) * 0.008;
    } else {
      particle.vx = (Math.random() - 0.5) * 0.03; // Sparkles can be slightly faster
      particle.vy = (Math.random() - 0.5) * 0.02;
    }

    if (type === 'pollen') {
      particle.color = this.getHighContrastPollenColor();
      particle.size = 2 + Math.random() * 3;
      particle.glow = Math.random() * 0.5 + 0.5;
    }
  }

  getParticles(): ParticleSystem {
    return this.particles;
  }

  addInteractiveSparkles(x: number, y: number, count: number = 5): void {
    for (let i = 0; i < count; i++) {
      const sparkle: Particle = {
        id: `interactive_${Date.now()}_${i}`,
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: 1 + Math.random() * 2,
        life: 0,
        maxLife: 1 + Math.random(),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.1 + Math.random() * 0.1
      };
      this.particles.sparkles.push(sparkle);
    }

    // Remove excess sparkles to maintain performance
    if (this.particles.sparkles.length > 50) {
      this.particles.sparkles = this.particles.sparkles.slice(-50);
    }
  }
}
