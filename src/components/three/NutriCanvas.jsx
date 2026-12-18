import { Component, Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import NutriModel from './NutriModel';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center rounded-3xl bg-white/40 text-amber-900/70 text-sm p-6 text-center">
          Nutri está descansando un momentito. Recarga la página si no puedes verla en 3D.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function NutriCanvas({
  mode,
  isHappy,
  isMusicPlaying,
  drawingProgress = 0,
  onPet,
}) {
  const handlePointerMove = (e) => {
    onPet(e.clientX, e.clientY);
  };

  const handlePointerDown = (e) => {
    onPet(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.cancelable) e.preventDefault();
    if (e.touches && e.touches[0]) {
      onPet(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      onPet(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // En móvil alejamos un poco la cámara para que Nutri se vea proporcionada en su mitad inferior
  const baseZ = mode === 'burrito' || mode === 'drawing' ? 5.95 : mode === 'pomni' ? 5.75 : 5.5;
  const cameraZ = isMobile ? baseZ + 1.05 : baseZ;

  return (
    <div
      className="relative w-full h-full select-none cursor-pointer"
      style={{ touchAction: 'none' }}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      <CanvasErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.36, cameraZ], fov: 39 }}
          gl={{ alpha: true, antialias: true }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.92} color="#fff7ed" />
          <hemisphereLight args={['#fef3c7', '#fecdd3', 0.78]} />
          <directionalLight
            position={[3.5, 5.5, 4.5]}
            intensity={1.25}
            color="#fffbeb"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-3.5, 2.5, -2.5]} intensity={0.45} color="#fda4af" />

          <Suspense fallback={null}>
            <NutriModel
              mode={mode}
              isHappy={isHappy}
              isMusicPlaying={isMusicPlaying}
              drawingProgress={drawingProgress}
            />
            <ContactShadows
              position={[0, -1.25, 0]}
              opacity={mode === 'floating' ? 0.14 : 0.28}
              scale={5.8}
              blur={2.4}
              far={3.0}
              color="#c2786d"
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
