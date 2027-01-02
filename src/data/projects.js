/* Project data shared by the Home page and the global Spotlight search.
   `added` is the day a project was first linked on this site (YYYY-MM-DD). Set it on every new
   entry: the "Recently added" section on Home is built from it. */
export const featuredProjects = [
  {
    title: 'Playground',
    desc: 'My most active space — 30+ live projects spanning AI agents, RAG systems, full-stack apps, system design, microservices, and more. If you only click one link, make it this one.',
    href: 'https://clarkngo.github.io/playground/', added: '2025-11-20',
    cta: 'Explore the Playground',
  },
  {
    title: 'CityU Contributions',
    desc: 'A collection of everything I\'ve built, taught, and shipped at City University of Seattle — courses, workshops, AI tools, and research that shaped the program.',
    href: 'https://clarkngo.github.io/cityu-contributions/', added: '2026-04-20',
    cta: 'View Contributions',
  },
  {
    title: 'Skill Tree',
    desc: 'Everything I know, laid out like a JRPG skill tree: realms, ranks, EXP, and prerequisites across software, AI, security, research, teaching, business, and life.',
    href: 'https://clarkngo.github.io/skill-tree/', added: '2026-11-11',
    cta: 'Open the Skill Tree',
  },
];

export const aiToolsProjects = [
  { title: 'AI Hub',              desc: 'A hub for AI projects and resources.',                              href: 'https://clarkngo.github.io/AI-Hub/', added: '2025-10-14',                  cta: 'View Project' },
  { title: 'Applied AI Field Guide', desc: 'A practical field guide to using AI with good judgment in real business and teaching work.', href: 'https://clarkngo.github.io/applied-ai-field-guide/', added: '2026-10-06', cta: 'View Guide' },
  { title: 'judgment-sim', desc: 'A flight simulator for workplace judgment: play the hard moments at work, from an AI demo going wrong to a 2 am page, as a timed team chat, then see how an expert would have handled them.', href: 'https://clarkngo.github.io/judgment-sim/', added: '2026-12-15', cta: 'Play a Scenario' },
  { title: 'Made Models', desc: 'A field guide to 25 real AI models, from the 1958 Perceptron to DeepSeek-R1: what each one does, how it works, what it changed and where it falls short. Every fact links to its source.', href: 'https://clarkngo.github.io/made-models/', added: '2027-01-01', cta: 'Meet the Models' },
  { title: 'AI Educator Showcase',desc: 'A curated flip-card tour of my sites and tools, framed for educators exploring what\'s possible with AI.', href: 'https://clarkngo.github.io/ai-educator-showcase/', added: '2026-08-19', cta: 'View Showcase' },
  { title: 'Prompt Builder',      desc: 'Build, refine, and manage effective prompts.',                      href: 'https://clarkngo.github.io/prompt-builder/', added: '2026-08-11',          cta: 'View Project' },
  { title: 'Free MCP Guide',     desc: 'Free and free-tier MCP servers, sorted from no sign-up to free credits, with copy-paste setup for Claude Code, Claude Desktop, VS Code, and Cursor.', href: 'https://clarkngo.github.io/free-mcp-guide/', added: '2026-12-17', cta: 'View Guide' },
  { title: 'Agent Development',   desc: 'Twelve step-by-step Google ADK walkthroughs, from a first greeting agent to looping multi-agent pipelines, plus A2A, MCP, and AWS Strands experiments.', href: 'https://clarkngo.github.io/agent-development/', added: '2025-10-14', cta: 'View Examples' },
  { title: 'The Harness Era',    desc: 'A plain-language tour of how chatbots became agents — and why the model is only half the product.', href: 'https://clarkngo.github.io/the-harness-era/', added: '2026-09-24', cta: 'View Project' },
  { title: 'Agentic Blueprints', desc: 'Design patterns and blueprints for building agentic AI systems.',   href: 'https://clarkngo.github.io/agentic-blueprints/', added: '2026-08-11',     cta: 'View Project' },
  { title: 'Vibe Coding',         desc: 'Exploring vibe coding workflows and experiments.',                  href: 'https://clarkngo.github.io/vibe-coding/', added: '2026-07-14',            cta: 'View Project' },
  { title: 'Scaling for AI Safety', desc: 'Beginner-friendly working prototypes for multi-agent AI safety: a testbed that runs simulated agents, and a pipeline that evaluates their logs.', href: 'https://clarkngo.github.io/scaling-for-ai-safety/', added: '2026-09-24', cta: 'View Project' },
  { title: 'Site Blueprint',     desc: 'A catalog of sites and pages as flip cards, each with a rebuild prompt, plus a generator for a master prompt for a new site.', href: 'https://clarkngo.github.io/site-blueprint/', added: '2026-09-24', cta: 'View Project' },
  { title: 'AI Security Atlas',  desc: 'An interactive threat modeling map from adversarial vectors through vulnerabilities to guardrails, covering agentic MCP workflows, RAG pipelines, and LLM application defense.', href: 'https://clarkngo.github.io/ai-sec-atlas/', added: '2026-09-24', cta: 'View Atlas' },
  { title: 'Problem Atlas',     desc: 'An interactive map from industry to role to task scenario, ending in a diagnosis of AI, process, automation, or requirements-gap solutions.', href: 'https://clarkngo.github.io/problem-atlas/', added: '2026-09-23', cta: 'View Atlas' },
];

