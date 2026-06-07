import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const DRIVE_COLOR = (hrs) => {
  const h = parseFloat(hrs);
  if (h <= 1.5) return '#4ADE80';
  if (h <= 2.5) return '#FBBF24';
  return '#F87171';
};

export default function DayTripCard({ trip, index }) {
  const [expanded, setExpanded] = useState(false);
  const driveColor = DRIVE_COLOR(trip.drive);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.07, duration: 0.3 }}
      whileHover={{ y: -3, scale: 1.008 }}
      onClick={() => setExpanded(!expanded)}
      style={{
        background: 'rgba(10,18,32,0.88)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(251,146,60,0.14)',
        borderRadius: 18,
        padding: '20px 22px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
      }}
    >
      {/* Accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent 0%, rgba(251,146,60,0.55) 40%, rgba(245,158,11,0.55) 60%, transparent 100%)',
      }} />

      {/* Inner glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 60,
        background: 'linear-gradient(180deg, rgba(251,146,60,0.05) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: 'rgba(251,146,60,0.1)',
          border: '1px solid rgba(251,146,60,0.22)',
          color: '#FB923C', padding: '3px 11px', borderRadius: 100,
          fontSize: 10, fontWeight: 800, letterSpacing: 0.8, textTransform: 'uppercase',
        }}>
          🗺️ Day Trip #{index + 1}
        </span>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: '#4ADE80', fontSize: 12, fontWeight: 700 }}>{trip.cost}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', marginTop: 2 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: driveColor }} />
            <span style={{ color: driveColor, fontSize: 11, fontWeight: 600 }}>{trip.drive} drive</span>
          </div>
        </div>
      </div>

      {/* Title + location */}
      <h3 style={{
        color: 'rgba(255,255,255,0.95)', fontSize: 17, fontWeight: 800,
        lineHeight: 1.25, marginBottom: 5, letterSpacing: -0.3,
      }}>
        {trip.title}
      </h3>
      <p style={{ color: '#64748b', fontSize: 11.5, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
        📍 {trip.location}
      </p>

      <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12.5, lineHeight: 1.65 }}>
        {trip.description}
      </p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              marginTop: 16,
              background: 'rgba(251,146,60,0.05)',
              borderRadius: 12, padding: '14px 16px',
              border: '1px solid rgba(251,146,60,0.12)',
            }}>
              <p style={{ color: '#FB923C', fontSize: 11, fontWeight: 700, marginBottom: 10 }}>✨ Highlights</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {trip.highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <span style={{ color: '#F59E0B', fontSize: 12, marginTop: 1, flexShrink: 0 }}>›</span>
                    <span style={{ color: 'rgba(255,255,255,0.72)', fontSize: 12.5, lineHeight: 1.5 }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{
              marginTop: 10, display: 'flex', gap: 10,
              padding: '10px 14px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)',
            }}>
              <div>
                <p style={{ color: '#334155', fontSize: 10, fontWeight: 700, marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.8 }}>Best Time</p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>{trip.bestTime}</p>
              </div>
            </div>
            {trip.note && (
              <div style={{
                marginTop: 10, padding: '9px 12px',
                background: 'rgba(245,158,11,0.07)',
                border: '1px solid rgba(245,158,11,0.18)',
                borderRadius: 10,
              }}>
                <p style={{ color: '#F59E0B', fontSize: 11.5 }}>⚠️ {trip.note}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ rotate: expanded ? 90 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ position: 'absolute', bottom: 12, right: 16, color: 'rgba(255,255,255,0.18)', fontSize: 16 }}
      >
        ›
      </motion.div>
    </motion.div>
  );
}
