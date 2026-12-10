/**
 * Every finished project of the plan, in the order of its row. One entry here is one card on the home page
 * and one page under /projects/. A project is added only after it was seen working; `checks` says how.
 */
export type Kind = 'game' | 'tool' | 'library' | 'backend' | 'learning';

export interface Project {
  slug: string; // also the name of the GitHub repository
  row: number; // its row in the plan of 95
  skill: string;
  name: string;
  tagline: string;
  summary: string[];
  kinds: Kind[];
  stack: string[];
  live?: { url: string; label: string; embed: boolean };
  noLive?: string; // why there is no public address
  checks: string[];
  shots: { file: string; alt: string }[];
}

export const PLANNED = 95;
export const GITHUB = 'https://github.com/LukasCS';

export const projects: Project[] = [
  {
    slug: 'one-query-world',
    row: 4,
    skill: 'PostgreSQL',
    name: 'One-Query World',
    tagline: 'A roguelike whose whole logic is SQL.',
    summary: [
      'The client reads a key, sends one query and prints the answer. Everything else happens inside PostgreSQL: the cave is generated, the monsters find their way with a recursive query, the field of view is computed, the screen is drawn, row-level security keeps the other players out, and LISTEN/NOTIFY tells whoever watches.',
      'Building it found four database bugs worth telling, among them a query plan that never ended and dice that depended on serial ids.',
    ],
    kinds: ['game', 'backend'],
    stack: ['PostgreSQL 17', 'PL/pgSQL', 'Python', 'Docker'],
    noLive: 'It needs a PostgreSQL server. It starts with one Docker command.',
    checks: ['A bot plays six whole caves through the three player functions and wins five.', '29 tests against a real PostgreSQL 17, also in GitHub Actions.'],
    shots: [],
  },
  {
    slug: 'arcade-in-a-box',
    row: 5,
    skill: 'Docker',
    name: 'Arcade in a Box',
    tagline: 'Five games, eight containers, one command. The smallest image wins.',
    summary: [
      'Each game lives in its own container, built a different way: an own web server in C (92 kB image), Rust, Go, nginx and Python (176 MB). A lobby is the only door in; a score service keeps the high scores on a volume; a container that runs once measures the table of image sizes.',
      'Every container has a read-only file system, no Linux capabilities and no root user, and the games sit on a network without a way out. The page here is a static copy of the same lobby and games.',
    ],
    kinds: ['game', 'backend'],
    stack: ['Docker', 'Docker Compose', 'C', 'Rust', 'Go', 'nginx', 'Node'],
    live: { url: 'https://lukascs.github.io/arcade-in-a-box/', label: 'Play the static copy', embed: true },
    checks: ['39 checks: Docker is asked about every container, every game is played to its end in Chrome, scores survive down and up.', 'All seven containers stop in about 1 second; a game container cannot reach the internet or write its files.', 'The same run passes on the GitHub Linux runner. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'arcade-in-a-box-1', alt: 'The lobby: five games with the health of their containers, the table of image sizes and the high scores.' },
      { file: 'arcade-in-a-box-2', alt: 'The sliding puzzle played inside the lobby, its score saved by the score container.' },
    ],
  },
  {
    slug: 'boss-bars',
    row: 7,
    skill: 'Observability',
    name: 'Boss Bars',
    tagline: 'Running services as raid bosses, with health bars made from their traces.',
    summary: [
      'Four services send OpenTelemetry spans. A collector counts them, Prometheus rules turn the counts into health every two seconds and raise alerts, Alertmanager reports them to the board, and Grafana graphs the same numbers. Three buttons per boss break it for real: slow, errors, knocked down.',
      'The board names the source of the trouble and its victims: with oracle down, gate is hurt by forge and forge by oracle. A boss that nobody reaches any more is shown as silent, not blamed. The published page plays a recording of a real run.',
    ],
    kinds: ['backend', 'tool'],
    stack: ['OpenTelemetry', 'Prometheus', 'Alertmanager', 'Grafana', 'Docker Compose', 'Node.js'],
    live: { url: 'https://lukascs.github.io/boss-bars/', label: 'Watch the recorded raid', embed: true },
    checks: ['31 checks on the laptop and on the GitHub Actions runner: the stack starts, Chrome hits two bosses, bars, verdicts, alerts and healing are waited for.', '9 tests of the verdict logic; Prometheus reports all 9 rules healthy; all five Grafana panels have data.', 'Traces are counted, not stored: no single call can be opened. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'boss-bars-1', alt: 'Oracle knocked down: oracle is named the source, forge and gate its victims, vault is fine.' },
      { file: 'boss-bars-2', alt: 'The Grafana dashboard: health, calls, failures and the 95th percentile over time, with the alerts marked.' },
    ],
  },
  {
    slug: 'dungeonmaster-mcp',
    row: 8,
    skill: 'MCP servers',
    name: 'DungeonMaster MCP',
    tagline: 'A text world whose tools let any AI agent run it as game master.',
    summary: [
      'A Model Context Protocol server with 18 tools, 4 resources and a prompt. The agent tells the story; the server keeps the facts: who is where, what is in the bag, what the seeded dice said. A tool that cannot do what was asked answers with what would work instead.',
      'A second screen shows the players the table without the game master’s secrets.',
    ],
    kinds: ['game', 'tool'],
    stack: ['Python', 'MCP SDK 2.3', 'stdio transport'],
    noLive: 'An MCP server runs next to the agent that uses it, on your own computer.',
    checks: ['58 tests, most of them against the server as its own process.', 'A real agent session: 17 tool calls, none refused. The transcript is in the repository.', 'The players’ screen opened in Chrome: 6 checks.'],
    shots: [{ file: 'dungeonmaster-mcp-1', alt: 'The players’ screen of a running adventure.' }],
  },
  {
    slug: 'chilegraph',
    row: 15,
    skill: 'GraphQL',
    name: 'ChileGraph',
    tagline: 'One GraphQL API over Chile\'s earthquakes, weather and holidays.',
    summary: [
      'Three public feeds behind one schema. A single request can ask which quakes were near a city, what the weather is there now and whether the day was a holiday. A subscription replays the last hours and then sends each new quake once.',
      'Fifteen weather resolvers become one request, a failed feed blanks only its own fields, and a request that could cost too much is refused before anything runs. The engine runs in the browser tab and, unchanged, behind a Node server with server-sent events.',
    ],
    kinds: ['backend', 'tool'],
    stack: ['GraphQL', 'TypeScript', 'Node.js', 'SVG'],
    live: { url: 'https://lukascs.github.io/chilegraph/', label: 'Ask the graph', embed: true },
    checks: ['15 tests against answers recorded from the real feeds, also in a Node 24 container.', '41 checks in Chrome: in the tab, against the Node server and on the live feeds. 22 of 22 on the published page.', 'A11y Sheriff: 0 offenders after one fix.'],
    shots: [
      { file: 'chilegraph-1', alt: 'A map of Chile with recent earthquakes as circles and fifteen cities with their temperature, next to a box holding a GraphQL request.' },
      { file: 'chilegraph-2', alt: 'The live feed under the map: two replayed quakes listed with magnitude, place and nearest city.' },
    ],
  },
  {
    slug: 'coin-flip-casino',
    row: 18,
    skill: 'Statistics and A/B testing',
    name: 'Coin Flip Casino',
    tagline: 'Learn A/B testing by losing at it first.',
    summary: [
      'Three small games about the ways an experiment lies: looking at the result too often, running it with too few visitors, and telling a real gap from luck. The games run simulated experiments in the browser while you watch.',
      'Underneath is a statistics library with no dependency: a z-test, confidence intervals, sample size and power.',
    ],
    kinds: ['learning', 'library'],
    stack: ['JavaScript', 'Node test runner'],
    live: { url: 'https://lukascs.github.io/coin-flip-casino/', label: 'Play it', embed: true },
    checks: ['On the published page: peeking gives 25.8 % false winners against 4.5 % with one look; sample size 3,841; power 81 %.', '10 unit tests, also in GitHub Actions.'],
    shots: [
      { file: 'coin-flip-casino-1', alt: 'The first game of the casino: the peeking trap.' },
      { file: 'coin-flip-casino-2', alt: 'The second game of the casino: how many visitors are enough.' },
    ],
  },
  {
    slug: 'will-it-reject-me',
    row: 27,
    skill: 'scikit-learn',
    name: 'Will It Reject Me?',
    tagline: 'A classifier on my own job applications, judged honestly.',
    summary: [
      'Four scikit-learn models try to say which of my applications will be rejected within five days. On 115 answered applications the best one is not better than luck, and the report shows that instead of hiding it.',
      'Grouped cross-validation by company, a permutation test that repeats the picking of the best model, a check on invented data where the truth is known, and the number of applications it would take to know more. Only totals are published.',
    ],
    kinds: ['tool', 'learning'],
    stack: ['scikit-learn', 'pandas', 'Python', 'SVG'],
    live: { url: 'https://lukascs.github.io/will-it-reject-me/', label: 'Read the report', embed: true },
    checks: ['6 tests, one of them proving that a company never sits on both sides of a split.', '11 checks in Chrome on the built page and on the published page.', 'A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'will-it-reject-me-1', alt: 'The report: the answer, four totals, a chart of four models inside the range of luck, and tables.' },
      { file: 'will-it-reject-me-2', alt: 'The chart of the four models in dark mode.' },
    ],
  },
  {
    slug: 'jobsapp-public',
    row: 28,
    skill: 'FastAPI',
    name: 'JobsAPP public edition',
    tagline: 'A FastAPI server that runs inside your browser tab.',
    summary: [
      'A cleaned slice of my own job-hunt app, with an invented person and invented postings. Every posting gets a score from 0 to 100 and a sentence for every point, a tailored resume is made by reordering, and every resume is checked for skills and numbers the master resume does not show.',
      'The published page loads the real Python application (FastAPI, Pydantic, SQLite) into the tab and shows every request it answers. The same code runs unchanged as a normal server.',
    ],
    kinds: ['tool'],
    stack: ['FastAPI', 'Pydantic', 'Python', 'SQLite', 'Pyodide'],
    live: { url: 'https://lukascs.github.io/jobsapp-public/', label: 'Use the app', embed: true },
    checks: ['12 tests with FastAPI\'s test client, one of them through the no-socket bridge the tab uses.', 'The same visit in Chrome twice, inside the tab and against the real server: 41 of 41. 20 of 20 on the published page.', 'A11y Sheriff: 0 offenders on the opening page.'],
    shots: [
      { file: 'jobsapp-public-1', alt: 'The job list, best score first, with a panel on the right listing every request the page sent to the API.' },
      { file: 'jobsapp-public-2', alt: 'The resume check, red: it found Kubernetes and the number 4,000, which the master resume does not show.' },
    ],
  },
  {
    slug: 'a11y-sheriff',
    row: 29,
    skill: 'Playwright',
    name: 'A11y Sheriff',
    tagline: 'Rides through a website and writes up what locks people out.',
    summary: [
      'A crawler on Playwright that opens every page in a real browser, tests it against accessibility rules (contrast, keyboard traps, target sizes, heading order and more) and writes a report with a picture of every offender, the worst first.',
      'The other projects on this site were sent through it before they were published. This site as well.',
    ],
    kinds: ['tool'],
    stack: ['Python', 'Playwright', 'GitHub Actions'],
    live: { url: 'https://lukascs.github.io/a11y-sheriff/', label: 'Read a report', embed: true },
    checks: ['Against its two published test sites: 19 offenders on the Bad Bakery, 0 on the Good Bakery, 0 on its own report.', '13 tests with a real browser, also in GitHub Actions, which publishes both reports on every push.'],
    shots: [
      { file: 'a11y-sheriff-1', alt: 'A report of the sheriff with its ranked offenders.' },
      { file: 'a11y-sheriff-2', alt: 'One finding as the report shows it: text with too little contrast.' },
    ],
  },
  {
    slug: 'deadlock-zoo',
    row: 30,
    skill: 'MySQL',
    name: 'Deadlock Zoo',
    tagline: 'Eight locking and isolation bugs behind glass. Press the button and watch them bite.',
    summary: [
      'Each exhibit runs two real transactions against a real MySQL and shows, step by step, where they wait, fail or lose data: a deadlock, a lost update, a dirty read, write skew, a gap lock and three more. A second button runs the same story with the fix. Nothing is recorded or simulated.',
    ],
    kinds: ['learning', 'backend'],
    stack: ['MySQL 8.4', 'Python', 'Docker'],
    noLive: 'It needs a MySQL server. It starts with one Docker command.',
    checks: ['All 8 exhibits pressed both ways in Chrome: the problem happens as found, and not with the fix.', '18 tests against a real MySQL 8.4, also in GitHub Actions.'],
    shots: [
      { file: 'deadlock-zoo-1', alt: 'The deadlock exhibit of the zoo, with the statements of both sessions.' },
      { file: 'deadlock-zoo-2', alt: 'The gap lock exhibit of the zoo.' },
    ],
  },
  {
    slug: 'arena-de-sal',
    row: 37,
    skill: 'Rust',
    name: 'Arena de Sal',
    tagline: 'A falling-sand world in Rust and WebAssembly.',
    summary: [
      'Ten materials, among them salt, water, brine, steam, lava, oil and plants, each with a few small rules per cell. Together they do what happens in the salt flats of the Atacama: brine sinks below fresh water, the sun boils it away, and a crust of salt stays behind. Paint with the pointer and watch.',
      'About 500 lines of Rust with no dependency; the WebAssembly file is 33 KB.',
    ],
    kinds: ['game'],
    stack: ['Rust', 'WebAssembly', 'Canvas'],
    live: { url: 'https://lukascs.github.io/arena-de-sal/', label: 'Play it', embed: true },
    checks: ['On the published page: 120 frames a second, no console errors, painting with the pointer works.', '7 Rust tests, also in GitHub Actions.'],
    shots: [
      { file: 'arena-de-sal-1', alt: 'The volcano scene of Arena de Sal.' },
      { file: 'arena-de-sal-2', alt: 'The salt lake scene of Arena de Sal.' },
    ],
  },
  {
    slug: 'jam-board',
    row: 38,
    skill: 'Django',
    name: 'Jam Board',
    tagline: 'Runs game jams, with a ranking that is fair to games with few ratings.',
    summary: [
      'A Django site with the four phases of a jam: a secret theme, handing in, a voting week, results. Three friends giving 5 do not beat thirty strangers giving 4.6: each average is pulled towards the jam’s average, strongly with few ratings and hardly with many.',
      'The rules that must never break are database constraints, and the live demo is a snapshot the site writes of itself.',
    ],
    kinds: ['backend', 'tool'],
    stack: ['Django 6.1', 'Python', 'Tailwind CSS', 'Docker'],
    live: { url: 'https://lukascs.github.io/jam-board/', label: 'Open the snapshot', embed: true },
    checks: ['51 tests, one of them a whole journey in a real browser.', 'The Docker image was built and run.', 'A11y Sheriff: 0 offenders on 24 pages.'],
    shots: [
      { file: 'jam-board-1', alt: 'The results of a finished jam: places, adjusted scores and the best game per criterion.' },
      { file: 'jam-board-2', alt: 'Rating a game from 1 to 5 on the criteria of the jam.' },
    ],
  },
  {
    slug: 'raft-royale',
    row: 41,
    skill: 'Distributed systems',
    name: 'Raft Royale',
    tagline: 'A Raft cluster you are invited to break.',
    summary: [
      'Five nodes agree on a log with an own implementation of the Raft algorithm. Kill the leader, cut the network in two, let a chaos monkey loose: the page shows what every server believes, and a referee checks the four safety rules of the Raft paper on every step.',
    ],
    kinds: ['learning', 'game'],
    stack: ['JavaScript', 'Node test runner'],
    live: { url: 'https://lukascs.github.io/raft-royale/', label: 'Break it', embed: true },
    checks: ['On the published page: election, writes, a killed leader, a split with two leaders, healing to five equal logs.', '14 tests, among them 300 random wars with 0 broken rules.', 'Three deliberate breaks of the algorithm were all caught by the tests.'],
    shots: [
      { file: 'raft-royale-1', alt: 'A network cut in two: the old leader on the small side, a new leader elected on the large side.' },
      { file: 'raft-royale-2', alt: 'Raft Royale with the chaos monkey let loose.' },
    ],
  },
  {
    slug: 'chat-plays',
    row: 43,
    skill: 'Kafka',
    name: 'Chat Plays',
    tagline: 'A crowd votes a rover across a field, and every vote is counted exactly once.',
    summary: [
      'Five thousand simulated viewers vote every two seconds; every vote travels through Kafka. Two counters add them up and write the new counts and their read position in one transaction. They can be crashed in the middle of a write and still count every vote once.',
      'Measured with the counters killing themselves at random points: 360,757 votes sent, 360,757 counted through 232 crashes. The same test without the transaction counted 51,028 votes twice. The published page plays a recording of a real run.',
    ],
    kinds: ['backend', 'game'],
    stack: ['Kafka', 'Python', 'confluent-kafka', 'Docker Compose'],
    live: { url: 'https://lukascs.github.io/chat-plays/', label: 'Watch the recorded run', embed: true },
    checks: ['29 checks on the laptop and on the GitHub Actions runner: a proof in both modes, the live game in Chrome with both counters crashed through the page.', '16 unit tests of the judge, the game rules, the crowd and the board.', 'One broker with replication factor 1: exactly-once across crashes of the counters, not across the loss of the broker. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'chat-plays-1', alt: 'The live game: the field, the votes of the last round, and sent against counted for every round.' },
      { file: 'chat-plays-2', alt: 'The recording page with its play controls and the measured comparison of both ways of writing.' },
    ],
  },
  {
    slug: 'one-ms-leaderboard',
    row: 44,
    skill: 'Redis',
    name: '1 ms Leaderboard',
    tagline: 'A million players, and your rank in less than a millisecond.',
    summary: [
      'The three things almost every online game needs from Redis, built and measured: a leaderboard on a sorted set, a rate limiter that cannot be raced and a matchmaking queue that never gives one player to two matches, the last two as one Lua script each. The page shows the time of every call.',
    ],
    kinds: ['backend'],
    stack: ['Redis 7', 'Lua', 'Node.js', 'Docker'],
    noLive: 'It needs a Redis server. It starts with one Docker command.',
    checks: ['Against the running demo with 1,000,000 players: a rank call takes 0.37 ms in the middle; the limiter lets 5 of 20 through; a match is found.', '11 tests against a real Redis, also in GitHub Actions.'],
    shots: [{ file: 'one-ms-leaderboard-1', alt: 'The leaderboard page with the time of each Redis call.' }],
  },
  {
    slug: 'shader-aquarium',
    row: 51,
    skill: 'Shaders and rendering',
    name: 'Shader Aquarium',
    tagline: 'Twelve shaders written by hand, swimming in your browser.',
    summary: [
      'Caustics on water, the camanchaca fog of northern Chile, a toon planet, lava, an aurora and seven more: each one fragment shader, no pictures loaded, no engine. Click one to see it large, next to its code and a note on how it works.',
    ],
    kinds: ['game'],
    stack: ['GLSL', 'WebGL 2', 'JavaScript'],
    live: { url: 'https://lukascs.github.io/shader-aquarium/', label: 'Look inside', embed: true },
    checks: ['On the published page: all 12 shaders compile, every tile shows a picture, the large view runs at 120 frames a second.'],
    shots: [
      { file: 'shader-aquarium-1', alt: 'The gallery of twelve running shaders.' },
      { file: 'shader-aquarium-2', alt: 'One shader in the large view.' },
    ],
  },
  {
    slug: 'beat-grid',
    row: 54,
    skill: 'Vue',
    name: 'Beat Grid',
    tagline: 'A drum machine whose songs are links.',
    summary: [
      'Eight drums by sixteen steps, every sound made by code at the moment it plays. The whole song is stored in the address, so sending a beat to somebody is sending a link. It can also be saved as a WAV file.',
    ],
    kinds: ['game', 'tool'],
    stack: ['Vue 3', 'TypeScript', 'Web Audio', 'Vite'],
    live: { url: 'https://lukascs.github.io/beat-grid/', label: 'Make a beat', embed: true },
    checks: ['On the published page, sound muted: click, drag, play head, link, reload from the link, a WAV download that is not silent.', '10 unit tests, also in GitHub Actions.'],
    shots: [
      { file: 'beat-grid-1', alt: 'The house pattern on the grid of eight drums and sixteen steps.' },
      { file: 'beat-grid-2', alt: 'The grid while it plays.' },
    ],
  },
  {
    slug: 'login-lab',
    row: 55,
    skill: 'OAuth / OIDC',
    name: 'Login Lab',
    tagline: 'Watch a sign-in message by message, then break it seven ways.',
    summary: [
      'An OpenID Connect provider and an app that trusts it, written from the specifications in TypeScript with no auth library. In the page, both run on a pretend network together with the browser of a victim and an attacker, so every redirect and token can be shown.',
      'Seven attacks run against nine defence switches as you set them. The same code also runs as two real servers.',
    ],
    kinds: ['learning', 'backend'],
    stack: ['TypeScript', 'Node.js', 'Web Crypto', 'OAuth 2.0', 'OpenID Connect'],
    live: { url: 'https://lukascs.github.io/login-lab/', label: 'Open the lab', embed: true },
    checks: ['15 tests: every attack works with the defences off and is stopped by its own defence; the protocol rules; a sign-in over real sockets.', '19 checks in Chrome on the playground and on the real servers; 14 on the published page.', 'A11y Sheriff: 0 offenders on the page as it opens.'],
    shots: [
      { file: 'login-lab-1', alt: 'A table of seven attacks against nine defences, with the cells that stop an attack marked.' },
      { file: 'login-lab-2', alt: 'An attack card: stopped, with the messages of the run listed.' },
    ],
  },
  {
    slug: 'webhook-theater',
    row: 57,
    skill: 'Flask',
    name: 'Webhook Theater',
    tagline: 'Catches webhooks and plays them again on a stage.',
    summary: [
      'Point a service at it and every webhook appears live on a timeline: headers, body, whether its signature is valid. Any of them can be replayed to your own server, as often as the bug needs.',
    ],
    kinds: ['tool', 'backend'],
    stack: ['Flask', 'Python', 'SQLite', 'Server-sent events', 'Docker'],
    noLive: 'It has to receive requests, so it needs a host of its own. It runs with Docker.',
    checks: ['Against the running app in Chrome: four webhooks arrive live, details, signature check, replay to a receiving server.', '24 tests, also in GitHub Actions. The Docker image was built and run.'],
    shots: [{ file: 'webhook-theater-1', alt: 'A stage of Webhook Theater with caught webhooks on its timeline.' }],
  },
  {
    slug: 'party-finder',
    row: 58,
    skill: 'NestJS',
    name: 'Party Finder',
    tagline: 'Lobbies with role slots, a ready check, and a list that is always live.',
    summary: [
      'A NestJS backend for forming game groups. REST for actions, WebSockets for everything that changes while you look. The rules are in one class without a framework; time is an injected provider, so the tests let 30 seconds pass in one line.',
    ],
    kinds: ['backend', 'game'],
    stack: ['NestJS 12', 'socket.io', 'zod', 'TypeScript', 'Docker'],
    noLive: 'It keeps connections open, so it needs a host that keeps a process running. It runs with one command.',
    checks: ['11 tests of the rules and 20 end-to-end tests over real HTTP and real sockets.', 'Three Chrome windows form a party on the built server: 16 checks.', 'The Docker image was built and run. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'party-finder-1', alt: 'Three players in a ready check, with seats, countdown and chat.' },
      { file: 'party-finder-2', alt: 'The list of lobbies, filtered by game and role.' },
    ],
  },
  {
    slug: 'pixel-ui',
    row: 59,
    skill: 'Tailwind CSS',
    name: 'Pixel UI',
    tagline: 'Fifty retro-game components as a Tailwind plugin.',
    summary: [
      'Health bars, dialog boxes, inventory slots, menus and buttons, drawn only with CSS: no images. Four themes, each checked for contrast, and one unit that scales the whole look.',
      'Jam Board on this site is built with it.',
    ],
    kinds: ['library'],
    stack: ['Tailwind CSS 4', 'CSS', 'JavaScript'],
    live: { url: 'https://lukascs.github.io/pixel-ui/', label: 'See the components', embed: true },
    checks: ['11 tests on the compiled CSS and 24 browser checks on the published page.', 'Installed from GitHub into an empty project.', 'A11y Sheriff: 0 offenders in all four themes.'],
    shots: [
      { file: 'pixel-ui-1', alt: 'The components in the dusk theme.' },
      { file: 'pixel-ui-2', alt: 'The same components in the arcade theme.' },
    ],
  },
  {
    slug: 'ledger-kata',
    row: 63,
    skill: 'Spring Boot',
    name: 'Ledger Kata',
    tagline: 'The same payment request once, twice or thirty times at once moves the money once.',
    summary: [
      'A payments ledger in Spring Boot on PostgreSQL. Every transfer carries a key; the ledger claims the key, locks both accounts and writes two entries in one transaction. A repeated request gets the stored answer and moves nothing. An audit compares balances, entries and the money in all accounts.',
      'Measured with 48 threads: 10,376 requests for 6,000 transfers in 5.4 seconds, and the books agree. The same storm without the key paid 1,864 keys twice. The tests found two bugs in the first version: a deadlock between row locks and foreign-key locks, and an amount of 10.5 that became 10.',
    ],
    kinds: ['backend'],
    stack: ['Spring Boot', 'Java', 'PostgreSQL', 'Maven', 'TestNG', 'Docker Compose'],
    live: { url: 'https://lukascs.github.io/ledger-kata/', label: 'Watch the recorded run', embed: true },
    checks: ['987 TestNG test runs against a real PostgreSQL, over HTTP: 16 bad requests from a data provider, and storms of 60, 300 and 600 requests from thread pools.', '31 checks on the laptop and on the GitHub Actions runner: the tests, a proof in both modes, the live page in Chrome with 30 requests at one moment.', 'One copy of the service on one computer; no sign-in; keys are kept for ever. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'ledger-kata-1', alt: 'The live page: the audit tiles, eight accounts, the last transfers and the form with its three buttons that repeat a request.' },
      { file: 'ledger-kata-2', alt: 'The recording page at the end of a run: 1,503 transfers and the money in all accounts unchanged.' },
    ],
  },
  {
    slug: 'bullet-stream',
    row: 64,
    skill: 'gRPC',
    name: 'Bullet Stream',
    tagline: 'The same game traffic over gRPC, WebSocket and REST, counted on the wire.',
    summary: [
      'A game server sends its bullets 30 times a second, four ways: gRPC, WebSocket with protobuf, WebSocket with JSON, and REST with JSON. A relay between client and server counts every byte, headers and framing included.',
      'The result: the encoding decides, not the transport. JSON needs twice the bytes of protobuf; gRPC and a protobuf WebSocket are within 1 %; REST pays for its headers when messages are small. Started locally, the chart moves live.',
    ],
    kinds: ['backend', 'learning'],
    stack: ['gRPC', 'Protocol Buffers', 'WebSocket', 'TypeScript', 'Node'],
    live: { url: 'https://lukascs.github.io/bullet-stream/', label: 'See the measurements', embed: true },
    checks: ['11 tests: every transport delivers the same world tick by tick; the relay counts bytes exactly.', '35 Chrome checks on the live chart and the recorded page; charts and table must agree.', 'One machine over loopback: no real network was measured. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'bullet-stream-1', alt: 'Four lines of bytes a second, the table of the last second, and bars per transport.' },
      { file: 'bullet-stream-2', alt: 'The recorded page: bars for both directions, the world, the findings and every measurement.' },
    ],
  },
  {
    slug: 'air-drums',
    row: 89,
    skill: 'Computer vision',
    name: 'Air Drums',
    tagline: 'A drum kit you play in the air in front of your webcam.',
    summary: [
      'Six pads hang over the camera picture. The page finds your moving hands, follows up to two of them, and plays a pad when a hand strikes it, louder when faster. The seeing is written from scratch: no vision library and no trained model, and the picture never leaves the page.',
      'A generated drummer plays a known beat, so tests can count every missed and every extra hit. It also plays for visitors without a camera.',
    ],
    kinds: ['game', 'learning'],
    stack: ['TypeScript', 'Canvas', 'Web Audio', 'getUserMedia'],
    live: { url: 'https://lukascs.github.io/air-drums/', label: 'Play the drums', embed: false },
    checks: ['13 tests: 30 beats heard at 20 to 90 frames a second with noise, none missed, none extra.', '15 Chrome checks on the published page; the camera path is fed by a generated clip, not a camera.', 'Not tried with a real camera and real hands yet. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'air-drums-1', alt: 'What the computer sees: changed pixels in yellow, boxes around them, and the two followed hands.' },
      { file: 'air-drums-2', alt: 'The camera path with two pads struck and the list of the last hits.' },
    ],
  },
  {
    slug: 'taqueria',
    row: 91,
    skill: 'Microservices',
    name: 'Taqueria',
    tagline: 'A taco order through six services: finished or undone, never half done.',
    summary: [
      'One service runs each order as a saga of five steps across pantry, payments, kitchen and delivery. Any of them can say no, lose its answer after doing the work, or the service that runs the order can be killed in the middle. Each service has its own database, and an audit compares all of their books.',
      'Measured with 15 % of answers lost and the orders service killing itself at 1 % of its steps: 1,000 orders, 936 repeated calls, 104 crashes, and the money and the stock agree exactly. The same run without request keys charged 125 orders twice. Its traces show up in Boss Bars.',
    ],
    kinds: ['backend'],
    stack: ['Node.js', 'SQLite', 'Docker Compose', 'OpenTelemetry'],
    live: { url: 'https://lukascs.github.io/taqueria/', label: 'Watch the recorded run', embed: true },
    checks: ['34 checks on the laptop and on the GitHub Actions runner: a proof in both modes, the live page in Chrome with a crash and lost answers, and the six services appearing in Boss Bars.', '15 unit tests of the saga and the audit, including a saga stopped and read back after every step.', 'All services run on one computer; payments is a stand-in that writes a row. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'taqueria-1', alt: 'The live page: the audit tiles, the last orders with their five steps, and the dials that break things.' },
      { file: 'taqueria-2', alt: 'The recording page at the end of a run with two crashes: money and stock agree.' },
    ],
  },
  {
    slug: 'break-fix-dojo',
    row: 94,
    skill: 'Linux administration',
    name: 'Break-Fix Dojo',
    tagline: 'Twenty broken Linux machines. You get a root shell and a story.',
    summary: [
      'Each puzzle is a container with one thing wrong: a full disk nobody can see, a deleted file that still takes space, a stale pid file, a sudoers typo. The command check tells you when the machine is fixed, and then why it broke.',
      'Every puzzle is proven by a test: broken at the start, fixed by its solution. Ten also refuse a tempting wrong fix such as chmod 777 or running the service as root. The solutions are not in the image.',
    ],
    kinds: ['learning', 'tool'],
    stack: ['Linux', 'Bash', 'Docker', 'Python'],
    live: { url: 'https://lukascs.github.io/break-fix-dojo/', label: 'Read the puzzles', embed: true },
    checks: ['20 of 20 puzzles proven on the laptop and on the GitHub Actions runner; 10 wrong fixes refused.', '18 checks: one puzzle played through the shell, then the catalogue page in Chrome.', 'A container is not a whole machine: no systemd, kernel settings or real disks. A11y Sheriff: 0 offenders.'],
    shots: [
      { file: 'break-fix-dojo-1', alt: 'The catalogue page with a puzzle, its hints and its proof line.' },
      { file: 'break-fix-dojo-2', alt: 'Puzzle 07, The database moved, with one hint and the explanation open.' },
    ],
  },
];

export const bySlug = (slug: string) => projects.find((project) => project.slug === slug);
export const kinds: Kind[] = ['game', 'tool', 'library', 'backend', 'learning'];
