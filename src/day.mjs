// Saturday 28 November 2026. Every story below happened, or was first reported, on 28 Nov
// (checked against the article's own date: URL date, datePublished or "on Saturday" in the text).
import {
  scene, rect, circle, poly, path, text, sea, flame, smoke, building, ruin, ship, plane, drone, missile,
  person, crowd, ballot, bars, arrowLine, cloud, rain, bolt, ball, trophy, flagStripes, pin, house, water, coin, shield, gavel,
} from './pictos.mjs';

// Seats drawn as a parliament half-ring: [count, colour] groups from left to right.
function hemicycle(cx, cy, groups, r0 = 30, rows = 5, dot = 3.2) {
  const total = groups.reduce((s, g) => s + g[0], 0);
  const seats = [];
  for (let row = 0; row < rows; row++) {
    const r = r0 + row * dot * 2.6;
    const n = Math.round(total * (r / (rows * r0 * 0.5 + r0 * rows)) * 1.05);
    for (let i = 0; i < n; i++) seats.push({ a: Math.PI - (i / (n - 1)) * Math.PI, r });
  }
  seats.sort((p, q) => q.a - p.a);
  const use = seats.slice(0, total);
  let k = 0, out = '';
  for (const [cnt, col] of groups) for (let j = 0; j < cnt; j++, k++) {
    const s = use[Math.round((k * (use.length - 1)) / Math.max(1, total - 1))];
    out += circle((cx + Math.cos(s.a) * s.r).toFixed(1), (cy - Math.sin(s.a) * s.r).toFixed(1), dot, col);
  }
  return out;
}

const dome = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">` +
  rect(-8, -20, 16, 20, c) + path('M-9 -20 Q-9 -32 0 -40 Q9 -32 9 -20Z', c) + rect(-1, -48, 2, 9, c) + '</g>';

// ---------- lead drawings ----------
const artDrones = scene(400, 156, '#1b2340',
  ...Array.from({ length: 40 }, (_, i) => circle((i * 97) % 400, (i * 53) % 80, 0.9, '#c9d3ea')),
  building(250, 156, 26, 60, '#0f1424', '#f2c14e'), dome(300, 156, 1.4, '#0f1424'), dome(330, 156, 1.1, '#0f1424'),
  building(345, 156, 30, 74, '#0f1424', '#f2c14e'), dome(385, 156, 1.2, '#0f1424'), rect(230, 140, 170, 16, '#0f1424'),
  ...[[40, 104], [90, 120], [150, 96], [140, 134], [205, 44], [190, 76], [200, 112], [235, 70]].map(([x, y]) => drone(x, y, 0.9, '#e6e9ef')),
  circle(268, 58, 9, '#f5b041'), circle(268, 58, 4, '#fff6d5'), circle(322, 40, 7, '#f5b041'), circle(322, 40, 3, '#fff6d5'),
  text(14, 48, '1,246', 30, '#ffd166', 900, 'start'), text(14, 64, 'DRONES DOWNED OVERNIGHT', 11, '#ffffff', 800, 'start'),
  text(14, 78, '— RUSSIA SAYS', 11, '#c9d3ea', 700, 'start'), text(306, 130, 'MOSCOW: 400+', 11, '#ffd166', 900));

const artIsrael = scene(300, 156, '#e9eef6',
  hemicycle(150, 128, [[53, '#1f4e9a'], [19, '#b8c2d1'], [48, '#e07b25']], 34, 5, 3.4),
  text(150, 122, '120 SEATS', 12, '#33415c', 900),
  text(64, 148, "NETANYAHU BLOC 53", 10, '#1f4e9a', 900), text(236, 148, "EISENKOT BLOC 48", 10, '#b4561a', 900),
  rect(96, 6, 108, 22, '#14213d', 4), text(150, 22, 'PM 1st TURN?', 13, '#ffd166', 900));

