import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COLORS = {
  fur: '#ab7b66',
  furDark: '#8b5e4b',
  cream: '#fdf1e5',
  creamShadow: '#f0dcd0',
  dark: '#462c21',
  eye: '#1a110d',
  blush: '#faa88f',
  tongue: '#f48fb1',
  pomniRed: '#e11d48',
  pomniBlue: '#2563eb',
  pomniYellow: '#fde047',
  pomniWhite: '#fffbeb',
  pomniHair: '#4a192c',
};

/**
 * Flor Narciso 3D (6 pétalos luminosos + trompetita central + tallo verde)
 */
function Narcissus3D({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, variant = 'gold' }) {
  const isPurple = variant === 'purple';
  const petalColor = isPurple ? '#c084fc' : '#fef9c3';
  const cupColor = isPurple ? '#581c87' : '#f59e0b';
  const centerColor = isPurple ? '#e9d5ff' : '#ea580c';

  const petalAngles = [0, 1, 2, 3, 4, 5].map((i) => (i * Math.PI) / 3);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, -0.35, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.036, 0.7, 10]} />
        <meshStandardMaterial color="#4ade80" roughness={0.7} />
      </mesh>
      <mesh position={[0.07, -0.42, 0]} rotation={[0, 0, -0.5]} scale={[0.45, 1.3, 0.2]}>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#22c55e" roughness={0.7} />
      </mesh>
      <group position={[0, 0.02, 0]} rotation={[0.35, 0, 0]}>
        {petalAngles.map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 0.14, Math.sin(ang) * 0.14, 0]}
            rotation={[0, 0, ang]}
            scale={[1.25, 0.65, 0.25]}
            castShadow
          >
            <sphereGeometry args={[0.11, 12, 12]} />
            <meshStandardMaterial color={petalColor} roughness={0.55} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.055, 0.11, 14]} />
          <meshStandardMaterial color={cupColor} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshStandardMaterial color={centerColor} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Guitarra Acústica 3D kawaii
 */
function AcousticGuitar3D() {
  return (
    <group position={[0.06, -0.22, 0.62]} rotation={[0.08, -0.15, 0.38]} scale={0.92}>
      <mesh position={[0, -0.2, 0]} scale={[1.1, 1, 0.45]} castShadow>
        <cylinderGeometry args={[0.36, 0.36, 0.26, 24]} />
        <meshStandardMaterial color="#d97706" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.18, 0]} scale={[1.0, 1, 0.45]} castShadow>
        <cylinderGeometry args={[0.27, 0.27, 0.26, 24]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.04, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.04, 20]} />
        <meshStandardMaterial color="#3b1d0a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.04, 0.135]}>
        <torusGeometry args={[0.13, 0.015, 10, 24]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.24, 0.13]}>
        <boxGeometry args={[0.22, 0.05, 0.03]} />
        <meshStandardMaterial color="#451a03" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.68, 0.02]} castShadow>
        <boxGeometry args={[0.12, 0.78, 0.06]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.12, 0.02]} castShadow>
        <boxGeometry args={[0.18, 0.2, 0.06]} />
        <meshStandardMaterial color="#451a03" roughness={0.5} />
      </mesh>
      {[-0.035, -0.012, 0.012, 0.035].map((x, idx) => (
        <mesh key={idx} position={[x, 0.4, 0.08]}>
          <cylinderGeometry args={[0.005, 0.005, 1.32, 6]} />
          <meshStandardMaterial color="#fef9c3" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Barra de Chocolate 3D con cuadritos y envoltura
 */
function ChocolateBar3D({ biteOffset = 0 }) {
  return (
    <group
      position={[0.02, -0.08 + biteOffset * 0.22, 0.68]}
      rotation={[-0.28 + biteOffset * 0.35, 0.05, 0.12]}
    >
      <mesh position={[0, -0.14, 0]} castShadow>
        <boxGeometry args={[0.42, 0.3, 0.11]} />
        <meshStandardMaterial color="#fb7185" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.43, 0.06, 0.115]} />
        <meshStandardMaterial color="#fde047" metalness={0.45} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.38, 0.34, 0.09]} />
        <meshStandardMaterial color="#4a2511" roughness={0.35} />
      </mesh>
      {[-0.1, 0.1].map((cx) =>
        [0.09, 0.25].map((cy) => (
          <mesh key={`${cx}-${cy}`} position={[cx, cy, 0.05]}>
            <boxGeometry args={[0.14, 0.12, 0.03]} />
            <meshStandardMaterial color="#5c2f16" roughness={0.3} />
          </mesh>
        ))
      )}
    </group>
  );
}

/**
 * Caballete de madera 3D con lienzo que revela progresivamente el dibujo a lápiz
 */