export const systemsProjects = [
  { title: 'Microservices',      desc: 'Exploring the world of microservices architecture.',        href: 'https://clarkngo.github.io/microservices/', added: '2025-10-14',       cta: 'View Project' },
  { title: 'System Design Field Training', desc: 'Learn system design by living through it — 10 interactive incidents based on real postmortems from GitHub, AWS, Cloudflare, and more.', href: 'https://clarkngo.github.io/system-design-field-training/', added: '2026-10-21', cta: 'Start Training' },
  { title: 'Tells',              desc: 'Pattern recognition for tech interviews: train the first 30 seconds of a DSA or system design problem — spot the tell, name the pattern.', href: 'https://clarkngo.github.io/tells/', added: '2026-11-23', cta: 'Start Drilling' },
  { title: 'Thinking Lenses',    desc: 'Analytical and systems thinking applied to DSA, AI concepts, and system design: each concept seen through two or three lenses, then tested with a small experiment.', href: 'https://clarkngo.github.io/thinking-lenses/', added: '2026-12-25', cta: 'Browse the Lenses' },
  { title: 'Systems from Scratch', desc: 'Interactive process mimics that build a system up from basic parts, one step at a time, then break it: a web request drawn as a water plant, with a rate limiter, queue, autoscaling workers, cache and circuit breaker.', href: 'https://clarkngo.github.io/systems-from-scratch/', added: '2026-12-27', cta: 'Build a System' },
  { title: 'How Systems Work',   desc: 'Interactive architecture diagrams — trace each request step by step through systems like a RAG AI application.', href: 'https://clarkngo.github.io/how-systems-work/', added: '2026-10-28', cta: 'Explore Diagrams' },
  { title: 'System Design Atlas', desc: 'Walk challenges, solutions, and blockers for common scale scenarios.', href: 'https://clarkngo.github.io/sysdesign-atlas/', added: '2026-09-24', cta: 'View Atlas' },
  { title: 'Cauldron Control',   desc: 'A browser game that teaches operational technology (OT) security through potion brewing: the dashboard is a view, not the truth.', href: 'https://clarkngo.github.io/cauldron-control/', added: '2026-11-23', cta: 'Play Game' },
  { title: 'Py-Threat-Atlas',    desc: 'Threat models as code with OWASP pytm across traditional, cloud, AI, and agentic systems.', href: 'https://clarkngo.github.io/py-threat-atlas/', added: '2026-10-21', cta: 'View Atlas' },
  { title: 'Change Radar',       desc: 'Correlate alerts with recent deploys, config changes, and feature-flag flips — inspired by the change-tracking app I built features for at eBay.', href: 'https://clarkngo.github.io/change-radar/', added: '2026-10-08', cta: 'View Project' },
];

