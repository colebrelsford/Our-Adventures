import { useState, useEffect } from 'react';

// Scaffold for real-time local event discovery
// Plug in API keys to activate each source

const API_CONFIG = {
  ticketmaster: {
    key: import.meta.env.VITE_TICKETMASTER_KEY || null,
    endpoint: 'https://app.ticketmaster.com/discovery/v2/events.json',
  },
  eventbrite: {
    key: import.meta.env.VITE_EVENTBRITE_KEY || null,
    endpoint: 'https://www.eventbriteapi.com/v3/events/search/',
  },
  googlePlaces: {
    key: import.meta.env.VITE_GOOGLE_PLACES_KEY || null,
    endpoint: 'https://maps.googleapis.com/maps/api/place/nearbysearch/json',
  },
};

// El Dorado Hills center coordinates
const EDH_COORDS = { lat: 38.6826, lng: -121.0771 };

// Fallback curated events when APIs aren't connected
const FALLBACK_EVENTS = [
  { title: 'Folsom Live Music at Lake Natoma Inn', date: 'Check website', type: 'Music', source: 'Local', link: '#' },
  { title: 'Sacramento Republic FC Home Game', date: 'See schedule', type: 'Sports', source: 'Local', link: '#' },
  { title: 'Old Sacramento Riverfront Weekend', date: 'Weekends', type: 'Festival', source: 'Local', link: '#' },
  { title: 'Folsom Farmer\'s Market', date: 'Saturdays 8am', type: 'Market', source: 'Local', link: '#' },
  { title: 'EDH Town Center Events', date: 'Monthly', type: 'Community', source: 'Local', link: '#' },
  { title: 'Gold Hill Vineyard Live Music', date: 'Summer Weekends', type: 'Music', source: 'Local', link: '#' },
  { title: 'Folsom Pro Rodeo', date: 'September', type: 'Festival', source: 'Local', link: '#' },
  { title: 'El Dorado Hills Art Hop', date: 'Monthly', type: 'Arts', source: 'Local', link: '#' },
];

async function fetchTicketmasterEvents(month) {
  if (!API_CONFIG.ticketmaster.key) return [];
  const startDate = new Date(new Date().getFullYear(), month - 1, 1).toISOString().split('T')[0];
  const endDate = new Date(new Date().getFullYear(), month, 0).toISOString().split('T')[0];

  try {
    const res = await fetch(
      `${API_CONFIG.ticketmaster.endpoint}?apikey=${API_CONFIG.ticketmaster.key}&latlong=${EDH_COORDS.lat},${EDH_COORDS.lng}&radius=50&unit=miles&startDateTime=${startDate}T00:00:00Z&endDateTime=${endDate}T23:59:59Z&size=10`
    );
    const data = await res.json();
    return (data._embedded?.events || []).map(e => ({
      title: e.name,
      date: e.dates?.start?.localDate,
      type: e.classifications?.[0]?.segment?.name || 'Event',
      source: 'Ticketmaster',
      link: e.url,
      venue: e._embedded?.venues?.[0]?.name,
    }));
  } catch {
    return [];
  }
}

async function fetchEventbriteEvents(month) {
  if (!API_CONFIG.eventbrite.key) return [];
  const start = new Date(new Date().getFullYear(), month - 1, 1).toISOString();
  const end = new Date(new Date().getFullYear(), month, 0).toISOString();

  try {
    const res = await fetch(
      `${API_CONFIG.eventbrite.endpoint}?location.latitude=${EDH_COORDS.lat}&location.longitude=${EDH_COORDS.lng}&location.within=50mi&start_date.range_start=${start}&start_date.range_end=${end}&expand=venue`,
      { headers: { Authorization: `Bearer ${API_CONFIG.eventbrite.key}` } }
    );
    const data = await res.json();
    return (data.events || []).map(e => ({
      title: e.name?.text,
      date: e.start?.local?.split('T')[0],
      type: e.category?.name || 'Community',
      source: 'Eventbrite',
      link: e.url,
      venue: e.venue?.name,
    }));
  } catch {
    return [];
  }
}

export function useLocalEvents(month) {
  const [events, setEvents] = useState(FALLBACK_EVENTS);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const hasAnyKey = API_CONFIG.ticketmaster.key || API_CONFIG.eventbrite.key;
    if (!hasAnyKey) {
      setEvents(FALLBACK_EVENTS);
      return;
    }

    setLoading(true);
    Promise.all([
      fetchTicketmasterEvents(month),
      fetchEventbriteEvents(month),
    ]).then(([tmEvents, ebEvents]) => {
      const all = [...tmEvents, ...ebEvents];
      if (all.length > 0) {
        setEvents(all);
        setIsLive(true);
      } else {
        setEvents(FALLBACK_EVENTS);
      }
    }).finally(() => setLoading(false));
  }, [month]);

  return { events, loading, isLive };
}

// Export config status for settings display
export const getAPIStatus = () => ({
  ticketmaster: !!API_CONFIG.ticketmaster.key,
  eventbrite: !!API_CONFIG.eventbrite.key,
  googlePlaces: !!API_CONFIG.googlePlaces.key,
});
