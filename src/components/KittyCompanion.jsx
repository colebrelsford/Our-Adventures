import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KITTY_STAGES } from '../hooks/useGameState';
import CatCharacter from './CatCharacter';

export default function KittyCompanion({
  kittyStage, nextStage, xp, progress, xpIntoStage, xpNeeded,
  completedCount, justEvolved, onReset,
}) {
  const pct = Math.round(progress * 100);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div style={{
      background: 'linear-gradient(160deg, rgba(12,20,38,0.97) 0%, rgba(8,14,28,0.97) 100%)',
      border: `1px solid ${kittyStage.color}28`,
      borderRadius: 28,
      overflow: 'hidden',
      position: 'relative',
      boxShadow: `0 0 60px ${kittyStage.aura !== 'none' ? kittyStage.aura : 'transparent'}, 0 24px 64px rgba(0,0,0,0.6)`,
    }}>

      {/* Ambient background glow */}
      {kittyStage.aura !== 'none' && (
        <div style={{
          position: 'absolute', top: '10%', left: '50%',
          transform: 'translateX(-50%)',
          width: 280, height: 280, borderRadius: '50%',
          background: `radial-gradient(circle, ${kittyStage.aura} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />
      )}

      {/* Top accent bar */}
      <div style={{
        height: 3,
        background: `linear-gradient(90deg, transparent 0%, ${kittyStage.color}88 30%, ${kittyStage.color} 50%, ${kittyStage.color}88 70%, transparent 100%)`,
      }} />

      <div style={{ padding: '20px 22px 24px', position: 'relative' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
          <div>
            <p style={{ color: '#334155', fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>
              Companion
            </p>
            <motion.h3
              key={kittyStage.level}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ color: kittyStage.color, fontSize: 18, fontWeight: 900, marginTop: 3, letterSpacing: -0.3 }}
            >
              {kittyStage.name}
            </motion.h3>
          </div>
          <div style={{ textAlign: 'right' }}>
            <motion.div
              key={xp}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ fontSize: 26, fontWeight: 900, color: '#fff', lineHeight: 1 }}
            >
              {xp}
            </motion.div>
            <div style={{ color: '#F59E0B', fontSize: 11, fontWeight: 700 }}>XP TOTAL</div>
          </div>
        </div>

        {/* Evolution flash overlay */}
        <AnimatePresence>
          {justEvolved && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute', inset: 0, zIndex: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `radial-gradient(ellipse, ${kittyStage.color}44 0%, rgba(0,0,0,0.7) 100%)`,
                backdropFilter: 'blur(2px)',
                borderRadius: 28,
              }}
            >
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: [0.4, 1.15, 1], opacity: [0, 1, 1] }}
                exit={{ scale: 1.2, opacity: 0 }}
                transition={{ duration: 0.6, times: [0, 0.7, 1] }}
                style={{ textAlign: 'center', padding: '24px 32px' }}
              >
                <div style={{ fontSize: 38, marginBottom: 8 }}>✨</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: kittyStage.color, marginBottom: 4 }}>
                  EVOLVED!
                </div>
                <div style={{ fontSize: 15, color: '#fff', fontWeight: 600 }}>{kittyStage.name}</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cat art */}
        <div style={{ margin: '8px 0 4px', minHeight: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <CatCharacter key={kittyStage.level} stageLevel={kittyStage.level} />
          </AnimatePresence>
        </div>

        {/* Speech bubble */}
        <motion.div
          key={kittyStage.message}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${kittyStage.color}22`,
            borderRadius: 14, padding: '11px 16px',
            marginBottom: 18, textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Bubble pointer */}
          <div style={{
            position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)',
            width: 14, height: 8,
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderBottom: `8px solid ${kittyStage.color}22`,
          }} />
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12.5, lineHeight: 1.55, fontStyle: 'italic' }}>
            "{kittyStage.message}"
          </p>
        </motion.div>

        {/* XP Progress */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ color: '#475569', fontSize: 11, fontWeight: 600 }}>
              {nextStage ? `Next: ${nextStage.name}` : '✨ MAX LEVEL REACHED'}
            </span>
            {nextStage && (
              <span style={{ color: '#64748b', fontSize: 11 }}>
                {xpIntoStage} / {xpNeeded} XP
              </span>
            )}
          </div>
          <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden', marginBottom: 10 }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
              style={{
                height: '100%', borderRadius: 100,
                background: `linear-gradient(90deg, ${kittyStage.color}66, ${kittyStage.color})`,
                boxShadow: `0 0 12px ${kittyStage.color}88`,
              }}
            />
          </div>

          {/* Stage dots */}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px' }}>
            {KITTY_STAGES.map((s) => (
              <motion.div
                key={s.level}
                title={s.name}
                animate={kittyStage.level === s.level
                  ? { scale: [1, 1.4, 1], boxShadow: [`0 0 0px ${s.color}`, `0 0 10px ${s.color}`, `0 0 6px ${s.color}`] }
                  : {}}
                transition={{ duration: 0.5 }}
                style={{
                  width: kittyStage.level === s.level ? 22 : 8,
                  height: 8, borderRadius: 100,
                  background: kittyStage.level >= s.level ? s.color : 'rgba(255,255,255,0.08)',
                  boxShadow: kittyStage.level >= s.level ? `0 0 6px ${s.color}66` : 'none',
                  transition: 'width 0.4s ease, background 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Monthly reset note + reset button */}
        <div style={{ marginTop: 16 }}>
          <AnimatePresence mode="wait">
            {confirmReset ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.25)',
                  borderRadius: 10, padding: '10px 14px',
                  textAlign: 'center',
                }}
              >
                <p style={{ color: '#fca5a5', fontSize: 11, marginBottom: 10, fontWeight: 600 }}>
                  Reset your kitty to Stage 0? This can't be undone.
                </p>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button
                    onClick={() => { onReset(); setConfirmReset(false); }}
                    style={{
                      background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)',
                      color: '#fca5a5', borderRadius: 8, padding: '6px 16px',
                      fontSize: 11, fontWeight: 700, cursor: 'pointer',
                    }}
                  >
                    Yes, reset
                  </button>
                  <button
                    onClick={() => setConfirmReset(false)}
                    style={{
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      color: '#64748b', borderRadius: 8, padding: '6px 16px',
                      fontSize: 11, fontWeight: 700, cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="info"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '7px 12px',
                  background: 'rgba(255,255,255,0.025)',
                  borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <p style={{ color: '#1e293b', fontSize: 10, letterSpacing: 0.3 }}>
                  🔄 Resets monthly · {completedCount} done
                </p>
                <button
                  onClick={() => setConfirmReset(true)}
                  style={{
                    background: 'none', border: 'none',
                    color: '#334155', fontSize: 10, fontWeight: 600,
                    cursor: 'pointer', padding: '2px 6px',
                    borderRadius: 6, letterSpacing: 0.3,
                    transition: 'color 0.15s',
                  }}
                  onMouseEnter={e => e.target.style.color = '#ef4444'}
                  onMouseLeave={e => e.target.style.color = '#334155'}
                >
                  Reset ↺
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