export const learningProjects = [
  { title: 'Made Work', desc: 'You are a customer\'s letter about a missing teapot lid. Get yourself answered in the same office in eight different years, from an 1850 counting house to an office with AI agents, and see who did the work and who was left out. The people are invented, and the history has sources.', href: 'https://clarkngo.github.io/made-work/', added: '2027-01-02', cta: 'Be the Letter' },
  { title: 'Made History', desc: 'Walk through nine real places in US history and the land before it, from Cahokia around 1100 to Mission Control in 1969. Talk to invented people based on documented lives, and follow every fact to its source.', href: 'https://clarkngo.github.io/made-history/', added: '2027-01-02', cta: 'Start Walking' },
  { title: 'Guided Readings',    desc: 'Interactive companions for working through a book alongside the text — not instead of it.', href: 'https://clarkngo.github.io/guided-readings/', added: '2026-08-19', cta: 'View Project' },
  { title: 'Color Communication', desc: 'A private, in-browser assessment of your communication blend, plus practice shaping the same message for blue, green, yellow, and red preferences.', href: 'https://clarkngo.github.io/color-communication/', added: '2026-09-24', cta: 'View Project' },
  { title: 'MathMatrix AI',     desc: 'A 10-module, AI-assisted interactive course on the math behind data science: linear algebra, calculus, probability, and optimization.', href: 'https://clarkngo.github.io/math-matrix-ai/', added: '2026-10-06', cta: 'View Course' },
  { title: 'Orbit',             desc: 'A learning map where topics are suns and subtopics orbit them. Master a node to light the path outward.', href: 'https://clarkngo.github.io/orbit/', added: '2026-11-23', cta: 'Explore the Map' },
  { title: 'Wok & Talk',        desc: 'Learn restaurant Mandarin by eating your way through Chinese restaurants.', href: 'https://clarkngo.github.io/wok-and-talk/', added: '2026-10-06', cta: 'View Project' },
  { title: 'Project Sentinel',  desc: 'Scenario drills on police AI use — judge whether each field decision is authorized, needs escalation, or violates federal, Washington State, and Seattle policy.', href: 'https://clarkngo.github.io/project-sentinel/', added: '2026-10-21', cta: 'Start Training' },
  { title: 'First Responders',  desc: 'Duty Board — a curated resource hub for fire, EMS, and police: training, wellness support, field standards, and agency directories.', href: 'https://clarkngo.github.io/first-responders/', added: '2026-09-09', cta: 'View Duty Board' },
  { title: 'Tuklas',            desc: 'Mentorship platform: book 1:1 sessions or group workshops with CityU graduate students and faculty, with AI-powered matching. Tuklas means "discover" in Filipino.', href: 'https://clarkngo.github.io/tuklas/', added: '2025-10-14', cta: 'Find a Mentor' },
];

export const writingProjects = [
  { title: 'The Briefing Room',  desc: 'Curated insights, analyses, and strategic content.',        href: 'https://clarkngo.github.io/the-briefing-room/', added: '2026-01-15',  cta: 'View Project' },
  { title: 'Clark\'s Garden', desc: 'Linked notes on 20 of my projects and the ideas they share, with a graph that shows how everything connects.', href: 'https://clarkngo.github.io/garden/', added: '2027-01-02', cta: 'Explore the Graph' },
  { title: 'My Learning Notes',  desc: 'Personal learning notes and write-ups on tech topics.',    href: 'https://clarkngo.github.io/my-learning-notes/', added: '2025-10-29',  cta: 'View Notes' },
  { title: 'Thought Engine',    desc: 'Articles on AI infrastructure, agentic systems, higher education, and the architecture underneath them.', href: 'https://clarkngo.github.io/thought-engine/', added: '2026-10-21', cta: 'Read Articles' },
  { title: 'Paper Explained',    desc: 'Explaining complex research papers in plain language.',     href: 'https://clarkngo.github.io/paper-explained/', added: '2025-10-14',     cta: 'View Project' },
  { title: 'Infographics',      desc: 'Visual storytelling through data-driven infographics.',      href: 'https://clarkngo.github.io/infographics/', added: '2026-05-07',      cta: 'View Project' },
  { title: 'Presentations',     desc: 'Slide decks and talks on tech topics.',                     href: 'https://clarkngo.github.io/presentations/', added: '2026-07-16',     cta: 'View Project' },
  { title: 'Ebooks',            desc: 'Original fiction. Pick a title and read it online, no signup required.', href: 'https://clarkngo.github.io/ebooks/', added: '2026-09-24', cta: 'View Shelf' },
];

