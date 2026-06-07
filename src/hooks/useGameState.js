import { useState, useEffect, useCallback } from 'react';

// XP values per category
export const XP_VALUES = {
  chill: 50,
  active: 100,
  adventurous: 150,
  social: 75,
  creative: 75,
  daytrip: 200,
};

// Evolution stages
export const KITTY_STAGES = [
  {
    level: 0, name: 'Sleepy Egg', minXP: 0, maxXP: 99,
    emoji: '🥚',
    message: 'Start an adventure to hatch me!',
    color: '#94a3b8',
    aura: 'none',
  },
  {
    level: 1, name: 'Tiny Kitten', minXP: 100, maxXP: 299,
    emoji: '🐱',
    message: "Meow! I'm awake! Let's explore!",
    color: '#F9A8D4',
    aura: 'rgba(249,168,212,0.15)',
  },
  {
    level: 2, name: 'Happy Kitten', minXP: 300, maxXP: 549,
    emoji: '😺',
    message: "We're on a streak! Love these adventures!",
    color: '#86EFAC',
    aura: 'rgba(134,239,172,0.15)',
  },
  {
    level: 3, name: 'Cool Cat', minXP: 550, maxXP: 849,
    emoji: '😎',
    message: "Look at us go! Unstoppable duo! 🌟",
    color: '#67E8F9',
    aura: 'rgba(103,232,249,0.2)',
  },
  {
    level: 4, name: 'Adventure Cat', minXP: 850, maxXP: 1199,
    emoji: '🐈',
    message: "ADVENTURE CAT MODE ACTIVATED! 🏔️⚡",
    color: '#FCA5A5',
    aura: 'rgba(252,165,165,0.25)',
  },
  {
    level: 5, name: '✨ Legend Cat ✨', minXP: 1200, maxXP: Infinity,
    emoji: '🦁',
    message: "LEGENDARY! You two are unstoppable! 👑",
    color: '#FDE68A',
    aura: 'rgba(253,224,138,0.3)',
  },
];

export const getKittyStage = (xp) =>
  KITTY_STAGES.slice().reverse().find(s => xp >= s.minXP) || KITTY_STAGES[0];

function getStorageKey(month, year) {
  return `adventures_game_${year}_${month}`;
}

export function useGameState(month, year) {
  const storageKey = getStorageKey(month, year);

  const loadState = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : { xp: 0, completed: [], lastXPGain: null };
    } catch {
      return { xp: 0, completed: [], lastXPGain: null };
    }
  };

  const [state, setState] = useState(loadState);
  const [xpFlash, setXpFlash] = useState(null); // { amount, id }
  const [justEvolved, setJustEvolved] = useState(false);

  // Reload when month/year changes
  useEffect(() => {
    setState(loadState());
  }, [storageKey]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {}
  }, [state, storageKey]);

  const completeActivity = useCallback((activityId, category) => {
    if (state.completed.includes(activityId)) return;

    const xpGain = XP_VALUES[category] || 50;
    const prevStage = getKittyStage(state.xp);

    setState(prev => {
      const newXP = prev.xp + xpGain;
      const newState = {
        ...prev,
        xp: newXP,
        completed: [...prev.completed, activityId],
        lastXPGain: { amount: xpGain, id: activityId, ts: Date.now() },
      };
      return newState;
    });

    // Flash XP gain
    setXpFlash({ amount: xpGain, id: activityId });
    setTimeout(() => setXpFlash(null), 1800);

    // Check evolution
    const newStage = getKittyStage(state.xp + xpGain);
    if (newStage.level > prevStage.level) {
      setJustEvolved(true);
      setTimeout(() => setJustEvolved(false), 3000);
    }
  }, [state]);

  const uncompleteActivity = useCallback((activityId, category) => {
    const xpLoss = XP_VALUES[category] || 50;
    setState(prev => ({
      ...prev,
      xp: Math.max(0, prev.xp - xpLoss),
      completed: prev.completed.filter(id => id !== activityId),
    }));
  }, []);

  const resetState = useCallback(() => {
    const fresh = { xp: 0, completed: [], lastXPGain: null };
    localStorage.setItem(storageKey, JSON.stringify(fresh));
    setState(fresh);
    setJustEvolved(false);
    setXpFlash(null);
  }, [storageKey]);

  const isCompleted = useCallback((activityId) =>
    state.completed.includes(activityId), [state.completed]);

  const kittyStage = getKittyStage(state.xp);
  const nextStage = KITTY_STAGES[kittyStage.level + 1] || null;
  const xpIntoStage = state.xp - kittyStage.minXP;
  const xpNeeded = nextStage ? nextStage.minXP - kittyStage.minXP : 1;
  const progress = nextStage ? Math.min(1, xpIntoStage / xpNeeded) : 1;

  return {
    xp: state.xp,
    completed: state.completed,
    completedCount: state.completed.length,
    kittyStage,
    nextStage,
    progress,
    xpIntoStage,
    xpNeeded,
    completeActivity,
    uncompleteActivity,
    isCompleted,
    resetState,
    xpFlash,
    justEvolved,
  };
}
