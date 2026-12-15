// Everything people say in Harbor Point: the contacts' scenes before and after each job,
// what people in the street say to Nico, police shouts, and the radio's DJs, ads, news and
// the Coast Talk call-in show. All of it is original. Lines are [speaker id, text].
// This module is pure (no DOM), so the tests can check it.

export const SPEAKERS = {
  nico: { name: 'Nico', color: '#ffe075', pitch: 0.9, rate: 1.02, sex: 'm' },
  vera: { name: 'Vera Kane', color: '#ff6ad5', pitch: 0.95, rate: 0.95, sex: 'f' },
  marta: { name: 'Marta Lund', color: '#7fd6ff', pitch: 1.15, rate: 1, sex: 'f' },
  dez: { name: 'Dez', color: '#ffd34d', pitch: 0.75, rate: 1.1, sex: 'm', phone: true },
  rook: { name: 'Rook', color: '#ff6b5e', pitch: 0.6, rate: 0.92, sex: 'm' },
  cop: { name: 'Police', color: '#7fa8ff', pitch: 0.8, rate: 1.15, sex: 'm' },
  pedm: { name: 'Passer-by', color: '#d8e4e8', pitch: 0.95, rate: 1.05, sex: 'm' },
  pedf: { name: 'Passer-by', color: '#d8e4e8', pitch: 1.2, rate: 1.05, sex: 'f' },
  bouncer: { name: 'Bouncer', color: '#c58bff', pitch: 0.6, rate: 0.9, sex: 'm' },
  // Radio voices.
  sunny: { name: 'Sunny Marsh', color: '#ffcf8a', pitch: 1.1, rate: 0.95, sex: 'f', radio: true },
  vex: { name: 'DJ Vex', color: '#ff6ad5', pitch: 0.8, rate: 1.12, sex: 'm', radio: true },
  hank: { name: 'Hank Dawley', color: '#e8c27a', pitch: 0.7, rate: 0.9, sex: 'm', radio: true },
  kira: { name: 'Kira Lowe', color: '#b76bff', pitch: 1.25, rate: 1.1, sex: 'f', radio: true },
  gil: { name: 'Gil Barron', color: '#9fd3ff', pitch: 0.85, rate: 1, sex: 'm', radio: true },
  caller: { name: 'Caller', color: '#c9d6da', pitch: 1.05, rate: 1.05, sex: 'f', radio: true },
  caller2: { name: 'Caller', color: '#c9d6da', pitch: 0.8, rate: 1.0, sex: 'm', radio: true },
  ad: { name: 'Advert', color: '#d9f0a3', pitch: 1, rate: 1.15, sex: 'm', radio: true },
}
// Each music station's DJ (the talk station is index 4).
export const STATION_DJ = ['sunny', 'vex', 'hank', 'kira', 'gil']

