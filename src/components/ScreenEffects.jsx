import { Music, Sparkles, Pencil } from 'lucide-react';

function FlyingNarcissusSVG({ variant = 'gold', size = 44 }) {
  const isPurple = variant === 'purple';
  const petalFill = isPurple ? '#c084fc' : '#fde047';
  const petalStroke = isPurple ? '#6b21a8' : '#eab308';
  const centerFill = isPurple ? '#581c87' : '#f97316';
  const dotFill = isPurple ? '#f3e8ff' : '#fef08a';

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="drop-shadow-md">
      <g transform="translate(50, 50)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M 0 -10 C 15 -34, 11 -45, 0 -48 C -11 -45, -15 -34, 0 -10 Z"
            fill={petalFill}
            stroke={petalStroke}
            strokeWidth="1.5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="14" fill={centerFill} />
        <circle cx="0" cy="0" r="5" fill={dotFill} />
      </g>
    </svg>
  );
}

export default function ScreenEffects({
  particles = [],
  flyingNarcissus = [],
}) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {/* Partículas locales sin corazones: destellos suaves, notas, burbujas, vaporcito, confeti y trazos */}
      {particles.map((p) => {
        if (p.kind === 'note') {
          return (
            <div
              key={p.id}
              className="fixed animate-float-up opacity-0 text-amber-500 drop-shadow-sm"
              style={{ left: p.x, top: p.y }}
            >
              <Music className="w-6 h-6" />
            </div>
          );
        }
        if (p.kind === 'bubble') {
          return (
            <div
              key={p.id}
              className="fixed animate-bubble-up opacity-0 rounded-full border-2 border-sky-200/90 bg-white/40 backdrop-blur-[1px] shadow-inner"
              style={{ left: p.x, top: p.y, width: p.size || 20, height: p.size || 20 }}
            />
          );
        }
        if (p.kind === 'steam') {
          return (
            <div
              key={p.id}
              className="fixed animate-steam-puff opacity-0 rounded-full bg-white/75 blur-[3px]"
              style={{ left: p.x, top: p.y, width: p.size || 24, height: p.size || 24 }}
            />
          );
        }
        if (p.kind === 'pencil') {
          return (
            <div
              key={p.id}
              className="fixed animate-float-up opacity-0 text-amber-600/80 drop-shadow-sm"
              style={{ left: p.x, top: p.y }}
            >
              <Pencil className="w-5 h-5" />
            </div>
          );
        }
        if (p.kind === 'circus') {
          return (
            <div
              key={p.id}
              className="fixed animate-float-up opacity-0 rounded-sm shadow-sm"
              style={{
                left: p.x,
                top: p.y,
                width: 12,
                height: 12,
                backgroundColor: p.color || '#e11d48',
                transform: `rotate(${p.rot || 20}deg)`,
              }}
            />
          );
        }
        return (
          <div
            key={p.id}
            className="fixed animate-float-up opacity-0 text-amber-400 drop-shadow-sm"
            style={{ left: p.x, top: p.y }}
          >
            <Sparkles className="w-6 h-6 fill-amber-200" />
          </div>
        );
      })}

      {/* Narcisos volando por toda la pantalla */}
      {flyingNarcissus.map((n) => (
        <div
          key={n.id}
          className="fixed animate-narcissus-fly opacity-0"
          style={{
            left: n.startX,
            top: n.startY,
            '--dx': `${n.dx}px`,
            '--dy': `${n.dy}px`,
            '--rot': `${n.rot}deg`,
          }}
        >
          <FlyingNarcissusSVG variant={n.variant} size={n.size} />
        </div>
      ))}
    </div>
  );
}
