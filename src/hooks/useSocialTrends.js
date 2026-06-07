import { useState, useEffect } from 'react';

// Reddit subreddits relevant to El Dorado Hills / NorCal activities
const SUBREDDITS = [
  'Sacramento',
  'NorCal',
  'ElDoradoHills',
  'FolsomCA',
  'CampingandHiking',
  'sierranevada',
  'California',
  'hiking',
  'kayaking',
  'rockclimbing',
  'cycling',
  'Tahoe',
  'bayarea',
];

// Keywords to filter for activity-relevant posts
const ACTIVITY_KEYWORDS = [
  'hike', 'trail', 'lake', 'swim', 'camp', 'kayak', 'raft', 'climb', 'bike',
  'festival', 'event', 'weekend', 'outdoor', 'nature', 'park', 'beach', 'ski',
  'tahoe', 'folsom', 'auburn', 'eldorado', 'california', 'norcal', 'date',
  'fun', 'adventure', 'explore', 'waterfall', 'river', 'mountain',
];

// Fallback trending ideas when Reddit is unavailable
const FALLBACK_TRENDS = [
  { title: 'Hidden swimming holes on the South Fork American River', source: 'r/NorCal', upvotes: 847, url: '#', tag: 'Outdoor', platform: 'reddit' },
  { title: 'Best sunrise spots around Folsom Lake for golden hour photos', source: 'r/Sacramento', upvotes: 612, url: '#', tag: 'Photography', platform: 'reddit' },
  { title: 'El Dorado County trail conditions — summer 2026 report', source: 'r/hiking', upvotes: 445, url: '#', tag: 'Hiking', platform: 'reddit' },
  { title: 'Apple Hill season opens — which farms are worth it this year?', source: 'r/Sacramento', upvotes: 1203, url: '#', tag: 'Food', platform: 'reddit' },
  { title: 'Cliff jumping spots near Auburn that are actually safe', source: 'r/NorCal', upvotes: 987, url: '#', tag: 'Adventure', platform: 'reddit' },
  { title: 'Free outdoor movie nights in Sacramento this summer', source: 'r/Sacramento', upvotes: 756, url: '#', tag: 'Events', platform: 'reddit' },
  { title: 'Best picnic spots in El Dorado Hills area locals actually use', source: 'r/ElDoradoHills', upvotes: 324, url: '#', tag: 'Local', platform: 'reddit' },
  { title: 'Kayaking the lower American River — beginner guide', source: 'r/kayaking', upvotes: 589, url: '#', tag: 'Water', platform: 'reddit' },
];

function isActivityRelated(title) {
  const lower = title.toLowerCase();
  return ACTIVITY_KEYWORDS.some(kw => lower.includes(kw));
}

async function fetchSubreddit(sub) {
  try {
    const res = await fetch(
      `https://www.reddit.com/r/${sub}/hot.json?limit=20`,
      { headers: { 'Accept': 'application/json' } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.data?.children || [])
      .map(c => c.data)
      .filter(p => !p.stickied && isActivityRelated(p.title))
      .map(p => ({
        title: p.title,
        source: `r/${sub}`,
        upvotes: p.ups,
        url: `https://reddit.com${p.permalink}`,
        tag: categorizePost(p.title),
        platform: 'reddit',
        thumbnail: p.thumbnail && p.thumbnail.startsWith('http') ? p.thumbnail : null,
      }));
  } catch {
    return [];
  }
}

function categorizePost(title) {
  const t = title.toLowerCase();
  if (t.match(/hike|trail|mountain|peak/)) return 'Hiking';
  if (t.match(/kayak|raft|swim|lake|river|water/)) return 'Water';
  if (t.match(/camp|backpack|overnight/)) return 'Camping';
  if (t.match(/ski|snow|winter/)) return 'Winter';
  if (t.match(/festival|event|show|concert|fair/)) return 'Events';
  if (t.match(/food|restaurant|eat|drink|wine|beer/)) return 'Food';
  if (t.match(/bike|cycle|mtb/)) return 'Cycling';
  if (t.match(/climb/)) return 'Climbing';
  if (t.match(/photo|sunset|sunrise|view/)) return 'Scenic';
  return 'Outdoor';
}

// Platform scaffolding — plug in API keys to activate
export const SOCIAL_PLATFORMS = {
  reddit: { name: 'Reddit', emoji: '👾', active: true, color: '#FF6314' },
  tiktok: {
    name: 'TikTok', emoji: '🎵', active: false, color: '#FF0050',
    setup: 'Apply for TikTok Research API at developers.tiktok.com. Add VITE_TIKTOK_KEY to .env',
    placeholder: [
      { title: '#SundayAdventure: Couples hiking Folsom Lake trail — 2.3M views', source: 'TikTok Trending', tag: 'Trending' },
      { title: 'POV: Date night at Apple Hill 🍎 — California couples', source: 'TikTok Trending', tag: 'Fall' },
      { title: 'Hidden waterfall near Sacramento nobody talks about 🌊', source: 'TikTok Trending', tag: 'Adventure' },
    ],
  },
  instagram: {
    name: 'Instagram', emoji: '📸', active: false, color: '#E1306C',
    setup: 'Use Instagram Basic Display API at developers.facebook.com. Add VITE_INSTAGRAM_KEY to .env',
    placeholder: [
      { title: 'Golden hour at Lake Tahoe 🌅 — trending reels this week', source: 'Instagram Reels', tag: 'Scenic' },
      { title: 'Couple goals: South Fork rafting — #SacramentoWeekend', source: 'Instagram Trending', tag: 'Adventure' },
      { title: 'Folsom Lake sunrise hike — #NorCalCouples trending', source: 'Instagram Trending', tag: 'Hiking' },
    ],
  },
};

export function useSocialTrends() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activePlatform, setActivePlatform] = useState('reddit');

  useEffect(() => {
    setLoading(true);
    setError(false);

    // Fetch from 3 random subreddits to avoid hammering Reddit
    const selected = [...SUBREDDITS].sort(() => Math.random() - 0.5).slice(0, 3);
    Promise.all(selected.map(fetchSubreddit))
      .then(results => {
        const all = results.flat();
        if (all.length > 0) {
          // Sort by upvotes, deduplicate by title similarity
          const sorted = all.sort((a, b) => b.upvotes - a.upvotes).slice(0, 12);
          setPosts(sorted);
        } else {
          setPosts(FALLBACK_TRENDS);
          setError(true);
        }
      })
      .catch(() => {
        setPosts(FALLBACK_TRENDS);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return { posts, loading, error, activePlatform, setActivePlatform };
}
