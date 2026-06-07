import { motion } from 'framer-motion';
import { getDaysInMonth, getDay } from 'date-fns';
import { getActivityForDay } from '../data/activities';
import { getHolidayForDay } from '../data/holidays';
import { CATEGORY_META } from '../data/activities';

const DAYS_OF_WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function MonthCalendar({ month, year, selectedDay, onSelectDay, completedIds = [] }) {
  const daysInMonth = getDaysInMonth(new Date(year, month - 1));
  const firstDayOfWeek = getDay(new Date(year, month - 1, 1));
  const today = new Date();
  const isCurrentMonth = today.getMonth() + 1 === month && today.getFullYear() === year;

  const days = [];
  for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div style={{ width: '100%' }}>
      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3, marginBottom: 6 }}>
        {DAYS_OF_WEEK.map((d, i) => (
          <div key={i} style={{
            textAlign: 'center', color: '#334155', fontSize: 10,
            fontWeight: 700, letterSpacing: 1.2, padding: '3px 0',
          }}>
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3 }}>
        {days.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`} />;

          const activity = getActivityForDay(month, day);
          const holiday = getHolidayForDay(month, day);
          const meta = CATEGORY_META[activity?.category];
          const isToday = isCurrentMonth && today.getDate() === day;
          const isSelected = selectedDay === day;
          const isPast = isCurrentMonth && today.getDate() > day;
          const done = activity && completedIds.includes(activity.id);

          return (
            <motion.button
              key={day}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onSelectDay(day)}
              style={{
                all: 'unset',
                aspectRatio: '1',
                borderRadius: 9,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                position: 'relative',
                background: isSelected
                  ? `${meta?.color || '#7C3AED'}22`
                  : isToday
                  ? 'rgba(255,255,255,0.07)'
                  : done
                  ? 'rgba(52,211,153,0.08)'
                  : 'transparent',
                border: isSelected
                  ? `1.5px solid ${meta?.color || '#7C3AED'}55`
                  : isToday
                  ? '1.5px solid rgba(255,255,255,0.18)'
                  : done
                  ? '1px solid rgba(52,211,153,0.2)'
                  : '1px solid transparent',
                opacity: isPast && !isToday ? 0.38 : 1,
                transition: 'all 0.18s',
              }}
            >
              <span style={{
                fontSize: 12,
                fontWeight: isToday ? 800 : isSelected ? 700 : 400,
                color: isSelected ? (meta?.color || '#7C3AED') : isToday ? '#fff' : done ? '#34D399' : 'rgba(255,255,255,0.65)',
                lineHeight: 1,
              }}>
                {day}
              </span>
              {meta && (
                <div style={{
                  width: 4, height: 4, borderRadius: '50%', marginTop: 2,
                  background: done ? '#34D399' : meta.color,
                  boxShadow: done ? '0 0 4px #34D39988' : `0 0 4px ${meta.color}88`,
                }} />
              )}
              {holiday && (
                <div style={{ position: 'absolute', top: 1, right: 2, fontSize: 7 }}>
                  {holiday.emoji}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