// ---------- Scenes ----------
// intro plays when a job starts, pass when it is passed, fail when it fails.
// Jobs without a contact come in as a phone call from Dez.
export const SCENES = {
  borrowed: {
    intro: [
      ['dez', 'Nico, it’s Dez. Got a buyer for a teal coupe parked in Old Town.'],
      ['nico', 'Parked as in nobody’s using it?'],
      ['dez', 'Parked as in it’s about to be ours. Bring it to the Docklands garage without a scratch.'],
    ],
    pass: [['dez', 'Buyer’s happy, I’m happy. Money’s in your pocket.']],
    fail: [['dez', 'That car was the whole job, Nico. Call me when you can drive.']],
  },
  mountain: {
    intro: [
      ['dez', 'Parcel for the lookout at the top of Verdant Pass. Don’t ask what’s in it.'],
      ['nico', 'I wasn’t going to.'],
      ['dez', 'Good. The clock starts when you drive off.'],
    ],
    pass: [['dez', 'Made it with time to spare. The hills like you.']],
    fail: [['dez', 'Too slow. The man at the lookout doesn’t wait.']],
  },
  heatwave: {
    intro: [
      ['dez', 'The getaway car you’re sitting near is very, very hot.'],
      ['nico', 'How hot?'],
      ['dez', 'Every cop in town knows the plates. Shake them, then hide it in the Docklands lock-up.'],
    ],
    pass: [['dez', 'Lock-up’s shut and the heat’s off. Clean work.']],
    fail: [['dez', 'Now they’ve got the car and a description of you. Lie low.']],
  },
  sprint: {
    intro: [
      ['dez', 'Two locals think they own the coast road. Race them.'],
      ['nico', 'And if I come second?'],
      ['dez', 'Then you don’t get paid. Only first place counts.'],
    ],
    pass: [['dez', 'They’re still looking for your tail lights. Nice driving.']],
    fail: [['dez', 'Second place is the first loser, Nico.']],
  },
  hollow: {
    intro: [
      ['dez', 'Hollow Motors up in Pine Hollow wants their new coupe shaken down.'],
      ['dez', 'Round the village checkpoints and back to the showroom. Gently.'],
    ],
    pass: [['dez', 'The mechanic says it pulls left. Not your problem. You’re paid.']],
    fail: [['dez', 'They want the car back in one piece. Try again.']],
  },
  settle: {
    intro: [
      ['vera', 'So you’re the driver everyone’s talking about.'],
      ['nico', 'Depends who’s talking.'],
      ['vera', 'The Gulls have been leaning on my drivers at the Docklands lot. Take this pistol and make them stop.'],
    ],
    pass: [
      ['vera', 'The lot’s quiet. That’s worth something to me.'],
      ['vera', 'Come back when you want more.'],
    ],
    fail: [['vera', 'The Gulls are still there, Nico. Don’t come back empty-handed.']],
  },
  courier: {
    intro: [
      ['vera', 'A Gulls courier picked up something of mine this morning.'],
      ['nico', 'What kind of something?'],
      ['vera', 'The kind I want back. Stop the car and bring me the package.'],
    ],
    pass: [['vera', 'Seal’s not broken. Good. You didn’t look inside, did you?'], ['nico', 'Wouldn’t dream of it.']],
    fail: [['vera', 'The courier’s gone and so is my package. I’m not happy.']],
  },
  lastcall: {
    intro: [
      ['vera', 'Last job, and the big one. The Gulls move their money in an armoured van.'],
      ['vera', 'It sits outside Harbor Savings. Take it, and bring it to the yard.'],
      ['nico', 'Guards?'],
      ['vera', 'Plenty. That’s why I asked you.'],
    ],
    pass: [['vera', 'That van just bought you a friend for life.'], ['vera', 'The Gulls will feel that for months.']],
    fail: [['vera', 'The van’s gone. The Gulls will be twice as careful now.']],
  },
  firsttracks: {
    intro: [
      ['marta', 'Every guide in Pine Hollow has skied the Snowcap run.'],
      ['nico', 'I’m not a guide.'],
      ['marta', 'Not yet. Ride the lift, then come down through all four gates in under twenty-five seconds.'],
    ],
    pass: [['marta', 'Ha! Not bad for a city boy. The mountain will remember that.']],
    fail: [['marta', 'Too slow, or you missed a gate. The lift is still running.']],
  },
  mountainpost: {
    intro: [
      ['marta', 'The clinic in Harbor Point needs this medicine before it closes.'],
      ['marta', 'Take my Trail Bike. And stay on it. The case won’t survive a fall.'],
      ['nico', 'Neither will I.'],
    ],
    pass: [['marta', 'The clinic called. Everything arrived in one piece. So did you.']],
    fail: [['marta', 'The medicine didn’t make it. People are waiting on that, Nico.']],
  },
  gullseason: {
    intro: [
      ['marta', 'The Gulls followed you up the mountain. They’ve taken the sawmill yard.'],
      ['marta', 'Rook is on his way with more. Run them out of Pine Hollow.'],
      ['rook', 'This valley’s ours now, driver. Turn around.'],
      ['nico', 'I just got here.'],
    ],
    pass: [['marta', 'The sawmill’s yours. Pine Hollow owes you one.'], ['rook', 'This isn’t over.']],
    fail: [['marta', 'They’re still in the yard. We go again when you’re ready.']],
  },
}

