import { Component, Suspense, useState, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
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

/**
 * Ajusta dinámicamente la cámara en vivo cuando cambia el modo o el tamaño de pantalla
 * (en React Three Fiber, la prop `camera` de <Canvas> solo aplica al montar).
 */
function ResponsiveCameraRig({ mode, isMobile }) {
  const { camera } = useThree();

  useEffect(() => {
    const baseZ = mode === 'burrito' || mode === 'drawing' ? 5.95 : mode === 'pomni' ? 5.75 : 5.5;
    const targetZ = isMobile ? baseZ + 1.45 : baseZ;
    const targetY = isMobile ? 0.25 : 0.36;

    camera.position.set(0, targetY, targetZ);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, mode, isMobile]);

  return null;
}

export default function NutriCanvas({
  mode,
  isHappy,
  isMusicPlaying,
  drawingProgress = 0,
  onPet,
}) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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

  const baseZ = mode === 'burrito' || mode === 'drawing' ? 5.95 : mode === 'pomni' ? 5.75 : 5.5;
  const initialZ = isMobile ? baseZ + 1.45 : baseZ;
  const modelScale = isMobile ? 0.84 : 1;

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
          camera={{ position: [0, isMobile ? 0.25 : 0.36, initialZ], fov: 39 }}
          gl={{ alpha: true, antialias: true }}
          className="w-full h-full"
        >
          <ResponsiveCameraRig mode={mode} isMobile={isMobile} />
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
            <group scale={modelScale} position={isMobile ? [-0.12, 0.08, 0] : [0, 0, 0]}>
              <NutriModel
                mode={mode}
                isHappy={isHappy}
                isMusicPlaying={isMusicPlaying}
                drawingProgress={drawingProgress}
              />
            </group>
            <ContactShadows
              position={[0, isMobile ? -1.05 : -1.25, 0]}
              opacity={mode === 'floating' ? 0.14 : 0.28}
              scale={isMobile ? 4.8 : 5.8}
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