function ArtistEasel3D({ drawingProgress = 0 }) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    const loader = new THREE.TextureLoader();
    let mounted = true;

    loader.load(
      `${cleanBase}assets/dibujo-regalo.jpg`,
      (loaded) => {
        if (!mounted) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        setTexture(loaded);
      },
      undefined,
      () => {
        // Fallback silencioso si todavía no cargó
      }
    );

    return () => {
      mounted = false;
    };
  }, []);

  // Misterio durante los mensajes 1-4 (drawingProgress 0 -> 0.8): solo trazos suaves de la parte inferior (ropa/manos)
  // manteniendo la cara 100% oculta. Durante el 5to mensaje (0.8 -> 1.0), mientras se llena la barra,
  // Nutri va terminando de dibujar el resto hasta revelar la cara al 100%.
  const isComplete = drawingProgress >= 1;
  let visibleBottomFraction;
  let revealOpacity;

  if (isComplete) {
    visibleBottomFraction = 1;
    revealOpacity = 1;
  } else if (drawingProgress <= 0.8) {
    const firstFourPhase = drawingProgress / 0.8;
    visibleBottomFraction = firstFourPhase * 0.4;
    revealOpacity = 0.18 + firstFourPhase * 0.5;
  } else {
    const fifthPhase = (drawingProgress - 0.8) / 0.2;
    visibleBottomFraction = 0.4 + fifthPhase * 0.6;
    revealOpacity = 0.68 + fifthPhase * 0.32;
  }

  const hiddenTopFraction = Math.max(0, 1 - visibleBottomFraction);
  const maskHeight = 1.24 * hiddenTopFraction;
  const maskCenterY = 0.62 - maskHeight / 2;

  return (
    <group position={[0.92, -0.05, 0.05]} rotation={[0, -0.32, 0]}>
      {/* Patas de madera del caballete */}
      <mesh position={[-0.38, -0.35, 0.06]} rotation={[0.08, 0, -0.14]} castShadow>
        <boxGeometry args={[0.07, 1.85, 0.07]} />
        <meshStandardMaterial color="#b45309" roughness={0.75} />
      </mesh>
      <mesh position={[0.38, -0.35, 0.06]} rotation={[0.08, 0, 0.14]} castShadow>
        <boxGeometry args={[0.07, 1.85, 0.07]} />
        <meshStandardMaterial color="#b45309" roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.38, -0.45]} rotation={[-0.36, 0, 0]} castShadow>
        <boxGeometry args={[0.07, 1.85, 0.07]} />
        <meshStandardMaterial color="#92400e" roughness={0.78} />
      </mesh>
      {/* Repisa horizontal donde apoya el lienzo */}
      <mesh position={[0, -0.32, 0.12]} rotation={[-0.1, 0, 0]} castShadow>
        <boxGeometry args={[1.18, 0.08, 0.16]} />
        <meshStandardMaterial color="#92400e" roughness={0.7} />
      </mesh>

      {/* Marco y papel de dibujo inclinado */}
      <group position={[0, 0.34, 0.08]} rotation={[-0.1, 0, 0]}>
        {/* Respaldo de madera */}
        <mesh position={[0, 0, -0.03]} castShadow>
          <boxGeometry args={[1.12, 1.38, 0.05]} />
          <meshStandardMaterial color="#d97706" roughness={0.72} />
        </mesh>
        {/* Papel crema de boceto */}
        <mesh position={[0, 0, 0.005]}>
          <planeGeometry args={[1.02, 1.28]} />
          <meshStandardMaterial color="#fdf8ef" roughness={0.9} />
        </mesh>
        {/* Dibujo hecho a mano revelándose en misterio de abajo hacia arriba */}
        {texture && (
          <mesh position={[0, 0, 0.012]}>
            <planeGeometry args={[0.98, 1.24]} />
            <meshBasicMaterial map={texture} transparent opacity={revealOpacity} />
          </mesh>
        )}
        {/* Papel crema que cubre la cara y parte superior hasta terminar la ronda */}
        {!isComplete && maskHeight > 0.01 && (
          <>
            <mesh position={[0, maskCenterY, 0.016]}>
              <planeGeometry args={[1.0, maskHeight]} />
              <meshBasicMaterial color="#fdf8ef" />
            </mesh>
            {/* Velo suave en el borde de trazo para transición orgánica tipo lápiz */}
            {visibleBottomFraction > 0.02 && (
              <mesh position={[0, maskCenterY - maskHeight / 2 - 0.05, 0.015]}>
                <planeGeometry args={[1.0, 0.12]} />
                <meshBasicMaterial color="#fdf8ef" transparent opacity={0.55} />
              </mesh>
            )}
          </>
        )}
        {/* Pinza superior del cuaderno */}
        <mesh position={[0, 0.65, 0.02]}>
          <boxGeometry args={[0.24, 0.08, 0.06]} />
          <meshStandardMaterial color="#78350f" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Lápiz de madera sostenido por Nutri en modo Dibujando
 */
function ArtistPencil3D() {
  return (
    <group position={[0.14, -0.24, 0.24]} rotation={[0.45, 0.1, -0.75]}>
      {/* Cuerpo amarillo del lápiz */}
      <mesh castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.56, 8]} />
        <meshStandardMaterial color="#facc15" roughness={0.45} />
      </mesh>
      {/* Punta de madera */}
      <mesh position={[0, 0.34, 0]}>
        <coneGeometry args={[0.032, 0.12, 8]} />
        <meshStandardMaterial color="#fde68a" roughness={0.7} />
      </mesh>
      {/* Grafito */}
      <mesh position={[0, 0.41, 0]}>
        <coneGeometry args={[0.012, 0.045, 8]} />
        <meshStandardMaterial color="#374151" roughness={0.4} />
      </mesh>
      {/* Virola metálica */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.034, 0.034, 0.05, 10]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Borrador rosita */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.06, 10]} />
        <meshStandardMaterial color="#fda4af" roughness={0.6} />
      </mesh>
    </group>
  );
}

/**
 * Boina artística coqueta para Nutri dibujando
 */
function ArtistBeret3D() {
  return (
    <group position={[-0.08, 0.52, -0.02]} rotation={[0.08, 0, 0.24]}>
      <mesh scale={[1.15, 0.36, 1.1]} castShadow>
        <sphereGeometry args={[0.46, 22, 16]} />
        <meshStandardMaterial color="#fb7185" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.16, 0]} rotation={[0, 0, -0.15]}>
        <cylinderGeometry args={[0.025, 0.035, 0.12, 8]} />
        <meshStandardMaterial color="#e11d48" roughness={0.7} />
      </mesh>
    </group>
  );
}

/**
 * Gorro de bufón y flequillito oscuro de Pomni sobre la cara tierna de Nutri
 */
