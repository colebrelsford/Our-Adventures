import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getMonthActivities, getActivityForDay, CATEGORY_META } from '../data/activities';
import { getMonthDayTrips } from '../data/daytrips';
import { getHolidayForDay, getSeasonalEvents } from '../data/holidays';
import { useLocalEvents } from '../hooks/useLocalEvents';
import { useGameState } from '../hooks/useGameState';
import { useWeather } from '../hooks/useWeather';
import ActivityCard from './ActivityCard';
import DayTripCard from './DayTripCard';
import MonthCalendar from './MonthCalendar';
import EventsFeed from './EventsFeed';
import KittyCompanion from './KittyCompanion';
import WeatherWidget from './WeatherWidget';
import SocialTrends from './SocialTrends';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTH_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const FILTERS = [
  { key: 'all',         label: 'All',         emoji: '✦', color: null },
  { key: 'chill',       label: 'Chill',       emoji: '🌙', color: '#7B6CF6' },
  { key: 'active',      label: 'Active',      emoji: '⚡', color: '#34D399' },
  { key: 'adventurous', label: 'Adventure',   emoji: '🏔️', color: '#F59E0B' },
  { key: 'social',      label: 'Social',      emoji: '✨', color: '#EC4899' },
  { key: 'creative',    label: 'Creative',    emoji: '🎨', color: '#60A5FA' },
];

const TABS = [
  { key: 'month',    label: 'Activities', icon: '📋' },
  { key: 'daytrips', label: 'Day Trips',  icon: '🗺️' },
  { key: 'trends',   label: 'Trending',   icon: '🔥' },
];

/* ─── Section wrapper ─── */
function Panel({ children, style = {} }) {
  return (
    <div style={{
      background: 'rgba(10,16,30,0.88)',
      backdropFilter: 'blur(28px)',
      border: '1px solid rgba(255,255,255,0.065)',
      borderRadius: 22,
      boxShadow: '0 8px 40px rgba(0,0,0,0.45)',
      ...style,
    }}>
      {children}
    </div>
  );
}