// ---------- The street ----------
const pick = (a, rnd) => a[Math.floor(rnd() * a.length) % a.length]
export const PED = {
  greet: ['Morning.', 'Nice day for it.', 'Hey there.', 'Evening.', 'You lost, friend?', 'Love the jacket.', 'Seen the new bridge out on the pass?'],
  night: ['Lowtide’s packed tonight.', 'Long night, huh?', 'Can’t sleep either?', 'The neon makes this street look like a movie.'],
  rain: ['Typical. I left my umbrella at home.', 'This rain won’t quit.', 'Mind the puddles.'],
  snow: ['Cold enough for you?', 'Snow on the pass again.'],
  hollow: ['Welcome to Pine Hollow.', 'Marta’s the one to see at the lodge.', 'Watch out on the mountain road.'],
  bumped: ['Hey! Watch it!', 'Excuse you!', 'Ow! Look where you’re going.', 'Do you mind?'],
  hit: ['My leg!', 'Are you crazy?', 'Somebody call the police!', 'You hit me!'],
  gun: ['He’s got a gun!', 'Run!', 'Everybody down!', 'Not again!'],
  wanted: ['That’s him, the one the cops want!', 'I didn’t see anything.', 'Keep moving, mister.'],
  // T: Nico starts a chat, they answer.
  ask: ['How’s it going?', 'Anything happening around here?', 'Know a good place to eat?', 'Where’s the action tonight?', 'Seen any Gulls about?'],
  answer: [
    'Same as ever. Quiet, then not quiet.',
    'Try the diner up in Pine Hollow. Best pie on the coast.',
    'Lowtide on Ocean Drive, after eight. If they let you in.',
    'The Gulls hang around the Docklands. Stay clear.',
    'Silverfall’s worth the drive. Take the trail down to the lake.',
    'They say someone found every view in the county. Not me.',
    'You’re the driver, aren’t you? People talk.',
    'Busy. Sorry.',
  ],
  // v15: the T menu.
  askWay: ['Which way to {place}?', 'How do I get to {place}?', 'Know where {place} is?'],
  way: ['{place}? About {dist} {dir} of here.', 'Head {dir}, maybe {dist}. You can’t miss it.', '{place} is {dir}, {dist} or so.'],
  thanks: ['Really? Thanks, mister.', 'That’s kind of you.', 'You didn’t have to do that. Thank you.', 'Coffee’s on me next time.'],
  hireAsk: ['Want to make a hundred bucks watching my back?', 'I could use a friend tonight. Paid.'],
  hireYes: ['A hundred? I’m in. Lead the way.', 'Sure. Nobody messes with us.', 'You’re paying, I’m following.'],
  hireNo: ['No way. I’ve got a job.', 'Find someone else, pal.', 'Not for any money.'],
  hireBroke: ['A hundred bucks first.', 'Come back when you’ve got the cash.'],
  letGo: ['Good working with you.', 'Call me if it gets ugly.', 'I’ll be around.'],
  threat: ['Walk away. Now.', 'You don’t want trouble with me.', 'Get out of here.', 'Keep walking, friend.'],
  scared: ['Okay, okay! I’m going!', 'Please, I don’t want trouble!', 'I didn’t see anything!'],
  tough: ['Is that a threat?', 'You picked the wrong guy.', 'Come on then!', 'Big mistake.'],
  robAsk: ['Wallet. Now.', 'Empty your pockets.', 'Hand it over.'],
  robbed: ['Take it! Just take it!', 'Here, here, it’s all I have!', 'Please don’t hurt me!'],
  robNo: ['Make me.', 'You’re not even armed.', 'Ha. No.'],
  fight: ['Ow! You’re dead!', 'Oh, you want to go?', 'Bad move!', 'That all you got?'],
  downed: ['Ugh…', 'Okay… you win…', 'My jaw…'],
}
// Where a passer-by can point you. [name, x, z]
export const WAYPOINTS = [
  ['the safehouse', -69.7, 19.6],
  ['the gun shop', 23.5, -222],
  ['the pier', 270, -183],
  ['Lowtide Club', -84.5, 19.22],
  ['Pine Hollow', -980, -95],
  ['Otter Lake', -560, 0],
]
// The way a direction reads: north is -z on the map.
export function compass(dx, dz) {
  const a = (Math.atan2(dx, -dz) * 180) / Math.PI
  const names = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']
  return names[Math.round(((a + 360) % 360) / 45) % 8]
}
export function fill(line, vars) {
  return line.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '')
}
export function pedLine(kind, rnd, ctx = {}) {
  let list = PED[kind] || PED.greet
  if (kind === 'greet') {
    if (ctx.hollow) list = list.concat(PED.hollow)
    if (ctx.night) list = PED.night.concat(list.slice(0, 3))
    if (ctx.weather === 'rain' || ctx.weather === 'storm') list = PED.rain
    if (ctx.weather === 'snow') list = PED.snow
    if (ctx.stars) list = PED.wanted
  }
  return pick(list, rnd)
}
export const COP = ['Police! Stop right there!', 'Hands where I can see them!', 'Pull over, now!', 'Suspect on foot, heading my way!', 'Drop the weapon!', 'Units, cut him off!']
export const copLine = (rnd) => pick(COP, rnd)
export const BOUNCER = {
  closed: 'We open at eight. Come back later.',
  open: ['Go on in. Enjoy your night.', 'You’re on the list. Somehow.', 'No trouble inside, yeah?'],
  wanted: 'Not with the cops on your tail, pal.',
}

