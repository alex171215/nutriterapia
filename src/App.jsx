import { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, RotateCcw, Eye, X } from 'lucide-react';
import NutriCanvas from './components/three/NutriCanvas';
import NutriSelector from './components/NutriSelector';
import ScreenEffects from './components/ScreenEffects';
import {
  prepareSessionPlan,
  commitSessionPlan,
  pickNextNutriMode,
} from './services/sessionStorage';
import { useNutriAudio } from './hooks/useNutriAudio';
import { useIsMobileDevice } from './hooks/useIsMobileDevice';

const POINTS_PER_MESSAGE = 15;

const MODE_HINTS = {
  guitar: 'Acaricia a Nutri para escucharla tocar la guitarra 🎸',
  narcissus: 'Acaricia a Nutri entre sus narcisos y mira qué pasa 🌼',
  chocolate: 'Acaricia a Nutri para verla disfrutar su chocolate 🍫',
  drawing: 'Acaricia a Nutri para ayudarla a terminar su dibujo a mano 🎨',
  pomni: 'Acaricia a Nutri Pomni para verla bailar al ritmo 🎪',
  floating: 'Acaricia despacito a Nutri flotando en su aguita tibia 🫧',
  burrito: 'Acaricia a Nutri descansando en su camita con cobija tibia 🛏️',
};

const CIRCUS_COLORS = ['#e11d48', '#2563eb', '#facc15', '#fb7185'];

