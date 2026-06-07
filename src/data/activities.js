// El Dorado Hills, CA — Activity Database
// Weather context: Hot dry summers (90-105°F), mild winters (35-60°F), beautiful spring/fall

export const CATEGORIES = {
  CHILL: 'chill',
  ACTIVE: 'active',
  ADVENTUROUS: 'adventurous',
  SOCIAL: 'social',
  CREATIVE: 'creative',
  DAYTRIP: 'daytrip',
};

export const ENERGY = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
};

// Icons map by category
export const CATEGORY_META = {
  chill: { label: 'Rest Day', color: '#7B6CF6', emoji: '🌙' },
  active: { label: 'Active', color: '#34D399', emoji: '⚡' },
  adventurous: { label: 'Adventure', color: '#F59E0B', emoji: '🏔️' },
  social: { label: 'Social', color: '#EC4899', emoji: '✨' },
  creative: { label: 'Creative', color: '#60A5FA', emoji: '🎨' },
  daytrip: { label: 'Day Trip', color: '#FB923C', emoji: '🗺️' },
};

// Monthly activity pools — pulled based on month + season
// spring: Mar-May, summer: Jun-Aug, fall: Sep-Nov, winter: Dec-Feb

export const ACTIVITIES_BY_MONTH = {
  1: { // January
    theme: 'New Year Reset',
    weather: 'Cool & crisp, 40-58°F, occasional rain',
    activities: [
      { id: 'jan-1', title: 'Folsom Lake Cold Plunge & Shore Hike', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$0', duration: '3-4 hrs', description: 'Brave the cold water at Granite Bay, then hike the Folsom Lake Trail as the winter light hits the water. Bracing, memorable, free.', tips: 'Bring towels and a thermos of hot cocoa for after the plunge.', location: 'Folsom Lake State Recreation Area', distance: '15 min' },
      { id: 'jan-2', title: 'Sacramento Museum Day', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0-15', duration: '3-4 hrs', description: 'Explore the California State Railroad Museum or the Crocker Art Museum. Free on select days — check their calendars.', tips: 'The Railroad Museum is massive and completely free for college students with ID on some Saturdays.', location: 'Old Sacramento', distance: '30 min' },
      { id: 'jan-3', title: 'Sunrise Hike: Rattlesnake Bar Trail', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0', duration: '2-3 hrs', description: 'Start before sunrise and watch the sun come up over the American River canyon. Cold and quiet — one of the best winter morning experiences nearby.', tips: 'Dress in layers. The canyon creates its own micro-climate.', location: 'Rattlesnake Bar, Folsom Lake', distance: '20 min' },
      { id: 'jan-4', title: 'Downtown Auburn Exploration', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$10-25', duration: '2-3 hrs', description: 'Wander Auburn\'s historic old town, find a local coffee shop, browse antique shops, and grab food at one of the local spots.', tips: 'Auburn Brewing Company often has live music on weekends in January.', location: 'Auburn, CA', distance: '25 min' },
      { id: 'jan-5', title: 'El Dorado Hills Town Center Night Walk', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0-20', duration: '1-2 hrs', description: 'Walk the town center at night with warm drinks, window shop, and find somewhere quiet to sit outside and talk.', tips: 'Pick up drinks from a local coffee shop first.', location: 'EDH Town Center', distance: '5 min' },
      { id: 'jan-6', title: 'American River Parkway Bike Ride', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0', duration: '2-4 hrs', description: 'The Jedediah Smith Memorial Trail runs 32 miles along the American River. Pick a section and ride it in the crisp January air.', tips: 'Rent bikes at the Rossmoor Bar trailhead if you don\'t have them.', location: 'American River Parkway', distance: '25 min' },
      { id: 'jan-7', title: 'El Dorado Hills Community Park Stargazing', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '1-2 hrs', description: 'January nights are clear and cold — perfect for stargazing. Bring a blanket, lay on the grass at the community park, and identify constellations.', tips: 'Download the Stellarium app beforehand. Orion is dominant in winter.', location: 'EDH Community Park', distance: '5 min' },
    ]
  },
  2: { // February
    theme: 'Valentine\'s & Late Winter',
    weather: 'Cool, 45-62°F, wildflowers beginning',
    activities: [
      { id: 'feb-1', title: 'Windy Point Picnic at Folsom Lake', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$15-25', duration: '2-3 hrs', description: 'Pack a picnic with charcuterie, good drinks, and a blanket. Watch sailboats and the lake in the soft February light.', tips: 'The Windy Point area has great views and is usually less crowded.', location: 'Folsom Lake', distance: '20 min' },
      { id: 'feb-2', title: 'Night Hike with Headlamps', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.MEDIUM, cost: '$0', duration: '2 hrs', description: 'Pick a familiar trail and hike it at night with only headlamps. The experience of a known trail at night completely transforms it.', tips: 'The Sweetwater Trail at Folsom is great for this — paved enough to be safe.', location: 'Folsom/EDH Trails', distance: '15 min' },
      { id: 'feb-3', title: 'Sutter\'s Mill Historic Hike', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$10', duration: '3-4 hrs', description: 'Visit Marshall Gold Discovery State Historic Park in Coloma — where the Gold Rush started. Hike the trails, pan for gold, explore history.', tips: 'You can rent a gold pan there for a few dollars. Actually finding flakes is possible.', location: 'Coloma, CA', distance: '35 min' },
      { id: 'feb-4', title: 'Sunrise Coffee Drive', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$10-15', duration: '1-2 hrs', description: 'Wake up before sunrise, get coffees to go, and drive up Hwy 49 to watch the sunrise from a high point. No destination needed — just drive and watch.', tips: 'The viewpoints on Hwy 49 above Coloma are stunning at dawn.', location: 'Hwy 49 / Foothills', distance: '30 min' },
      { id: 'feb-5', title: 'Chocolate + Film Night (Elevated)', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$15-30', duration: '3-4 hrs', description: 'Pick up specialty chocolate from a local shop, make fancy hot drinks, and watch a film that neither of you has seen. Make it an event — candles, good setup.', tips: 'Ginger Elizabeth in Sacramento has incredible artisan chocolate bars.', location: 'Home / Indoors', distance: '0' },
      { id: 'feb-6', title: 'Sacramento River Bluffs Hike', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0', duration: '2-3 hrs', description: 'The Sacramento River Bluffs Open Space near Colusa has dramatic views of the Sacramento Valley. Wildflowers start appearing in February.', tips: 'Early morning gives you the best light on the valley below.', location: 'Colusa, CA area', distance: '1 hr' },
      { id: 'feb-7', title: 'Laser Tag + Arcade Night', category: CATEGORIES.SOCIAL, energy: ENERGY.MEDIUM, cost: '$20-40', duration: '2-3 hrs', description: 'Hit Fiesta Rancho or a local arcade/laser tag spot. Compete, laugh, be kids again. Valentine\'s week — make it goofy and fun.', tips: 'Roseville Galleria area has multiple options close by.', location: 'Roseville, CA', distance: '25 min' },
    ]
  },
  3: { // March
    theme: 'Spring Awakening',
    weather: 'Mild & green, 55-70°F, wildflowers peaking',
    activities: [
      { id: 'mar-1', title: 'Wildflower Super Bloom Hunt', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0', duration: '3-4 hrs', description: 'Drive the Merced River Canyon or Cache Creek area to find the super bloom. March is prime for poppies and lupine in the California foothills.', tips: 'Check the CA Wildflower Hotline or iNaturalist app for where they\'re blooming.', location: 'Cache Creek / Hwy 16', distance: '1.5 hrs' },
      { id: 'mar-2', title: 'Kayak the Lower American River', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$30-50', duration: '3-4 hrs', description: 'Class I-II rapids on the lower American River. Rent kayaks or join a guided float. Spring runoff makes it perfect.', tips: 'American River Raft Rentals in Rancho Cordova is the go-to. Book weekends in advance.', location: 'Rancho Cordova', distance: '30 min' },
      { id: 'mar-3', title: 'Farmers Market Morning', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$15-30', duration: '2 hrs', description: 'Hit the El Dorado Hills or Folsom farmers market. Buy fresh stuff, grab breakfast from a vendor, walk slow.', tips: 'Folsom Farmer\'s Market runs Saturdays March through November.', location: 'Folsom / EDH', distance: '10-15 min' },
      { id: 'mar-4', title: 'Rooster Teeth Gorge Trail Run/Hike', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$0', duration: '2-3 hrs', description: 'The Gorge Trail along the American River canyon near Auburn is a challenging, beautiful trail with river views throughout.', tips: 'Start from the Confluence parking area. The descent into the gorge is steep — worth it.', location: 'Auburn, CA', distance: '25 min' },
      { id: 'mar-5', title: 'Picnic at Beals Point', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$10-20', duration: '2-3 hrs', description: 'Beals Point at Folsom Lake has a beach, picnic tables, and stunning views. In March it\'s green and uncrowded.', tips: 'Bring a frisbee or badminton set.', location: 'Folsom Lake - Beals Point', distance: '20 min' },
      { id: 'mar-6', title: 'Sacramento Climbing Gym', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$20-35', duration: '2-3 hrs', description: 'Try bouldering or top-rope climbing together. Great upper body workout and surprisingly fun as a couple — you naturally end up coaching each other.', tips: 'Granite Arch in Roseville or Sacramento Pipeworks are both great. Day passes include gear rental.', location: 'Roseville / Sacramento', distance: '25-30 min' },
      { id: 'mar-7', title: 'El Dorado Hills Sunset Overlook', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '1-2 hrs', description: 'Drive up to the highest streets in EDH and watch the sunset over the valley. The spring haze creates incredible orange light.', tips: 'The area near Serrano provides elevated views with no crowds.', location: 'EDH Highlands', distance: '5 min' },
    ]
  },
  4: { // April
    theme: 'Peak Spring',
    weather: 'Perfect, 65-78°F, green hills, occasional rain',
    activities: [
      { id: 'apr-1', title: 'Stand-Up Paddleboard at Folsom Lake', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$25-40', duration: '2-3 hrs', description: 'April water temps are still cool but the weather is perfect for SUP. Rent boards at the lake and explore the coves.', tips: 'Granite Bay has the best launch areas. Morning is calmest for paddling.', location: 'Folsom Lake', distance: '20 min' },
      { id: 'apr-2', title: 'Outdoor Yoga in the Park', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '1 hr', description: 'Find a free community yoga class at EDH Community Park or follow a YouTube session on the lawn. Fresh air makes it 10x better.', tips: 'Many parks host free weekend yoga sessions in spring — check Nextdoor or local Facebook groups.', location: 'EDH Community Park', distance: '5 min' },
      { id: 'apr-3', title: 'Auburn State Recreation Area — Deep Creek Trail', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$0', duration: '4-5 hrs', description: 'One of the most dramatic hikes in the Sierra foothills. Deep canyon, river crossings, stunning geology. A real commitment hike.', tips: 'Start early — it gets hot in the canyon. Bring 3L of water minimum.', location: 'Auburn SRA', distance: '30 min' },
      { id: 'apr-4', title: 'Midtown Sacramento Night Out', category: CATEGORIES.SOCIAL, energy: ENERGY.MEDIUM, cost: '$20-50', duration: '3-4 hrs', description: 'Explore Midtown Sacramento — dinner on R Street, walk along the grid, find live music or a rooftop bar.', tips: 'The Sawyer Hotel rooftop has great views and is usually accessible without a reservation.', location: 'Sacramento Midtown', distance: '30 min' },
      { id: 'apr-5', title: 'Apple Hill Pre-Season Drive', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$10-20', duration: '2-3 hrs', description: 'Drive the Apple Hill wine/farm region in El Dorado County while it\'s still green. Some farms open in April with spring offerings.', tips: 'Boa Vista Orchards often has spring produce early. The drive alone is beautiful.', location: 'Apple Hill, Camino CA', distance: '30 min' },
      { id: 'apr-6', title: 'Frisbee Golf at Black Oak Park', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0-5', duration: '2-3 hrs', description: 'Disc golf is the perfect active-but-social activity. Learn together, compete, and enjoy being outside.', tips: 'Mather Field and Haggin Oaks both have courses near Sacramento. Discs are cheap to buy.', location: 'Mather / Sacramento area', distance: '30 min' },
      { id: 'apr-7', title: 'Starry Night Hammock Setup', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '2 hrs', description: 'Set up a hammock in a quiet park or open space at dusk, bring a speaker, lay in it together and watch the stars come out.', tips: 'EDH open space trails have good spots. Check for no-camping rules vs. just hanging out at dusk.', location: 'EDH Open Space', distance: '10 min' },
    ]
  },
  5: { // May
    theme: 'Last of Spring',
    weather: 'Warm, 72-85°F, hills turning gold',
    activities: [
      { id: 'may-1', title: 'Lake Natoma Kayak & Swim', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$20-35', duration: '3-4 hrs', description: 'Lake Natoma (smaller than Folsom) is perfect for kayaking and swimming in May. Calmer water, fewer people, warmer than Folsom.', tips: 'Nimbus Flat is the main put-in. Water is getting warm enough to swim by mid-May.', location: 'Lake Natoma, Rancho Cordova', distance: '25 min' },
      { id: 'may-2', title: 'Historic Folsom Walking Tour', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$0-10', duration: '2 hrs', description: 'Walk old town Folsom\'s Sutter Street, explore the shops, find good coffee, and sit by the railroad museum plaza.', tips: 'The Free Sutter Street is lined with unique small businesses and feels very different from chain retail.', location: 'Historic Folsom', distance: '15 min' },
      { id: 'may-3', title: 'Overnight Camping at Stumpy Meadows', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$25-40', duration: 'Overnight', description: 'Camp overnight at Stumpy Meadows Reservoir in El Dorado National Forest. Kayak the reservoir, hike, make a fire, sleep under the stars.', tips: 'Reserve on Recreation.gov. Sites go fast on weekends. Only 1.5 hours from EDH.', location: 'El Dorado National Forest', distance: '1.5 hrs' },
      { id: 'may-4', title: 'Sunset Swim at Granite Bay', category: CATEGORIES.CHILL, energy: ENERGY.MEDIUM, cost: '$12 parking', duration: '2-3 hrs', description: 'Golden hour at Granite Bay beach is one of the best free experiences near EDH. Swim, wade, sit on the sand.', tips: 'Get there by 5pm for golden hour. Bring snacks.', location: 'Granite Bay, Folsom Lake', distance: '20 min' },
      { id: 'may-5', title: 'Mountain Biking: Quarry Trail', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$0', duration: '2-3 hrs', description: 'The Quarry Trail near Auburn has flowy sections and technical bits — great for beginners to intermediate riders. Rent bikes in Auburn.', tips: 'Trailhead is off Maidu Dr. Start with the easier Blue Oak Trail if new to MTB.', location: 'Auburn, CA', distance: '25 min' },
      { id: 'may-6', title: 'Pickleball Date', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0-10', duration: '1-2 hrs', description: 'Pickleball is everywhere right now and incredibly fun for couples. Community courts are usually free and equipment rental is cheap.', tips: 'EDH Community Center and Folsom both have public pickleball courts.', location: 'EDH / Folsom', distance: '10 min' },
      { id: 'may-7', title: 'Drive-In Movie Night (Fresco)', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$15-25', duration: '2-3 hrs', description: 'Set up a projector or screen in the backyard / at a park and do a makeshift outdoor movie. Or find an actual drive-in.', tips: 'West Wind Sacramento 6 Drive-In is still operating and super fun. Book online.', location: 'Sacramento', distance: '30 min' },
    ]
  },
  6: { // June
    theme: 'Early Summer Heat',
    weather: 'Hot, 88-98°F, dry — water activities essential',
    activities: [
      { id: 'jun-1', title: 'Sunrise Hike Before the Heat', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$0', duration: '2-3 hrs', description: 'In summer, hiking means early starts. Leave before 6am, summit something, be back before 10am. The light is magic at sunrise.', tips: 'Miwok Trail at Folsom Lake is gorgeous at sunrise and only 2 miles out-and-back.', location: 'Folsom Lake', distance: '20 min' },
      { id: 'jun-2', title: 'All-Day Folsom Lake Float', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$20-40', duration: '5-6 hrs', description: 'Rent inflatables, kayaks, or just swim at Granite Bay. Bring a cooler, snacks, and spend the whole day on the water.', tips: 'Go on a weekday if possible to avoid weekend crowds. Parking fills by 9am on hot Saturdays.', location: 'Folsom Lake', distance: '20 min' },
      { id: 'jun-3', title: 'American River Night Float', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.MEDIUM, cost: '$0-15', duration: '2-3 hrs', description: 'Float the calm section of the American River as the sun sets and the air cools. Bring small tubes and enjoy the evening river.', tips: 'The Sunrise to Goethe Park section is calm and popular for evening floats.', location: 'American River Parkway', distance: '25 min' },
      { id: 'jun-4', title: 'Outdoor Concert at Capitol Park', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$0-20', duration: '2-3 hrs', description: 'Sacramento hosts free outdoor concerts throughout June at Capitol Park and other venues. Bring a blanket and food.', tips: 'Check Sacramento Events calendar and Gold Country Music Association for free shows.', location: 'Sacramento', distance: '30 min' },
      { id: 'jun-5', title: 'Homemade Waterpark Day', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0-20', duration: '3-4 hrs', description: 'Buy a slip-n-slide, set up sprinklers, fill kiddie pools — make your own backyard water park. Invite friends or keep it just the two of you.', tips: 'Add food coloring to balloons for colored water balloons. Gets chaotic and hilarious.', location: 'Home', distance: '0' },
      { id: 'jun-6', title: 'Rafting the South Fork American River', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$50-80', duration: 'Full day', description: 'The South Fork of the American River near Lotus/Coloma has Class III rapids and is one of the best beginner rafting runs in California.', tips: 'OARS, Whitewater Connection, and others run guided half-day trips. Book 2-3 weeks ahead for summer weekends.', location: 'Coloma / Lotus, CA', distance: '45 min' },
      { id: 'jun-7', title: 'Astronomy Night — Dark Sky Spot', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '2 hrs', description: 'Drive 30 minutes east into the foothills to get away from city light. In June, the Milky Way core is fully visible.', tips: 'Georgetown or the open areas on Hwy 193 have good dark skies.', location: 'El Dorado County foothills', distance: '35 min' },
    ]
  },
  7: { // July
    theme: 'Peak Summer',
    weather: 'Very hot, 95-105°F — water or elevation required',
    activities: [
      { id: 'jul-1', title: '4th of July — Folsom Lake Fireworks Spot', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$0', duration: '3-4 hrs', description: 'Find a high point overlooking the Sacramento Valley and watch multiple city fireworks shows simultaneously. Pack dinner.', tips: 'The EDH hills offer views of multiple fireworks shows — Folsom, Rancho Cordova, and Sacramento visible at once.', location: 'EDH Highlands', distance: '5 min' },
      { id: 'jul-2', title: 'Morning Swim + Cliff Jump at Stumpy Meadows', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$5-10', duration: '3-4 hrs', description: 'Stumpy Meadows Reservoir has a cliff jumping spot and the water is a perfect escape from July heat. Leave by 7am.', tips: 'It\'s 60°F water even in July — refreshing, not cold. Bring water shoes.', location: 'El Dorado National Forest', distance: '1.5 hrs' },
      { id: 'jul-3', title: 'Evening Rooftop Dinner — Homemade', category: CATEGORIES.CREATIVE, energy: ENERGY.LOW, cost: '$20-35', duration: '2-3 hrs', description: 'Cook dinner together and eat it somewhere with a view — your roof, a parking structure top level, or an overlook. Beats any restaurant in summer.', tips: 'Simple pasta or tacos work great. Bring a bluetooth speaker. Watch the sunset.', location: 'Home / Elevated spot', distance: '0' },
      { id: 'jul-4', title: 'Cycling the Folsom-Auburn Rail Trail', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$0', duration: '3-4 hrs', description: '22 miles of converted rail trail along the American River canyon. Do an early morning ride to avoid heat.', tips: 'Start at Beals Point and ride toward Auburn. The canyon section is incredible.', location: 'Folsom to Auburn', distance: '20 min to start' },
      { id: 'jul-5', title: 'Water Balloon + Squirt Gun Battle', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$10-15', duration: '1-2 hrs', description: 'Buy a case of water balloons and go all out. Invite friends or keep it a couple duel. Childish and perfect for 100°F days.', tips: 'Bunch O Balloons fill 100 at once. Get multiple bags.', location: 'Home / Park', distance: '0' },
      { id: 'jul-6', title: 'Sacramento Republic FC Soccer Game', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$20-35', duration: '3 hrs', description: 'USL Championship soccer with a passionate fan base. Republic FC games are affordable, fun, and have great atmosphere.', tips: 'Tailgate in the parking lot beforehand — it\'s part of the culture. Tickets often $20-30.', location: 'Sacramento', distance: '30 min' },
      { id: 'jul-7', title: 'Midnight Creek Walk', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.MEDIUM, cost: '$0', duration: '1-2 hrs', description: 'Wait until midnight when it\'s finally under 80°F. Walk to a local creek in the dark with only moonlight. Cool air, frogs, stars.', tips: 'Humbug Creek in Coloma area is magical at night. Bring headlamps but try to not use them.', location: 'Local creeks', distance: '15-30 min' },
    ]
  },
  8: { // August
    theme: 'Late Summer — Escape the Heat',
    weather: 'Hottest month, 98-107°F — plan for water or higher elevation',
    activities: [
      { id: 'aug-1', title: 'Hike to a Swimming Hole', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$0', duration: '4-5 hrs', description: 'Hike to the Peavine swimming hole on the South Fork American River. The reward of cold river water after a hot hike is unbeatable.', tips: 'The hike is 2 miles each way and steep on return. Worth every step.', location: 'Coloma area', distance: '40 min' },
      { id: 'aug-2', title: 'Drive-In Movie Night', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$15-20', duration: '3 hrs', description: 'West Wind Sacramento 6 Drive-In is one of the last drive-ins in NorCal. Double feature, stay in the car AC if needed.', tips: 'Sneak in your own snacks (they actually allow this). Arrive 30 min early for spot selection.', location: 'Sacramento', distance: '30 min' },
      { id: 'aug-3', title: 'Sacramento Kings Preseason or Summer League', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$15-40', duration: '3 hrs', description: 'Golden 1 Center is one of the best arenas in the NBA. Preseason tickets are super cheap and the experience is full.', tips: 'Preseason tickets often go for $15-20. Same arena, same experience.', location: 'Sacramento', distance: '30 min' },
      { id: 'aug-4', title: 'Cooking Class Together', category: CATEGORIES.CREATIVE, energy: ENERGY.LOW, cost: '$30-60', duration: '2-3 hrs', description: 'Take a local cooking class — many run out of Sacramento kitchens and teach specific cuisines. Learning together is surprisingly fun.', tips: 'Sur La Table and local chefs run weekend classes. Look for Groupon deals.', location: 'Sacramento', distance: '30 min' },
      { id: 'aug-5', title: 'Perseid Meteor Shower Watch Party', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '2-3 hrs', description: 'Peak Perseids are mid-August. Drive east on Hwy 50 to dark skies and watch 50-100 meteors per hour.', tips: 'Peak is Aug 11-13. Drive to the Sly Park Road area for good dark sky access.', location: 'El Dorado County dark skies', distance: '40 min' },
      { id: 'aug-6', title: 'Paddleboard Yoga Attempt', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$25-40', duration: '2 hrs', description: 'Take a paddleboard yoga class on Lake Natoma or Folsom. It\'s hilarious when you fall in and refreshing in August heat.', tips: 'Sacramento Stand Up Paddle runs SUP yoga sessions in summer.', location: 'Lake Natoma', distance: '25 min' },
      { id: 'aug-7', title: 'Sunset Walk + Ice Cream', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$5-10', duration: '1 hr', description: 'The simplest perfect summer evening: walk outside at sunset with ice cream. It hits different in August.', tips: 'Leatherby\'s Family Creamery in Sacramento is a local institution.', location: 'EDH / Folsom', distance: '5-15 min' },
    ]
  },
  9: { // September
    theme: 'Fall Transition',
    weather: 'Warm cooling to pleasant, 75-90°F, oak trees turning',
    activities: [
      { id: 'sep-1', title: 'Apple Hill Season Opens', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$20-40', duration: '3-4 hrs', description: 'Apple Hill opens for apple season in September. Visit multiple farms, eat apple donuts, drink cider, pick apples.', tips: 'Boa Vista and High Hill Ranch are the most established. Get there early on weekends — traffic gets crazy by 11am.', location: 'Apple Hill, Camino CA', distance: '30 min' },
      { id: 'sep-2', title: 'South Fork Rafting (Last Runs)', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$50-80', duration: 'Full day', description: 'September is the last month for good river flows on the South Fork. Book a final rafting trip before the season ends.', tips: 'Mid-September still has great water levels from dam releases.', location: 'Coloma / Lotus', distance: '45 min' },
      { id: 'sep-3', title: 'Bike Wine Country: Amador County', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$20-40', duration: '4-5 hrs', description: 'Bike between small Amador County wineries — Shenandoah Valley has flat vineyard roads. Free tastings are common.', tips: 'Bring a backpack cooler. Most Shenandoah Valley wineries are within 3 miles of each other.', location: 'Plymouth / Shenandoah Valley, CA', distance: '45 min' },
      { id: 'sep-4', title: 'Labor Day Camping at Jenkinson Lake', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$30-45', duration: 'Overnight', description: 'Jenkinson Lake (Sly Park) is a hidden gem 40 min from EDH. Swim, kayak, camp — way less crowded than Tahoe.', tips: 'Reserve on ReserveCalifornia.com. Water is warm well into September.', location: 'Pollock Pines, CA', distance: '40 min' },
      { id: 'sep-5', title: 'Folsom Renaissance Faire', category: CATEGORIES.SOCIAL, energy: ENERGY.MEDIUM, cost: '$20-30', duration: '3-4 hrs', description: 'Folsom hosts a Renaissance faire in September. Ridiculous, fun, and great for people-watching.', tips: 'Dress up even a little — everyone appreciates it and you\'ll enjoy it more.', location: 'Folsom, CA', distance: '20 min' },
      { id: 'sep-6', title: 'Sunset Hike: Flatiron Ridge', category: CATEGORIES.ACTIVE, energy: ENERGY.MEDIUM, cost: '$0', duration: '2-3 hrs', description: 'Time your hike to arrive at the ridge at golden hour. Fall light in the foothills is extraordinary.', tips: 'The Flatiron Ridge Trail near Colfax has panoramic views. Bring a headlamp for the descent.', location: 'Colfax, CA', distance: '35 min' },
      { id: 'sep-7', title: 'Hot Spring Soak: Harbin or Grover', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$30-60', duration: '3-4 hrs', description: 'Grover Hot Springs in Markleeville has natural hot mineral pools with a mountain setting. Perfect for fall.', tips: 'Day-use passes required. Go on a weekday if possible.', location: 'Markleeville, CA', distance: '2 hrs' },
    ]
  },
  10: { // October
    theme: 'Fall Peak',
    weather: 'Perfect, 62-78°F, fall colors beginning',
    activities: [
      { id: 'oct-1', title: 'Tahoe Fall Colors Drive', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$20-30', duration: '5-6 hrs', description: 'Drive the Tahoe rim in October for peak aspen gold. Stop at viewpoints, eat lunch by the lake, take a short walk.', tips: 'Highway 89 between South Lake Tahoe and Emerald Bay is the most dramatic. Peak color is usually mid-to-late October.', location: 'Lake Tahoe', distance: '1.5-2 hrs' },
      { id: 'oct-2', title: 'Corn Maze + Pumpkin Patch', category: CATEGORIES.SOCIAL, energy: ENERGY.MEDIUM, cost: '$15-25', duration: '2-3 hrs', description: 'Get lost together in a corn maze. Several large ones operate in the Sacramento Valley in October.', tips: 'Bishop\'s Pumpkin Farm in Wheatland is a classic. Bring cash — many vendors are cash only.', location: 'Wheatland / Elk Grove area', distance: '40-50 min' },
      { id: 'oct-3', title: 'Apple Hill Harvest Festival', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$20-40', duration: '3-4 hrs', description: 'October is the peak of Apple Hill. Get the full spread — fresh cider, apple pies, BBQ, and fall atmosphere.', tips: 'Pack a lunch and buy only the specialty items there. Apple donuts from Boa Vista are mandatory.', location: 'Apple Hill, Camino CA', distance: '30 min' },
      { id: 'oct-4', title: 'Halloween Trail Walk at Night', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.MEDIUM, cost: '$0', duration: '1-2 hrs', description: 'Walk a familiar trail in the dark on a Halloween night. The fall atmosphere — dead leaves, cool air, darkness — is legitimately spooky.', tips: 'Wear costumes. Even cheap ones make it much funnier and memorable.', location: 'Local trails', distance: '10-20 min' },
      { id: 'oct-5', title: 'Amador County Wine Tasting', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$15-30', duration: '3-4 hrs', description: 'Amador County is one of California\'s most underrated wine regions. Zinfandel country, affordable tastings, beautiful vineyard scenery.', tips: 'Sobon Estate and Story Winery are fan favorites. Most tastings are $5-15 with waiver for purchase.', location: 'Shenandoah Valley, Amador County', distance: '45 min' },
      { id: 'oct-6', title: 'Overnight Backpacking: Desolation Wilderness', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$35-60', duration: 'Overnight', description: 'Desolation Wilderness near Tahoe in October has no crowds, golden aspens, and peaceful alpine lakes. Permits are required but easier to get in fall.', tips: 'Obtain a permit at recreation.gov. Echo Lakes trailhead is the easiest access. Be prepared for freezing nights.', location: 'Desolation Wilderness, El Dorado County', distance: '2 hrs' },
      { id: 'oct-7', title: 'Cozy Cabin Movie & Cooking Night', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$20-30', duration: 'Evening', description: 'Cook a full fall meal together — chili, cornbread, something warm — and watch a fall film. Make the house smell incredible.', tips: 'Bake something. The act of cooking together with candles and music going is one of the best date formats.', location: 'Home', distance: '0' },
    ]
  },
  11: { // November
    theme: 'Late Fall',
    weather: 'Cool & crisp, 45-62°F, rain possible',
    activities: [
      { id: 'nov-1', title: 'Sacramento Food Truck Festival', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$20-30', duration: '2-3 hrs', description: 'Sacramento has active food truck events through November. Try things from multiple cultures in one spot.', tips: 'Check SacFoodTrucks.net for current events. Usually held at fairgrounds or parks.', location: 'Sacramento', distance: '30 min' },
      { id: 'nov-2', title: 'Veterans Day Hike — Auburn Gorge', category: CATEGORIES.ACTIVE, energy: ENERGY.HIGH, cost: '$0', duration: '3-4 hrs', description: 'State parks are often free on Veterans Day. Use it to do the Auburn Gorge Trail — dramatic canyon, cold river, incredible views.', tips: 'Confirm free-day status on parks.ca.gov. Pack a lunch for the canyon.', location: 'Auburn SRA', distance: '25 min' },
      { id: 'nov-3', title: 'Thanksgiving Prep Cooking Together', category: CATEGORIES.CREATIVE, energy: ENERGY.LOW, cost: '$20-40', duration: '3-4 hrs', description: 'The day before Thanksgiving, cook something ambitious together. Learn a new dish, make it from scratch, enjoy the process.', tips: 'Pick something you\'ve never made — fresh pasta, homemade pie, braised short ribs.', location: 'Home', distance: '0' },
      { id: 'nov-4', title: 'Rain Day Museum Hop — Sacramento', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0-20', duration: '4-5 hrs', description: 'On the first real rain day, do a full museum tour — California History Museum, Railroad Museum, and the Crocker Art Museum all in one day.', tips: 'The Crocker Art Museum is especially good and has free Sundays for Sacramento County residents.', location: 'Sacramento', distance: '30 min' },
      { id: 'nov-5', title: 'First Snow on Sierra — Quick Trip', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.MEDIUM, cost: '$0-15', duration: '3-4 hrs', description: 'When the first snow hits the Sierra in November, drive up Hwy 50 to find it. Don\'t need to ski — just drive up, play in snow, come back.', tips: 'Echo Summit (6,600 ft) often gets early snow. Check Caltrans QuickMap for road conditions.', location: 'Echo Summit / Hwy 50', distance: '1.5 hrs' },
      { id: 'nov-6', title: 'Sunset Picnic at American River', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$10-15', duration: '1-2 hrs', description: 'Fall evenings at the American River are quiet and beautiful. Fewer people, cooler air, orange light on the water.', tips: 'Discovery Park (confluence of the two rivers) is particularly good for fall light.', location: 'Discovery Park, Sacramento', distance: '30 min' },
      { id: 'nov-7', title: 'Bouldering at Lover\'s Leap', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$0', duration: '3-4 hrs', description: 'Lover\'s Leap near Strawberry, CA has world-class granite boulders and walls. Cooler fall temps make it ideal for climbing.', tips: 'No permit needed for bouldering. Bring crash pads or just do easy scrambling on the lower rock.', location: 'Strawberry, CA (Hwy 50)', distance: '1.5 hrs' },
    ]
  },
  12: { // December
    theme: 'Holiday & Winter Magic',
    weather: 'Cold & cozy, 38-55°F, possible rain/fog',
    activities: [
      { id: 'dec-1', title: 'Holiday Lights Drive', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$0', duration: '1-2 hrs', description: 'Drive through the most decorated neighborhoods in EDH, Folsom, and El Dorado Hills. Bring hot drinks and play Christmas music.', tips: 'The streets around Serrano and Iron Point in EDH go all out with lights.', location: 'EDH / Folsom', distance: '5-15 min' },
      { id: 'dec-2', title: 'Ski/Snowboard Day at Sierra-at-Tahoe', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$60-100', duration: 'Full day', description: 'Sierra-at-Tahoe is the closest ski resort to EDH — only 1.5 hours. College discounts and Epic/Ikon passes make it more affordable.', tips: 'Rent gear locally to save money. Go on a weekday — weekend crowds are intense.', location: 'Sierra-at-Tahoe, Twin Bridges', distance: '1.5 hrs' },
      { id: 'dec-3', title: 'Hot Cocoa Cabin Day — Tahoe', category: CATEGORIES.CHILL, energy: ENERGY.LOW, cost: '$20-40', duration: '5-6 hrs', description: 'Drive to South Lake Tahoe, walk the lakefront in the cold, find a cozy café, and drive home. No skiing required — just being there is the experience.', tips: 'Sprouts Natural Foods Café and Getaway Café in S. Lake Tahoe have great cozy vibes.', location: 'South Lake Tahoe', distance: '2 hrs' },
      { id: 'dec-4', title: 'Sacramento Holiday Market', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$10-30', duration: '2-3 hrs', description: 'Old Sacramento hosts a European-style holiday market in December with vendors, mulled wine, and festive food.', tips: 'Check Sacramento\'s Christmas Festival calendar — usually runs weekends in December.', location: 'Old Sacramento', distance: '30 min' },
      { id: 'dec-5', title: 'Snowshoe Hike: Echo Lakes', category: CATEGORIES.ADVENTUROUS, energy: ENERGY.HIGH, cost: '$25-40', duration: '4-5 hrs', description: 'Rent snowshoes and hike around the Echo Lakes area in December. Snow transforms the landscape. Bring a thermos.', tips: 'REI rents snowshoes. Echo Lakes trailhead is accessible after light snowfall.', location: 'Echo Lakes, El Dorado County', distance: '2 hrs' },
      { id: 'dec-6', title: 'Homemade Holiday Bake-Off', category: CATEGORIES.CREATIVE, energy: ENERGY.LOW, cost: '$15-25', duration: '2-3 hrs', description: 'Each of you picks a recipe, you both make it, and you taste-test. No judges — just two people making a kitchen mess and eating good things.', tips: 'Cookies vs. bread, pie vs. cake — pick something with real stakes. Play holiday music.', location: 'Home', distance: '0' },
      { id: 'dec-7', title: 'New Year\'s Eve Overlook Party', category: CATEGORIES.SOCIAL, energy: ENERGY.LOW, cost: '$10-20', duration: '2-3 hrs', description: 'Find an elevated spot with a clear western view and watch midnight fireworks over Sacramento. Bring champagne, blankets, and friends if you want.', tips: 'The high points of Serrano in EDH have clear western views over the valley.', location: 'EDH Highlands', distance: '5 min' },
    ]
  },
};

export const getMonthActivities = (month) => {
  return ACTIVITIES_BY_MONTH[month] || ACTIVITIES_BY_MONTH[1];
};

export const getActivityForDay = (month, day) => {
  const monthData = getMonthActivities(month);
  const activities = monthData.activities;
  // Cycle through activities for each day
  return activities[(day - 1) % activities.length];
};
