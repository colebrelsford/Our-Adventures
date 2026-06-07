import { motion } from 'framer-motion';

const STAGE_CONFIG = [
  { emoji: '🐱', accessory: null,  orbit: '💤', orbitCount: 1, glow: '#7B6CF6', speed: 14,  amp: 5,  size: 80  },
  { emoji: '🐱', accessory: null,  orbit: '✨', orbitCount: 0, glow: '#2DD4BF', speed: 10,  amp: 9,  size: 90  },
  { emoji: '😸', accessory: '🎀',  orbit: '✨', orbitCount: 5, glow: '#4ADE80', speed: 9,   amp: 11, size: 96  },
  { emoji: '😼', accessory: '🕶️', orbit: '⭐', orbitCount: 4, glow: '#A855F7', speed: 11,  amp: 8,  size: 100 },
  { emoji: '🙀', accessory: '🪖',  orbit: '⚡', orbitCount: 5, glow: '#FB923C', speed: 7.5, amp: 13, size: 104 },
  { emoji: '😻', accessory: '👑',  orbit: '❤️', orbitCount: 7, glow: '#FFD700', speed: 10,  amp: 10, size: 112 },
];

/* Orbiting particle using CSS animation */
function OrbitParticle({ emoji, index, total, radius, duration, size }) {
  const angle = (index / total) * 360;
  const delay = -(index / total) * duration;

  return (
    <div style={{
      position: 'absolute',
      top: '50%', left: '50%',
      width: radius * 2, height: radius * 2,
      marginTop: -radius, marginLeft: -radius,
      animation: `orbit ${duration}s linear ${delay}s infinite`,
      pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: '50%',
        transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`,
        fontSize: size,
        animation: `counterOrbit ${duration}s linear ${delay}s infinite`,
        opacity: 0.75,
      }}>
        {emoji}
      </div>
    </div>
  );
}

export default function CatCharacter({ stageLevel = 0 }) {
  const cfg = STAGE_CONFIG[Math.min(stageLevel, 5)];
  const orbitRadius = cfg.size * 0.82;
  const orbitDuration = stageLevel === 5 ? 6 : stageLevel === 4 ? 4 : 7;

  return (
    <>
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes counterOrbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes float-0 { 0%,100% { transform: translateY(0px); }  50% { transform: translateY(-5px); } }
        @keyframes float-1 { 0%,100% { transform: translateY(0px); }  50% { transform: translateY(-9px); } }
        @keyframes float-2 { 0%,100% { transform: translateY(0px); }  50% { transform: translateY(-11px); } }
        @keyframes float-3 { 0%,100% { transform: translateY(0px) rotate(-2deg); } 50% { transform: translateY(-8px) rotate(2deg); } }
        @keyframes float-4 { 0%,100% { transform: translateY(0px); }  50% { transform: translateY(-13px); } }
        @keyframes float-5 { 0%,100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-10px) scale(1.04); } }
        @keyframes glowPulse { 0%,100% { opacity: 0.55; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.08); } }
        @keyframes spinRing  { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes zzFloat   { 0%,100% { transform: translate(0,0) scale(1); opacity:0.7; } 50% { transform: translate(4px,-8px) scale(1.1); opacity:1; } }
      `}</style>

      <motion.div
        key={stageLevel}
        initial={{ scale: 0.4, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.4, opacity: 0, y: -20 }}
        transition={{ type: 'spring', stiffness: 250, damping: 18 }}
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        {/* Outer container — holds glow + cat + orbits */}
        <div style={{ position: 'relative', width: orbitRadius * 2 + 60, height: orbitRadius * 2 + 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

          {/* Glow blob */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: cfg.size * 1.8, height: cfg.size * 1.6,
            borderRadius: '50%',
            background: `radial-gradient(ellipse, ${cfg.glow}55 0%, ${cfg.glow}18 45%, transparent 70%)`,
            animation: 'glowPulse 2.5s ease-in-out infinite',
            pointerEvents: 'none',
          }} />

          {/* Legend spinning ring */}
          {stageLevel === 5 && (
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              width: orbitRadius * 2 + 20, height: orbitRadius * 1.5,
              border: `2.5px dashed ${cfg.glow}88`,
              borderRadius: '50%',
              animation: 'spinRing 5s linear infinite',
              pointerEvents: 'none',
            }} />
          )}

          {/* Orbital particles */}
          {cfg.orbitCount > 0 && Array.from({ length: cfg.orbitCount }, (_, i) => (
            <OrbitParticle
              key={i}
              emoji={cfg.orbit}
              index={i}
              total={cfg.orbitCount}
              radius={orbitRadius}
              duration={orbitDuration}
              size={cfg.size * 0.18}
            />
          ))}

          {/* Floating cat + accessory */}
          <div style={{
            position: 'relative',
            animation: `float-${stageLevel} ${cfg.speed}s ease-in-out infinite`,
            filter: `drop-shadow(0 16px 24px rgba(0,0,0,0.35)) drop-shadow(0 0 18px ${cfg.glow}66)`,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            {/* Top accessory (bow / helmet / crown) */}
            {cfg.accessory && cfg.accessory !== '🕶️' && (
              <div style={{
                fontSize: cfg.size * 0.44,
                marginBottom: cfg.accessory === '👑' ? -cfg.size * 0.18 : cfg.accessory === '🪖' ? -cfg.size * 0.22 : -cfg.size * 0.12,
                zIndex: 2,
                filter: stageLevel === 5 ? `drop-shadow(0 0 10px ${cfg.glow}cc)` : 'none',
                alignSelf: cfg.accessory === '🎀' ? 'flex-end' : 'center',
                marginRight: cfg.accessory === '🎀' ? cfg.size * 0.06 : 0,
              }}>
                {cfg.accessory}
              </div>
            )}

            {/* Main emoji */}
            <div style={{ fontSize: cfg.size, lineHeight: 1, position: 'relative', zIndex: 1 }}>
              {cfg.emoji}

              {/* Sunglasses overlay for stage 3 */}
              {cfg.accessory === '🕶️' && (
                <div style={{
                  position: 'absolute',
                  top: '28%', left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: cfg.size * 0.62,
                  lineHeight: 1,
                  pointerEvents: 'none',
                }}>
                  🕶️
                </div>
              )}
            </div>

            {/* Sleepy ZZZ */}
            {stageLevel === 0 && (
              <div style={{
                position: 'absolute', top: '-10%', right: '-5%',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
              }}>
                {['z','z','Z'].map((z, i) => (
                  <span key={i} style={{
                    fontSize: 10 + i * 4, fontWeight: 800, color: '#C4B5FD',
                    opacity: 0.5 + i * 0.2,
                    animation: `zzFloat ${2 + i * 0.4}s ease-in-out ${i * 0.3}s infinite`,
                  }}>{z}</span>
                ))}
              </div>
            )}

            {/* Gold chain for stage 3 */}
            {stageLevel === 3 && (
              <div style={{
                marginTop: -cfg.size * 0.08,
                fontSize: cfg.size * 0.28,
                opacity: 0.9,
                filter: 'drop-shadow(0 0 4px #D4AF37)',
              }}>
                ⛓️⭐⛓️
              </div>
            )}

            {/* Scarf for stage 4 */}
            {stageLevel === 4 && (
              <div style={{
                marginTop: -cfg.size * 0.1,
                fontSize: cfg.size * 0.32,
                opacity: 0.88,
              }}>
                🧣
              </div>
            )}
          </div>

          {/* Ground shadow */}
          <div style={{
            position: 'absolute', bottom: 4, left: '50%',
            transform: 'translateX(-50%)',
            width: cfg.size * 0.8, height: 10,
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.25) 0%, transparent 70%)',
            borderRadius: '50%',
          }} />
        </div>
      </motion.div>
    </>
  );
}
