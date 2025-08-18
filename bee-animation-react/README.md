# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Realistic Spelling Bee Animation - React + Vite

A modern, interactive spelling bee competition animation built with React, TypeScript, and Vite. Features realistic physics, particle systems, and three distinct animated scenes.

## 🎯 Features

### **Realistic Animations**
- **Particle Systems**: High-contrast pollen particles, atmospheric dust, and magical sparkles
- **Physics Simulation**: Dynamic wind effects, natural grass swaying, and bee movement patterns
- **Interactive Elements**: Click to add sparkle effects, responsive controls

### **Three Distinct Scenes**
1. **Intro Scene**: Welcome screen with reading bee and title display
2. **Break Scene**: Word showcase with animated text transitions
3. **Outro Scene**: Victory celebration with orbiting bee around hive

### **Modern Tech Stack**
- **React 19** with TypeScript for type safety
- **Vite 7** for lightning-fast development
- **Canvas API** for high-performance 2D rendering
- **CSS3** animations and responsive design

### **Performance Features**
- Real-time FPS monitoring
- Particle count tracking
- Optimized rendering pipeline
- Mobile-responsive design

## 🚀 Quick Start

### Prerequisites
- **Node.js 20+** (required for Vite 7)
- **npm** package manager

### Installation
```bash
# Clone or navigate to the project
cd bee-animation-react

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### **Note about Node.js Version**
This project uses Vite 7 which requires Node.js 20+. If you have Node.js 18, you can:
1. Upgrade Node.js to version 20+, or
2. Use the production build: `npm run build && npm run preview`

## 🎮 Usage

### **Scene Controls**
- **Intro Button**: Switch to introduction scene
- **Break Button**: Switch to word showcase scene  
- **Outro Button**: Switch to celebration scene

### **Playback Controls**
- **Play/Pause (⏸️/▶️)**: Toggle animation playback
- **Reset (🔄)**: Restart animation from beginning

### **Interactive Features**
- **Click Canvas**: Add sparkle effects at cursor position
- **Performance Monitor**: View real-time FPS and particle counts
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🏗️ Project Structure

```
src/
├── components/
│   ├── BeeAnimation.tsx      # Main animation component
│   └── BeeAnimation.css      # Component styles
├── hooks/
│   └── useCanvasAnimation.ts # Animation lifecycle hook
├── types/
│   └── animation.ts          # TypeScript type definitions
├── utils/
│   ├── CanvasRenderer.ts     # Drawing utilities
│   └── ParticleManager.ts    # Particle system management
├── App.tsx                   # Root application
├── App.css                   # Global app styles
├── index.css                 # Base styles
└── main.tsx                  # Application entry point
```

## 🎨 Animation Features

### **Particle Systems**
- **Pollen Particles**: 60 high-contrast colored particles with glow effects
- **Dust Particles**: 40 atmospheric particles for depth
- **Sparkles**: 25+ interactive magical effects

### **Physics Simulation**
- **Wind System**: Dynamic wind strength, direction, and turbulence
- **Grass Animation**: 45 individual grass blades with natural swaying
- **Bee Movement**: Realistic flight patterns with wing motion blur

### **Visual Effects**
- **Gradient Backgrounds**: Scene-specific color schemes
- **Lighting System**: Dynamic shadows and highlights
- **Texture Overlays**: Subtle noise for visual depth

## 🔧 Development

### **Adding New Scenes**
1. Update the `AnimationState` type in `types/animation.ts`
2. Add scene logic in `useCanvasAnimation.ts`
3. Implement rendering in `CanvasRenderer.ts`
4. Add UI controls in `BeeAnimation.tsx`

### **Customizing Particles**
Modify `ParticleManager.ts` to adjust:
- Particle counts and colors
- Movement patterns and physics
- Spawn rates and lifecycles

### **Performance Tuning**
- Adjust particle counts in `ParticleManager`
- Modify animation frame rates in `useCanvasAnimation`
- Enable/disable features based on device capabilities

## 📱 Browser Support

- **Chrome**: Full support with hardware acceleration
- **Firefox**: Full support
- **Safari**: Full support (iOS 12+)
- **Edge**: Full support

### **Performance Recommendations**
- Desktop: All features enabled
- Tablet: Reduced particle counts for smooth performance
- Mobile: Optimized rendering with fewer effects

## 🚀 Deployment

### **Build for Production**
```bash
npm run build
```

### **Deploy to GitHub Pages**
```bash
# Build the project
npm run build

# Deploy dist/ folder to GitHub Pages
# or use your preferred hosting service
```

### **Static Hosting**
The built files in `dist/` can be served by any static hosting service:
- Vercel, Netlify, GitHub Pages
- Apache, Nginx, or any web server
- CDN services

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add/update tests if needed
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Original bee-improvements.html for inspiration
- React team for excellent development experience
- Vite team for blazing fast build tools
- Canvas API for high-performance rendering

---

**Made with ❤️ using React + TypeScript + Vite**

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
