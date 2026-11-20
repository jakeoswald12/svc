// Single source of truth for all five versions. All facts come from sundaysvc.com.
// Do not invent facts beyond this file.

export const brand = {
  name: "SVC",
  fullName: "SVC@SXSW",
  longName: "Sunday SVC",
  edition: "SVC@SXSW 2027",
  tagline: "Faith. Film. Music. Tech",
  dates: "March 19–21, 2027",
  venue: "Huston-Tillotson University, Austin",
  admission: "Free and open to all",
  note: "5th annual. A sanctioned SXSW partner event.",
  // Brand colours of the existing logo (see app/_shared/SvcLogo.tsx)
  colors: { teal: "#08babc", yellow: "#ffdf09" },
};

export const links = {
  schedule: "https://sundaysvc.com/schedule",
  lineup: "https://sundaysvc.com/lineup",
  tv: "https://sundaysvc.com/tv",
  resources: "https://sundaysvc.com/resources",
  give: "https://www.zeffy.com/en-US/donation-form/svc-community",
  partner: "mailto:info@svc.community",
  eventMagic: "https://www.eventmagic.ai/event/79889a33-ea2d-4ee8-b221-8f52a63c94d3",
  email: "mailto:info@svc.community",
  instagram: "https://instagram.com/sundaysvc",
  facebook: "https://www.facebook.com/SundaySVC/",
  linkedin: "https://www.linkedin.com/company/sundaysvc",
  youtube: "https://www.youtube.com/@SVC2025",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Lineup", href: "#lineup" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
  { label: "Watch", href: "#watch" },
];

export const about = {
  heading: "What is SVC@SXSW",
  lead: "A free faith gathering inside South by Southwest, at the intersection of faith, the arts and the marketplace.",
  body: "Musicians, creators, builders and storytellers show up where 300,000 people from 110 countries gather, across four tracks: music, film and arts, marketplace, and service.",
  close: "Palm Sunday, March 21, is the last day of SXSW. This year the festival ends in worship.",
};

export const impact = {
  heading: "Impact",
  stats: [
    { value: "15,000+", label: "People have attended" },
    { value: "6,500+", label: "Blessing bags given with Convoy of Hope" },
    { value: "2,500+", label: "Gospel conversations" },
    { value: "250+", label: "Volunteers" },
  ],
  past: "Past SVC stages have hosted Tauren Wells, Matt Maher, Zachary Levi, Bobby Gruenewald of YouVersion and SXSW's Hugh Forrest.",
};

export const mission = {
  heading: "Mission",
  lines: ["Gather innovative Kingdom builders across 4 tracks.", "Release them to engage SXSW and their communities."],
};

export type TrackEvent = { when: string; title: string; detail?: string };
export type Track = {
  slug: string; name: string; color: string; where: string;
  verse: string; verseRef: string; body: string;
  events: TrackEvent[]; stats: { value: string; label: string }[]; photos: string[];
};

