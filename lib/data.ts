/* --------------------------------------------------------------------------
   Storm Security 300 — site content.
   Every claim here is drawn from Peter Storm's own public profile and posts.
   Nothing is invented: no fake reviews, no fake stats, no fake phone number.
   -------------------------------------------------------------------------- */

export const COMPANY = 'Storm Security 300'
export const LEGAL = 'Storm Security 300 LLC'
export const FOUNDER = 'Peter Storm'

/* Reused from claudeBuilding/index.html — Manhattan glass towers. */
export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80'

export const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#case-study', label: 'Case study' },
  { href: '#approach', label: 'Approach' },
  { href: '#reach', label: 'Reach' },
  { href: '#founder', label: 'About' },
]

export const HERO_STATS = [
  { value: '30', label: 'Years in executive protection' },
  { value: '5', label: 'Hubs across three continents' },
  { value: '2', label: 'Working languages — English & Spanish' },
]

export const MARQUEE = [
  'Rolling Loud',
  'EDC',
  'iHeartRadio',
  'SHOWTIME Sports',
  'Sony Records',
  'Atlantic Records',
  'Warner Records',
  'Council on Foreign Relations',
]

export type ClientGroup = { label: string; names: string[] }

export const CLIENT_GROUPS: ClientGroup[] = [
  { label: 'Festivals & broadcast', names: ['Rolling Loud', 'EDC', 'iHeartRadio', 'SHOWTIME Sports'] },
  {
    label: 'Artists & talent',
    names: ['Shakira', 'Becky G', 'Busta Rhymes', 'Rod Wave', '9 Vicious — U.S. tour', 'DD Osama — U.K. tour'],
  },
  { label: 'Labels & studios', names: ['Sony Records', 'Atlantic Records', 'Warner Records', 'Remarkable Films'] },
  {
    label: 'Institutions & private',
    names: ['Council on Foreign Relations', 'Le Foliage, Palm Beach', 'China Club', 'KICKIN IT charity event'],
  },
  { label: 'Sport', names: ['Fedor Emelianenko', 'Mick Foley', 'Rocky Johnson (R.I.P.)'] },
]

export type IconName =
  | 'shield'
  | 'route'
  | 'stage'
  | 'home'
  | 'globe'
  | 'eye'
  | 'arrow'
  | 'check'
  | 'plane'
  | 'users'
  | 'pin'
  | 'target'
  | 'chat'
  | 'plus'
  | 'quote'
  | 'mail'

export type Service = {
  id: string
  icon: IconName
  title: string
  line: string
  points: string[]
}

export const SERVICES: Service[] = [
  {
    id: 'ep',
    icon: 'shield',
    title: 'Executive protection',
    line: 'Close protection for artists, executives, dignitaries and families — at home, in transit and in public.',
    points: ['Personal & residential details', 'Secure transport and arrivals', 'Discreet, well-mannered agents'],
  },
  {
    id: 'tour',
    icon: 'route',
    title: 'Tour security',
    line: 'Agents who travel with the artist from city to city, so the team trusted on the first night is still there on the last.',
    points: ['National & international tours', 'Venue, hotel and transfer advance', 'One consistent team per run'],
  },
  {
    id: 'events',
    icon: 'stage',
    title: 'Festival & event security',
    line: 'Physical security planned and managed for festivals, broadcast events and private functions of every size.',
    points: ['Site security planning', 'Artist & VIP movement', 'Liaison with venue and police'],
  },
  {
    id: 'property',
    icon: 'home',
    title: 'Residential & property',
    line: 'Security management for private estates and properties, from Palm Beach Island to Southern Florida.',
    points: ['Estate and residence coverage', 'Staff & visitor protocols', 'Ongoing property management'],
  },
  {
    id: 'dignitary',
    icon: 'eye',
    title: 'Dignitary protection',
    line: 'Protective details for heads of state and officials, delivered alongside police and federal agencies.',
    points: ['Joint agency briefings', 'Motorcade & arrival planning', 'Public-contact management'],
  },
  {
    id: 'hostile',
    icon: 'globe',
    title: 'High-risk deployments',
    line: 'Personnel deployed to dangerous and conflict regions for clients whose work cannot wait.',
    points: ['Danger & conflict-zone deployments', 'In-country associates', 'Pre-deployment planning'],
  },
]

export const ENGAGEMENTS = [
  { title: 'National tour with Rod Wave', detail: 'Executive protection agents across a 25-date U.S. tour' },
  { title: 'New property in Southern Florida', detail: 'Ongoing security management' },
  { title: 'International deployments', detail: 'Personnel in high-risk regions worldwide' },
]

export type Phase = { n: string; title: string; body: string; checks: string[] }

