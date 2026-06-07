import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { CATEGORY_META } from '../data/activities';
import { XP_VALUES } from '../hooks/useGameState';

const energyDots = (level) => (
  <div style={{ display: 'flex', gap: 3 }}>
    {[1, 2, 3].map(i => (
      <div key={i} style={{
        width: 6, height: 6, borderRadius: '50%',
        background: i <= level ? '#F59E0B' : 'rgba(255,255,255,0.1)',
        boxShadow: i <= level ? '0 0 5px #F59E0B88' : 'none',
        transition: 'all 0.2s',
      }} />
    ))}
  </div>
);

export default function ActivityCard({ activity, featured = false, isCompleted, onComplete, onUncomplete, xpFlash }) {
  const [expanded, setExpanded] = useState(false);
  const meta = CATEGORY_META[activity.category];
  const xpValue = XP_VALUES[activity.category] || 50;
  const showXPFlash = xpFlash?.id === activity.id;

  const handleCheck = (e) => {
    e.stopPropagation();
    if (isCompleted) onUncomplete?.(activity.id, activity.category);
    else onComplete?.(activity.id, activity.category);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: isCompleted ? 0.65 : 1, y: 0 }}
      whileHover={{ y: isCompleted ? 0 : -3, scale: isCompleted ? 1 : 1.012 }}
      onClick={() => setExpanded(!expanded)}
      transition={{ duration: 0.2 }}
      style={{
        background: isCompleted
          ? 'rgba(8,14,26,0.7)'
          : 'rgba(10,18,32,0.85)',
        backdropFilter: 'blur(24px)',
        border: isCompleted
          ? '1px solid rgba(52,211,153,0.18)'
          : '1px solid rgba(255,255,255,0.07)',
        borderRadius: 18,
        padding: featured ? '24px' : '18px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'visible',
        boxShadow: isCompleted
          ? '0 4px 16px rgba(0,0,0,0.3)'
          : '0 4px 24px rgba(0,0,0,0.35)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Top gradient line */}
      <div style={{
        position: 'absolute', top: 0, left: 16, right: 16, height: 1,
        background: isCompleted
          ? 'linear-gradient(90deg, transparent, rgba(52,211,153,0.4), transparent)'
          : `linear-gradient(90deg, transparent, ${meta.color}66, transparent)`,
        borderRadius: 1,
      }} />

      {/* XP flash */}
      <AnimatePresence>
        {showXPFlash && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.7 }}
            animate={{ opacity: 1, y: -36, scale: 1 }}
            exit={{ opacity: 0, y: -52, scale: 0.8 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            style={{
              position: 'absolute', top: 0, right: 16, zIndex: 30,
              background: 'linear-gradient(135deg, #F59E0B, #FCD34D)',
              color: '#1a0a00', fontWeight: 900, fontSize: 12,
              padding: '4px 11px', borderRadius: 100,
              boxShadow: '0 4px 20px rgba(245,158,11,0.55)',
              pointerEvents: 'none', whiteSpace: 'nowrap',
            }}
          >
            +{xpValue} XP ⚡
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: isCompleted ? 'rgba(52,211,153,0.1)' : `${meta.color}18`,
          border: `1px solid ${isCompleted ? 'rgba(52,211,153,0.25)' : `${meta.color}35`}`,
          color: isCompleted ? '#34D399' : meta.color,
          padding: '3px 10px', borderRadius: 100,
          fontSize: 10.5, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase',
        }}>
          {isCompleted ? '✓' : meta.emoji} {isCompleted ? 'Completed!' : meta.label}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {energyDots(activity.energy)}
          <motion.button
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.88 }}
            onClick={handleCheck}
            style={{
              width: 26, height: 26, borderRadius: '50%',
              border: 'none', cursor: 'pointer',
              background: isCompleted ? 'rgba(52,211,153,0.18)' : 'rgba(255,255,255,0.06)',
              border: isCompleted ? '1.5px solid rgba(52,211,153,0.45)' : '1.5px solid rgba(255,255,255,0.1)',
              color: isCompleted ? '#34D399' : 'rgba(255,255,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700,
              transition: 'all 0.2s',
              flexShrink: 0,
            }}
            title={isCompleted ? 'Undo' : `+${xpValue} XP`}
          >
            {isCompleted ? '✓' : '○'}
          </motion.button>
        </div>
      </div>

      {/* Title */}
      <h3 style={{
        color: isCompleted ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.95)',
        fontSize: featured ? 18 : 15,
        fontWeight: 700, lineHeight: 1.3,
        marginBottom: 9, letterSpacing: -0.2,
        textDecoration: isCompleted ? 'line-through' : 'none',
        textDecorationColor: 'rgba(52,211,153,0.35)',
      }}>
        {activity.title}
      </h3>

      {/* Meta pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        <span style={{ color: '#64748b', fontSize: 11, display: 'flex', alignItems: 'center', gap: 3 }}>
          📍 {activity.location}
        </span>
        <span style={{ color: '#64748b', fontSize: 11 }}>·</span>
        <span style={{ color: '#64748b', fontSize: 11 }}>⏱ {activity.duration}</span>
        <span style={{ color: '#64748b', fontSize: 11 }}>·</span>
        <span style={{ color: '#4ADE80', fontSize: 11, fontWeight: 600 }}>{activity.cost}</span>
        <span style={{
          marginLeft: 'auto', color: '#F59E0B', fontSize: 10.5, fontWeight: 700,
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.18)',
          padding: '1px 7px', borderRadius: 100,
        }}>
          +{xpValue} XP
        </span>
      </div>

      {/* Description */}
      <p style={{
        color: isCompleted ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.58)',
        fontSize: 12.5, lineHeight: 1.65,
      }}>
        {activity.description}
      </p>

      {/* Expanded tips */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              marginTop: 14,
              background: 'rgba(255,255,255,0.035)',
              borderRadius: 12, padding: '12px 14px',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <p style={{ color: '#F59E0B', fontSize: 11, fontWeight: 700, marginBottom: 5, display: 'flex', alignItems: 'center', gap: 5 }}>
                💡 Local Tips
              </p>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12.5, lineHeight: 1.65 }}>
                {activity.tips}
              </p>
            </div>
            {activity.distance && activity.distance !== '0' && (
              <p style={{ color: '#475569', fontSize: 11.5, marginTop: 9, paddingLeft: 2 }}>
                🚗 {activity.distance} from El Dorado Hills
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expand chevron */}
      <motion.div
        animate={{ rotate: expanded ? 90 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: 'absolute', bottom: 10, right: 14,
          color: 'rgba(255,255,255,0.18)', fontSize: 16,
        }}
      >
        ›
      </motion.div>
    </motion.div>
  );
}