const artVictoria = scene(300, 156, '#dff0ea',
  rect(-60, 112, 420, 44, '#b9dccd'), ballot(66, 116, 1.6),
  text(206, 54, '49+', 46, '#14427a', 900), text(206, 74, 'OF 88 SEATS', 13, '#14427a', 900),
  rect(150, 86, 112, 12, '#d8dee6', 3), rect(150, 86, 62, 12, '#14427a', 3), rect(150, 86, 1, 12, '#fff'),
  text(206, 116, 'COALITION WINS', 12, '#14427a', 900), text(206, 132, 'ends 12 years of Labor', 11, '#3a4a5a', 700),
  text(66, 146, 'VICTORIA', 12, '#0f5c43', 900));

// ---------- small drawings (170 x 72) ----------
const W = 170, H = 72;
const artKunar = scene(W, H, '#efe3cf', building(28, 66, 46, 34, '#b49a7a', '#7d6a52'), rect(-60, 64, W + 120, 8, '#a58a66'),
  circle(118, 34, 22, '#f39c12'), circle(118, 34, 13, '#ffe08a'), smoke(96, 16, 0.8, '#7a6f66'), text(28, 22, 'SCHOOL', 10, '#5c4a35', 900),
  text(150, 66, '10 dead', 11, '#8b1e1e', 900));
const artTaipei = scene(W, H, '#e8eef8', rect(70, 14, 14, 58, '#5b7aa6'), poly('66,14 77,0 88,14', '#5b7aa6'), rect(60, 30, 34, 4, '#5b7aa6'), rect(62, 46, 30, 4, '#5b7aa6'),
  ballot(132, 62, 0.9), text(30, 34, '53.8%', 16, '#1a3e8f', 900), text(30, 48, 'KMT', 11, '#1a3e8f', 900), text(30, 62, 'Taipei', 10, '#334', 700));
const artMyanmar = scene(W, H, '#f3e6e0', rect(-60, 60, W + 120, 12, '#c9a98f'), poly('20,60 40,38 60,60', '#d9b38c'), rect(26, 46, 28, 14, '#e8d2b5'),
  plane(118, 20, 0.8, '#3d434d'), missile(96, 40, 40, 0.6), flame(60, 60, 0.7), text(130, 62, '21 killed', 11, '#8b1e1e', 900));
const artAlbania = scene(W, H, '#e9e4ec', crowd(10, 66, 9, 12, 0.8, ['#2c3e50', '#c0392b', '#34495e']),
  path('M150 30 Q120 26 100 40', 'none', '#5dade2', 5), rect(146, 26, 18, 20, '#4a5560', 3),
  cloud(58, 18, 0.6, '#bfc4ca'), text(150, 64, '35 hurt', 11, '#8b1e1e', 900));
const artYemen = scene(W, H, '#efe7d8', rect(-60, 58, W + 120, 14, '#d2b48c'), building(20, 60, 22, 26, '#b9a07c', '#8f7a5d'), building(46, 60, 18, 34, '#a98f6c', '#8f7a5d'),
  missile(120, 30, -40, 0.8), circle(150, 14, 7, '#f5b041'), text(118, 64, 'RIYADH', 10, '#555', 900), text(40, 20, 'SANAA', 10, '#555', 900));
const artFloods = scene(W, H, '#d7e3ea', cloud(40, 14, 0.7), rain(22, 22, 6), house(70, 56, 1.1), house(120, 54, 0.9, '#c9b39a'),
  water(-60, 48, W + 120, 24, '#8fb3c9'), text(140, 22, '400 rescued', 10, '#123', 900));
const artQuake = scene(W, H, '#eef1f4', path('M0 40 L30 40 L36 22 L44 58 L52 14 L60 62 L68 30 L76 46 L84 40 L170 40', 'none', '#c0392b', 3),
  text(126, 30, 'M5.0', 20, '#2c3e50', 900), text(126, 58, '90+ aftershocks', 10, '#2c3e50', 700));
