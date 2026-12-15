import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

const MODE_OPTIONS = [
  { id: 'guitar', emoji: '🎸', label: 'Guitarra' },
  { id: 'narcissus', emoji: '🌼', label: 'Narcisos' },
  { id: 'chocolate', emoji: '🍫', label: 'Chocolate' },
  { id: 'drawing', emoji: '🎨', label: 'Dibujando' },
  { id: 'pomni', emoji: '🎪', label: 'Pomni' },
  { id: 'floating', emoji: '🫧', label: 'Aguita' },
  { id: 'burrito', emoji: '🛏️', label: 'Camita' },
];

export default function NutriSelector({
  activeMode,
  onSelectMode,
  hasAudio,
  trackLabel,
  isPlaying,
  isMuted,
  onTogglePlayPause,
  onToggleMute,
}) {
  return (
    <>
      {/* Controles de música visibles SOLO en rondas/animaciones con sonido (Guitarra y Pomni) */}
      {hasAudio && (
        <div className="fixed left-3 md:left-5 bottom-4 md:bottom-6 z-30 flex items-center gap-2 bg-white/80 backdrop-blur-md border border-amber-200/80 rounded-full px-3.5 py-2 shadow-md text-amber-900">
          <Music
            className={`w-4 h-4 text-rose-500 shrink-0 ${
              isPlaying && !isMuted ? 'animate-bounce' : ''
            }`}
          />
          <span className="text-xs font-medium max-w-[130px] sm:max-w-[200px] truncate">
            {trackLabel}
          </span>
          <div className="w-px h-4 bg-amber-200 mx-0.5" />
          <button
            type="button"
            onClick={onTogglePlayPause}
            aria-label={isPlaying ? 'Pausar canción' : 'Reanudar canción'}
            title={isPlaying ? 'Pausar canción' : 'Reanudar canción'}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100/90 hover:bg-rose-200/90 text-rose-700 text-xs font-medium transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isPlaying ? 'Pausar' : 'Reanudar'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
            title={isMuted ? 'Activar sonido' : 'Silenciar'}
            className="p-1.5 rounded-full hover:bg-amber-100/80 text-amber-800 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-500" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      )}

      {/* Barra vertical fija al lado DERECHO para elegir animación sin que la tape la barra de tareas */}
      <aside
        className="fixed right-2.5 md:right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5 bg-white/70 backdrop-blur-md border border-white/85 rounded-2xl p-1.5 md:p-2 shadow-lg"
        role="tablist"
        aria-label="Elegir animación de Nutri"
      >
        {MODE_OPTIONS.map((item) => {
          const selected = activeMode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              title={item.label}
              onClick={() => onSelectMode(item.id)}
              className={`flex items-center gap-1.5 px-2.5 py-2 md:px-3 md:py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                selected
                  ? 'bg-gradient-to-r from-rose-300/95 to-amber-300/95 text-amber-950 shadow-sm scale-[1.04]'
                  : 'text-amber-900/75 hover:bg-white/80 hover:text-amber-950'
              }`}
            >
              <span className="text-base leading-none" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          );
        })}
      </aside>
    </>
  );
}