export const tracks: Track[] = [
  {
    slug: "music", name: "Music", color: "#7357e6", where: "Mar 19–21 · Huston-Tillotson",
    verse: "Sing to the Lord a new song; sing to the Lord, all the earth.", verseRef: "Psalm 96:1",
    body: "Writers, artists and worship leaders create together all week, then lead the city on Sunday.",
    events: [
      { when: "Date TBC", title: "Songwriting Camp", detail: "Co-writes at MultiTracks. The writers become Sunday's worship band." },
      { when: "Date TBC", title: "Worship Kickoff", detail: "The week opens in worship, for the city and everyone in town for SXSW." },
      { when: "Fri, Mar 19", title: "Prison Showcase", detail: "Hip-hop and a gospel message for men and women inside." },
      { when: "Sat, Mar 20", title: "Hip Hop Forever", detail: "2nd annual SXSW-sanctioned, all-ages Christian hip-hop showcase. Featuring Tedashii." },
      { when: "Sat, Mar 20", title: "Songwriter Round", detail: "Listening session with the camp writers. King–Seabrook Chapel." },
    ],
    stats: [{ value: "20+", label: "Writers and artists" }, { value: "20+", label: "New worship songs" }],
    photos: ["/photos/music-1.jpg", "/photos/music-2.jpg", "/photos/music-3.jpg", "/photos/music-4.jpg"],
  },
  {
    slug: "service", name: "Service", color: "#178f7d", where: "Mar 19–21 · Austin + Huston-Tillotson",
    verse: "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven.", verseRef: "Matthew 5:16",
    body: "Serving neighbors, praying for the city and sharing the gospel on the streets of SXSW.",
    events: [
      { when: "Date TBC", title: "Street Team Activations", detail: "Teams of four (evangelist, prayer, pastor and storyteller) out across the festival." },
      { when: "Fri–Sat", title: "Prayer Room", detail: "Praying over the festival and the city." },
      { when: "Sat, Mar 20", title: "Serve Day with Convoy of Hope", detail: "An 18-wheeler with 32,000 pounds of goods, 3,500 blessing bags and 15 nonprofits serving side by side." },
      { when: "All week", title: "Prayer and Conversation Guides", detail: "Free for anyone in Austin during SXSW." },
    ],
    stats: [{ value: "32K", label: "Pounds of goods" }, { value: "3,500", label: "Blessing bags" }, { value: "15", label: "Nonprofits" }],
    photos: ["/photos/service-1.jpg", "/photos/service-2.jpg", "/photos/service-3.jpg", "/photos/service-4.jpg"],
  },
  {
    slug: "marketplace", name: "Marketplace", color: "#2d67d6", where: "Mar 19–21 · Huston-Tillotson",
    verse: "Whatever you do, work at it with all your heart, as working for the Lord.", verseRef: "Colossians 3:23",
    body: "Founders, CEOs, technologists and investors building Kingdom companies and developing Kingdom leaders.",
    events: [
      { when: "Sat, Mar 20", title: "CEO Forum with Resource Global", detail: "Building Kingdom Companies. Developing Kingdom Leaders." },
      { when: "Date TBC", title: "FaithTech Hackathon", detail: "50 builders, three days, real Austin challenges." },
      { when: "Sat, Mar 20", title: "Tech Demo Day", detail: "Faith-driven startups on stage." },
    ],
    stats: [{ value: "3", label: "Gatherings" }, { value: "50", label: "Hackathon builders" }],
    photos: ["/photos/marketplace-1.jpg", "/photos/marketplace-2.jpg", "/photos/marketplace-3.jpg", "/photos/marketplace-4.jpg"],
  },
  {
    slug: "film", name: "Film & Arts", color: "#d0436a", where: "Mar 19–21 · Huston-Tillotson",
    verse: "They triumphed over him by the blood of the Lamb and by the word of their testimony.", verseRef: "Revelation 12:11",
    body: "Filmmakers, creators and podcasters telling redemptive stories, including the ones happening all week.",
    events: [
      { when: "Fri, Mar 19", title: "Creator and Podcast Meetup", detail: "Creators and podcasters connect, record and plan street activations." },
      { when: "Sat, Mar 20", title: "Film Screenings with The Chosen", detail: "Faith-driven film on the big screen." },
      { when: "TBD", title: "Faith and Film Meetup", detail: "SXSW-sanctioned meetup. Pending." },
      { when: "All week", title: "Capturing the Stories", detail: "Documenting the streets, the serve day and Sunday." },
    ],
    stats: [{ value: "4", label: "Gatherings" }],
    photos: ["/photos/film-1.jpg", "/photos/film-2.jpg", "/photos/film-3.jpg", "/photos/film-4.jpg"],
  },
];