// ---------- Radio ----------
const ADJ = ['Neon', 'Salt', 'Midnight', 'Silver', 'Paper', 'Slow', 'Golden', 'Low', 'Velvet', 'Harbor', 'Copper', 'Last', 'Electric', 'Quiet', 'Summer', 'Pine']
const NOUN = ['Tide', 'Lights', 'Highway', 'Rain', 'Heart', 'Coast', 'Signal', 'Avenue', 'Echo', 'Fire', 'River', 'Dream', 'Motel', 'Run', 'Weather', 'Hollow']
const ARTISTS = [
  ['The Low Swells', 'Mara Quill', 'Tape Garden', 'Soft Concrete'],
  ['Chrome Avenue', 'NIGHTDRIVE 86', 'Vesper Lane', 'The Afterimages'],
  ['Dell & The Ridgebacks', 'June Calloway', 'Old Timber Band', 'Wes Harlan'],
  ['Floorwork', 'Deep Harbor Unit', 'Kiss of Static', 'Mira Mirage'],
]
export function songTitle(station, song) {
  const a = Math.abs(Math.imul(song + 7, 2654435761) ^ (station * 97)) >>> 0
  const title = ADJ[a % ADJ.length] + ' ' + NOUN[(a >>> 8) % NOUN.length]
  const list = ARTISTS[station % ARTISTS.length]
  return { title, artist: list[(a >>> 16) % list.length] }
}
export const ADS = [
  [['ad', 'Spray and Go! New paint in sixty seconds. Questions? We don’t ask any.']],
  [['ad', 'Hollow Motors, Pine Hollow. Cars that climb mountains, at prices that don’t.']],
  [['ad', 'Dockside Supply. Protecting the people of Harbor Point since nobody remembers when.']],
  [['ad', 'The Hollow Diner. Pie so good, you’ll drive the pass for it. Twice.']],
  [['ad', 'Feeling lost? Press N. Somebody had to say it.']],
  [['ad', 'Lowtide Club, Ocean Drive. Doors at eight. Dress like you mean it.']],
  [['ad', 'Harbor Savings. Your money, safe and sound. Mostly.']],
]
// The news: what the radio says about Nico's doings, kept vague. ctx: { save, stars, weather }
export function newsItems(ctx) {
  const s = ctx.save || {},
    out = []
  if (ctx.stars >= 3) out.push('Police are chasing a suspect through Harbor Point right now. Stay off the streets.')
  if (s.stats?.helicopters) out.push('A police helicopter came down over the town this week. The department is not commenting.')
  if (s.done?.lastcall) out.push('Still no arrests after an armoured van vanished from outside Harbor Savings.')
  if (s.done?.settle) out.push('Things have gone quiet at the Docklands lot, and nobody is saying why.')
  if (s.turf && Object.keys(s.turf).length) out.push('Locals say the Gulls have lost ground in town. Some corners have new owners.')
  if (s.turf?.sawmill) out.push('Pine Hollow’s sawmill is running again after a week of trouble.')
  if (s.found && Object.keys(s.found).length >= 6) out.push('A mystery explorer has been spotted at every viewpoint in the county.')
  if (s.stats?.arrests) out.push('The police say their arrest numbers are up. They say that every month.')
  out.push('The Millrace Bridge on Verdant Pass is open, and so is the trail to Otter Lake.')
  out.push('The Gulls are still the biggest gang on the coast, police say. The Gulls agree.')
  return out
}
function weatherLine(w) {
  return (
    {
      clear: 'Skies are clear over Harbor Point. Get outside.',
      cloudy: 'Grey skies over the coast, but it’s staying dry.',
      rain: 'Rain over the coast. Slow down on the pass, the road gets slick.',
      storm: 'Storm warning. Thunder over the bay, so stay off the water.',
      fog: 'Thick fog on the coast road. Lights on, everybody.',
      snow: 'Snow on the high ground. The Snowcap lift is still running.',
    }[w] || 'Weather’s doing its thing out there.'
  )
}
export const STATION_TAGS = ['Harbor FM, easy on the ears.', 'Pulse 99, the sound of the night drive.', 'Timber Country, real music from the hills.', 'Lowtide FM, live from the club.', 'Coast Talk 88.']
// What a DJ says between two songs. n counts the breaks so they vary.
export function djBreak(station, prevSong, nextSong, ctx, n, rnd) {
  const dj = STATION_DJ[station]
  const was = songTitle(station, prevSong),
    next = songTitle(station, nextSong)
  const lines = []
  lines.push([dj, `That was ${was.artist} with “${was.title}”. You’re listening to ${STATION_TAGS[station]}`])
  const kind = n % 4
  if (kind === 1) lines.push(...pick(ADS, rnd))
  else if (kind === 2) lines.push([dj, 'News now. ' + pick(newsItems(ctx), rnd)])
  else if (kind === 3) lines.push([dj, weatherLine(ctx.weather)])
  lines.push([dj, `Here’s ${next.artist}, “${next.title}”.`])
  return lines
}
// Coast Talk 88: Gil Barron takes calls about life on the coast.
export const TALK = [
  [
    ['gil', 'Coast Talk 88, Gil Barron here. Tonight’s topic: are the Gulls a gang or a fan club? Line one.'],
    ['caller', 'Gil, they parked on my lawn again. Three cars. On the lawn.'],
    ['gil', 'Did you ask them to move?'],
    ['caller', 'I asked them nicely to have a wonderful day.'],
    ['gil', 'Very wise. Line two.'],
  ],
  [
    ['gil', 'Back on Coast Talk. Someone keeps driving the pass at night with no lights. Line one.'],
    ['caller2', 'It’s not me, Gil. I just want that on the record.'],
    ['gil', 'Noted. Nobody asked, but noted.'],
  ],
  [
    ['gil', 'Let’s talk about the new bridge out at Silverfall. Love it or hate it?'],
    ['caller', 'Love it. I took my kids down to Otter Lake. They swam, I sat. Perfect day.'],
    ['gil', 'That is the dream, folks.'],
  ],
  [
    ['gil', 'Next caller says the club on Ocean Drive is too loud. Go ahead.'],
    ['caller2', 'Gil, I can hear the bass from my bathtub.'],
    ['gil', 'Maybe take shorter baths.'],
    ['caller2', 'I will not.'],
  ],
  [
    ['gil', 'Quick one. Is the pie at the Hollow Diner worth the drive?'],
    ['caller', 'Worth the drive, worth the gas, worth the speeding ticket.'],
    ['gil', 'I didn’t hear that last part, and neither did the police.'],
  ],
  [
    ['gil', 'A listener writes in: “Somebody has been taking photos at every viewpoint in the county.” Spooky or sweet?'],
    ['caller2', 'Sweet. Leave the explorer alone, Gil.'],
    ['gil', 'I’m not stopping anyone. I’m a radio host.'],
  ],
]
export function talkSegment(n, ctx, rnd) {
  const seg = TALK[n % TALK.length].slice()
  if (n % 3 === 2) seg.push(...pick(ADS, rnd))
  if (n % 2 === 1) seg.push(['gil', 'In the news: ' + pick(newsItems(ctx), rnd)])
  return seg
}
// Seconds a line stays up if no voice tells us when it ends.
export const lineTime = (text) => Math.max(1.8, 0.5 + text.split(/\s+/).length * 0.33)
