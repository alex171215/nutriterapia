import { useState, useEffect, useRef, useCallback } from 'react';

const AUDIO_TRACKS = {
  guitar: {
    file: 'Un Día A La Vez - Majo y Dan (Letra).mp3',
    label: 'Un día a la vez — Majo y Dan',
  },
  pomni: {
    file: 'THE AMAZING DIGITAL CIRCUS Credits!.mp3',
    label: 'The Amazing Digital Circus',
  },
};

export function modeHasAudio(mode) {
  return Boolean(AUDIO_TRACKS[mode]);
}

export function getTrackLabel(mode) {
  return AUDIO_TRACKS[mode]?.label || '';
}

/**
 * Maneja la reproducción continua por ronda para los modos con música (Guitarra y Pomni).
 * - Arranca en la primera caricia de la ronda (al avanzar del mensaje 1 al 2)
 * - Continúa sonando durante toda la ronda sin cortarse al dejar de acariciar
 * - Se detiene automáticamente al cambiar de Nutri o iniciar una nueva ronda
 * - Expone controles para pausar/reanudar y silenciar
 */
export function useNutriAudio(activeMode, roundId) {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const startedForRoundRef = useRef(false);
  const isMutedRef = useRef(false);

  const trackKey = `${activeMode}-${roundId}`;
  const [playingTrackKey, setPlayingTrackKey] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  const hasAudio = modeHasAudio(activeMode);
  const isPlaying = hasAudio && playingTrackKey === trackKey;

  useEffect(() => {
    userPausedRef.current = false;
    startedForRoundRef.current = false;

    const track = AUDIO_TRACKS[activeMode];
    if (!track) return undefined;

    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    const src = `${cleanBase}audio/${encodeURIComponent(track.file)}`;

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.55;
    audio.muted = isMutedRef.current;

    const onPlay = () => setPlayingTrackKey(trackKey);
    const onPause = () => setPlayingTrackKey((prev) => (prev === trackKey ? null : prev));
    const onError = () => setPlayingTrackKey((prev) => (prev === trackKey ? null : prev));

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    audioRef.current = audio;

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
      audio.pause();
      audio.currentTime = 0;
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, [activeMode, roundId, trackKey]);

  // Se llama en la primera caricia de la ronda para arrancar la música continua
  const triggerRoundAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;
    if (startedForRoundRef.current || userPausedRef.current) return;

    startedForRoundRef.current = true;
    audio.play().catch(() => {
      startedForRoundRef.current = false;
    });
  }, [hasAudio]);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      startedForRoundRef.current = true;
      audio.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  }, [hasAudio]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  return {
    hasAudio,
    trackLabel: getTrackLabel(activeMode),
    isPlaying,
    isMuted,
    triggerRoundAudio,
    togglePlayPause,
    toggleMute,
  };
}