export const hobbyProjects = [
  { title: 'Volleyball',   desc: 'A site dedicated to volleyball, my favorite sport.',  href: 'https://clarkngo.github.io/volleyball/', added: '2025-10-14',   cta: 'View Project' },
  { title: 'Volleyball CV Lab', desc: 'Research notes for a volleyball computer vision project: ball tracking, line calls, and what an ordinary camera can measure.', href: 'https://clarkngo.github.io/volleyball-cv-lab/', added: '2026-11-22', cta: 'View Notes' },
  { title: 'Volleyball Highlights', desc: 'My highlight reel, manga style: 200+ game clips from 2023 on, sorted into spikes, sets, blocks and digs, searchable by teammate or date, and synced daily from my YouTube playlist.', href: 'https://clarkngo.github.io/volleyball-highlights/', added: '2026-12-23', cta: 'Watch the Reel' },
  { title: 'DJ Jason Clark', desc: 'My DJ site: mixes, crates, and curated YouTube Music playlists built from the songs I actually play out.', href: 'https://clarkngo.github.io/djjasonclark/', added: '2026-12-15', cta: 'Visit Site' },
  { title: 'Board Games',  desc: 'A personal collection and review of board games.',    href: 'https://clarkngo.github.io/board-games/', added: '2025-10-14',  cta: 'View Project' },
  { title: 'Card Escape Rooms', desc: 'Escape rooms you play as a deck of cards in the browser: a haunted glasshouse, a night train, and a cursed pirate ship. Combine cards, crack codes, and beat par.', href: 'https://clarkngo.github.io/card-escape-rooms/', added: '2026-12-23', cta: 'Play a Story' },
  { title: 'The Shelf',    desc: 'Games, TV, movies and anime I really loved, from Breath of Fire and Final Fantasy VII to Rurouni Kenshin.', href: 'https://clarkngo.github.io/the-shelf/', added: '2026-12-17', cta: 'Browse the Shelf' },
  { title: 'My Bolt EUV', desc: 'My white 2023 Chevy Bolt EUV LT as a 3D machine: explode it, cut it open, or flip it to a blueprint. Then drive it in a live cutaway and watch where the power goes.', href: 'https://clarkngo.github.io/bolt-euv/', added: '2027-01-01', cta: 'Open the Car' },
  { title: 'Made Minds', desc: 'A field guide to fictional AIs and robots, from HAL 9000 to Baymax: who they are, how you would really build them, and what they would do to society. Then play a small robot, walk through ten habitats and talk to all 110 of them.', href: 'https://clarkngo.github.io/made-minds/', added: '2027-01-01', cta: 'Meet the Minds' },
  { title: 'Made Monsters', desc: 'A field guide to 87 monsters from horror movies and games, seen only as shadows: the fear behind each one, and how you would survive it. Then put on a bedsheet, be a small ghost, and meet all of them in a churchyard, a lakeside camp, an old opera house, a suburban street, a snowbound hotel, a foggy town and an abandoned pizza arcade.', href: 'https://clarkngo.github.io/made-monsters/', added: '2027-01-01', cta: 'Meet the Monsters' },
  { title: 'Aisle Seat', desc: 'Very casual reviews of movies I like: a quick take on each one, plus a short plot.', href: 'https://clarkngo.github.io/aisle-seat/', added: '2027-01-01', cta: 'Read the Reviews' },
  { title: 'Workouts',     desc: 'A floor reference for cable walks, plyometrics, foam rolling, explosiveness, medicine-ball hip work, and kettlebells.', href: 'https://clarkngo.github.io/workouts/', added: '2026-09-24', cta: 'View Project' },
  { title: 'Wild Rift Tactics', desc: 'Wild Rift Baron lane matchups: counters, trading patterns, and laning tips.', href: 'https://clarkngo.github.io/wild-rift-tactics/', added: '2026-10-21', cta: 'View Matchups' },
  { title: 'Little Landmarks', desc: 'Cozy scroll-through 3D days out at real places: the Space Needle and Pike Place Market so far, with Bonsai the pup along for every trip.', href: 'https://clarkngo.github.io/little-landmarks/', added: '2026-12-17', cta: 'Visit Site' },
  { title: 'Animation Styles', desc: 'Ten playable browser prototypes, each in a different animation style: woodblock market waves, shadow-puppet cyber incidents, a 90s anime opening, felt puppet office hours, stop-motion clay dim sum, and more.', href: 'https://clarkngo.github.io/animation-styles/', added: '2026-12-23', cta: 'Visit Site' },
  { title: 'Save Point',   desc: 'Mental health and gaming: game suggestions by mood with content notes, healthy play habits, con survival tips, and crisis resources. Inspired by my volunteering with Take This at PAX.', href: 'https://clarkngo.github.io/save-point/', added: '2026-12-17', cta: 'Visit Site' },
  { title: 'Bestiary of Whys', desc: 'A game design notebook on the reasons behind conventions: why slimes are weak, why intro monsters exist, with interactive figures you can poke.', href: 'https://clarkngo.github.io/bestiary-of-whys/', added: '2026-12-27', cta: 'Read the Entries' },
];