const artParade = scene(W, H, '#cfe3f3', building(0, 72, 26, 60, '#8c9aab', '#dfe7ef'), building(144, 72, 26, 64, '#8c9aab', '#dfe7ef'), rect(-60, 64, 290, 8, '#6d6f73'),
  path('M62 30 Q60 10 80 10 Q100 10 98 30 Q96 44 80 46 Q64 44 62 30Z', '#e8452c'), circle(73, 24, 3, '#fff'), circle(87, 24, 3, '#fff'),
  path('M80 46 L74 64 M80 46 L86 64', 'none', '#555', 1.2), crowd(30, 70, 9, 13, 0.55, ['#2c3e50', '#c0392b', '#2a8a55']), text(124, 22, '100th', 13, '#14213d', 900));
const artFalklands = scene(W, H, '#dce9f1', sea(48, W, H), poly('86,48 92,26 96,48', '#6b6f78'), rect(80, 46, 22, 4, '#6b6f78'),
  gavel(36, 18, 0.55), text(140, 22, 'ITLOS', 12, '#123', 900), text(140, 36, 'no halt', 10, '#123', 700));
const artIronBowl = scene(W, H, '#2f7d3a', rect(-60, 0, W + 120, 6, '#ffffff'), rect(-60, 66, W + 120, 6, '#ffffff'),
  text(44, 30, 'AUBURN', 12, '#f5a623', 900), text(44, 56, '30', 24, '#ffffff', 900), text(126, 30, 'ALABAMA', 12, '#ffffff', 900), text(126, 56, '23', 24, '#d8e8d8', 900));
const artMadrid = scene(W, H, '#f4f4f4', rect(-60, 0, W + 120, 72, '#2a6f3a'), path('M85 0 V72', 'none', '#ffffff', 1.5), circle(85, 36, 14, 'none'),
  `<circle cx="85" cy="36" r="14" fill="none" stroke="#fff" stroke-width="1.5"/>`, ball(85, 36, 7),
  text(36, 30, 'R. MADRID', 10, '#fff', 900), text(36, 56, '1', 22, '#fff', 900), text(134, 30, 'ALAVÉS', 10, '#fff', 900), text(134, 56, '2', 22, '#ffd166', 900));
const artBrentford = scene(W, H, '#b8202f', text(44, 30, 'MAN UTD', 11, '#fff', 900), text(44, 56, '0', 24, '#fff', 900),
  text(126, 30, 'BRENTFORD', 11, '#fff', 900), text(126, 56, '4', 24, '#ffd166', 900), text(85, 66, 'first win there since 1937', 8.5, '#ffe', 700));