function PomniHeadGear3D() {
  return (
    <group>
      {/* Flequillito oscuro asomando bajo el gorro */}
      <mesh position={[-0.06, 0.34, 0.54]} rotation={[0.25, 0, 0.08]}>
        <boxGeometry args={[0.2, 0.12, 0.055]} />
        <meshStandardMaterial color={COLORS.pomniHair} roughness={0.6} />
      </mesh>
      <mesh position={[0.13, 0.35, 0.52]} rotation={[0.25, 0, -0.1]}>
        <boxGeometry args={[0.11, 0.1, 0.055]} />
        <meshStandardMaterial color={COLORS.pomniHair} roughness={0.6} />
      </mesh>

      {/* Gorro de bufón bicolor rojo/azul con puntas caídas y pompones amarillos */}
      <group position={[0, 0.42, -0.02]}>
        {/* Casquete izquierdo (rojo) y derecho (azul) */}
        <mesh position={[-0.16, 0.04, 0]} rotation={[0, 0, 0.28]} castShadow>
          <sphereGeometry args={[0.46, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color={COLORS.pomniRed} roughness={0.48} />
        </mesh>
        <mesh position={[0.16, 0.04, 0]} rotation={[0, 0, -0.28]} castShadow>
          <sphereGeometry args={[0.46, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.48} />
        </mesh>

        {/* Banda frontal amarilla enmarcando la carita */}
        <mesh position={[0, -0.02, 0.14]} rotation={[Math.PI / 2 - 0.35, 0, 0]}>
          <torusGeometry args={[0.56, 0.068, 12, 28]} />
          <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.4} />
        </mesh>

        {/* Punta izquierda caída (rojo superior + azul inferior + pompón amarillo) */}
        <group position={[-0.58, 0.16, -0.02]} rotation={[0, 0, 1.25]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <coneGeometry args={[0.24, 0.62, 16]} />
            <meshStandardMaterial color={COLORS.pomniRed} roughness={0.48} />
          </mesh>
          <mesh position={[0.04, 0.48, 0]} rotation={[0, 0, 0.32]} castShadow>
            <coneGeometry args={[0.15, 0.45, 16]} />
            <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.48} />
          </mesh>
          <mesh position={[0.12, 0.72, 0]} castShadow>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.4} />
          </mesh>
        </group>

        {/* Punta derecha caída (azul superior + rojo inferior + pompón amarillo) */}
        <group position={[0.58, 0.16, -0.02]} rotation={[0, 0, -1.25]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <coneGeometry args={[0.24, 0.62, 16]} />
            <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.48} />
          </mesh>
          <mesh position={[-0.04, 0.48, 0]} rotation={[0, 0, -0.32]} castShadow>
            <coneGeometry args={[0.15, 0.45, 16]} />
            <meshStandardMaterial color={COLORS.pomniRed} roughness={0.48} />
          </mesh>
          <mesh position={[-0.12, 0.72, 0]} castShadow>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/**
 * Traje completo de Pomni sobre el cuerpo de Nutri (fiel a la imagen)
 */
function PomniFullOutfitBody3D() {
  return (
    <group>
      {/* Mitad izquierda del traje: AZUL */}
      <mesh position={[0, -0.22, 0]} scale={[1.03, 1.17, 0.91]} castShadow>
        <sphereGeometry args={[0.72, 32, 32, Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.55} />
      </mesh>
      {/* Mitad derecha del traje: ROJO */}
      <mesh position={[0, -0.22, 0]} scale={[1.03, 1.17, 0.91]} castShadow>
        <sphereGeometry args={[0.72, 32, 32, -Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color={COLORS.pomniRed} roughness={0.55} />
      </mesh>

      {/* Cuello de picos amarillos */}
      <mesh position={[-0.17, 0.36, 0.42]} rotation={[0.35, -0.15, -0.35]} castShadow>
        <coneGeometry args={[0.14, 0.22, 3]} />
        <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.45} />
      </mesh>
      <mesh position={[0.17, 0.36, 0.42]} rotation={[0.35, 0.15, 0.35]} castShadow>
        <coneGeometry args={[0.14, 0.22, 3]} />
        <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.45} />
      </mesh>

      {/* Dos grandes pompones/botones amarillos al centro */}
      <mesh position={[0, 0.06, 0.67]} castShadow>
        <sphereGeometry args={[0.135, 16, 16]} />
        <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.24, 0.69]} castShadow>
        <sphereGeometry args={[0.135, 16, 16]} />
        <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.4} />
      </mesh>

      {/* Short/cadera abullonada con rayas rojas y azules + ribete amarillo en V */}
      <group position={[0, -0.7, 0.05]}>
        <mesh position={[-0.3, 0, 0]} scale={[1.0, 0.82, 0.95]} castShadow>
          <sphereGeometry args={[0.35, 18, 18]} />
          <meshStandardMaterial color={COLORS.pomniRed} roughness={0.52} />
        </mesh>
        <mesh position={[-0.36, 0, 0.14]} scale={[0.5, 0.84, 0.85]}>
          <sphereGeometry args={[0.31, 14, 14]} />
          <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.52} />
        </mesh>
        <mesh position={[0.3, 0, 0]} scale={[1.0, 0.82, 0.95]} castShadow>
          <sphereGeometry args={[0.35, 18, 18]} />
          <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.52} />
        </mesh>
        <mesh position={[0.36, 0, 0.14]} scale={[0.5, 0.84, 0.85]}>
          <sphereGeometry args={[0.31, 14, 14]} />
          <meshStandardMaterial color={COLORS.pomniRed} roughness={0.52} />
        </mesh>
        {/* Ribetes amarillos diagonales tipo cintura en V */}
        <mesh position={[-0.25, 0.16, 0.34]} rotation={[0.2, 0, -0.65]}>
          <capsuleGeometry args={[0.04, 0.42, 6, 10]} />
          <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
        </mesh>
        <mesh position={[0.25, 0.16, 0.34]} rotation={[0.2, 0, 0.65]}>
          <capsuleGeometry args={[0.04, 0.42, 6, 10]} />
          <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
        </mesh>
        {/* Puños amarillos de las piernas del short */}
        <mesh position={[-0.3, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.21, 0.045, 10, 20]} />
          <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
        </mesh>
        <mesh position={[0.3, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.21, 0.045, 10, 20]} />
          <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Cama 3D acogedora con cabecera de madera, colchón, almohada y cobija pastel (SIN corazones)
 */
function CozyBedScene3D() {
  return (
    <group position={[0, -0.58, -0.35]}>
      {/* Cabecera de madera cálida detrás de Nutri */}
      <mesh position={[0, 1.05, -0.78]} castShadow receiveShadow>
        <boxGeometry args={[2.7, 1.65, 0.16]} />
        <meshStandardMaterial color="#b45309" roughness={0.78} />
      </mesh>
      {/* Marco decorativo superior redondeado de la cabecera */}
      <mesh position={[0, 1.88, -0.78]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.1, 2.55, 8, 16]} />
        <meshStandardMaterial color="#92400e" roughness={0.75} />
      </mesh>
      {/* Postes laterales de madera */}
      <mesh position={[-1.34, 1.05, -0.78]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.9, 14]} />
        <meshStandardMaterial color="#92400e" roughness={0.72} />
      </mesh>
      <mesh position={[1.34, 1.05, -0.78]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.9, 14]} />
        <meshStandardMaterial color="#92400e" roughness={0.72} />
      </mesh>

      {/* Base de madera de la cama */}
      <mesh position={[0, -0.24, 0.22]} castShadow receiveShadow>
        <boxGeometry args={[2.68, 0.36, 2.25]} />
        <meshStandardMaterial color="#92400e" roughness={0.76} />
      </mesh>

      {/* Colchón suave crema */}
      <mesh position={[0, 0.1, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[2.52, 0.42, 2.1]} />
        <meshStandardMaterial color="#fffbeb" roughness={0.88} />
      </mesh>

      {/* Almohada mullida detrás de la cabecita de Nutri */}
      <mesh position={[0, 0.72, -0.45]} rotation={[0.35, 0, 0]} scale={[1.45, 0.75, 0.55]} castShadow>
        <sphereGeometry args={[0.68, 24, 20]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.92} />
      </mesh>

      {/* Cobija pastel acolchada cubriendo la cama y a Nutri */}
      <mesh position={[0, 0.34, 0.45]} castShadow receiveShadow>
        <boxGeometry args={[2.56, 0.42, 1.55]} />
        <meshStandardMaterial color="#e9d5ff" roughness={0.92} />
      </mesh>
      {/* Doblez superior mullido de la cobija */}
      <mesh position={[0, 0.54, -0.26]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.16, 2.34, 10, 20]} />
        <meshStandardMaterial color="#faf5ff" roughness={0.9} />
      </mesh>
      {/* Franja suave lavanda en la cobija */}
      <mesh position={[0, 0.56, 0.36]}>
        <boxGeometry args={[2.57, 0.04, 0.24]} />
        <meshStandardMaterial color="#d8b4fe" roughness={0.9} />
      </mesh>
    </group>
  );
}