/* metadata for the bespoke themed cards on Home (hand-written JSX), used for search matching
   and the global Spotlight search — keep href/to in sync with the card links */
export const spotlightMeta = {
  physicalAi:  { href: 'https://clarkngo.github.io/physical-ai/', added: '2026-04-14', title: 'Physical AI',            desc: 'Where intelligence meets the physical world — autonomous systems, maritime robotics, ROS, simulators, and research at the edge of embodied AI.' },
  hazardMons:  { href: 'https://clarkngo.github.io/hazard-mons/', added: '2026-07-28', title: 'HazardMons',              desc: 'Capture. Mutate. Survive. A survival-horror twist on the Pokémon universe — specimen classifications, phase logs, and the full game design breakdown.' },
  oratorLab:   { href: 'https://clarkngo.github.io/orator-lab/', added: '2026-05-19', title: 'Orator Lab',               desc: 'Refine your rhetoric, sharpen your delivery. An AI-powered speech coach that dissects your words, maps rhetorical friction points, and hands you back a better speaker.' },
  lifeWare:    { href: 'https://clarkngo.github.io/life-ware/', added: '2026-05-19', title: 'LifeWare',                 desc: 'A digital sanctuary for analytical thinkers — mental models, lifestyle frameworks, reflective journals, and wisdom distilled from unexpected places. Slow down. Think deeper.' },
  forwardGame: { href: 'https://clarkngo.github.io/forward-deployed-game-web/', added: '2026-08-06', title: 'Forward Deployed Game',    desc: 'A forward-deployed engineering playground — rapid prototypes, tactical builds, and web-based game experiments shipped straight from the field.' },
  monolith:    { href: 'https://clarkngo.github.io/legacy-of-the-monolith-web/', added: '2026-08-07', title: 'Legacy of the Monolith',   desc: 'An epic descent into ancient ruins — uncover the secrets of a fallen civilization, awaken the monolith, and claim the legacy carved in stone.' },
  sysRpg:      { href: 'https://clarkngo.github.io/sysdesign-rpg/', added: '2026-08-18', title: 'System Design RPG',        desc: 'A turn-based RPG that teaches system design — build architecture, battle scaling bosses, and level up your skills as an engineer.' },
  scriptedOt:  { href: 'https://clarkngo.github.io/scripted-ot/', added: '2026-08-19', title: 'ScriptedOT',               desc: 'Cinematic anchors for OT/ICS security engineering — Chernobyl, Deepwater Horizon, Jurassic Park, and seven more scenes decoded by Purdue Model level, root cause, and IEC 62443 runbook.' },
  maritime:    { to: '/maritime', added: '2026-09-02', title: 'Maritime',                 desc: 'Fundamentals, operational technology, and Physical AI at sea — vessel systems, ECDIS and engine control, and autonomous maritime robotics.' },
};

/* The newest projects across every list above, newest first. Entries without `added` are skipped. */
export const recentProjects = (limit = 6) => [
  ...featuredProjects, ...Object.values(spotlightMeta), ...aiToolsProjects, ...systemsProjects,
  ...learningProjects, ...writingProjects, ...hobbyProjects,
]
  .filter((p) => p.added)
  .sort((a, b) => b.added.localeCompare(a.added))
  .slice(0, limit);