export const sunday = {
  name: "Sunday SVC", when: "March 21, 2027 · Palm Sunday", where: "HT Grounds and Athletic Fields",
  verse: "Hosanna! Blessed is he who comes in the name of the Lord!", verseRef: "John 12:13",
  body: "All tracks come together. One city. One celebration.",
  events: [
    { when: "Early", title: "Run Club and Wellness", detail: "Austin run clubs kick off the day." },
    { when: "Morning", title: "5th Annual Sunday SVC", detail: "Worship, testimony and a message. Announcing soon." },
    { when: "Afternoon", title: "Panels: Film, Music, Marketplace, Service", detail: "Mary E. Branch Gym." },
    { when: "Evening", title: "Night Concert", detail: "HT Grounds." },
  ] as TrackEvent[],
  stat: { value: "700+", label: "Each year so far" },
  photos: ["/photos/sunday-1.jpg", "/photos/sunday-2.jpg", "/photos/sunday-3.jpg", "/photos/sunday-4.jpg"],
};

export type Speaker = { name: string; role: string; photo?: string };
export const lineup = {
  heading: "2027 lineup",
  speakers: [
    { name: "Kurt Keilhacker", role: "General Partner, Elementum Ventures", photo: "/speakers/kurt-keilhacker.jpg" },
    { name: "Chris Broussard", role: "Co-host, FS1's First Things First", photo: "/speakers/chris-broussard.jpg" },
    { name: "David Kinnaman", role: "CEO, Barna Group", photo: "/speakers/david-kinnaman.jpg" },
    { name: "Alan Barnhart", role: "CEO, Barnhart Crane & Rigging", photo: "/speakers/alan-barnhart.jpg" },
    { name: "May Sethaphanich", role: "Global Senior Counsel and AI Legal Lead, McDonald's", photo: "/speakers/may-sethaphanich.jpg" },
    { name: "Steve Cuss", role: "Founder, Capable Life", photo: "/speakers/steve-cuss.jpg" },
    { name: "Tommy Lee", role: "Founder and President, Resource Global", photo: "/speakers/tommy-lee.jpg" },
    { name: "Tedashii", role: "Hip-hop artist, Hip Hop Forever" }, // no photo on the source site
  ] as Speaker[],
  more: "Sunday SVC and music lineup announcing soon",
};
// Speaker photos are small (198–420px wide). Keep them at modest sizes.

export const schedule = {
  heading: "Schedule",
  note: "Free and open to all. Priority entry goes to SXSW badge holders.",
  days: [
    { day: "Before Mar 19", label: "Date TBC", items: [
      { track: "Music", title: "Songwriting Camp", place: "MultiTracks" },
      { track: "Service", title: "Street Team Activations", place: "Across Austin" },
      { track: "Music", title: "Worship Kickoff", place: "Venue TBC" },
    ] },
    { day: "Fri, Mar 19", label: "Day one", items: [
      { track: "Film & Arts", title: "Creator and Podcast Meetup", place: "Huston-Tillotson" },
      { track: "Music", title: "Prison Showcase", place: "Venue TBC" },
    ] },
    { day: "Sat, Mar 20", label: "Day two", items: [
      { track: "Service", title: "Serve Day with Convoy of Hope", time: "Morning", place: "Chalmers Lot, HT" },
      { track: "Marketplace", title: "CEO Forum with Resource Global", time: "All day", place: "Davage-Durden Student Union, HT" },
      { track: "Film & Arts", title: "Film Screenings with The Chosen", time: "Afternoon", place: "Agard–Lovinggood Auditorium, HT" },
      { track: "Music", title: "Hip Hop Forever", time: "Evening", place: "Mary E. Branch Gym, HT" },
    ] },
    { day: "Sun, Mar 21", label: "Palm Sunday", items: [
      { track: "All tracks", title: "Run Club and Wellness", time: "Early", place: "HT Grounds" },
      { track: "All tracks", title: "5th Annual Sunday SVC", time: "Morning", place: "HT Grounds and Athletic Fields" },
      { track: "All tracks", title: "Panels: Film, Music, Marketplace, Service", time: "Afternoon", place: "Mary E. Branch Gym, HT" },
      { track: "All tracks", title: "Night Concert", time: "Evening", place: "HT Grounds" },
    ] },
  ] as { day: string; label: string; items: { track: string; title: string; time?: string; place: string }[] }[],
};

