import React, { useState } from 'react';
import { useCanvasAnimation } from '../hooks/useCanvasAnimation';
import './BeeAnimation.css';

export const BeeAnimation: React.FC = () => {
  const [scene, setScene] = useState<'intro' | 'break' | 'outro'>('intro');
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Text content state
  const [eventTitle, setEventTitle] = useState('SPELLING BEE');
  const [subtitle, setSubtitle] = useState('Championship Competition');
  const [brbText, setBrbText] = useState('Bee Right Back');
  const [outroText, setOutroText] = useState('Thanks for coming!');
  const [verseText, setVerseText] = useState('Matthew 5:8 — Blessed are the pure in heart, for they shall see God.');
  
  const { 
    canvasRef,
    animationState, 
    performanceStats,
    handleCanvasClick,
    toggleAnimation,
    resetAnimation
  } = useCanvasAnimation({ 
    canvasSize: { width: 960, height: 540 }, 
    mode: scene 
  });

  const handleModeChange = (mode: 'intro' | 'break' | 'outro') => {
    setScene(mode);
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    toggleAnimation();
  };

  const handleReset = () => {
    resetAnimation();
  };

  const onCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    handleCanvasClick(event);
  };

  // Get current text based on scene
  const getCurrentTitle = () => {
    switch (scene) {
      case 'intro': return eventTitle;
      case 'break': return brbText;
      case 'outro': return outroText;
      default: return eventTitle;
    }
  };

  const getCurrentSubtitle = () => {
    switch (scene) {
      case 'intro': return subtitle;
      case 'break': return "We'll resume shortly";
      case 'outro': return "Thank you for participating!";
      default: return subtitle;
    }
  };

  return (
    <div className="bee-animation-container">
      {/* Text Input Controls */}
      <div className="controls-section">
        <div className="text-controls">
          <div className="control-group">
            <label>Event Title:
              <input 
                type="text" 
                value={eventTitle} 
                onChange={(e) => setEventTitle(e.target.value)}
                placeholder="SPELLING BEE"
              />
            </label>
            <label>Subtitle:
              <input 
                type="text" 
                value={subtitle} 
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Championship Competition"
              />
            </label>
          </div>
          <div className="control-group">
            <label>Break Text:
              <input 
                type="text" 
                value={brbText} 
                onChange={(e) => setBrbText(e.target.value)}
                placeholder="Bee Right Back"
              />
            </label>
            <label>Outro Text:
              <input 
                type="text" 
                value={outroText} 
                onChange={(e) => setOutroText(e.target.value)}
                placeholder="Thanks for coming!"
              />
            </label>
          </div>
          <div className="control-group full-width">
            <label>Bible Verse:
              <input 
                type="text" 
                value={verseText} 
                onChange={(e) => setVerseText(e.target.value)}
                placeholder="Matthew 5:8 — Blessed are the pure in heart, for they shall see God."
                className="verse-input"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Scene Controls */}
      <div className="controls-section">
        <div className="scene-controls">
          <button 
            className={scene === 'intro' ? 'active' : ''}
            onClick={() => handleModeChange('intro')}
          >
            Intro
          </button>
          <button 
            className={scene === 'break' ? 'active' : ''}
            onClick={() => handleModeChange('break')}
          >
            Break
          </button>
          <button 
            className={scene === 'outro' ? 'active' : ''}
            onClick={() => handleModeChange('outro')}
          >
            Outro
          </button>
        </div>

        {/* Playback Controls */}
        <div className="playback-controls">
          <button onClick={handlePlayToggle} title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button onClick={handleReset} title="Reset">
            🔄
          </button>
        </div>
      </div>

      {/* Main Canvas with Text Overlays */}
      {/* Canvas Stage */}
      <div className="stage">
        <div className="canvas-wrapper">
          {/* Video Background for Intro */}
          {scene === 'intro' && (
            <video
              className="intro-video"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/bee-animation-intro.mp4" type="video/mp4" />
            </video>
          )}
          
          <canvas
            ref={canvasRef}
            className="bee-animation-canvas"
            width={960}
            height={540}
            onClick={onCanvasClick}
            style={{
              background: scene === 'intro' ? 'transparent' : undefined
            }}
          />
          
          {/* Text Overlays */}
          <div className="text-overlays">
            <h1 className="main-title">{getCurrentTitle()}</h1>
            <p className="subtitle">{getCurrentSubtitle()}</p>
            {scene === 'outro' && (
              <p className="verse-text">{verseText}</p>
            )}
          </div>

          {/* Performance Monitor */}
          <div className="performance-monitor">
            <div className="perf-stats">
              <span>FPS: <strong>{performanceStats.fps}</strong></span>
              <span>Particles: <strong>{performanceStats.particleCount}</strong></span>
              <span>Time: <strong>{animationState.currentTime.toFixed(1)}s</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="instructions">
        <p>💫 Click on the canvas to add sparkle effects</p>
        <p>🎮 Use controls to switch between scenes and manage playback</p>
        <p>⚡ Performance metrics shown in top-right corner</p>
      </div>
    </div>
  );
};

export default BeeAnimation;
