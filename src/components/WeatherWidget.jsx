import { motion } from 'framer-motion';

const FORECAST_ICONS = {
  thunder: '⛈️', rain: '🌧️', drizzle: '🌦️', snow: '❄️',
  mist: '🌫️', clear: '☀️', hot: '🔥', clouds: '⛅', overcast: '☁️',
};

function codeToIcon(code, tempF) {
  if (code >= 200 && code < 300) return '⛈️';
  if (code >= 300 && code < 600) return '🌧️';
  if (code >= 600 && code < 700) return '❄️';
  if (code >= 700 && code < 800) return '🌫️';
  if (code === 800) return tempF > 92 ? '🔥' : '☀️';
  if (code === 801 || code === 802) return '⛅';
  return '☁️';
}

export default function WeatherWidget({ weather, forecast, loading, error }) {
  if (loading) {
    return (
      <div style={{
        background: 'rgba(10,16,30,0.88)', border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: 22, padding: '16px 20px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{ fontSize: 18 }}>🌀</motion.div>
        <span style={{ color: '#334155', fontSize: 12 }}>Fetching your forecast…</span>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div style={{
        background: 'rgba(10,16,30,0.6)', border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: 22, padding: '13px 18px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <span style={{ fontSize: 18 }}>🌤️</span>
        <div>
          <p style={{ color: '#334155', fontSize: 11, fontWeight: 600 }}>Weather activating…</p>
          <p style={{ color: '#1e293b', fontSize: 10 }}>API key takes up to 2 hrs — check back soon</p>
        </div>
      </div>
    );
  }

  const { tempF, feelsF, humidity, windMph, mood, desc } = weather;

  return (
    <div style={{
      background: 'rgba(10,16,30,0.88)',
      backdropFilter: 'blur(28px)',
      border: `1px solid ${mood.color}22`,
      borderRadius: 22,
      overflow: 'hidden',
      boxShadow: `0 0 40px ${mood.color}12, 0 8px 32px rgba(0,0,0,0.4)`,
    }}>
      {/* Top accent */}
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${mood.color}88, transparent)` }} />

      <div style={{ padding: '18px 20px' }}>
        {/* Main temp row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div>
            <p style={{ color: '#334155', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>
              El Dorado Hills, CA
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <span style={{ fontSize: 42, fontWeight: 900, lineHeight: 1, color: '#fff', letterSpacing: -2 }}>
                {tempF}°
              </span>
              <span style={{ color: '#475569', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>F</span>
            </div>
            <p style={{ color: '#475569', fontSize: 11.5, marginTop: 3, textTransform: 'capitalize' }}>{desc}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 44, lineHeight: 1 }}>{mood.emoji}</div>
            <div style={{ color: mood.color, fontSize: 11, fontWeight: 700, marginTop: 6 }}>{mood.label}</div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
          {[
            { label: 'Feels Like', value: `${feelsF}°F`, icon: '🌡️' },
            { label: 'Humidity',   value: `${humidity}%`, icon: '💧' },
            { label: 'Wind',       value: `${windMph} mph`, icon: '💨' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'rgba(255,255,255,0.03)', borderRadius: 12,
              padding: '10px 10px', border: '1px solid rgba(255,255,255,0.05)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 16, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{s.value}</div>
              <div style={{ color: '#334155', fontSize: 9.5, marginTop: 2, fontWeight: 600, letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Activity suggestion */}
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: `${mood.color}10`,
            border: `1px solid ${mood.color}25`,
            borderRadius: 12, padding: '10px 14px',
            display: 'flex', alignItems: 'center', gap: 10,
            marginBottom: 14,
          }}
        >
          <span style={{ fontSize: 16, flexShrink: 0 }}>💡</span>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, lineHeight: 1.5 }}>
            {mood.tip}
          </p>
        </motion.div>

        {/* 5-day forecast */}
        {forecast.length > 0 && (
          <div>
            <p style={{ color: '#1e293b', fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>
              5-Day Forecast
            </p>
            <div style={{ display: 'flex', gap: 6 }}>
              {forecast.map((day, i) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  style={{
                    flex: 1, textAlign: 'center',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 12, padding: '10px 4px',
                  }}
                >
                  <p style={{ color: '#475569', fontSize: 9.5, fontWeight: 700, marginBottom: 6, letterSpacing: 0.5 }}>
                    {day.label.split(',')[0]}
                  </p>
                  <div style={{ fontSize: 18, marginBottom: 6 }}>
                    {codeToIcon(day.code, day.tempHigh)}
                  </div>
                  <p style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>{day.tempHigh}°</p>
                  <p style={{ color: '#334155', fontSize: 9.5 }}>{day.tempLow}°</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
