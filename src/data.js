// Language-neutral data. All translatable text lives in src/content/{en,kn,te}.js
// keyed by the same ids used here.

export const RELEASE = new Date(2026, 11, 17, 0, 0, 0) // 17 Dec 2026, India, viewer's local midnight

export const TEAMS = {
  doom: { color: '#35e07a' },
  avengers: { color: '#5fb6ff' },
  asgard: { color: '#9ad0ff' },
  new: { color: '#cfd6d2' },
  wakanda: { color: '#b38cff' },
  ff: { color: '#4f8dff' },
  xmen: { color: '#ffcc33' },
}

// stats are light-hearted fan ratings (1-10): power, brains, fighting, heart
export const CHARACTERS = [
  { id: 'doom', team: 'doom', actor: 'Robert Downey Jr.', ini: 'DD', last: 'The Fantastic Four: First Steps (mid-credits)', stats: [10, 10, 8, 2] },
  { id: 'sam', team: 'avengers', actor: 'Anthony Mackie', ini: 'SW', last: 'Captain America: Brave New World', stats: [5, 6, 8, 10] },
  { id: 'steve', team: 'avengers', actor: 'Chris Evans', ini: 'SR', last: 'Avengers: Endgame', stats: [6, 7, 10, 10] },
  { id: 'torres', team: 'avengers', actor: 'Danny Ramirez', ini: 'JT', last: 'Captain America: Brave New World', stats: [4, 6, 6, 8] },
  { id: 'antman', team: 'avengers', actor: 'Paul Rudd', ini: 'AM', last: 'Ant-Man and the Wasp: Quantumania', stats: [6, 6, 6, 9] },
  { id: 'shangchi', team: 'avengers', actor: 'Simu Liu', ini: 'SC', last: 'Shang-Chi and the Legend of the Ten Rings', stats: [8, 6, 10, 8] },
  { id: 'thor', team: 'asgard', actor: 'Chris Hemsworth', ini: 'TH', last: 'Thor: Love and Thunder', stats: [10, 5, 9, 8] },
  { id: 'loki', team: 'asgard', actor: 'Tom Hiddleston', ini: 'LO', last: 'Loki, Season 2', stats: [10, 8, 7, 7] },
  { id: 'yelena', team: 'new', actor: 'Florence Pugh', ini: 'YB', last: 'Thunderbolts*', stats: [4, 7, 9, 9] },
  { id: 'bucky', team: 'new', actor: 'Sebastian Stan', ini: 'BB', last: 'Thunderbolts*', stats: [5, 6, 9, 7] },
  { id: 'alexei', team: 'new', actor: 'David Harbour', ini: 'RG', last: 'Thunderbolts*', stats: [5, 3, 7, 9] },
  { id: 'walker', team: 'new', actor: 'Wyatt Russell', ini: 'JW', last: 'Thunderbolts*', stats: [5, 4, 8, 4] },
  { id: 'ghost', team: 'new', actor: 'Hannah John-Kamen', ini: 'GH', last: 'Thunderbolts*', stats: [6, 6, 7, 6] },
  { id: 'bob', team: 'new', actor: 'Lewis Pullman', ini: 'SE', last: 'Thunderbolts*', stats: [10, 5, 6, 7] },
  { id: 'shuri', team: 'wakanda', actor: 'Letitia Wright', ini: 'SH', last: 'Black Panther: Wakanda Forever', stats: [6, 10, 7, 8] },
  { id: 'mbaku', team: 'wakanda', actor: 'Winston Duke', ini: 'MB', last: 'Black Panther: Wakanda Forever', stats: [5, 5, 8, 8] },
  { id: 'namor', team: 'wakanda', actor: 'Tenoch Huerta Mejía', ini: 'NA', last: 'Black Panther: Wakanda Forever', stats: [9, 7, 9, 5] },
  { id: 'reed', team: 'ff', actor: 'Pedro Pascal', ini: 'RR', last: 'The Fantastic Four: First Steps', stats: [6, 10, 4, 8] },
  { id: 'sue', team: 'ff', actor: 'Vanessa Kirby', ini: 'SS', last: 'The Fantastic Four: First Steps', stats: [9, 8, 6, 10] },
  { id: 'johnny', team: 'ff', actor: 'Joseph Quinn', ini: 'JS', last: 'The Fantastic Four: First Steps', stats: [7, 6, 6, 8] },
  { id: 'ben', team: 'ff', actor: 'Ebon Moss-Bachrach', ini: 'BG', last: 'The Fantastic Four: First Steps', stats: [7, 5, 8, 10] },
  { id: 'xavier', team: 'xmen', actor: 'Patrick Stewart', ini: 'PX', last: 'X-Men films; a variant in Multiverse of Madness', stats: [9, 10, 2, 10] },
  { id: 'magneto', team: 'xmen', actor: 'Ian McKellen', ini: 'MG', last: 'X-Men: The Last Stand', stats: [9, 9, 5, 4] },
  { id: 'cyclops', team: 'xmen', actor: 'James Marsden', ini: 'CY', last: 'X-Men: Days of Future Past', stats: [7, 6, 7, 8] },
  { id: 'beast', team: 'xmen', actor: 'Kelsey Grammer', ini: 'BE', last: 'The Marvels (post-credits)', stats: [6, 10, 7, 8] },
  { id: 'mystique', team: 'xmen', actor: 'Rebecca Romijn', ini: 'MY', last: 'X-Men: The Last Stand', stats: [5, 7, 9, 4] },
  { id: 'nightcrawler', team: 'xmen', actor: 'Alan Cumming', ini: 'NC', last: 'X2: X-Men United', stats: [6, 6, 8, 10] },
  { id: 'gambit', team: 'xmen', actor: 'Channing Tatum', ini: 'GA', last: 'Deadpool & Wolverine', stats: [7, 5, 8, 7] },
]