export default function Dashboard() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear]   = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeTab, setActiveTab]       = useState('month');

  const monthData      = getMonthActivities(month);
  const dayTrips       = getMonthDayTrips(month);
  const { events, loading: eventsLoading, isLive } = useLocalEvents(month);
  const seasonalEvents = getSeasonalEvents(month);
  const { weather, forecast, loading: weatherLoading, error: weatherError } = useWeather();

  const {
    xp, completed, completedCount, kittyStage, nextStage, progress,
    xpIntoStage, xpNeeded, completeActivity, uncompleteActivity,
    isCompleted, xpFlash, justEvolved, resetState,
  } = useGameState(month, year);

  const selectedActivity = getActivityForDay(month, selectedDay);
  const holiday          = getHolidayForDay(month, selectedDay);

  // Weather-ranked activities: sort by how well the weather suits each category
  const weatherSorted = useMemo(() => {
    if (!weather?.weights || activeFilter !== 'all') return monthData.activities;
    return [...monthData.activities].sort((a, b) => {
      const wa = weather.weights[a.category] ?? 3;
      const wb = weather.weights[b.category] ?? 3;
      return wb - wa;
    });
  }, [monthData.activities, weather, activeFilter]);

  const filteredActivities = activeFilter === 'all'
    ? weatherSorted
    : monthData.activities.filter(a => a.category === activeFilter);

  const changeMonth = (dir) => {
    let m = month + dir, y = year;
    if (m > 12) { m = 1; y++; }
    if (m < 1)  { m = 12; y--; }
    setMonth(m); setYear(y); setSelectedDay(1);
  };

  const goToday = () => {
    setMonth(today.getMonth() + 1);
    setYear(today.getFullYear());
    setSelectedDay(today.getDate());
  };

  return (
    <div style={{ minHeight: '100vh', color: '#fff', fontFamily: "'Inter', -apple-system, sans-serif", position: 'relative', zIndex: 1 }}>

      {/* ─────────── HEADER ─────────── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(4,8,20,0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '0 32px',
      }}>
        <div style={{ maxWidth: 1540, margin: '0 auto', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 11,
              background: 'linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, flexShrink: 0,
              boxShadow: '0 4px 16px rgba(124,58,237,0.45)',
            }}>🏔️</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, letterSpacing: -0.4, lineHeight: 1.1 }}>Our Adventures</div>
              <div style={{ fontSize: 10, color: '#334155', letterSpacing: 1.2, fontWeight: 600 }}>EL DORADO HILLS, CA</div>
            </div>
          </div>

          {/* Kitty status pill */}
          <motion.div
            animate={{ boxShadow: [`0 0 0 0 ${kittyStage.color}00`, `0 0 18px 1px ${kittyStage.color}44`, `0 0 0 0 ${kittyStage.color}00`] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(10,16,30,0.9)',
              border: `1px solid ${kittyStage.color}30`,
              borderRadius: 100, padding: '7px 18px 7px 10px',
              cursor: 'default',
            }}
          >
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: `${kittyStage.color}18`,
              border: `1.5px solid ${kittyStage.color}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16,
            }}>
              {/* Mini cat face */}
              {['🥚','🐱','😺','😎','🐈','🦁'][kittyStage.level]}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: kittyStage.color, lineHeight: 1.1 }}>{kittyStage.name}</div>
              <div style={{ fontSize: 10, color: '#475569' }}>{xp} XP · {completedCount} done</div>
            </div>
          </motion.div>

          {/* Month nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => changeMonth(-1)}
              style={{ all: 'unset', cursor: 'pointer', width: 34, height: 34, borderRadius: 9, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: 18 }}>
              ‹
            </motion.button>
            <div style={{ textAlign: 'center', minWidth: 130 }}>
              <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: -0.8, lineHeight: 1.1 }}>{MONTHS[month - 1]}</div>
              <div style={{ fontSize: 11, color: '#334155' }}>{year}</div>
            </div>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => changeMonth(1)}
              style={{ all: 'unset', cursor: 'pointer', width: 34, height: 34, borderRadius: 9, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: 18 }}>
              ›
            </motion.button>
          </div>

          {/* Today + seasonal */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {seasonalEvents.slice(0, 2).map((e, i) => (
                <span key={i} style={{
                  color: '#475569', fontSize: 10, fontWeight: 500,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  padding: '4px 10px', borderRadius: 100,
                  display: 'none', // Hide on smaller viewports — shown at full width
                }}>
                  {e}
                </span>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={goToday}
              style={{
                all: 'unset', cursor: 'pointer',
                background: 'linear-gradient(135deg, rgba(124,58,237,0.25) 0%, rgba(30,64,175,0.25) 100%)',
                border: '1px solid rgba(124,58,237,0.35)',
                borderRadius: 10, padding: '8px 18px',
                fontSize: 12.5, fontWeight: 700, color: '#c4b5fd',
              }}>
              Today
            </motion.button>
          </div>
        </div>

        {/* Theme strip */}
        <div style={{
          maxWidth: 1540, margin: '0 auto',
          paddingBottom: 10, display: 'flex',
          alignItems: 'center', gap: 16, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#F59E0B', fontSize: 10, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>
              {MONTH_SHORT[month-1]}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12.5, fontWeight: 600 }}>{monthData.theme}</span>
            <span style={{ color: '#1e293b', fontSize: 12 }}>·</span>
            <span style={{ color: '#475569', fontSize: 11 }}>🌡️ {monthData.weather}</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {seasonalEvents.slice(0, 3).map((e, i) => (
              <span key={i} style={{
                color: '#334155', fontSize: 10,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.04)',
                padding: '2px 9px', borderRadius: 100,
              }}>
                {e}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ─────────── MAIN GRID ─────────── */}
      <main style={{ maxWidth: 1540, margin: '0 auto', padding: '24px 32px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 300px', gap: 22 }}>

          {/* ══════════ LEFT ══════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Calendar */}
            <Panel style={{ padding: '18px 16px 20px' }}>
              <MonthCalendar
                month={month} year={year}
                selectedDay={selectedDay}
                onSelectDay={setSelectedDay}
                completedIds={completed}
              />
            </Panel>

            {/* Weather */}
            <WeatherWidget weather={weather} forecast={forecast} loading={weatherLoading} error={weatherError} />

            {/* Today's Activity */}
            <AnimatePresence mode="wait">
              {selectedActivity && (
                <motion.div
                  key={`${month}-${selectedDay}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <Panel style={{ padding: '18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <div>
                        <p style={{ color: '#F59E0B', fontSize: 10, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 3 }}>
                          {MONTHS[month-1]} {selectedDay}
                        </p>
                        <h2 style={{ color: '#fff', fontSize: 14, fontWeight: 800, letterSpacing: -0.2 }}>Today's Adventure</h2>
                      </div>
                      {holiday && (
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 20 }}>{holiday.emoji}</div>
                          <div style={{ color: '#EC4899', fontSize: 9.5, fontWeight: 700, marginTop: 2 }}>{holiday.name}</div>
                        </div>
                      )}
                    </div>
                    <ActivityCard
                      activity={selectedActivity}
                      featured
                      isCompleted={isCompleted(selectedActivity.id)}
                      onComplete={completeActivity}
                      onUncomplete={uncompleteActivity}
                      xpFlash={xpFlash}
                    />
                  </Panel>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Events Feed */}
            <Panel style={{ padding: '18px' }}>
              <EventsFeed events={events} loading={eventsLoading} isLive={isLive} />
            </Panel>
          </div>

          {/* ══════════ CENTER ══════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>

            {/* Tab Bar */}
            <div style={{
              display: 'flex', gap: 3,
              background: 'rgba(10,16,30,0.9)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16, padding: 5,
              backdropFilter: 'blur(20px)',
            }}>
              {TABS.map(tab => (
                <motion.button
                  key={tab.key}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    all: 'unset', flex: 1, cursor: 'pointer',
                    padding: '10px 16px', borderRadius: 12,
                    fontWeight: 700, fontSize: 13, textAlign: 'center',
                    background: activeTab === tab.key
                      ? 'rgba(255,255,255,0.07)'
                      : 'transparent',
                    color: activeTab === tab.key ? '#fff' : '#475569',
                    boxShadow: activeTab === tab.key ? 'inset 0 1px 0 rgba(255,255,255,0.05)' : 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{ marginRight: 6 }}>{tab.icon}</span>{tab.label}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">

              {/* ── ACTIVITIES ── */}
              {activeTab === 'month' && (
                <motion.div key="month" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>

                  {/* Weather ranking notice */}
                  {weather && activeFilter === 'all' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '9px 14px', marginBottom: 12,
                        background: `${weather.mood.color}0e`,
                        border: `1px solid ${weather.mood.color}22`,
                        borderRadius: 12,
                      }}
                    >
                      <span style={{ fontSize: 16 }}>{weather.mood.emoji}</span>
                      <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12 }}>
                        <strong style={{ color: weather.mood.color }}>{weather.tempF}°F · {weather.mood.label}</strong>
                        {' '}— activities sorted for today's weather
                      </span>
                    </motion.div>
                  )}

                  {/* Progress bar */}
                  <Panel style={{ padding: '14px 18px', marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{ fontSize: 24 }}>
                        {['🥚','🐱','😺','😎','🐈','🦁'][kittyStage.level]}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12.5, fontWeight: 700 }}>
                            {completedCount} / {monthData.activities.length} this month
                          </span>
                          <span style={{ color: '#F59E0B', fontSize: 12, fontWeight: 700 }}>{xp} XP</span>
                        </div>
                        <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
                          <motion.div
                            animate={{ width: `${(completedCount / monthData.activities.length) * 100}%` }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            style={{ height: '100%', borderRadius: 100, background: `linear-gradient(90deg, ${kittyStage.color}77, ${kittyStage.color})` }}
                          />
                        </div>
                      </div>
                    </div>
                  </Panel>

                  {/* Filters */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                    {FILTERS.map(f => {
                      const isActive = activeFilter === f.key;
                      return (
                        <motion.button
                          key={f.key}
                          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                          onClick={() => setActiveFilter(f.key)}
                          style={{
                            all: 'unset', cursor: 'pointer',
                            padding: '6px 14px', borderRadius: 100,
                            fontSize: 12, fontWeight: 600,
                            background: isActive
                              ? (f.color ? `${f.color}20` : 'rgba(255,255,255,0.09)')
                              : 'rgba(255,255,255,0.04)',
                            color: isActive ? (f.color || '#fff') : '#475569',
                            border: isActive
                              ? `1px solid ${f.color ? `${f.color}45` : 'rgba(255,255,255,0.18)'}`
                              : '1px solid rgba(255,255,255,0.05)',
                            transition: 'all 0.18s',
                          }}
                        >
                          {f.emoji} {f.label}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Card grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {filteredActivities.map((activity, i) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <ActivityCard
                          activity={activity}
                          isCompleted={isCompleted(activity.id)}
                          onComplete={completeActivity}
                          onUncomplete={uncompleteActivity}
                          xpFlash={xpFlash}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── DAY TRIPS ── */}
              {activeTab === 'daytrips' && (
                <motion.div key="daytrips" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <Panel style={{ padding: '14px 18px', marginBottom: 16 }}>
                    <p style={{ color: '#FB923C', fontSize: 13, fontWeight: 700, marginBottom: 3 }}>
                      🗺️ {MONTHS[month-1]} Day Trips from El Dorado Hills
                    </p>
                    <p style={{ color: '#475569', fontSize: 11.5 }}>
                      All under 4 hours. Click any card to expand highlights &amp; planning tips.
                    </p>
                  </Panel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {dayTrips.length > 0
                      ? dayTrips.map((trip, i) => <DayTripCard key={trip.id} trip={trip} index={i} />)
                      : <div style={{ textAlign: 'center', color: '#334155', padding: 48 }}>No day trips yet for this month.</div>
                    }
                  </div>
                </motion.div>
              )}

              {/* ── TRENDING ── */}
              {activeTab === 'trends' && (
                <motion.div key="trends" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <SocialTrends />
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* ══════════ RIGHT ══════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Kitty companion */}
            <KittyCompanion
              kittyStage={kittyStage} nextStage={nextStage}
              xp={xp} progress={progress}
              xpIntoStage={xpIntoStage} xpNeeded={xpNeeded}
              completedCount={completedCount} justEvolved={justEvolved}
              onReset={resetState}
            />

            {/* XP Guide */}
            <Panel style={{ padding: '18px 20px' }}>
              <p style={{ color: '#334155', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14 }}>
                XP Rewards
              </p>
              {[
                { emoji: '🌙', label: 'Chill',       xp: 50,  color: '#7B6CF6' },
                { emoji: '✨', label: 'Social',      xp: 75,  color: '#EC4899' },
                { emoji: '🎨', label: 'Creative',    xp: 75,  color: '#60A5FA' },
                { emoji: '⚡', label: 'Active',      xp: 100, color: '#34D399' },
                { emoji: '🏔️', label: 'Adventure',  xp: 150, color: '#F59E0B' },
                { emoji: '🗺️', label: 'Day Trip',   xp: 200, color: '#FB923C' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 }}>
                  <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
                    {item.emoji} <span style={{ marginLeft: 4 }}>{item.label}</span>
                  </span>
                  <span style={{
                    color: item.color, fontSize: 11.5, fontWeight: 700,
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}28`,
                    padding: '2px 9px', borderRadius: 100,
                  }}>
                    +{item.xp}
                  </span>
                </div>
              ))}
            </Panel>

            {/* Evolution Roadmap */}
            <Panel style={{ padding: '18px 20px' }}>
              <p style={{ color: '#334155', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14 }}>
                Evolution Path
              </p>
              {[
                { emoji: '🥚', name: 'Sleepy Egg',     xp: 0,    color: '#94a3b8' },
                { emoji: '🐱', name: 'Tiny Kitten',    xp: 100,  color: '#F9A8D4' },
                { emoji: '😺', name: 'Happy Kitten',   xp: 300,  color: '#86EFAC' },
                { emoji: '😎', name: 'Cool Cat',       xp: 550,  color: '#67E8F9' },
                { emoji: '🐈', name: 'Adventure Cat',  xp: 850,  color: '#FCA5A5' },
                { emoji: '🦁', name: '✨ Legend Cat',  xp: 1200, color: '#FDE68A' },
              ].map((stage) => {
                const unlocked = xp >= stage.xp;
                const isCurrent = kittyStage.minXP === stage.xp;
                return (
                  <div key={stage.name} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 11, opacity: unlocked ? 1 : 0.3 }}>
                    <span style={{ fontSize: 18, width: 26, textAlign: 'center', filter: unlocked ? 'none' : 'grayscale(1)' }}>{stage.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: unlocked ? stage.color : '#334155', fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>{stage.name}</div>
                      <div style={{ color: '#1e293b', fontSize: 10 }}>{stage.xp} XP</div>
                    </div>
                    {isCurrent && <div style={{ width: 6, height: 6, borderRadius: '50%', background: stage.color, boxShadow: `0 0 8px ${stage.color}` }} />}
                    {unlocked && !isCurrent && <span style={{ color: '#34D399', fontSize: 13 }}>✓</span>}
                  </div>
                );
              })}
            </Panel>
          </div>

        </div>
      </main>

      {/* Energy legend */}
      <div style={{
        position: 'fixed', bottom: 20, left: 24, zIndex: 40,
        background: 'rgba(4,8,20,0.92)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 12, padding: '9px 14px',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <p style={{ color: '#1e293b', fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase' }}>Energy</p>
        {[{ label: 'Low', d: 1 }, { label: 'Mid', d: 2 }, { label: 'High', d: 3 }].map(e => (
          <div key={e.d} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[1,2,3].map(i => (
                <div key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: i <= e.d ? '#F59E0B' : 'rgba(255,255,255,0.08)' }} />
              ))}
            </div>
            <span style={{ color: '#334155', fontSize: 10.5, fontWeight: 500 }}>{e.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