export default function App() {
  const [sessionPlan, setSessionPlan] = useState(() => prepareSessionPlan(4));
  const [activeMode, setActiveMode] = useState(() => pickNextNutriMode());
  const [roundId, setRoundId] = useState(1);
  const committedPlanRef = useRef(null);

  const sessionMessages = sessionPlan.messages;
  const isMobile = useIsMobileDevice();

  useEffect(() => {
    if (committedPlanRef.current === sessionPlan) return;
    committedPlanRef.current = sessionPlan;
    commitSessionPlan(sessionPlan);
  }, [sessionPlan]);

  const [scratchProgress, setScratchProgress] = useState(0);
  const [showDrawingModal, setShowDrawingModal] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isHappy, setIsHappy] = useState(false);
  const [fadeMsg, setFadeMsg] = useState(true);

  const [particles, setParticles] = useState([]);
  const [flyingNarcissus, setFlyingNarcissus] = useState([]);

  const interactionTimer = useRef(null);
  const fadeTimer = useRef(null);
  const drawingModalTimer = useRef(null);
  const lastMoveTime = useRef(0);
  const lastNarcissusBurst = useRef(0);
  const nutriContainerRef = useRef(null);
  const headerRef = useRef(null);
  const scratchProgressRef = useRef(0);
  const drawingAutoShownRef = useRef(false);
  const messageIndexRef = useRef(0);
  const [headerBottom, setHeaderBottom] = useState(0);

  const {
    hasAudio,
    trackLabel,
    isPlaying,
    isMuted,
    triggerRoundAudio,
    togglePlayPause,
    toggleMute,
  } = useNutriAudio(activeMode, roundId);

  useEffect(() => {
    const updateHeaderBottom = () => {
      if (headerRef.current) {
        setHeaderBottom(headerRef.current.getBoundingClientRect().bottom);
      }
    };
    updateHeaderBottom();
    const observer = headerRef.current ? new ResizeObserver(updateHeaderBottom) : null;
    if (observer && headerRef.current) observer.observe(headerRef.current);
    window.addEventListener('resize', updateHeaderBottom);

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateHeaderBottom);
      if (interactionTimer.current) clearTimeout(interactionTimer.current);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
      if (drawingModalTimer.current) clearTimeout(drawingModalTimer.current);
    };
  }, []);

  const spawnModeEffects = useCallback((clientX, clientY, mode) => {
    const now = Date.now();

    // 1. Partículas base según modo (SIN corazones en ningún modo)
    if (Math.random() > 0.52) {
      const id = now + Math.random();
      const x = clientX + (Math.random() * 44 - 22);
      const y = clientY + (Math.random() * 44 - 22);

      let kind = 'sparkle';
      let extra = {};
      if (mode === 'guitar' && Math.random() > 0.35) {
        kind = 'note';
      } else if (mode === 'floating') {
        kind = 'bubble';
        extra = { size: 14 + Math.random() * 18 };
      } else if (mode === 'burrito') {
        kind = 'steam';
        extra = { size: 18 + Math.random() * 18 };
      } else if (mode === 'drawing' && Math.random() > 0.45) {
        kind = 'pencil';
      } else if (mode === 'pomni' && Math.random() > 0.35) {
        kind = 'circus';
        extra = {
          color: CIRCUS_COLORS[Math.floor(Math.random() * CIRCUS_COLORS.length)],
          rot: Math.floor(Math.random() * 180),
        };
      }

      setParticles((prev) => [...prev.slice(-18), { id, x, y, kind, ...extra }]);
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, 2100);
    }

    // 2. Narcisos saliendo volando por toda la pantalla en modo Narcisos
    if (mode === 'narcissus' && now - lastNarcissusBurst.current > 260) {
      lastNarcissusBurst.current = now;
      const rect = nutriContainerRef.current?.getBoundingClientRect();
      const originX = rect ? rect.left + rect.width / 2 : clientX;
      const originY = rect ? rect.top + rect.height * 0.55 : clientY;

      const batch = Array.from({ length: 4 }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 220 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.55;
        return {
          id: now + Math.random() + i,
          startX: originX + (Math.random() * 60 - 30),
          startY: originY + (Math.random() * 40 - 20),
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 120,
          rot: Math.round((Math.random() - 0.5) * 540),
          size: Math.round(30 + Math.random() * 26),
          variant: Math.random() > 0.35 ? 'gold' : 'purple',
        };
      });

      setFlyingNarcissus((prev) => [...prev.slice(-24), ...batch]);
      const batchIds = new Set(batch.map((b) => b.id));
      setTimeout(() => {
        setFlyingNarcissus((prev) => prev.filter((item) => !batchIds.has(item.id)));
      }, 2000);
    }
  }, []);

  const handlePet = useCallback(
    (clientX, clientY) => {
      if (sessionMessages.length === 0) return;

      const now = Date.now();
      if (now - lastMoveTime.current < 40) return;
      lastMoveTime.current = now;

      if (hasAudio) {
        triggerRoundAudio();
      }

      // Avanzar progreso de mensajes (5 mensajes completos x 15 puntos = 75 puntos por ronda)
      const maxProgress = sessionMessages.length * POINTS_PER_MESSAGE;
      const nextProgress = Math.min(scratchProgressRef.current + 0.32, maxProgress);
      scratchProgressRef.current = nextProgress;
      setScratchProgress(nextProgress);

      const expectedIndex = Math.min(
        Math.floor(nextProgress / POINTS_PER_MESSAGE),
        sessionMessages.length - 1
      );
      if (expectedIndex > messageIndexRef.current) {
        messageIndexRef.current = expectedIndex;
        setFadeMsg(false);
        if (fadeTimer.current) clearTimeout(fadeTimer.current);
        fadeTimer.current = setTimeout(() => {
          setMessageIndex(expectedIndex);
          setFadeMsg(true);
        }, 450);
      }

      // Cuando se llena la barra del 5to mensaje en modo Dibujando, presentar el dibujo completo
      if (
        activeMode === 'drawing' &&
        nextProgress >= maxProgress &&
        !drawingAutoShownRef.current
      ) {
        drawingAutoShownRef.current = true;
        if (drawingModalTimer.current) clearTimeout(drawingModalTimer.current);
        drawingModalTimer.current = setTimeout(() => {
          setShowDrawingModal(true);
        }, 650);
      }

      setIsHappy(true);
      if (interactionTimer.current) clearTimeout(interactionTimer.current);
      interactionTimer.current = setTimeout(() => setIsHappy(false), 900);

      spawnModeEffects(clientX, clientY, activeMode);
    },
    [sessionMessages.length, hasAudio, triggerRoundAudio, spawnModeEffects, activeMode]
  );

  const handleNewRound = () => {
    setFadeMsg(false);
    setShowDrawingModal(false);
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    if (drawingModalTimer.current) clearTimeout(drawingModalTimer.current);
    fadeTimer.current = setTimeout(() => {
      setSessionPlan(prepareSessionPlan(4));
      setActiveMode((prevMode) => pickNextNutriMode(prevMode));
      scratchProgressRef.current = 0;
      drawingAutoShownRef.current = false;
      messageIndexRef.current = 0;
      setScratchProgress(0);
      setMessageIndex(0);
      setRoundId((prev) => prev + 1);
      setFadeMsg(true);
    }, 300);
  };

  const handleSelectMode = (mode) => {
    if (mode === activeMode) return;
    setActiveMode(mode);
    setShowDrawingModal(false);
    if (drawingModalTimer.current) clearTimeout(drawingModalTimer.current);
  };

  const currentMessage = sessionMessages[messageIndex] || {
    text: 'Preparando mimos...',
    verse: null,
  };

  const totalRoundPoints = Math.max(1, sessionMessages.length * POINTS_PER_MESSAGE);
  const drawingProgress = Math.max(0, Math.min(1, scratchProgress / totalRoundPoints));
  const base = import.meta.env.BASE_URL || '/';
  const drawingAssetUrl = `${base.endsWith('/') ? base : `${base}/`}assets/dibujo-regalo.jpg`;

  let progressPercentage = 0;
  let isRoundComplete = false;

  if (sessionMessages.length > 0) {
    if (scratchProgress >= totalRoundPoints) {
      progressPercentage = 100;
      isRoundComplete = true;
    } else {
      const currentPhaseProgress = scratchProgress - messageIndex * POINTS_PER_MESSAGE;
      progressPercentage = Math.max(
        0,
        Math.min((currentPhaseProgress / POINTS_PER_MESSAGE) * 100, 100)
      );
    }
  }

  return (
    <div className="h-dvh w-screen overflow-hidden bg-gradient-to-br from-orange-50 via-rose-50 to-amber-100 flex flex-col font-sans text-gray-800 relative">
      {/* Efectos flotantes a pantalla completa */}
      <ScreenEffects particles={particles} flyingNarcissus={flyingNarcissus} />

      {/* Fondo decorativo suave */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center opacity-35 z-0">
        <div className="w-[820px] h-[820px] bg-rose-200 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="w-[620px] h-[620px] bg-amber-200 rounded-full blur-3xl opacity-50 absolute mix-blend-multiply" />
      </div>

      {/* FRANJA SUPERIOR: En móvil (incluso en modo escritorio del navegador) ocupa 50% para mensajes grandes */}
      <header
        ref={headerRef}
        className={`z-20 w-full max-w-2xl mx-auto px-3.5 pt-2.5 flex flex-col items-center shrink-0 ${
          isMobile ? 'h-[50dvh] gap-1.5' : 'px-4 pt-4 gap-2.5 h-auto'
        }`}
      >
        <div className={`w-full text-center shrink-0 ${isMobile ? 'space-y-1' : 'space-y-1.5'}`}>
          <h1
            className={`font-serif text-amber-900 opacity-90 flex items-center justify-center ${
              isMobile ? 'text-xl gap-1.5' : 'text-3xl gap-2'
            }`}
          >
            <Sparkles className={`text-amber-500 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`} />
            Un momento de paz
            <Sparkles className={`text-amber-500 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`} />
          </h1>
          <p
            className={`text-amber-800/75 truncate px-2 ${
              isMobile ? 'text-xs' : 'text-sm'
            }`}
          >
            {MODE_HINTS[activeMode] || 'Desliza tu ratón o tu dedo suavemente para acariciar a Nutri.'}
          </p>

          <div className={`w-full max-w-md mx-auto ${isMobile ? 'space-y-0.5' : 'space-y-1'}`}>
            <div
              className={`bg-white/60 rounded-full shadow-inner overflow-hidden backdrop-blur-sm border border-white/70 ${
                isMobile ? 'h-2' : 'h-2.5'
              }`}
            >
              <div
                className="h-full bg-gradient-to-r from-rose-300 to-amber-400 transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className={`text-amber-800/65 font-medium ${isMobile ? 'text-[11px]' : 'text-xs'}`}>
              {isRoundComplete
                ? 'Ronda completada ✨ Puedes empezar una nueva ronda cuando quieras.'
                : messageIndex === sessionMessages.length - 1
                  ? activeMode === 'drawing'
                    ? 'Últimos trazos... sigue acariciando a Nutri para terminar el dibujo 🎨 (5/5)'
                    : 'Sigue acariciando a Nutri para completar la ronda... (5/5)'
                  : `Sigue acariciando a Nutri para el siguiente mensaje... (${messageIndex + 1}/5)`}
            </p>
          </div>
        </div>

        {/* Tarjeta de Mensaje: en móvil llena el resto de la mitad superior con tipografía grande */}
        <div
          className={`w-full min-h-0 overflow-y-auto bg-white/85 backdrop-blur-md border border-white/90 rounded-2xl shadow-lg transition-all duration-500 transform flex items-center justify-center ${
            isMobile ? 'flex-1 px-5 py-4' : 'px-6 py-4'
          } ${fadeMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
        >
          <div className={`flex flex-col items-center justify-center text-center my-auto ${isMobile ? 'space-y-2.5' : 'space-y-2'}`}>
            <p
              className={`text-gray-800 leading-snug font-medium ${
                isMobile ? 'text-[22px] sm:text-xl' : 'text-lg'
              }`}
            >
              &ldquo;{currentMessage.text}&rdquo;
            </p>
            {currentMessage.verse && (
              <p
                className={`text-rose-700 font-serif italic bg-rose-50/90 px-3.5 rounded-xl border border-rose-100 ${
                  isMobile ? 'text-base py-2' : 'text-sm py-1.5'
                }`}
              >
                {currentMessage.verse}
              </p>
            )}
            {isRoundComplete && (
              <button
                type="button"
                onClick={handleNewRound}
                className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 text-white text-xs md:text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Siguiente ronda con Nutri
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ÁREA PRINCIPAL 3D: Ocupa TODO el espacio disponible debajo del mensaje */}
      <section
        ref={nutriContainerRef}
        className="relative flex-1 w-full min-h-0 z-10 flex items-center justify-center"
      >
        <NutriCanvas
          mode={activeMode}
          isHappy={isHappy}
          isMusicPlaying={isPlaying && !isMuted}
          drawingProgress={drawingProgress}
          onPet={handlePet}
        />

        {/* Botón flotante para volver a ver el dibujo terminado al completar la ronda */}
        {activeMode === 'drawing' && isRoundComplete && !showDrawingModal && (
          <button
            type="button"
            onClick={() => setShowDrawingModal(true)}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-amber-900 text-xs md:text-sm font-medium shadow-lg border border-amber-200 transition-all hover:scale-105"
          >
            <Eye className="w-4 h-4 text-amber-600" />
            Ver el dibujo que hizo Nutri 🎨
          </button>
        )}

        {/* Nota discreta en la base (oculta en móvil cuando está la barra de música para no chocar) */}
        <p
          className={`pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[11px] text-amber-900/45 text-center whitespace-nowrap ${
            hasAudio ? 'hidden md:block' : ''
          }`}
        >
          Tómate todo el tiempo que necesites. Este es un espacio seguro.
        </p>
      </section>

      {/* Selector vertical en el LADO DERECHO + Controles de audio */}
      <NutriSelector
        activeMode={activeMode}
        onSelectMode={handleSelectMode}
        hasAudio={hasAudio}
        trackLabel={trackLabel}
        isPlaying={isPlaying}
        isMuted={isMuted}
        onTogglePlayPause={togglePlayPause}
        onToggleMute={toggleMute}
        minTop={headerBottom}
      />

      {/* Modal con el dibujo terminado hecho a mano por Nutri */}
      {showDrawingModal && (
        <div
          className="fixed inset-0 z-50 bg-amber-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowDrawingModal(false)}
        >
          <div
            className="relative bg-[#fdf8ef] border-2 border-amber-200/90 rounded-3xl p-4 md:p-5 max-w-md w-full shadow-2xl flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowDrawingModal(false)}
              aria-label="Cerrar dibujo"
              className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white text-amber-900 shadow-sm transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="font-serif text-base md:text-lg text-amber-900 text-center pr-6">
              ✨ ¡Nutri terminó este dibujo para ti! ✨
            </p>
            <div className="w-full overflow-hidden rounded-2xl border border-amber-200/80 shadow-inner bg-[#faf3e6]">
              <img
                src={drawingAssetUrl}
                alt="Dibujo hecho a mano por Nutri"
                className="w-full max-h-[65dvh] object-contain"
              />
            </div>
            <p className="text-xs text-amber-800/70 text-center">
              Hecho con mucho cariño para recordarte lo valiosa que eres.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
