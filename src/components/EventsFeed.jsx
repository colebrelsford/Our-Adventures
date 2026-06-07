import { motion } from 'framer-motion';

const EVENT_TYPE_COLORS = {
  Music: '#EC4899',
  Sports: '#34D399',
  Festival: '#F59E0B',
  Market: '#60A5FA',
  Community: '#A78BFA',
  Arts: '#FB923C',
  Local: '#94a3b8',
};

export default function EventsFeed({ events, loading, isLive }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>
          📡 Area Events
        </h3>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          fontSize: 10, color: isLive ? '#34D399' : '#64748b',
          background: isLive ? 'rgba(52,211,153,0.1)' : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isLive ? 'rgba(52,211,153,0.3)' : 'rgba(255,255,255,0.1)'}`,
          padding: '3px 10px', borderRadius: 100,
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: isLive ? '#34D399' : '#64748b',
            animation: isLive ? 'pulse 1.5s infinite' : 'none',
          }} />
          {isLive ? 'Live' : 'Curated'}
        </span>
      </div>

      {loading && (
        <div style={{ color: '#64748b', fontSize: 13, textAlign: 'center', padding: 20 }}>
          Finding events near you...
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {events.slice(0, 6).map((event, i) => {
          const typeColor = EVENT_TYPE_COLORS[event.type] || '#94a3b8';
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{
                width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                background: typeColor, boxShadow: `0 0 6px ${typeColor}`,
              }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  color: 'rgba(255,255,255,0.85)', fontSize: 12,
                  fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {event.title}
                </p>
                <p style={{ color: '#64748b', fontSize: 11 }}>
                  {event.date || 'See details'} {event.venue ? `· ${event.venue}` : ''}
                </p>
              </div>
              <span style={{
                color: typeColor, fontSize: 10, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: 0.5, flexShrink: 0,
              }}>
                {event.type}
              </span>
            </motion.div>
          );
        })}
      </div>

      {!isLive && (
        <div style={{
          marginTop: 16, padding: '12px 14px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 12, border: '1px dashed rgba(255,255,255,0.1)',
        }}>
          <p style={{ color: '#475569', fontSize: 11, lineHeight: 1.6 }}>
            🔑 Add API keys to <code style={{ color: '#60A5FA' }}>.env</code> to get live event data from Ticketmaster & Eventbrite.
            See <code style={{ color: '#60A5FA' }}>src/hooks/useLocalEvents.js</code>
          </p>
        </div>
      )}
    </div>
  );
}
