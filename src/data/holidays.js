// US Holidays + California-specific events
export const HOLIDAYS = {
  '1-1': { name: "New Year's Day", emoji: '🎉', activity_hint: 'Start fresh — first hike of the year' },
  '2-14': { name: "Valentine's Day", emoji: '❤️', activity_hint: 'Romantic sunset picnic' },
  '3-17': { name: "St. Patrick's Day", emoji: '🍀', activity_hint: 'Green beer hike' },
  '4-1': { name: "April Fools", emoji: '🃏', activity_hint: 'Plan a surprise adventure' },
  '5-1': { name: "May Day", emoji: '🌸', activity_hint: 'Wildflower walk' },
  '5-26': { name: "Memorial Day (observed)", emoji: '🇺🇸', activity_hint: 'Camping or lake day' },
  '6-19': { name: "Juneteenth", emoji: '✊', activity_hint: 'Cultural exploration day' },
  '7-4': { name: "Fourth of July", emoji: '🎆', activity_hint: 'Fireworks overlook from EDH hills' },
  '9-1': { name: "Labor Day (observed)", emoji: '🇺🇸', activity_hint: 'Last big camping trip of summer' },
  '10-31': { name: "Halloween", emoji: '🎃', activity_hint: 'Spooky night hike in costume' },
  '11-27': { name: "Thanksgiving (observed)", emoji: '🦃', activity_hint: 'Cook together + gratitude walk' },
  '12-25': { name: "Christmas", emoji: '🎄', activity_hint: 'Cozy day + evening drive for lights' },
  '12-31': { name: "New Year's Eve", emoji: '🥂', activity_hint: 'Hilltop fireworks viewing' },
};

// California Seasonal Events
export const SEASONAL_EVENTS = {
  1: ['Whale migration season off Pt. Reyes', 'Ski season in full swing at Tahoe', 'Low crowds everywhere'],
  2: ['Wildflower season begins in foothills', 'Elephant seal pupping at Año Nuevo', 'Valentine\'s Day'],
  3: ['Wildflower super bloom possible', 'Migrating birds at Sacramento NWR', 'Spring break opportunities'],
  4: ['Peak wildflowers', 'Whitewater rafting season opens', 'Farmers markets opening for season'],
  5: ['Folsom Lake water levels rising', 'Apple Hill farms begin opening', 'First beach weather'],
  6: ['Whitewater season peaks', 'Lake swimming ideal', 'Outdoor concert season', 'Shakespeare at Sand Harbor begins'],
  7: ['Peak summer heat — water activities priority', 'Tahoe beaches packed', 'July 4th celebrations'],
  8: ['Perseid meteor shower (Aug 11-13)', 'County fairs throughout Sacramento Valley', 'Last summer push'],
  9: ['Apple Hill season opens (peak Oct)', 'South Fork rafting last runs', 'Harvest season in wine country', 'Labor Day weekend'],
  10: ['Peak Tahoe fall colors (aspens)', 'Apple Hill peak weekend crowds', 'Halloween events', 'Wine harvest complete'],
  11: ['Death Valley hiking season opens', 'First Sierra snow possible', 'Veterans Day free park entry'],
  12: ['Sierra ski season opens', 'Nevada City Victorian Christmas', 'Holiday markets in Sacramento'],
};

export const getHolidayForDay = (month, day) => {
  const key = `${month}-${day}`;
  return HOLIDAYS[key] || null;
};

export const getSeasonalEvents = (month) => {
  return SEASONAL_EVENTS[month] || [];
};