export const venue = {
  heading: "Venue",
  name: "Huston-Tillotson University",
  address: "900 Chicon St · East Austin · minutes from downtown",
  photo: "/photos/huston-tillotson-bw.jpg", // black and white; credit required below
  photoCredit: "Huston-Tillotson photo: Larry D. Moore, CC BY 4.0",
  points: [
    { title: "A light on a hill", body: "HT sits on what locals once called Bluebonnet Hill, looking west over downtown. For one week, its lights stay on for the whole festival." },
    { title: "Home base in the heart of SXSW", body: "One campus minutes from the festival, so every track gathers in one place, from worship and showcases to the serve day and Sunday." },
    { title: "Rooted since 1875", body: "Austin's first institution of higher learning, founded by churches to educate freed men and women. A historically Black university and a National Register historic district." },
  ],
  // The five places on campus. This is the closest thing to a "locations" list.
  places: [
    { name: "HT Grounds", use: "Sunday SVC · Night concert" },
    { name: "Mary E. Branch Gym", use: "Hip Hop Forever · Panels" },
    { name: "Agard–Lovinggood Auditorium", use: "Screenings · Creator meetup" },
    { name: "Student Union", use: "CEO Forum" },
    { name: "Chalmers Lot", use: "Serve Day" },
  ],
};

export const nextSteps = {
  heading: "Next steps",
  items: [
    { title: "Pray", body: "Seven days of prayer for Austin, the festival and the nations.", ref: "1 Tim 2:1", cta: "Prayer guide", href: links.resources, photo: "/photos/next-pray.jpg" },
    { title: "Partner", body: "Send a team, sponsor an event, host.", ref: "Phil 1:5", cta: "Partner", href: links.partner, photo: "/photos/next-partner.jpg" },
    { title: "Give", body: "Fund Sunday SVC and every track.", ref: "2 Cor 9:7", cta: "Give", href: links.give, photo: "/photos/next-give.jpg" },
  ],
  givingNote: "Most of this programming is free and open to the public, made possible by churches, partners and people who give.",
};

// SVC TV: link out to YouTube. Thumbnails: https://i.ytimg.com/vi/<id>/hqdefault.jpg (maxresdefault.jpg usually exists too).
export const watch = {
  heading: "Watch",
  note: "41 panels, conversations and sets from SXSW 2024–2026.",
  videos: [
    { id: "rhiMom9yO3s", title: "Faith Where Culture is Created", tag: "Faith & Culture · 2025" },
    { id: "G9wofwUTNIM", title: "Writers Round with Matt Maher, Brennley Brown, Tauren Wells and Davies", tag: "Music · 2024" },
    { id: "LkCZnbX1V-Q", title: "Building Apps with Nearly a Billion Downloads: Bobby Gruenewald, YouVersion", tag: "Marketplace · 2025" },
    { id: "05NGg74Uz5s", title: "Film + Faith Panel featuring Lionsgate's Unsung Hero", tag: "Film & Arts · 2024" },
    { id: "TuR26tBEENU", title: "A Sanctuary for Mental Health", tag: "Faith & Culture · 2024" },
    { id: "7QFfAY6Fa-I", title: "AI and God's Plan: Christian Leaders on Faith, Ethics & the Future of Tech", tag: "Marketplace · 2025" },
    { id: "zsmg5kErUbU", title: "From Possum Trot to the World: A Story of Radical Love & Global Impact", tag: "Film & Arts · 2025" },
    { id: "UNN4rIK9dAU", title: "Real Talk. Real Change. Second Chances", tag: "Faith & Culture · 2025" },
    { id: "jm1DYkzh6S4", title: "Brennley Brown live at Sunday SVC", tag: "Music · 2024" },
    { id: "joW3r85RNko", title: "Mark McClain, CEO of SailPoint: From Startup to $Billions", tag: "Marketplace · 2025" },
    { id: "piy2P-X-rz8", title: "Rethinking Community: A Conversation with Alan Graham", tag: "Faith & Culture · 2025" },
    { id: "mYUg7-FjIts", title: "SVC at SXSW26: Serve Day", tag: "Faith & Culture · 2026" },
  ],
  cta: { label: "SVC TV", href: links.tv },
};