export const day = {
  dow: 'Saturday', dayNum: 28, monthYear: 'Nov 2026', dayOfYear: 332,
  title: 'Saturday 28 November 2026', short: '28 Nov 2026',
  deck: 'Taiwan and Victoria vote · Russia claims 1,246 drones downed · Afghan school blast kills 10',
  timeline: [['≈05:30', 'Kunar blast'], ['07:00', 'Victoria polls close'], ['08:00', 'Taiwan polls close'], ['17:30', 'LA quake'], ['', 'times approximate']],
  check: 'Every story here happened or was first reported on **Saturday 28 November 2026** (any time zone). Left out as other days’ news: Black Friday sales (Fri 27) · Uganda Ebola trial (Fri 27) · Nizhyn strike (Fri 27) · Spain and Swiss votes (Sun 29). No stock market opens on a Saturday.',
  stories: [
    { size: 'lead', region: 'EUROPE', place: 'Russia · Ukraine', sure: 'CLAIM', src: 'Russian MoD via RFE/RL, Euronews', at: [37.6, 55.7], art: artDrones, head: 'Russia says 1,246 Ukrainian drones downed overnight',
      text: 'More than 400 flew at Moscow, its mayor says. Kyiv says Russian attacks killed 10 across Ukraine in a day; it awaits a reply on a Black Sea truce.' },
    { size: 'lead', region: 'MIDDLE EAST', place: 'Jerusalem · Israel', sure: 'CONFIRMED', src: 'Euronews, Al Jazeera', at: [35.2, 31.8], art: artIsrael, head: 'Netanyahu offers Eisenkot first PM turn',
      text: 'He proposes a unity government after the 27 Oct vote left no majority; Eisenkot wants talks at once.' },
    { size: 'lead', region: 'OCEANIA', place: 'Victoria · Australia', sure: 'CONFIRMED', src: 'ABC, Al Jazeera', at: [145, -37.8], art: artVictoria, head: 'Labor routed in Victoria election',
      text: 'Liberal Jess Wilson, 36, set to be first woman elected premier; Premier Ben Carroll loses his own seat.' },

    { size: 'mid', region: 'ASIA', place: 'Afghanistan', sure: 'OFFICIAL', src: 'CNN, Al Jazeera', at: [71.1, 34.9], art: artKunar, head: 'Blast by school kills 10 pupils', text: '110 hurt; explosives were stored next door.' },
    { size: 'mid', region: 'ASIA', place: 'Taiwan', sure: 'CONFIRMED', src: 'Al Jazeera, France 24', at: [121.5, 25], art: artTaipei, head: 'KMT holds Taipei; DPP gains', text: 'DPP wins 10 of 22 local races, double 2022.' },
    { size: 'mid', region: 'ASIA', place: 'Myanmar', sure: 'REPORTED', src: 'AFP', at: [95, 22], art: artMyanmar, head: 'Air strike hits wedding, 21 dead', text: 'Children among the dead, rescuers say.' },
    { size: 'mid', region: 'EUROPE', place: 'Albania', sure: 'CONFIRMED', src: 'Al Jazeera', at: [19.8, 41.3], art: artAlbania, head: 'Water cannon at anti-Rama rally', text: 'Thousands march on Independence Day; 35 injured.' },
    { size: 'mid', region: 'MIDDLE EAST', place: 'Yemen', sure: 'CONFIRMED', src: 'Al Jazeera', at: [44.2, 15.4], art: artYemen, head: 'Strikes on Sanaa; missile stopped', text: '13 hurt at a Sanaa fuel station; Riyadh missile intercepted.' },
    { size: 'mid', region: 'AMERICAS', place: 'Peru · Ecuador', sure: 'CONFIRMED', src: 'Al Jazeera', at: [-80.6, -5.2], art: artFloods, head: 'El Niño floods force evacuations', text: '400 rescued in Piura; 34 dead in Ecuador since August.' },
    { size: 'mid', region: 'AMERICAS', place: 'Los Angeles · US', sure: 'OFFICIAL', src: 'USGS, NBC', at: [-118.4, 33.9], art: artQuake, head: 'M5.0 quake shakes LA coast', text: 'Off Manhattan Beach; no injuries; biggest since 2014.' },
    { size: 'mid', region: 'AMERICAS', place: 'New York · US', sure: 'CONFIRMED', src: 'NBC, Today', at: [-74, 40.75], art: artParade, head: 'Macy’s 100th parade marches at last', text: 'Rained and blown off Thursday; first Saturday parade.' },
    { size: 'mid', region: 'AMERICAS', place: 'Falklands', sure: 'OFFICIAL', src: 'ITLOS, Al Jazeera', at: [-59, -51.7], art: artFalklands, head: 'Court rejects Argentina drilling bid', text: 'Sea-law tribunal won’t halt UK-licensed oil work.' },
    { size: 'mid', region: 'SPORT', place: 'Alabama · US', sure: 'RESULT', src: 'ESPN', at: [-87.6, 33.2], art: artIronBowl, head: 'Auburn upset Alabama 30-23', text: 'Iron Bowl; Ohio State rout Michigan 45-0.' },
    { size: 'mid', region: 'SPORT', place: 'Madrid · La Liga', sure: 'RESULT', src: 'ESPN', at: [-3.7, 40.4], art: artMadrid, head: 'Alavés stun Real Madrid 2-1', text: 'Bellingham sent off; 10-win run ends.' },
    { size: 'mid', region: 'SPORT', place: 'Manchester · EPL', sure: 'RESULT', src: 'BBC', at: [-2.2, 53.5], art: artBrentford, head: 'Brentford rout Man United 4-0', text: 'Callum Wilson scores twice at Old Trafford.' },

    { size: 'brief', region: 'EUROPE', place: 'Russia', src: 'RBC-Ukraine', at: [50.1, 53.2], text: 'Kyiv says it hit 3 Russian oil sites' },
    { size: 'brief', region: 'EUROPE', place: 'Greece', src: 'Euronews', at: [24.8, 35.2], text: '1,100+ migrants reach Crete in 2 days; 2 die' },
    { size: 'brief', region: 'EUROPE', place: 'Paris · Rome', src: 'Euronews', at: [2.35, 48.9], text: 'Marches against violence on women' },
    { size: 'brief', region: 'EUROPE', place: 'Georgia', src: 'Euronews', at: [44.8, 41.7], text: 'Tens of thousands rally for EU path' },
    { size: 'brief', region: 'MIDDLE EAST', place: 'Iran · Iraq', src: 'Al Jazeera', at: [51.4, 35.7], text: 'Tehran warns Baghdad on border' },
    { size: 'brief', region: 'MIDDLE EAST', place: 'Gaza', src: 'MSF', at: [34.45, 31.5], text: 'MSF says 2 clinic guards killed in Israeli strike' },
    { size: 'brief', region: 'MIDDLE EAST', place: 'Iran · US', src: 'Wash. Post', at: [-77, 38.9], text: 'Report: Iran used Starlink to steer drones' },
    { size: 'brief', region: 'AFRICA', place: 'Algeria', src: 'Africanews', at: [3, 36.7], text: '24m voters elect 1,541 local councils' },
    { size: 'brief', region: 'AFRICA', place: 'South Africa', src: 'Presidency', at: [28, -31.9], text: 'State funeral for Mlambo-Ngcuka' },
    { size: 'brief', region: 'AFRICA', place: 'Nigeria', src: 'INEC', at: [7.5, 9.1], text: 'Voting machines tested in 8,838 wards' },
    { size: 'brief', region: 'AFRICA', place: 'South Sudan', src: 'Daily News Egypt', at: [31.6, 4.9], text: 'Voter sign-up extended to 5 Dec' },
    { size: 'brief', region: 'ASIA', place: 'Tiangong', src: 'CMSA', at: [100.3, 40.9], text: 'Shenzhou crews complete station handover' },
    { size: 'brief', region: 'ASIA', place: 'Shanghai', src: 'Jiji', at: [121.5, 31.2], text: 'First Japan–China talks since rift end' },
    { size: 'brief', region: 'ASIA', place: 'India', src: 'Reuters', at: [77, 28.5], text: 'Water cannon at protest by Meta office' },
    { size: 'brief', region: 'ASIA', place: 'Malaysia', src: 'The Star', at: [110.3, 1.6], text: 'Sarawak coalition wins 29 seats unopposed' },
    { size: 'brief', region: 'AMERICAS', place: 'Costa Rica', src: 'Al Jazeera', at: [-84.1, 9.9], text: 'UN’s Albanese refused entry' },
    { size: 'brief', region: 'AMERICAS', place: 'Texas', src: 'ESPN', at: [-97.1, 32.6], text: 'Canada, Mexico reach Women’s World Cup' },
    { size: 'brief', region: 'AMERICAS', place: 'US', src: 'AP', at: [-77, 38.9], text: 'Trump vows no change after poll rebuke' },
    { size: 'brief', region: 'AMERICAS', place: 'Honduras', src: 'Reuters', at: [-87.6, 14.4], text: 'Bus plunges into ravine; 9 dead, 28 hurt' },
    { size: 'brief', region: 'SPORT', place: 'Libertadores', src: 'AP', at: [-56.2, -34.9], text: 'Palmeiras beat Estudiantes 1-0' },
    { size: 'brief', region: 'SPORT', place: 'Qatar GP', src: 'F1', at: [51.5, 25.3], text: 'Russell on pole ahead of Antonelli' },
    { size: 'brief', region: 'SPORT', place: 'Davis Cup', src: 'BBC', at: [11.3, 44.5], text: 'Spain beat GB 2-0' },
    { size: 'brief', region: 'SPORT', place: 'Rugby', src: 'Sky', at: [-0.34, 51.46], text: 'NZ beat England 26-8' },
  ],
};