/**
 * Taza tibia sencilla (SIN corazones) para modo Camita/Cobijita
 */
function CozyPlainMug3D() {
  return (
    <group position={[0, 0.02, 0.76]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.18, 0.15, 0.26, 20]} />
        <meshStandardMaterial color="#fffbeb" roughness={0.35} />
      </mesh>
      <mesh position={[0.18, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.075, 0.024, 10, 16, Math.PI]} />
        <meshStandardMaterial color="#fffbeb" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.115, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.155, 20]} />
        <meshStandardMaterial color="#78350f" roughness={0.25} />
      </mesh>
      {/* Pequeña franja dorada decorativa neutral */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.172, 0.168, 0.045, 20]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Superficie de aguita tibia para modo Flotando
 */
function WarmWaterAndPebble3D({ waterRef }) {
  return (
    <group position={[0, -0.82, 0]}>
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.1, 36]} />
        <meshPhysicalMaterial
          color="#7dd3fc"
          transparent
          opacity={0.62}
          roughness={0.18}
          metalness={0.05}
          clearcoat={0.7}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.96, 1.06, 32]} />
        <meshBasicMaterial color="#e0f2fe" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.46, 1.54, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export default function NutriModel({
  mode = 'guitar',
  isHappy = false,
  isMusicPlaying = false,
  drawingProgress = 0,
}) {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftFootRef = useRef(null);
  const rightFootRef = useRef(null);
  const tailRef = useRef(null);
  const waterRef = useRef(null);
  const chocoRef = useRef(null);
  const fallProgressRef = useRef(0);

  const isActive = isHappy || ((mode === 'guitar' || mode === 'pomni') && isMusicPlaying);
  const showHappyEyes = isHappy || (mode === 'floating' && isHappy);
  const showTongue = (mode === 'chocolate' && isHappy) || (mode === 'narcissus' && isHappy);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (!rootRef.current) return;

    let targetPosX = 0;
    let targetPosY = Math.sin(t * 2.2) * 0.04;
    let targetPosZ = 0;
    let targetRotX = 0;
    let targetRotY = Math.sin(t * 1.1) * 0.06;
    let targetRotZ = 0;
    let targetScaleX = 1;
    let targetScaleY = 1 + Math.sin(t * 2.2) * 0.015;
    let targetScaleZ = 1;

    let headRotX = Math.sin(t * 2.0) * 0.03;
    let headRotZ = Math.sin(t * 1.4) * 0.04;
    let headPosY = 0.72;

    let leftArmRotZ = 0.45;
    let leftArmRotX = -0.35;
    let rightArmRotZ = -0.45;
    let rightArmRotX = -0.35;

    let leftFootRotX = 0;
    let rightFootRotX = 0;

    if (mode === 'guitar') {
      leftArmRotZ = 0.28;
      leftArmRotX = -0.85;
      rightArmRotZ = -0.32;
      rightArmRotX = -0.75;

      if (isActive) {
        const strum = Math.sin(t * 14);
        rightArmRotZ = -0.42 + strum * 0.32;
        rightArmRotX = -0.85 + Math.cos(t * 14) * 0.16;
        targetRotZ = Math.sin(t * 3.5) * 0.07;
        headRotZ = Math.sin(t * 3.5) * 0.1;
        headRotX = Math.sin(t * 7) * 0.05;
      }
    } else if (mode === 'narcissus') {
      const goalFall = isHappy ? 1 : 0;
      fallProgressRef.current = THREE.MathUtils.lerp(fallProgressRef.current, goalFall, dt * 6);
      const f = fallProgressRef.current;

      targetRotX = -f * 0.92;
      targetPosY = -f * 0.34 + Math.sin(t * 2.4) * 0.03 * (1 - f);
      targetRotZ = f * Math.sin(t * 9) * 0.08;
      leftArmRotZ = 0.4 + f * (0.9 + Math.sin(t * 12) * 0.25);
      rightArmRotZ = -0.4 - f * (0.9 + Math.cos(t * 12) * 0.25);
      leftFootRotX = f * (-0.5 + Math.sin(t * 14) * 0.3);
      rightFootRotX = f * (-0.5 - Math.sin(t * 14) * 0.3);
    } else if (mode === 'chocolate') {
      leftArmRotZ = 0.22;
      leftArmRotX = -0.95;
      rightArmRotZ = -0.22;
      rightArmRotX = -0.95;

      if (isHappy) {
        const hop = Math.abs(Math.sin(t * 9.5));
        targetPosY = hop * 0.42;
        targetScaleY = 1 + hop * 0.08 - 0.04;
        targetScaleX = 1 - hop * 0.05 + 0.03;
        headRotX = 0.12 + Math.sin(t * 18) * 0.12;
        leftArmRotX = -1.25;
        rightArmRotX = -1.25;
        leftFootRotX = hop * 0.35;
        rightFootRotX = hop * 0.35;
      }
    } else if (mode === 'drawing') {
      // Posicionada a la izquierda frente al caballete
      targetPosX = -0.68;
      targetRotY = 0.38;
      leftArmRotZ = 0.35;
      leftArmRotX = -0.25;
      rightArmRotZ = -0.55;
      rightArmRotX = -1.05;

      if (isHappy) {
        // Moviendo el lápiz dibujando trazos rápidos sobre el caballete
        rightArmRotX = -1.15 + Math.sin(t * 16) * 0.26;
        rightArmRotZ = -0.65 + Math.cos(t * 12) * 0.22;
        headRotZ = -0.1 + Math.sin(t * 6) * 0.08;
        targetPosY = Math.abs(Math.sin(t * 6)) * 0.08;
      } else if (drawingProgress >= 1) {
        // Orgullosa mostrando su obra terminada
        targetRotY = 0.18 + Math.sin(t * 1.5) * 0.08;
        rightArmRotZ = -0.9;
        rightArmRotX = -0.7;
      }
    } else if (mode === 'pomni') {
      // Ligeramente elevada para lucir piernitas y zapatos de Pomni,
      // con brazos abiertos hacia afuera (negativo en izq, positivo en der) para que siempre se vean claros
      targetPosY = 0.14 + Math.sin(t * 2.2) * 0.03;
      leftArmRotX = -0.15;
      rightArmRotX = -0.15;

      if (isActive) {
        const beat = t * 9.5;
        targetPosY = 0.14 + Math.abs(Math.sin(beat)) * 0.25;
        targetRotZ = Math.sin(beat * 0.5) * 0.18;
        targetRotY = Math.sin(beat * 0.5) * 0.28;
        // Brazos bailando hacia afuera y arriba al ritmo
        leftArmRotZ = -1.15 - Math.sin(beat) * 0.65;
        rightArmRotZ = 1.15 - Math.sin(beat) * 0.65;
        leftArmRotX = -0.3 + Math.cos(beat) * 0.3;
        rightArmRotX = -0.3 - Math.cos(beat) * 0.3;
        leftFootRotX = Math.sin(beat) * 0.45;
        rightFootRotX = -Math.sin(beat) * 0.45;
        headRotZ = -Math.sin(beat * 0.5) * 0.14;
      } else {
        targetRotZ = Math.sin(t * 2) * 0.04;
        // Saludo sutil con la mano izquierda visual (derecha de Pomni) como en la foto
        leftArmRotZ = -1.25 + Math.sin(t * 2.5) * 0.12;
        rightArmRotZ = 0.45;
      }
    } else if (mode === 'floating') {
      targetRotX = -1.02 + Math.sin(t * 1.6) * 0.05;
      targetRotZ = Math.sin(t * 1.3) * 0.08;
      targetPosY = -0.18 + Math.sin(t * 2.0) * 0.08;
      leftArmRotZ = 0.18;
      leftArmRotX = -1.05;
      rightArmRotZ = -0.18;
      rightArmRotX = -1.05;
      if (isHappy) {
        targetPosY += 0.06;
        headRotX = 0.08;
      }
    } else if (mode === 'burrito') {
      // Acostada y recostada cómodamente sobre la cama y su almohada bajo la cobija
      targetPosY = -0.12;
      targetPosZ = -0.26;
      targetRotX = -0.34;
      leftArmRotZ = 0.14;
      leftArmRotX = -0.9;
      rightArmRotZ = -0.14;
      rightArmRotX = -0.9;
      if (isHappy) {
        headPosY = 0.64;
        targetScaleY = 0.96;
        targetRotZ = Math.sin(t * 3.0) * 0.05;
      }
    }

    rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetPosX, dt * 8);
    rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetPosY, dt * 8);
    rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetPosZ, dt * 8);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 8);
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 8);
    rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetRotZ, dt * 9);
    rootRef.current.scale.x = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScaleX, dt * 8);
    rootRef.current.scale.y = THREE.MathUtils.lerp(rootRef.current.scale.y, targetScaleY, dt * 8);
    rootRef.current.scale.z = THREE.MathUtils.lerp(rootRef.current.scale.z, targetScaleZ, dt * 8);

    if (headRef.current) {
      headRef.current.position.y = THREE.MathUtils.lerp(headRef.current.position.y, headPosY, dt * 8);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, headRotX, dt * 8);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, headRotZ, dt * 8);
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, leftArmRotZ, dt * 10);
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, leftArmRotX, dt * 10);
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, rightArmRotZ, dt * 10);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, rightArmRotX, dt * 10);
    }
    if (leftFootRef.current) {
      leftFootRef.current.rotation.x = THREE.MathUtils.lerp(leftFootRef.current.rotation.x, leftFootRotX, dt * 10);
    }
    if (rightFootRef.current) {
      rightFootRef.current.rotation.x = THREE.MathUtils.lerp(rightFootRef.current.rotation.x, rightFootRotX, dt * 10);
    }
    if (tailRef.current) {
      tailRef.current.rotation.y = Math.sin(t * (isActive ? 9 : 3)) * 0.28;
    }
    if (waterRef.current) {
      waterRef.current.position.y = Math.sin(t * 2.2) * 0.03;
    }
    if (chocoRef.current && mode === 'chocolate') {
      const targetY = isHappy ? 0.08 : 0;
      chocoRef.current.position.y = THREE.MathUtils.lerp(chocoRef.current.position.y, targetY, dt * 10);
    }
  });

  const isPomni = mode === 'pomni';

  return (
    <group position={[0, -0.05, 0]}>
      {/* Escenario de fondo según modo */}
      {mode === 'floating' && <WarmWaterAndPebble3D waterRef={waterRef} />}
      {mode === 'burrito' && <CozyBedScene3D />}
      {mode === 'drawing' && <ArtistEasel3D drawingProgress={drawingProgress} />}

      {mode === 'narcissus' && (
        <group position={[0, -0.78, 0]}>
          <Narcissus3D position={[-1.18, 0.25, 0.15]} rotation={[0.1, 0.4, 0.18]} scale={0.95} variant="gold" />
          <Narcissus3D position={[-0.82, 0.18, -0.45]} rotation={[0.05, 0.2, 0.12]} scale={0.85} variant="purple" />
          <Narcissus3D position={[1.15, 0.26, 0.2]} rotation={[0.1, -0.4, -0.15]} scale={0.95} variant="gold" />
          <Narcissus3D position={[0.84, 0.2, -0.45]} rotation={[0.05, -0.3, -0.1]} scale={0.88} variant="purple" />
          <Narcissus3D position={[0.05, 0.12, -0.78]} rotation={[-0.1, 0, 0.05]} scale={0.9} variant="gold" />
        </group>
      )}

      {/* --- NUTRIA 3D ARTICULADA --- */}
      <group ref={rootRef}>
        {/* Cuerpo: disfraz completo de Pomni o cuerpo kawaii de nutria */}
        {isPomni ? (
          <PomniFullOutfitBody3D />
        ) : (
          <>
            <mesh position={[0, -0.22, 0]} scale={[1.0, 1.15, 0.88]} castShadow receiveShadow>
              <sphereGeometry args={[0.72, 32, 32]} />
              <meshStandardMaterial color={COLORS.fur} roughness={0.8} />
            </mesh>
            {mode !== 'burrito' && (
              <mesh position={[0, -0.24, 0.26]} scale={[0.82, 0.96, 0.68]} castShadow>
                <sphereGeometry args={[0.62, 28, 28]} />
                <meshStandardMaterial color={COLORS.cream} roughness={0.85} />
              </mesh>
            )}
          </>
        )}

        {/* Taza tibia sencilla (sin corazones) en modo Camita/Cobijita */}
        {mode === 'burrito' && <CozyPlainMug3D />}

        {/* Piedrita favorita sobre la pancita en modo Flotando */}
        {mode === 'floating' && (
          <mesh position={[0, -0.16, 0.68]} scale={[1.2, 0.72, 0.9]} castShadow>
            <dodecahedronGeometry args={[0.2, 2]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.85} />
          </mesh>
        )}

        {/* Cola de nutria (oculta bajo la cobija en modo camita) */}
        {mode !== 'burrito' && (
          <group ref={tailRef} position={[0, -0.64, -0.58]}>
            <mesh position={[0, 0.06, -0.22]} rotation={[0.75, 0, 0]} scale={[0.55, 1.35, 0.45]} castShadow>
              <capsuleGeometry args={[0.2, 0.48, 10, 16]} />
              <meshStandardMaterial color={COLORS.fur} roughness={0.82} />
            </mesh>
          </group>
        )}

        {/* Patitas / Piernas traseras */}
        {mode !== 'burrito' &&
          (isPomni ? (
            <>
              {/* Pierna izquierda visual (derecha de Pomni): pierna blanca + tobillera amarilla + zapato AZUL */}
              <group ref={leftFootRef} position={[-0.3, -0.92, 0.04]}>
                <mesh position={[0, -0.14, 0]} castShadow>
                  <cylinderGeometry args={[0.075, 0.075, 0.34, 12]} />
                  <meshStandardMaterial color={COLORS.pomniWhite} roughness={0.5} />
                </mesh>
                <mesh position={[0, -0.32, 0]}>
                  <cylinderGeometry args={[0.105, 0.115, 0.11, 14]} />
                  <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
                </mesh>
                <mesh position={[0, -0.44, 0.08]} scale={[1.0, 0.72, 1.45]} castShadow>
                  <sphereGeometry args={[0.15, 16, 16]} />
                  <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.45} />
                </mesh>
              </group>
              {/* Pierna derecha visual (izquierda de Pomni): pierna blanca + tobillera amarilla + zapato ROJO */}
              <group ref={rightFootRef} position={[0.3, -0.92, 0.04]}>
                <mesh position={[0, -0.14, 0]} castShadow>
                  <cylinderGeometry args={[0.075, 0.075, 0.34, 12]} />
                  <meshStandardMaterial color={COLORS.pomniWhite} roughness={0.5} />
                </mesh>
                <mesh position={[0, -0.32, 0]}>
                  <cylinderGeometry args={[0.105, 0.115, 0.11, 14]} />
                  <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
                </mesh>
                <mesh position={[0, -0.44, 0.08]} scale={[1.0, 0.72, 1.45]} castShadow>
                  <sphereGeometry args={[0.15, 16, 16]} />
                  <meshStandardMaterial color={COLORS.pomniRed} roughness={0.45} />
                </mesh>
              </group>
            </>
          ) : (
            <>
              <group ref={leftFootRef} position={[-0.42, -0.92, 0.16]}>
                <mesh rotation={[0, 0.25, 0]} scale={[1.15, 0.58, 1.35]} castShadow>
                  <sphereGeometry args={[0.22, 18, 18]} />
                  <meshStandardMaterial color={COLORS.furDark} roughness={0.82} />
                </mesh>
              </group>
              <group ref={rightFootRef} position={[0.42, -0.92, 0.16]}>
                <mesh rotation={[0, -0.25, 0]} scale={[1.15, 0.58, 1.35]} castShadow>
                  <sphereGeometry args={[0.22, 18, 18]} />
                  <meshStandardMaterial color={COLORS.furDark} roughness={0.82} />
                </mesh>
              </group>
            </>
          ))}

        {/* Bracito Izquierdo (visual izquierdo — en Pomni montado fuera del torso para que luzca completo) */}
        <group
          ref={leftArmRef}
          position={isPomni ? [-0.76, 0.12, 0.14] : [-0.62, 0.12, 0.18]}
        >
          {isPomni ? (
            <group>
              {/* Manga abullonada rayada rojo/azul + puño amarillo */}
              <mesh position={[0, 0.02, 0]} scale={[1.15, 1.05, 1.05]} castShadow>
                <sphereGeometry args={[0.25, 16, 16]} />
                <meshStandardMaterial color={COLORS.pomniRed} roughness={0.5} />
              </mesh>
              <mesh position={[-0.08, 0.02, 0.08]} scale={[0.62, 1.06, 0.92]}>
                <sphereGeometry args={[0.22, 14, 14]} />
                <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.5} />
              </mesh>
              <mesh position={[0, -0.19, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.15, 0.045, 10, 18]} />
                <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
              </mesh>
              {/* Antebrazo blanco visible + muñequera amarilla + GUANTE ROJO */}
              <mesh position={[0, -0.38, 0.04]} castShadow>
                <cylinderGeometry args={[0.085, 0.085, 0.36, 12]} />
                <meshStandardMaterial color={COLORS.pomniWhite} roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.56, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.115, 0.038, 10, 16]} />
                <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
              </mesh>
              <mesh position={[0, -0.69, 0.06]} scale={[1.12, 1.18, 0.9]} castShadow>
                <sphereGeometry args={[0.16, 16, 16]} />
                <meshStandardMaterial color={COLORS.pomniRed} roughness={0.45} />
              </mesh>
              {/* Pulgarcito del guante rojo */}
              <mesh position={[0.12, -0.66, 0.09]} rotation={[0, 0, -0.6]} castShadow>
                <capsuleGeometry args={[0.045, 0.08, 6, 10]} />
                <meshStandardMaterial color={COLORS.pomniRed} roughness={0.45} />
              </mesh>
            </group>
          ) : (
            <mesh position={[0, -0.22, 0.1]} rotation={[0.4, 0, 0.2]} castShadow>
              <capsuleGeometry args={[0.15, 0.34, 10, 16]} />
              <meshStandardMaterial color={COLORS.fur} roughness={0.8} />
            </mesh>
          )}
        </group>

        {/* Bracito Derecho (visual derecho — en Pomni montado fuera del torso para que luzca completo) */}
        <group
          ref={rightArmRef}
          position={isPomni ? [0.76, 0.12, 0.14] : [0.62, 0.12, 0.18]}
        >
          {isPomni ? (
            <group>
              {/* Manga abullonada rayada azul/rojo + puño amarillo */}
              <mesh position={[0, 0.02, 0]} scale={[1.15, 1.05, 1.05]} castShadow>
                <sphereGeometry args={[0.25, 16, 16]} />
                <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.5} />
              </mesh>
              <mesh position={[0.08, 0.02, 0.08]} scale={[0.62, 1.06, 0.92]}>
                <sphereGeometry args={[0.22, 14, 14]} />
                <meshStandardMaterial color={COLORS.pomniRed} roughness={0.5} />
              </mesh>
              <mesh position={[0, -0.19, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.15, 0.045, 10, 18]} />
                <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
              </mesh>
              {/* Antebrazo blanco visible + muñequera amarilla + GUANTE AZUL */}
              <mesh position={[0, -0.38, 0.04]} castShadow>
                <cylinderGeometry args={[0.085, 0.085, 0.36, 12]} />
                <meshStandardMaterial color={COLORS.pomniWhite} roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.56, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.115, 0.038, 10, 16]} />
                <meshStandardMaterial color={COLORS.pomniYellow} roughness={0.42} />
              </mesh>
              <mesh position={[0, -0.69, 0.06]} scale={[1.12, 1.18, 0.9]} castShadow>
                <sphereGeometry args={[0.16, 16, 16]} />
                <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.45} />
              </mesh>
              {/* Pulgarcito del guante azul */}
              <mesh position={[-0.12, -0.66, 0.09]} rotation={[0, 0, 0.6]} castShadow>
                <capsuleGeometry args={[0.045, 0.08, 6, 10]} />
                <meshStandardMaterial color={COLORS.pomniBlue} roughness={0.45} />
              </mesh>
            </group>
          ) : (
            <>
              <mesh position={[0, -0.22, 0.1]} rotation={[0.4, 0, -0.2]} castShadow>
                <capsuleGeometry args={[0.15, 0.34, 10, 16]} />
                <meshStandardMaterial color={COLORS.fur} roughness={0.8} />
              </mesh>
              {mode === 'drawing' && <ArtistPencil3D />}
            </>
          )}
        </group>

        {/* Props sostenidos en las patitas */}
        {mode === 'guitar' && <AcousticGuitar3D />}
        {mode === 'narcissus' && (
          <group position={[0.36, -0.04, 0.62]} rotation={[0.15, 0.2, -0.35]}>
            <Narcissus3D position={[0, 0, 0]} scale={0.78} variant="gold" />
            <Narcissus3D position={[-0.18, -0.05, 0.05]} rotation={[0, 0, 0.35]} scale={0.68} variant="purple" />
          </group>
        )}
        {mode === 'chocolate' && (
          <group ref={chocoRef}>
            <ChocolateBar3D biteOffset={isHappy ? 1 : 0} />
          </group>
        )}

        {/* --- CABEZA (siempre cara tierna de nutria en todos los modos) --- */}
        <group ref={headRef} position={[0, 0.72, 0.04]}>
          <mesh scale={[1.08, 0.94, 0.96]} castShadow receiveShadow>
            <sphereGeometry args={[0.64, 32, 32]} />
            <meshStandardMaterial color={COLORS.fur} roughness={0.78} />
          </mesh>

          <mesh position={[0, -0.12, 0.22]} scale={[0.98, 0.78, 0.75]}>
            <sphereGeometry args={[0.54, 28, 28]} />
            <meshStandardMaterial color={COLORS.cream} roughness={0.85} />
          </mesh>

          {/* Orejitas (en Pomni quedan cubiertas por el gorro) */}
          {!isPomni && (
            <>
              <group position={[-0.56, 0.42, -0.04]} rotation={[0, 0, 0.35]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.17, 16, 16]} />
                  <meshStandardMaterial color={COLORS.fur} roughness={0.8} />
                </mesh>
                <mesh position={[0, 0, 0.09]} scale={0.62}>
                  <sphereGeometry args={[0.15, 14, 14]} />
                  <meshStandardMaterial color={COLORS.creamShadow} roughness={0.85} />
                </mesh>
              </group>
              <group position={[0.56, 0.42, -0.04]} rotation={[0, 0, -0.35]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.17, 16, 16]} />
                  <meshStandardMaterial color={COLORS.fur} roughness={0.8} />
                </mesh>
                <mesh position={[0, 0, 0.09]} scale={0.62}>
                  <sphereGeometry args={[0.15, 14, 14]} />
                  <meshStandardMaterial color={COLORS.creamShadow} roughness={0.85} />
                </mesh>
              </group>
            </>
          )}

          {/* Sombreros/Accesorios de cabeza */}
          {isPomni && <PomniHeadGear3D />}
          {mode === 'drawing' && <ArtistBeret3D />}

          {/* Mejillas melocotón */}
          <mesh position={[-0.4, -0.14, 0.47]} rotation={[0, -0.42, 0]} scale={[1.35, 0.8, 0.4]}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color={COLORS.blush} roughness={0.7} />
          </mesh>
          <mesh position={[0.4, -0.14, 0.47]} rotation={[0, 0.42, 0]} scale={[1.35, 0.8, 0.4]}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color={COLORS.blush} roughness={0.7} />
          </mesh>

          {/* Ojos: arcos felices o ojitos tiernos kawaii */}
          {showHappyEyes ? (
            <>
              <mesh position={[-0.25, 0.04, 0.56]} rotation={[0, -0.18, 0.08]}>
                <torusGeometry args={[0.09, 0.024, 10, 18, Math.PI]} />
                <meshStandardMaterial color={COLORS.eye} roughness={0.3} />
              </mesh>
              <mesh position={[0.25, 0.04, 0.56]} rotation={[0, 0.18, -0.08]}>
                <torusGeometry args={[0.09, 0.024, 10, 18, Math.PI]} />
                <meshStandardMaterial color={COLORS.eye} roughness={0.3} />
              </mesh>
            </>
          ) : (
            <>
              <group position={[-0.25, 0.06, 0.54]}>
                <mesh scale={[0.92, 1.18, 0.72]}>
                  <sphereGeometry args={[0.095, 18, 18]} />
                  <meshStandardMaterial color={COLORS.eye} roughness={0.18} />
                </mesh>
                <mesh position={[0.025, 0.035, 0.06]}>
                  <sphereGeometry args={[0.032, 10, 10]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
              <group position={[0.25, 0.06, 0.54]}>
                <mesh scale={[0.92, 1.18, 0.72]}>
                  <sphereGeometry args={[0.095, 18, 18]} />
                  <meshStandardMaterial color={COLORS.eye} roughness={0.18} />
                </mesh>
                <mesh position={[0.025, 0.035, 0.06]}>
                  <sphereGeometry args={[0.032, 10, 10]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
            </>
          )}

          {/* Naricita y bigotes de nutria */}
          <mesh position={[0, -0.04, 0.62]} scale={[1.25, 0.8, 0.7]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color={COLORS.dark} roughness={0.35} />
          </mesh>

          <mesh position={[-0.055, -0.12, 0.59]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.052, 0.016, 10, 16, Math.PI]} />
            <meshStandardMaterial color={COLORS.dark} roughness={0.5} />
          </mesh>
          <mesh position={[0.055, -0.12, 0.59]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.052, 0.016, 10, 16, Math.PI]} />
            <meshStandardMaterial color={COLORS.dark} roughness={0.5} />
          </mesh>

          {showTongue && (
            <mesh position={[0, -0.19, 0.58]} scale={[0.95, 1.15, 0.5]}>
              <sphereGeometry args={[0.072, 14, 14]} />
              <meshStandardMaterial color={COLORS.tongue} roughness={0.45} />
            </mesh>
          )}

          {[-1, 1].map((side) =>
            [-0.08, 0, 0.08].map((dy, idx) => (
              <mesh
                key={`${side}-${idx}`}
                position={[side * 0.58, -0.1 + dy, 0.36]}
                rotation={[0, side * -0.25, Math.PI / 2 + side * (idx - 1) * 0.14]}
              >
                <cylinderGeometry args={[0.011, 0.011, 0.4, 6]} />
                <meshStandardMaterial color={COLORS.dark} roughness={0.6} />
              </mesh>
            ))
          )}
        </group>
      </group>
    </group>
  );
}