export const APPROACH: Phase[] = [
  {
    n: '01',
    title: 'Advance',
    body: 'We arrive first. Routes are walked, rooms are seen and the people who run the venue know us before the principal arrives.',
    checks: ['Route & venue walkthrough', 'Entry, exit and holding points', 'Medical and weather contingencies'],
  },
  {
    n: '02',
    title: 'Brief',
    body: 'Because we arrive early, we brief early. When police and venue teams come in, there is already one plan on the table.',
    checks: ['Joint agency briefing', 'Clear roles and communications', 'Principal’s preferences on record'],
  },
  {
    n: '03',
    title: 'Protect',
    body: 'Calm, close and unobtrusive. The principal does what they came to do, and we judge in the moment when it is time to move.',
    checks: ['Close protection on the principal', 'Crowd awareness', 'Vehicles staged and ready'],
  },
  {
    n: '04',
    title: 'Review',
    body: 'Every assignment ends with an honest review. What worked goes into the next plan; what did not is fixed before the next date.',
    checks: ['Incident notes', 'Client feedback', 'Plan refined for the next stop'],
  },
]

export type Hub = { id: string; name: string; role: string; lon: number; lat: number; hq?: boolean }

export const HUBS: Hub[] = [
  { id: 'nyc', name: 'New York', role: 'Headquarters', lon: -74, lat: 40.7, hq: true },
  { id: 'mia', name: 'Miami', role: 'South Florida & Palm Beach', lon: -80.2, lat: 25.8 },
  { id: 'tx', name: 'Texas', role: 'Touring & event support', lon: -97.7, lat: 30.3 },
  { id: 'cr', name: 'Costa Rica', role: 'Central America', lon: -84.1, lat: 9.9 },
  { id: 'np', name: 'Nepal', role: 'South Asia & high-risk regions', lon: 85.3, lat: 27.7 },
]

export const QUOTES = [
  'I’ll take a good genuine personality as a top qualification any day of the week. Everything else, they can learn.',
  'Experience does not equal qualification.',
  'We believe in consistency, honesty and relationships.',
]

export const FAQ = [
  {
    q: 'Who do you protect?',
    a: 'Artists on tour, executives, visiting dignitaries, families and private residences — and the festivals, broadcasts and venues they move through.',
  },
  {
    q: 'Do you work alongside police and federal agencies?',
    a: 'Yes. On dignitary assignments we have worked alongside the NYPD, the U.S. Secret Service and the District Attorney’s office. We make a point of arriving first so we can brief the other teams as they come in.',
  },
  {
    q: 'Can your agents travel with us?',
    a: 'Yes. Our agents travel with the artist from city to city, and we keep the same people on the whole run wherever possible — trust is built over many dates, not one night.',
  },
  {
    q: 'Do you operate outside the United States?',
    a: 'We have associates in Miami, Texas, Costa Rica and Nepal, and we deploy personnel to high-risk regions around the world. Tell us where you are going and we will tell you honestly what we can cover there.',
  },
  {
    q: 'Can we work with you in Spanish?',
    a: 'Sí. We are fluent in English and Spanish and can run the entire assignment — briefings, communications and client contact — in either language.',
  },
  {
    q: 'How do you handle confidentiality?',
    a: 'Discretion is fundamental to the work. Client details stay private unless the client chooses otherwise, and our agents are chosen for their manners as much as their skills.',
  },
]

export const REQUEST = {
  services: [
    { id: 'ep', label: 'Executive protection' },
    { id: 'tour', label: 'Tour security' },
    { id: 'event', label: 'Event security' },
    { id: 'property', label: 'Property' },
    { id: 'dignitary', label: 'Dignitary' },
    { id: 'hostile', label: 'High-risk region' },
  ],
  principals: ['Artist or talent', 'Executive', 'Official', 'Family', 'Venue or property'],
  factors: [
    { id: 'crowd', label: 'Public crowds', weight: 2, note: 'Crowd movement and greeting areas planned' },
    { id: 'media', label: 'Press attention', weight: 1, note: 'Press positions and photo opportunities agreed' },
    { id: 'night', label: 'Evening venues', weight: 1, note: 'Back-of-house and exit routes walked' },
    { id: 'travel', label: 'Multi-city travel', weight: 1, note: 'Hotels, airports and transfers advanced in each city' },
    { id: 'intl', label: 'International', weight: 2, note: 'In-country associate and local contacts arranged' },
    { id: 'agency', label: 'Police or agencies involved', weight: 1, note: 'Joint briefing arranged before arrival' },
    { id: 'conflict', label: 'Conflict region', weight: 4, note: 'Pre-deployment plan, communications and evacuation routes' },
  ],
}