// Partner logos are WHITE artwork made for dark backgrounds (except where noted).
// On a light surface, put them on a dark tile or apply `filter: invert(1)` / brightness(0).
export const partners = [
  { name: "Radical", logo: "/logos/radical-white.png" },
  { name: "Gospel Music Association", logo: "/logos/gma-white.png" },
  { name: "RMG Music", logo: "/logos/rmg-logo.png" },
  { name: "MultiTracks", logo: "/logos/multitracks-white.svg", logoDark: "/logos/multitracks-dark.svg" },
  { name: "C12", logo: "/logos/c12-white.png" },
  { name: "CAFF", logo: "/logos/caff-white.png" },
  { name: "Convoy of Hope", logo: "/logos/convoy-of-hope-white.png" },
  { name: "House of Proclamation", logo: "/logos/house-of-proclamation-white.svg" },
  { name: "FaithTech", logo: "/logos/faithtech-white.png" },
  { name: "Resource Global", logo: "/logos/resource-global-logo.webp" },
  { name: "Palau", logo: "/logos/palau-white.png" },
  { name: "Venture Forge", logo: "/logos/venture-forge-white.png" },
  { name: "Serve Source", logo: "/logos/serve-source-white.png" },
  { name: "Austin Blessings Co-op", logo: "/logos/austin-blessings-coop-white.png" },
  { name: "ADRN", logo: "/logos/adrn-white.png" },
  { name: "GAMS", logo: "/logos/gams-white.png" },
  { name: "RVVL", logo: "/logos/rvvl-white.png" },
  { name: "Dream Together 2030", logo: "/logos/dream-together-2030-white.png" },
];

export const newsletter = {
  heading: "Email updates",
  body: "One email a month on the road to Sunday: new events, ways to serve and stories from the week.",
  cta: "Sign up",
};

// All photos are real SVC@SXSW event photos, 1500px wide.
export const photos = {
  hero: "/photos/hero-stage.jpg", // outdoor stage at dusk, crowd silhouettes
  crowd: ["/photos/impact-crowd.jpg", "/photos/sunday-2.jpg", "/photos/sunday-3.jpg", "/photos/music-4.jpg", "/photos/next-give.jpg", "/photos/schedule-header.jpg", "/photos/marketplace-4.jpg"],
  stage: ["/photos/hero-stage.jpg", "/photos/sunday-1.jpg", "/photos/sunday-4.jpg", "/photos/music-1.jpg", "/photos/music-2.jpg", "/photos/film-1.jpg", "/photos/film-2.jpg", "/photos/film-3.jpg", "/photos/film-4.jpg", "/photos/next-partner.jpg"],
  panels: ["/photos/marketplace-1.jpg", "/photos/marketplace-2.jpg", "/photos/mission-serve.jpg"],
  people: ["/photos/marketplace-3.jpg", "/photos/mission-night.jpg", "/photos/next-pray.jpg", "/photos/service-1.jpg", "/photos/service-2.jpg", "/photos/service-3.jpg", "/photos/service-4.jpg", "/photos/music-3.jpg"],
};

export const footer = {
  legal: "© 2026 SVC Community · Austin, TX",
  credit: venue.photoCredit,
  links: [
    { label: "Schedule", href: links.schedule },
    { label: "Lineup", href: links.lineup },
    { label: "SVC TV", href: links.tv },
    { label: "Resources", href: links.resources },
    { label: "Give", href: links.give },
    { label: "Event Magic", href: links.eventMagic },
    { label: "info@svc.community", href: links.email },
  ],
  social: [
    { label: "Instagram", href: links.instagram },
    { label: "Facebook", href: links.facebook },
    { label: "LinkedIn", href: links.linkedin },
    { label: "YouTube", href: links.youtube },
  ],
};