// [a, b, relationKey] – relation labels are translated in content.rel
export const LINKS = [
  ['thor', 'loki', 'brothers'],
  ['steve', 'bucky', 'bestFriends'],
  ['steve', 'sam', 'shield'],
  ['steve', 'thor', 'teammates'],
  ['steve', 'antman', 'teammates'],
  ['sam', 'bucky', 'friends'],
  ['sam', 'torres', 'partners'],
  ['sam', 'walker', 'rivals'],
  ['yelena', 'alexei', 'family'],
  ['yelena', 'bucky', 'teammates'],
  ['yelena', 'walker', 'teammates'],
  ['yelena', 'ghost', 'teammates'],
  ['yelena', 'bob', 'saved'],
  ['ghost', 'antman', 'oldFoes'],
  ['shuri', 'mbaku', 'allies'],
  ['shuri', 'namor', 'truce'],
  ['reed', 'sue', 'married'],
  ['sue', 'johnny', 'siblings'],
  ['reed', 'ben', 'bestFriends'],
  ['doom', 'reed', 'archRivals'],
  ['doom', 'sue', 'eyeOnBaby'],
  ['doom', 'thor', 'trailerClash'],
  ['xavier', 'magneto', 'friendsRivals'],
  ['xavier', 'cyclops', 'mentor'],
  ['xavier', 'beast', 'mentor'],
  ['magneto', 'mystique', 'allies'],
  ['mystique', 'nightcrawler', 'comicsFamily'],
]

export const TIMELINE = [
  { id: 'endgame', year: '2019', film: 'Avengers: Endgame', tier: 1 },
  { id: 'loki', year: '2021–23', film: 'Loki (Seasons 1 & 2)', tier: 1 },
  { id: 'shangchi', year: '2021', film: 'Shang-Chi and the Legend of the Ten Rings', tier: 3 },
  { id: 'mom', year: '2022', film: 'Doctor Strange in the Multiverse of Madness', tier: 2 },
  { id: 'lt', year: '2022', film: 'Thor: Love and Thunder', tier: 2 },
  { id: 'wf', year: '2022', film: 'Black Panther: Wakanda Forever', tier: 2 },
  { id: 'marvels', year: '2023', film: 'The Marvels', tier: 3 },
  { id: 'dpw', year: '2024', film: 'Deadpool & Wolverine', tier: 1 },
  { id: 'bnw', year: 'Feb 2025', film: 'Captain America: Brave New World', tier: 1 },
  { id: 'tb', year: 'May 2025', film: 'Thunderbolts*', tier: 1 },
  { id: 'ff', year: 'Jul 2025', film: 'The Fantastic Four: First Steps', tier: 1 },
]

// minutes are approximate; priority 1 = must watch
export const WATCH = [
  { id: 'endgame', title: 'Avengers: Endgame (2019)', min: 181, pri: 1 },
  { id: 'tbolts', title: 'Thunderbolts* (2025)', min: 127, pri: 1 },
  { id: 'ff', title: 'The Fantastic Four: First Steps (2025)', min: 115, pri: 1 },
  { id: 'loki', title: 'Loki, Seasons 1–2', min: 560, pri: 1 },
  { id: 'bnw', title: 'Captain America: Brave New World (2025)', min: 118, pri: 1 },
  { id: 'dpw', title: 'Deadpool & Wolverine (2024)', min: 128, pri: 1 },
  { id: 'mom', title: 'Doctor Strange in the Multiverse of Madness (2022)', min: 126, pri: 2 },
  { id: 'wf', title: 'Black Panther: Wakanda Forever (2022)', min: 161, pri: 2 },
  { id: 'lt', title: 'Thor: Love and Thunder (2022)', min: 119, pri: 2 },
  { id: 'dofp', title: 'X-Men: Days of Future Past (2014)', min: 132, pri: 2 },
  { id: 'sc', title: 'Shang-Chi and the Legend of the Ten Rings (2021)', min: 132, pri: 3 },
  { id: 'qm', title: 'Ant-Man and the Wasp: Quantumania (2023)', min: 125, pri: 3 },
  { id: 'xm', title: 'X-Men (2000) & X2 (2003)', min: 238, pri: 3 },
]

// correct option index for each quiz question (same order in every language)
export const QUIZ_ANSWERS = [0, 0, 1, 2, 1, 2, 1, 1, 2, 1, 0, 3, 1, 2, 0]
// correct option index for each lesson checkpoint
export const LESSON_ANSWERS = [1, 2, 0, 1, 2, 3]
export const LESSON_ICONS = ['∞', 'D', '2×', '4+X', 'W', '¶']
export const LESSON_LINKS = ['/multiverse', '/characters', '/web', '/characters', '/timeline', '/practice']

export const UNIVERSES = [
  { id: 'u616', x: 0.5, y: 0.34, r: 0.16, color: '#35e07a' },
  { id: 'u828', x: 0.2, y: 0.7, r: 0.13, color: '#5fb6ff' },
  { id: 'ux', x: 0.8, y: 0.7, r: 0.13, color: '#ffcc33' },
  { id: 'u838', x: 0.14, y: 0.2, r: 0.09, color: '#ff7aa8' },
  { id: 'udead', x: 0.86, y: 0.2, r: 0.09, color: '#ff5a36' },
]
