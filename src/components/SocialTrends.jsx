import { motion, AnimatePresence } from 'framer-motion';
import { useSocialTrends, SOCIAL_PLATFORMS } from '../hooks/useSocialTrends';

const TAG_COLORS = {
  Hiking: '#34D399', Water: '#38BDF8', Camping: '#A78BFA', Winter: '#93C5FD',
  Events: '#F472B6', Food: '#FB923C', Cycling: '#FBBF24', Climbing: '#F87171',
  Scenic: '#C084FC', Outdoor: '#6EE7B7', Trending: '#FF6314', Fall: '#F59E0B',
  Adventure: '#F59E0B', Local: '#94a3b8',
};

function UpvoteBar({ count }) {
  const width = Math.min(100, (count / 1200) * 100);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 100 }}>
        <div style={{ width: `${width}%`, height: '100%', background: '#FF6314', borderRadius: 100 }} />
      </div>
      <span style={{ color: '#475569', fontSize: 10, minWidth: 30, textAlign: 'right' }}>
        {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count} ↑
      </span>
    </div>
  );
}

export default function SocialTrends() {
  const { posts, loading, error, activePlatform, setActivePlatform } = useSocialTrends();
  const platform = SOCIAL_PLATFORMS[activePlatform];
  const isScaffold = !SOCIAL_PLATFORMS[activePlatform].active;
  const displayPosts = isScaffold
    ? (SOCIAL_PLATFORMS[activePlatform].placeholder || [])
    : posts;

  return (
    <div style={{
      background: 'rgba(8, 16, 28, 0.82)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 24,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '20px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 800 }}>🔥 Trending Near You</h3>
            <p style={{ color: '#475569', fontSize: 11, marginTop: 3 }}>El Dorado Hills · NorCal · Live social feed</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {!error && !loading && activePlatform === 'reddit' && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontSize: 10, color: '#34D399',
                background: 'rgba(52,211,153,0.1)',
                border: '1px solid rgba(52,211,153,0.25)',
                padding: '3px 8px', borderRadius: 100,
              }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#34D399', animation: 'pulse 1.5s infinite' }} />
                Live
              </span>
            )}
          </div>
        </div>

        {/* Platform Switcher */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
          {Object.entries(SOCIAL_PLATFORMS).map(([key, p]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActivePlatform(key)}
              style={{
                flex: 1, padding: '8px 4px',
                borderRadius: 10, border: 'none', cursor: 'pointer',
                background: activePlatform === key
                  ? `${p.color}22`
                  : 'rgba(255,255,255,0.04)',
                border: activePlatform === key
                  ? `1px solid ${p.color}55`
                  : '1px solid rgba(255,255,255,0.06)',
                color: activePlatform === key ? p.color : '#475569',
                fontSize: 11, fontWeight: 700,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: 16 }}>{p.emoji}</span>
              <span>{p.name}</span>
              {!p.active && <span style={{ fontSize: 8, color: '#334155' }}>Setup →</span>}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0 22px 20px' }}>
        <AnimatePresence mode="wait">
          {loading && activePlatform === 'reddit' ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ padding: '24px 0', textAlign: 'center' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ fontSize: 24, display: 'inline-block', marginBottom: 8 }}
              >
                🔄
              </motion.div>
              <p style={{ color: '#475569', fontSize: 12 }}>Scouring NorCal for fresh ideas...</p>
            </motion.div>
          ) : isScaffold ? (
            <motion.div key="scaffold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{
                padding: '12px 14px', marginBottom: 14,
                background: `${platform.color}11`,
                border: `1px dashed ${platform.color}33`,
                borderRadius: 12,
              }}>
                <p style={{ color: platform.color, fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  {platform.emoji} {platform.name} — Connect to unlock live trends
                </p>
                <p style={{ color: '#475569', fontSize: 11, lineHeight: 1.6 }}>
                  {platform.setup}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {displayPosts.map((post, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 0.6, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{
                      padding: '10px 12px',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)',
                    }}>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, lineHeight: 1.5, marginBottom: 4 }}>
                      {post.title}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#334155', fontSize: 10 }}>{post.source}</span>
                      {post.tag && (
                        <span style={{
                          color: TAG_COLORS[post.tag] || '#94a3b8',
                          background: `${TAG_COLORS[post.tag] || '#94a3b8'}15`,
                          border: `1px solid ${TAG_COLORS[post.tag] || '#94a3b8'}33`,
                          fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 100,
                        }}>{post.tag}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="posts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {displayPosts.slice(0, 8).map((post, i) => {
                  const tagColor = TAG_COLORS[post.tag] || '#94a3b8';
                  return (
                    <motion.a
                      key={i}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      whileHover={{ x: 4 }}
                      style={{
                        display: 'block', textDecoration: 'none',
                        padding: '12px 14px',
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
                        <p style={{
                          color: 'rgba(255,255,255,0.85)', fontSize: 12,
                          fontWeight: 600, lineHeight: 1.4, flex: 1,
                        }}>
                          {post.title.length > 90 ? post.title.slice(0, 90) + '...' : post.title}
                        </p>
                        <span style={{
                          color: tagColor, fontSize: 9, fontWeight: 800, textTransform: 'uppercase',
                          background: `${tagColor}15`, border: `1px solid ${tagColor}30`,
                          padding: '2px 7px', borderRadius: 100, flexShrink: 0,
                        }}>{post.tag}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ color: '#334155', fontSize: 10 }}>{post.source}</span>
                        <div style={{ flex: 1 }}>
                          <UpvoteBar count={post.upvotes} />
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
              <motion.a
                href="https://www.reddit.com/r/Sacramento+NorCal+hiking"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                style={{
                  display: 'block', textDecoration: 'none', marginTop: 12,
                  padding: '10px', textAlign: 'center',
                  background: 'rgba(255,102,20,0.07)',
                  border: '1px solid rgba(255,102,20,0.15)',
                  borderRadius: 10, color: '#FF6314', fontSize: 11, fontWeight: 600,
                }}
              >
                View more on Reddit →
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
