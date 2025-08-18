import type { ParticleSystem, GrassBlade, Flower, Wind } from '../types/animation';

export class CanvasRenderer {
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;

  constructor(ctx: CanvasRenderingContext2D, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
  }

  clearCanvas(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  drawBackground(mode: 'intro' | 'break' | 'outro', time: number): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Draw honeycomb background like in the reference image
    this.drawHoneycombBackground();
    
    // Draw honey drips from the top
    this.drawHoneyDrips(time);
    
    // Add subtle texture
    this.drawTexture(mode);
  }

  private drawHoneycombBackground(): void {
    // Base honeycomb gradient
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, '#FFE4B5'); // Light honey color at top
    gradient.addColorStop(0.5, '#F5DEB3'); // Medium honey
    gradient.addColorStop(1, '#DEB887'); // Darker honey at bottom
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.width, this.height);
    
    // Draw honeycomb pattern
    const hexSize = 60;
    const hexHeight = hexSize * 0.866;
    
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    this.ctx.lineWidth = 3;
    
    for (let row = -1; row < Math.ceil(this.height / hexHeight) + 1; row++) {
      for (let col = -1; col < Math.ceil(this.width / (hexSize * 1.5)) + 1; col++) {
        const x = col * hexSize * 1.5;
        const y = row * hexHeight + (col % 2) * hexHeight * 0.5;
        this.drawHexagon(x, y, hexSize);
      }
    }
  }

  private drawHexagon(centerX: number, centerY: number, size: number): void {
    this.ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      const x = centerX + size * Math.cos(angle);
      const y = centerY + size * Math.sin(angle);
      if (i === 0) {
        this.ctx.moveTo(x, y);
      } else {
        this.ctx.lineTo(x, y);
      }
    }
    this.ctx.closePath();
    this.ctx.stroke();
  }

  private drawHoneyDrips(time: number): void {
    // Honey drip from top like in the reference image
    const dripCount = 12;
    const dripWidth = this.width / dripCount;
    
    this.ctx.fillStyle = '#FFB200'; // Rich honey color
    
    for (let i = 0; i < dripCount; i++) {
      const x = i * dripWidth + dripWidth * 0.5;
      const baseLength = 40 + Math.sin(time * 0.5 + i) * 20;
      const width = 20 + Math.sin(time * 0.3 + i) * 5;
      
      // Draw drip shape
      this.ctx.beginPath();
      this.ctx.moveTo(x - width * 0.5, 0);
      this.ctx.lineTo(x + width * 0.5, 0);
      this.ctx.quadraticCurveTo(x + width * 0.3, baseLength * 0.7, x, baseLength);
      this.ctx.quadraticCurveTo(x - width * 0.3, baseLength * 0.7, x - width * 0.5, 0);
      this.ctx.fill();
      
      // Add highlight
      this.ctx.fillStyle = '#FFD700';
      this.ctx.beginPath();
      this.ctx.moveTo(x - width * 0.3, 0);
      this.ctx.lineTo(x - width * 0.1, 0);
      this.ctx.quadraticCurveTo(x - width * 0.1, baseLength * 0.3, x - width * 0.2, baseLength * 0.6);
      this.ctx.quadraticCurveTo(x - width * 0.25, baseLength * 0.3, x - width * 0.3, 0);
      this.ctx.fill();
      
      this.ctx.fillStyle = '#FFB200'; // Reset to main color
    }
  }

  private drawTexture(mode: 'intro' | 'break' | 'outro'): void {
    this.ctx.save();
    this.ctx.globalAlpha = 0.03;
    this.ctx.fillStyle = mode === 'outro' ? '#8B4513' : '#DEB887';
    
    for (let i = 0; i < 200; i++) {
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      const size = Math.random() * 2;
      this.ctx.fillRect(x, y, size, size);
    }
    this.ctx.restore();
  }

  drawGrass(grassBlades: GrassBlade[], time: number, wind: Wind): void {
    this.ctx.save();
    
    grassBlades.forEach(blade => {
      // Much slower and gentler wind movement
      const windOffset = Math.sin(time * blade.speed * 0.3 + blade.phase) * blade.amplitude * wind.strength * 0.4;
      const tipX = blade.x + windOffset;
      const tipY = this.height - blade.baseHeight;
      
      // Enhanced grass with gradient and shadow
      const gradient = this.ctx.createLinearGradient(blade.x, this.height, tipX, tipY);
      gradient.addColorStop(0, '#2d5016');
      gradient.addColorStop(0.6, '#4a7c59');
      gradient.addColorStop(1, '#6ba56c');
      
      // Shadow
      this.ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.moveTo(blade.x + 1, this.height + 1);
      this.ctx.quadraticCurveTo(blade.x + windOffset * 0.5 + 1, this.height - blade.baseHeight * 0.5 + 1, tipX + 1, tipY + 1);
      this.ctx.stroke();
      
      // Grass blade
      this.ctx.strokeStyle = gradient;
      this.ctx.lineWidth = 2 + Math.sin(time * 0.3 + blade.phase) * 0.5; // Slower thickness variation
      this.ctx.beginPath();
      this.ctx.moveTo(blade.x, this.height);
      this.ctx.quadraticCurveTo(blade.x + windOffset * 0.5, this.height - blade.baseHeight * 0.5, tipX, tipY);
      this.ctx.stroke();
    });
    
    this.ctx.restore();
  }

  drawFlowers(flowers: Flower[], time: number): void {
    flowers.forEach((flower, i) => {
      // Much gentler flower swaying
      const sway = Math.sin(time * 0.2 + i) * 0.8; // Even gentler movement
      this.drawFlower(flower.x + sway, flower.y, flower.type, flower.size, time + i);
    });
  }

  private drawFlower(x: number, y: number, _type: 'daisy' | 'sunflower' | 'tulip', scale: number, _time: number): void {
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.scale(scale * 1.5, scale * 1.5); // Make flowers bigger
    
    // Draw green stem first
    this.ctx.strokeStyle = '#2D5016';
    this.ctx.lineWidth = 4;
    this.ctx.lineCap = 'round';
    this.ctx.beginPath();
    this.ctx.moveTo(0, 0);
    this.ctx.lineTo(0, -25);
    this.ctx.stroke();
    
    // Draw simple flower like in the reference image
    this.drawSimpleFlower(_time);
    
    this.ctx.restore();
  }

  private drawSimpleFlower(_time: number): void {
    // Flower center
    this.ctx.fillStyle = '#FF4444'; // Red center like in reference
    this.ctx.beginPath();
    this.ctx.arc(0, -25, 4, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Yellow petals in a circle like reference image
    this.ctx.fillStyle = '#FFD700';
    const petalCount = 8;
    const petalSize = 6;
    
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const petalX = Math.cos(angle) * 8;
      const petalY = -25 + Math.sin(angle) * 8;
      
      this.ctx.beginPath();
      this.ctx.ellipse(petalX, petalY, petalSize, petalSize * 0.6, angle, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  drawParticles(particles: ParticleSystem): void {
    // Draw dust particles (subtle background)
    this.ctx.save();
    particles.dust.forEach(particle => {
      const alpha = (1 - particle.life) * (particle.opacity || 0.5);
      this.ctx.globalAlpha = alpha;
      this.ctx.fillStyle = `rgba(139,69,19,${alpha})`;
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.restore();
    
    // Draw pollen particles (highly visible with contrast colors and glow)
    particles.pollen.forEach(particle => {
      if (!particle.color) return;
      
      const alpha = (1 - particle.life) * 0.9;
      const size = particle.size * (1 - particle.life * 0.3);
      
      this.ctx.save();
      this.ctx.translate(particle.x, particle.y);
      this.ctx.rotate(particle.rotation || 0);
      
      // Outer glow for visibility
      this.ctx.shadowColor = `rgba(${particle.color.r},${particle.color.g},${particle.color.b},${alpha * 0.8})`;
      this.ctx.shadowBlur = 8;
      this.ctx.globalAlpha = alpha;
      
      // Main particle with high contrast color
      this.ctx.fillStyle = `rgba(${particle.color.r},${particle.color.g},${particle.color.b},${alpha})`;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, size, 0, Math.PI * 2);
      this.ctx.fill();
      
      // Inner highlight for dimension
      this.ctx.shadowBlur = 0;
      this.ctx.globalAlpha = alpha * 0.7;
      this.ctx.fillStyle = `rgba(255,255,255,${alpha * 0.5})`;
      this.ctx.beginPath();
      this.ctx.arc(-size * 0.3, -size * 0.3, size * 0.4, 0, Math.PI * 2);
      this.ctx.fill();
      
      this.ctx.restore();
    });
    
    // Draw sparkles (magical effect)
    particles.sparkles.forEach(particle => {
      const alpha = Math.sin(particle.twinkle || 0) * 0.5 + 0.5;
      const sparkleAlpha = (1 - particle.life) * alpha * 0.8;
      
      this.ctx.save();
      this.ctx.globalAlpha = sparkleAlpha;
      this.ctx.fillStyle = '#FFD700';
      this.ctx.shadowColor = '#FFD700';
      this.ctx.shadowBlur = 4;
      
      // Four-pointed star
      this.ctx.translate(particle.x, particle.y);
      this.ctx.rotate(particle.twinkle || 0);
      this.ctx.beginPath();
      this.ctx.moveTo(0, -particle.size * 2);
      this.ctx.lineTo(particle.size * 0.5, 0);
      this.ctx.lineTo(0, particle.size * 2);
      this.ctx.lineTo(-particle.size * 0.5, 0);
      this.ctx.closePath();
      this.ctx.fill();
      
      this.ctx.beginPath();
      this.ctx.moveTo(-particle.size * 2, 0);
      this.ctx.lineTo(0, particle.size * 0.5);
      this.ctx.lineTo(particle.size * 2, 0);
      this.ctx.lineTo(0, -particle.size * 0.5);
      this.ctx.closePath();
      this.ctx.fill();
      
      this.ctx.restore();
    });
  }

  drawBee(x: number, y: number, scale: number, time: number, hasBook: boolean = false, animated: boolean = true, _scene: 'intro' | 'break' | 'outro' = 'intro'): void {
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.scale(scale * 1.8, scale * 1.8); // Even bigger bees like in the image
    
    if (animated) {
      // Very gentle bobbing motion
      this.ctx.rotate(Math.sin(time * 1) * 0.03);
    }
    
    // Cartoon bee proportions like in the reference image
    const bodyWidth = 25;
    const bodyHeight = 35;
    const headSize = 22;
    
    // Bee shadow
    this.ctx.save();
    this.ctx.globalAlpha = 0.15;
    this.ctx.fillStyle = '#000';
    this.ctx.beginPath();
    this.ctx.ellipse(3, bodyHeight + 10, bodyWidth + 5, bodyHeight + 5, 0, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
    
    // Wings like in cartoon style - simpler and more transparent
    if (animated) {
      this.ctx.save();
      const wingFlap = Math.sin(time * 8) * 0.2; // Slower wing flap
      this.ctx.globalAlpha = 0.7;
      
      // Left wing
      this.ctx.save();
      this.ctx.translate(-15, -10);
      this.ctx.rotate(wingFlap);
      this.drawCartoonWing();
      this.ctx.restore();
      
      // Right wing
      this.ctx.save();
      this.ctx.translate(15, -10);
      this.ctx.rotate(-wingFlap);
      this.ctx.scale(-1, 1);
      this.drawCartoonWing();
      this.ctx.restore();
      
      this.ctx.restore();
    } else {
      this.ctx.save();
      this.ctx.translate(-15, -10);
      this.drawCartoonWing();
      this.ctx.restore();
      
      this.ctx.save();
      this.ctx.translate(15, -10);
      this.ctx.scale(-1, 1);
      this.drawCartoonWing();
      this.ctx.restore();
    }
    
    // Round cartoon body exactly like in the image
    this.ctx.fillStyle = '#FFD700'; // Bright golden yellow
    this.ctx.beginPath();
    this.ctx.ellipse(0, 5, bodyWidth, bodyHeight, 0, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Body outline
    this.ctx.strokeStyle = '#E6C200';
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
    
    // Black stripes exactly like in the cartoon (horizontal)
    this.ctx.fillStyle = '#000';
    for (let i = 0; i < 3; i++) {
      const stripeY = -15 + i * 15;
      this.ctx.fillRect(-bodyWidth + 3, stripeY, (bodyWidth - 3) * 2, 6);
    }
    
    // Perfect round head like in the image
    this.ctx.fillStyle = '#FFD700'; // Same golden yellow
    this.ctx.beginPath();
    this.ctx.arc(0, -bodyHeight - 10, headSize, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Head outline
    this.ctx.strokeStyle = '#E6C200';
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
    
    // Big round cartoon eyes exactly like in the image
    this.ctx.fillStyle = '#000';
    this.ctx.beginPath();
    this.ctx.arc(-8, -bodyHeight - 15, 6, 0, Math.PI * 2); // Bigger eyes
    this.ctx.arc(8, -bodyHeight - 15, 6, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Big white eye shine (makes them look cute and alive)
    this.ctx.fillStyle = '#FFF';
    this.ctx.beginPath();
    this.ctx.arc(-6, -bodyHeight - 17, 3, 0, Math.PI * 2);
    this.ctx.arc(10, -bodyHeight - 17, 3, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Simple happy smile like in the cartoon
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 3;
    this.ctx.lineCap = 'round';
    this.ctx.beginPath();
    this.ctx.arc(0, -bodyHeight - 5, 6, 0.2, Math.PI - 0.2);
    this.ctx.stroke();
    
    // Simple straight antennae like in the cartoon
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 3;
    this.ctx.lineCap = 'round';
    
    // Left antenna
    this.ctx.beginPath();
    this.ctx.moveTo(-6, -bodyHeight - 32);
    this.ctx.lineTo(-10, -bodyHeight - 45);
    this.ctx.stroke();
    
    // Right antenna
    this.ctx.beginPath();
    this.ctx.moveTo(6, -bodyHeight - 32);
    this.ctx.lineTo(10, -bodyHeight - 45);
    this.ctx.stroke();
    
    // Round antenna tips
    this.ctx.fillStyle = '#000';
    this.ctx.beginPath();
    this.ctx.arc(-10, -bodyHeight - 45, 3, 0, Math.PI * 2);
    this.ctx.arc(10, -bodyHeight - 45, 3, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Simple legs like in cartoon
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 4;
    this.ctx.lineCap = 'round';
    
    for (let i = 0; i < 3; i++) {
      const legY = -5 + i * 15;
      
      // Left legs
      this.ctx.beginPath();
      this.ctx.moveTo(-bodyWidth + 2, legY);
      this.ctx.lineTo(-bodyWidth - 12, legY + 15);
      this.ctx.stroke();
      
      // Right legs
      this.ctx.beginPath();
      this.ctx.moveTo(bodyWidth - 2, legY);
      this.ctx.lineTo(bodyWidth + 12, legY + 15);
      this.ctx.stroke();
    }
    
    // Book for reading bee
    if (hasBook) {
      this.drawBook();
    }
    
    this.ctx.restore();
  }

  private drawCartoonWing(): void {
    // Simple cartoon wing like in the reference
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.ctx.strokeStyle = 'rgba(200, 200, 200, 0.6)';
    this.ctx.lineWidth = 1;
    
    // Simple oval wing
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, 12, 18, 0.2, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.stroke();
  }

  private drawBook(): void {
    this.ctx.save();
    this.ctx.translate(12, -2);
    this.ctx.rotate(0.3);
    
    // Book shadow
    this.ctx.fillStyle = 'rgba(0,0,0,0.2)';
    this.ctx.fillRect(1, 1, 16, 12);
    
    // Book
    this.ctx.fillStyle = '#8B4513';
    this.ctx.fillRect(0, 0, 16, 12);
    this.ctx.fillStyle = '#F5DEB3';
    this.ctx.fillRect(1, 1, 14, 10);
    
    // Book lines
    this.ctx.strokeStyle = '#DEB887';
    this.ctx.lineWidth = 0.5;
    for (let i = 0; i < 4; i++) {
      const lineY = 3 + i * 2;
      this.ctx.beginPath();
      this.ctx.moveTo(2, lineY);
      this.ctx.lineTo(14, lineY);
      this.ctx.stroke();
    }
    
    this.ctx.restore();
  }

  drawHive(x: number, y: number, scale: number): void {
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.scale(scale, scale);
    
    // Enhanced hive with 3D effect
    const gradient = this.ctx.createLinearGradient(-40, -30, 40, 30);
    gradient.addColorStop(0, '#D2691E');
    gradient.addColorStop(0.5, '#CD853F');
    gradient.addColorStop(1, '#8B4513');
    
    // Hive shadow
    this.ctx.save();
    this.ctx.globalAlpha = 0.3;
    this.ctx.fillStyle = '#000';
    this.ctx.beginPath();
    this.ctx.ellipse(2, 32, 42, 28, 0, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
    
    // Main hive body
    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, 40, 28, 0, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Hexagonal texture
    this.ctx.strokeStyle = '#8B4513';
    this.ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 5; j++) {
        const hx = (j - 2) * 12 + (i % 2) * 6;
        const hy = (i - 1) * 10;
        if (hx * hx / 1600 + hy * hy / 784 < 1) {
          this.drawHexagon(hx, hy, 5);
        }
      }
    }
    
    // Entrance hole
    this.ctx.fillStyle = '#2F1B14';
    this.ctx.beginPath();
    this.ctx.ellipse(0, 8, 8, 6, 0, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Hanging string
    this.ctx.strokeStyle = '#8B4513';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(0, -28);
    this.ctx.lineTo(0, -50);
    this.ctx.stroke();
    
    this.ctx.restore();
  }
}
