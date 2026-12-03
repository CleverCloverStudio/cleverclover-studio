import {
  chabadNatickFullQuote,
  tetherkingPullQuote,
  type Testimonial,
} from "@/data/testimonials";

// ─── Home page ────────────────────────────────────────────────────────────────

export const services = [
  {
    id: "video",
    title: "Video Production",
    description:
      "Cinematic editing, color grading, and motion graphics in DaVinci Resolve — from 30-second social content to full brand stories.",
    href: "/services/video",
    startingAt: "Projects from $75",
  },
  {
    id: "audio",
    title: "Audio Production",
    description:
      "Podcast production, mixing, mastering, and sound design that makes your audience lean in and stay there.",
    href: "/services/audio",
    startingAt: "Projects from $40",
  },
  {
    id: "music",
    title: "Music",
    description:
      "Custom songs for special moments, original artists distributed globally, and licensing for creators and brands.",
    href: "/services/music",
    startingAt: "Custom songs from $19",
  },
  {
    id: "web",
    title: "Website Design",
    description:
      "Professional sites built in Wix Studio or custom-coded in Next.js — designed to look premium and convert.",
    href: "/services/web",
    startingAt: "Sites from $150",
  },
  {
    id: "products",
    title: "Digital Products",
    description:
      "AI music production prompt packs, guides, and templates — refined over 8,000 songs.",
    href: "/products",
    startingAt: "Prompt packs from $19",
  },
  {
    id: "ai-systems",
    title: "AI Development Systems",
    description:
      "Real, production websites built with a documented system that keeps them maintainable, recoverable, and easy to hand off — not scattered across chats and one person's memory.",
    href: "/book",
  },
];

// Homepage proof strip — Section 4 of the client-proof doc, verbatim.
export const proofItems = [
  "Retained by MantisPro LLC & Chabad Center Natick",
  "8,000+ songs produced",
  "Phoenix, AZ",
];


// ─── Video page ───────────────────────────────────────────────────────────────

export const videoServiceTypes = [
  {
    title: "Brand & promotional videos",
    description: "Tell your story in 60–180 seconds and make it unforgettable.",
  },
  {
    title: "Social media content",
    description: "Reels, TikToks, and Shorts cut for the platform and the scroll.",
  },
  {
    title: "Event recaps & highlight reels",
    description: "Capture the energy of the moment and make it last.",
  },
  {
    title: "Lyric videos & animated lyric videos",
    description: "Motion-graphic lyric videos that elevate the listening experience.",
  },
  {
    title: "Testimonial & interview edits",
    description: "Clean, professional cuts that let the story carry the weight.",
  },
  {
    title: "Explainer & educational videos",
    description: "Simplify the complex — clear visuals, clear message.",
  },
  {
    title: "Donor appreciation & fundraising videos",
    description: "Emotionally resonant pieces that inspire action and generosity.",
  },
];

export const videoProcess = [
  {
    num: "01",
    title: "Discovery",
    description:
      "Tell us what you need and who it's for. We'll align on the vision, tone, and deliverables before a single frame is cut.",
  },
  {
    num: "02",
    title: "Production",
    description:
      "We handle editing, motion graphics, color grading, and sound in DaVinci Resolve. You get progress updates throughout.",
  },
  {
    num: "03",
    title: "Delivery",
    description:
      "Receive your final video with revisions included — export-ready in every format you need.",
  },
];

export const videoPricing = [
  { title: "Social media video (30–60s)", price: "$75" },
  { title: "Lyric video (animated)", price: "$150" },
  { title: "Brand / promo video (1–3 min)", price: "$250" },
  { title: "Event recap", price: "$400" },
  { title: "Monthly content retainer (4 videos)", price: "$500/mo" },
];


// ─── Audio page ───────────────────────────────────────────────────────────────

export const audioServiceTypes = [
  {
    title: "Podcast editing & full production",
    description: "From raw recording to polished, publish-ready episode.",
  },
  {
    title: "Audio mixing & mastering",
    description: "Professional level and balance for music, voice, or any audio project.",
  },
  {
    title: "Sound design for video",
    description: "Foley, ambience, and effects that make your visuals feel alive.",
  },
  {
    title: "Audio cleanup & restoration",
    description: "Remove noise, hum, and room sound — rescue recordings that matter.",
  },
  {
    title: "Jingles & sonic branding",
    description: "A few seconds of the right sound can define a brand forever.",
  },
  {
    title: "Intro/outro music production",
    description: "Original music that makes your show instantly recognizable.",
  },
];

export const audioProcess = [
  {
    num: "01",
    title: "Send your files",
    description:
      "Upload your raw recordings or assets. We'll assess what needs to be done and confirm the scope.",
  },
  {
    num: "02",
    title: "We get to work",
    description:
      "Editing, mixing, cleanup, and mastering — every step handled with precision and care.",
  },
  {
    num: "03",
    title: "You get the final product",
    description:
      "Delivered in your preferred format, ready to publish, broadcast, or distribute.",
  },
];

export const audioPricing = [
  { title: "Podcast episode edit (up to 60 min)", price: "$40" },
  { title: "Sound design package (per video)", price: "$75" },
  { title: "Song mixing + mastering", price: "$100" },
  { title: "Full podcast launch (intro/outro + first 3 eps)", price: "$250" },
  { title: "Monthly podcast retainer (4 eps/mo)", price: "$300/mo" },
];

// ─── Music page ───────────────────────────────────────────────────────────────

export const customSongPricing = [
  { title: "Personal song (birthdays, anniversaries)", price: "$19", stripeUrl: "https://buy.stripe.com/9B6aERb3jf2U6tu3Lt9bO06" },
  { title: "Wedding / proposal song", price: "$29", stripeUrl: "https://buy.stripe.com/14A3cp3ARf2U2de1Dl9bO07", upsellNote: "Want more than one song? Ask about our full wedding album package — 9 original tracks covering every moment of your night." },
  { title: "Brand anthem / corporate", price: "$39", stripeUrl: "https://buy.stripe.com/00w00dgnD9IA05681J9bO08" },
  { title: "Add a lyric video to any song", price: "$69", stripeUrl: "https://buy.stripe.com/fZucMZ2wNbQI0562Hp9bO09" },
];

export interface Artist {
  id: string;
  name: string;
  tagline: string;
  genre: string;
  vibe: string;
  gradientFrom: string;
  gradientAccent: string;
  spotifyArtistUrl: string;
  spotifyTrackId: string;
  appleMusicUrl: string;
  youtubeMusicUrl: string;
  beatportUrl?: string;
}

export const artists: Artist[] = [
  {
    id: "clover",
    name: "CLOVER",
    tagline: "The Everything Bagel Producer",
    genre: "Club/Dance · Progressive House · Country · Rap/Hip-Hop",
    vibe: "Can't stay in one lane. Every genre. Every mood.",
    gradientFrom: "from-emerald-950",
    gradientAccent: "rgba(52,211,153,0.18)",
    spotifyArtistUrl: "https://open.spotify.com/artist/6MFKPgbFJDAR91KAx8wxuq",
    spotifyTrackId: "7eSwC6T4MveQAGRSByxn9A",
    appleMusicUrl: "https://music.apple.com/us/artist/clover/1826916732",
    youtubeMusicUrl: "https://music.youtube.com/channel/UCVFAoNWt_uPkrGqkbK0HNQw",
    beatportUrl: "https://www.beatport.com/artist/clover/460705",
  },
  {
    id: "aubrey",
    name: "Aubrey Hightower",
    tagline: "The Voice of Emotion",
    genre: "Pop · EDM · Singer/Songwriter",
    vibe: "Big heart, bold presence.",
    gradientFrom: "from-rose-950",
    gradientAccent: "rgba(251,113,133,0.18)",
    spotifyArtistUrl: "https://open.spotify.com/artist/02YzdFz3dg4tf9uxM5G8TN",
    spotifyTrackId: "4qx9thqWJPyJXREpkwHxYy",
    appleMusicUrl: "https://music.apple.com/us/artist/aubrey-hightower/1826040982",
    youtubeMusicUrl: "https://music.youtube.com/channel/UCjAkjDNsaqIwxslw96iYlCg",
    beatportUrl: "https://www.beatport.com/artist/aubrey-hightower/2345564",
  },
  {
    id: "trashcat",
    name: "TrashCat",
    tagline: "Unhinged. Wildcard Energy. Got Memes…?",
    genre: "EDM · Tech-House · Dubstep · G-House · Hip-Hop",
    vibe: "Unhinged. Wildcard energy. Got memes…?",
    gradientFrom: "from-violet-950",
    gradientAccent: "rgba(167,139,250,0.18)",
    spotifyArtistUrl: "https://open.spotify.com/artist/7fAlkYj8HVShNDITziAoso",
    spotifyTrackId: "0WfOSiDxnX2ilZzEhgFut0",
    appleMusicUrl: "https://music.apple.com/us/artist/trashcat/1863558303",
    youtubeMusicUrl: "https://music.youtube.com/channel/UCgp6tWjBdeyyySvk0Kv7igQ",
    beatportUrl: "https://www.beatport.com/artist/trashcat/703347",
  },
  {
    id: "hml",
    name: "Human Machine Learning",
    tagline: "Where Flesh Meets Frequency",
    genre: "Cyberpunk · EBM · Industrial EDM · Dark Electronic",
    vibe: "Dark. Mechanical. Relentless. The soundtrack to a future that's already here.",
    gradientFrom: "from-cyan-950",
    gradientAccent: "rgba(34,211,238,0.15)",
    spotifyArtistUrl: "https://open.spotify.com/artist/0YR7KLYxJTnypTT47HFFR1",
    spotifyTrackId: "1OAzLsvEFfeqmnU481BEts",
    appleMusicUrl: "https://music.apple.com/us/artist/human-machine-learning/1861921280",
    youtubeMusicUrl: "https://music.youtube.com/channel/UCufROjpo6Urknj95E7ihcCg",
  },
];

export const musicVideoPricing = [
  { title: "Lyric video (animated)", price: "$150" },
  { title: "Visualizer / motion graphics video", price: "$250" },
  { title: "Full music video (original visuals, editing, color)", price: "$400" },
  { title: "Song-to-screen (write + produce song + music video)", price: "$750" },
];

export const licensingTiers = [
  {
    title: "Personal use",
    subtitle: "YouTube, podcast, personal projects",
    price: "$4",
    description: "High-quality, fully produced tracks ready to use — no subscription, no royalties, just one simple payment.",
    stripeUrl: "https://buy.stripe.com/dRm00d7R76wo5pqgyf9bO0a",
  },
  {
    title: "Commercial use",
    subtitle: "Ads, brand content, paid campaigns",
    price: "$7",
    description: "High-quality, fully produced tracks ready to use — no subscription, no royalties, just one simple payment.",
    stripeUrl: "https://buy.stripe.com/dRmbIV2wN4ogf004Px9bO0b",
  },
  {
    title: "Exclusive rights",
    subtitle: "Full ownership, pulled from public distribution",
    price: "$199",
    description: "High-quality, fully produced tracks ready to use — no subscription, no royalties, just one simple payment.",
  },
];

// ─── Web page ─────────────────────────────────────────────────────────────────

export const webTracks = [
  {
    id: "wix",
    name: "Wix Studio",
    tagline: "Powerful CMS, fully managed",
    description:
      "A complete visual CMS that you can update yourself. Mobile-responsive, SEO-ready, and designed to look custom — not templated.",
    bestFor: "Businesses that want an easy-to-manage site with professional results.",
    features: ["Visual drag-and-drop editing", "Client-managed content updates", "Built-in SEO tools", "E-commerce ready", "Fast hosting included"],
  },
  {
    id: "custom",
    name: "Custom-Coded",
    tagline: "Next.js / React, built to perform",
    description:
      "Fully custom design and development. Blazing-fast performance, pixel-perfect execution, and complete flexibility.",
    bestFor: "Businesses that want maximum speed, uniqueness, and technical flexibility.",
    features: ["100% custom design", "Next.js / React codebase", "Deployed on Vercel or your preferred host", "Lighthouse 95+ performance", "API and integration-ready"],
  },
];

export const webIncludes = [
  "Custom design — no templates",
  "Mobile-responsive layout",
  "SEO fundamentals",
  "Contact / booking form integration",
  "Analytics setup",
  "Training on how to update your site",
  "30 days of post-launch support",
];

export const webPricing = [
  { title: "Landing page (1 page)", price: "$150" },
  { title: "Business website (3–5 pages)", price: "$400" },
  { title: "E-commerce setup", price: "$750" },
  { title: "Full website (6+ pages, CMS, integrations)", price: "$1,000" },
  { title: "Monthly maintenance + updates", price: "$50/mo" },
];

// ─── Packages page ────────────────────────────────────────────────────────────

export type PackageTier = "quick" | "popular" | "premium";

export interface Package {
  id: string;
  tier: PackageTier;
  title: string;
  tag?: string;
  tagColor?: "gold" | "muted";
  description: string;
  includes: string[];
  price: string;
  href: string;
  ctaText?: string;
}

export const packages: Package[] = [
  // ── Quick Starts ──────────────────────────────────────────────────────────
  {
    id: "quick-social-video",
    tier: "quick",
    title: "Quick Start — Social Video",
    description: "A polished 30–60 second video ready to post on any platform. Fast turnaround, no fluff.",
    includes: [
      "30–60 second edited video",
      "Platform-optimized export",
      "Sound design included",
    ],
    price: "$75",
    href: "/book",
    ctaText: "Book this",
  },
  {
    id: "quick-landing-page",
    tier: "quick",
    title: "Quick Start — Landing Page",
    description: "A single-page website that looks premium, loads fast, and converts visitors into inquiries.",
    includes: [
      "Single page, mobile-ready",
      "Contact / booking form",
      "SEO fundamentals",
    ],
    price: "$150",
    href: "/book",
    ctaText: "Book this",
  },
  {
    id: "quick-podcast-episode",
    tier: "quick",
    title: "Quick Start — Podcast Episode",
    description: "One episode edited, polished, and delivered — ready to publish without the headache.",
    includes: [
      "One episode edited (up to 60 min)",
      "Noise reduction & audio cleanup",
      "Ready-to-publish file",
    ],
    price: "$40",
    href: "/book",
    ctaText: "Book this",
  },
  // ── Popular ───────────────────────────────────────────────────────────────
  {
    id: "podcast-launch",
    tier: "popular",
    title: "Podcast Launch",
    tag: "For creators",
    tagColor: "muted",
    description:
      "Walk in with an idea, walk out ready to publish. Everything you need to launch a polished, professional podcast.",
    includes: [
      "Podcast intro/outro music (original)",
      "Cover art concept",
      "First 3 episodes edited & produced",
      "Distribution setup guidance",
      "Show notes template",
    ],
    price: "$400",
    href: "/book",
    ctaText: "Book this package",
  },
  {
    id: "business-launch",
    tier: "popular",
    title: "Business Launch",
    tag: "Most popular",
    tagColor: "gold",
    description:
      "Website (up to 5 pages) + 60-second brand video + sound design. Everything a new business needs to launch with a professional digital presence.",
    includes: [
      "Website — up to 5 pages",
      "60-second brand video",
      "Sound design for video",
      "SEO fundamentals",
      "30 days post-launch support",
    ],
    price: "$900",
    href: "/book",
    ctaText: "Book this package",
  },
  {
    id: "song-to-screen",
    tier: "popular",
    title: "Song-to-Screen",
    tag: "Full creative",
    tagColor: "gold",
    description:
      "From silence to a finished, distributed song with a professional music video — the complete artistic vision, handled entirely in-house.",
    includes: [
      "Custom original song (written + produced)",
      "Full music video in DaVinci Resolve",
      "Color grading & sound design",
      "Distribution setup via DistroKid",
      "Export-ready for all platforms",
    ],
    price: "$750",
    href: "/book",
    ctaText: "Book this package",
  },
  {
    id: "ai-development-systems",
    tier: "popular",
    title: "AI Development Systems",
    description:
      "A real, production website built with a documented system that keeps it maintainable, recoverable, and easy to hand off — not scattered across chats and one person's memory.",
    includes: [
      "Custom Next.js build",
      "Living Project Bible + CLAUDE.md",
      "Version control + backups",
      "Non-technical handoff guide",
    ],
    price: "$750",
    href: "/book",
    ctaText: "Book this package",
  },
  // ── Premium ───────────────────────────────────────────────────────────────
  {
    id: "full-brand",
    tier: "premium",
    title: "Full Brand Build",
    tag: "Premium",
    tagColor: "gold",
    description:
      "The complete creative launch. For businesses that want to come out swinging with a cohesive, premium presence across every channel.",
    includes: [
      "Custom website design (up to 8 pages)",
      "60–90 second cinematic brand video",
      "Original brand anthem / theme music",
      "5 social media content pieces",
      "Professional voiceover for any video",
      "Full SEO setup",
      "30 days post-launch support",
      "2 rounds of revisions on all deliverables",
    ],
    price: "$2,000",
    href: "/book",
    ctaText: "Book a discovery call",
  },
  {
    id: "monthly-partner",
    tier: "premium",
    title: "Monthly Content Partner",
    tag: "Ongoing",
    tagColor: "muted",
    description:
      "Your creative team on retainer — without the overhead of hiring in-house. Consistent, high-quality content every month.",
    includes: [
      "4 videos per month",
      "2 audio pieces per month",
      "Website updates",
      "Priority booking",
      "Monthly strategy check-in",
    ],
    price: "$1,000/mo",
    href: "/book",
    ctaText: "Book a discovery call",
  },
];

// ─── Work / Portfolio page ────────────────────────────────────────────────────

export type WorkCategory = "Video" | "Audio" | "Music" | "Web";

/** "client" = paid client work; anything else is a studio release. */
export type WorkGroup = "client" | "studio";

export interface WorkProject {
  id: number;
  title: string;
  client: string;
  category: WorkCategory;
  tags: string[];
  description: string;
  gradientFrom?: string;
  gradientTo?: string;
  accentColor?: string;
  youtubeId?: string;
  spotifyTrackId?: string;
  spotifyEpisodeId?: string;
  spotifyShowId?: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  testimonial?: string;
  testimonialAuthor?: string;
  externalUrl?: string;
  /** Defaults to "studio" when omitted. */
  group?: WorkGroup;
  /** Internal case-study route. Cards with an href link there instead of opening the modal. */
  href?: string;
  /** Local thumbnail image (used when there is no YouTube/Spotify embed). */
  image?: string;
  imagePosition?: string;
  /** Renders as a full-width rich card (story, video, quote) instead of a grid card. */
  feature?: WorkFeature;
}

/** Copy for a full-width client card on /work. Verbatim from the client-proof doc. */
export interface WorkFeature {
  /** Element id, so /work#<anchor> links straight to the card. */
  anchor: string;
  eyebrow: string;
  headline: string;
  body: string[];
  /** Optional short story under the body: heading, lead, italic spoken line, payoff. */
  storyHeading?: string;
  /** Story paragraph up to the spoken line, which is set in italics after it. */
  storyLead?: string;
  storyLine?: string;
  /** Short payoff paragraph, given its own weight. */
  storyPayoff?: string;
  /** Media column: a vertical YouTube Short (9:16 click-to-play) or a still image. */
  videoId?: string;
  videoTitle?: string;
  /** Short label for the video when it appears elsewhere, e.g. /services/video. */
  videoLabel?: string;
  image?: { src: string; width: number; height: number; alt: string };
  /** Buttons under the copy; the first is the primary (gold) one. */
  links?: Array<{ label: string; href: string; external?: boolean }>;
  quote: Testimonial;
}

// Copy reused from the TetherKing card and the /work/tetherking hero, verbatim.
export const tetherkingFeature = {
  anchor: "tetherking",
  eyebrow: "Client · MantisPro LLC · Character, Voice, Video, Social, Web",
  headline: "He built a better batting trainer. I gave it something to beat.",
  body: [
    "A backyard training aid, a crowned rival with the voice of a snotty hall monitor, and a brand that picks a fight on purpose.",
  ],
  image: {
    src: "/images/work/tetherking/king-2.png",
    width: 1122,
    height: 1402,
    alt: "The King — TetherKing's crowned, one-eyed baseball rival",
  },
  links: [
    { label: "View case study", href: "/work/tetherking" },
    { label: "Visit thetetherking.com ↗", href: "https://thetetherking.com", external: true },
  ],
  quote: tetherkingPullQuote,
} satisfies WorkFeature;

// Section 3 of the client-proof doc, verbatim.
export const chabadNatickFeature = {
  anchor: "chabad-natick",
  eyebrow: "Client · Chabad Center Natick–MetroWest · Video, Social, Web",
  headline: "A community's digital team, of one.",
  body: [
    "Chabad Center Natick–MetroWest is a synagogue and community center serving Natick and the towns around it. The work started as an hourly trial, and now I'm on their team as a contractor. I run their website and their social media, and I turn their events into videos, so people who weren't in the room can still feel what it was like to be there.",
    "It's all done from Phoenix, more than two thousand miles away. That only works if you understand what a client wants without needing it spelled out.",
  ],
  storyHeading: "Two seats left on the bus.",
  storyLead:
    "Chanie was taking a group of women to New York City for her birthday. She'd gotten a bigger bus, bought all kinds of snacks and made little gift bags, and she still had two seats to fill. She wasn't sure she should say the trip was for her birthday. I told her she should, and I gave her the words for the camera:",
  storyLine: "\"We have more room now! Come with us!\"",
  storyPayoff: "Both seats were filled.",
  videoId: "ysJp2WUFPis",
  videoTitle: "Two seats left on the bus — Chabad Center Natick–MetroWest",
  videoLabel: "Chabad Center Natick–MetroWest",
  quote: chabadNatickFullQuote,
} satisfies WorkFeature;

export const workProjects: WorkProject[] = [
  {
    id: 16,
    title: "TetherKing",
    client: "MantisPro LLC",
    category: "Web",
    tags: ["Video", "Audio", "Web"],
    group: "client",
    href: "/work/tetherking",
    description:
      "A backyard training aid, a crowned rival with the voice of a snotty hall monitor, and a brand that picks a fight on purpose.",
    challenge: "",
    solution: "",
    deliverables: [],
    feature: tetherkingFeature,
  },
  {
    id: 17,
    title: "Chabad Center Natick–MetroWest",
    client: "Chabad Center Natick–MetroWest",
    category: "Video",
    tags: ["Video", "Social", "Web"],
    group: "client",
    description: "",
    challenge: "",
    solution: "",
    deliverables: [],
    feature: chabadNatickFeature,
  },
  {
    id: 14,
    title: "STAR-FALL HEART — An Emo Pop Story Told in the Stars",
    client: "CLOVER",
    category: "Video",
    tags: ["Music", "Video", "Storytelling"],
    description:
      "An intimate alternative-pop song written, produced, and performed in CLOVER's own voice — a life told through a telescope. A six-year-old stargazer at the edge of a cul-de-sac becomes the artist traveling back through liminal space to revisit every memory along the way. Vulnerable spoken-sung storytelling, live-action performance, and dreamlike visuals in one deeply personal piece.",
    youtubeId: "dlyl_UU6aCs",
    externalUrl: "https://www.youtube.com/watch?v=dlyl_UU6aCs",
    challenge: "Tell an entire personal history — from childhood stargazing to the present — in a single song and video without slipping into generic nostalgia.",
    solution: "Wrote, produced, and performed an intimate alternative-pop track in CLOVER's own voice, then built a live-action video blending vulnerable spoken-sung performance with dreamlike, telescope-framed visuals to carry the story across time.",
    deliverables: ["Original song (written, produced, and performed)", "Live-action music video", "Dreamlike visual effects", "YouTube release"],
  },
  {
    id: 15,
    title: "Built to Be Maintained — Inside a Production Site Workflow",
    client: "Clever Clover Studio",
    category: "Web",
    tags: ["Web", "Video", "AI"],
    description:
      "Most vibe-coded websites are easy to build and hard to maintain. This walkthrough shows the system behind CleverClover.studio, a production Next.js site live on Vercel and connected to GitHub. A living project bible and CLAUDE.md file define the site's purpose, structure, and design rules before Claude Code changes anything. Every change is reviewed, committed, and deployed, and a backup and recovery plan protects the work. It's a project with a memory and a clean handoff, organized so the next person can keep building, technical or not.",
    youtubeId: "4sy8Scrtgg4",
    externalUrl: "https://www.youtube.com/watch?v=4sy8Scrtgg4",
    challenge: "Most vibe-coded websites are fast to build but nearly impossible to hand off or maintain safely once the initial build is done.",
    solution: "Documented the exact system behind CleverClover.studio — a living project bible and CLAUDE.md file that define the site's purpose, structure, and design rules before any AI-assisted change is made, paired with a review-commit-deploy workflow and a backup and recovery plan.",
    deliverables: ["Behind-the-scenes workflow walkthrough", "Living project bible + CLAUDE.md documentation", "Reviewed, committed, and deployed changes", "Backup & recovery plan", "YouTube release"],
  },
  {
    id: 10,
    title: "The Resume That Sings — A Career Told as a Music Video",
    client: "CLOVER",
    category: "Video",
    tags: ["Music", "Video", "AI", "Storytelling"],
    description:
      "What if a resume wasn't a PDF — it was a music video? An original song tracing every job, every skill, every chapter, with real archival photos brought to life through AI animation. Songwriting, music production, photo restoration, motion design, and editing — every skill in the lyrics is proven on screen.",
    youtubeId: "SCKhR6VbUJ8",
    externalUrl: "https://www.youtube.com/watch?v=SCKhR6VbUJ8",
    challenge: "Turn a career into something you'd actually want to watch — not a PDF, but a music video where every claim in the song is proven on screen.",
    solution: "Wrote and produced an original song with every job and skill woven into the lyrics, then animated real archival photos using AI to build a music video that proves every word.",
    deliverables: ["Original song (written + produced)", "AI-animated photo music video", "Photo restoration", "Motion design", "YouTube release"],
  },
  {
    id: 3,
    title: "NBA Finals — Hiring Creatives",
    client: "CLOVER",
    category: "Video",
    tags: ["Video", "Content Creation"],
    description:
      "On-location talking head video shot at the NBA Finals, discussing the value of hiring creative professionals. Demonstrates video production, on-camera presence, and real-world content creation.",
    youtubeId: "SZ95ZRveEk0",
    externalUrl: "https://www.youtube.com/watch?v=SZ95ZRveEk0",
    challenge: "Capture compelling, professional-quality content in an uncontrolled live-event environment without a dedicated crew.",
    solution: "Shot, directed, and delivered a clean talking head video on location at the NBA Finals — proving that professional results don't require a studio setup.",
    deliverables: ["On-location video production", "Talking head edit", "Sound mixing", "YouTube release"],
  },
  {
    id: 4,
    title: "Cheers to the Presidents — Downtown Phoenix Music Video",
    client: "Aubrey Hightower",
    category: "Video",
    tags: ["Music", "Video", "AI", "Songwriting", "Local"],
    description:
      "What happens when dead presidents come back to life on the Phoenix streets named after them? An original country-pop anthem featuring 15+ real downtown Phoenix bars, restaurants, and landmarks — Roosevelt Row, Valley Bar, Crescent Ballroom, Bitter & Twisted, Cibo, and more — blended with AI-generated scenes bringing the presidents into present day. Songwriting, production, AI video, and editing — all one person.",
    youtubeId: "TPLhUaZaoRg",
    externalUrl: "https://www.youtube.com/watch?v=TPLhUaZaoRg",
    challenge: "Create a music video that authentically represents downtown Phoenix's real venues and culture while weaving in a creative AI-generated concept — without a film crew, location budget, or production team.",
    solution: "Wrote and produced an original country-pop anthem, shot on-location at 15+ real Phoenix landmarks, then used AI-generated video to resurrect the presidents and blend historical figures into the present-day streets they were named for.",
    deliverables: ["Original song (written + produced)", "On-location Phoenix footage", "AI-generated video segments", "Full music video edit", "YouTube release"],
  },
  {
    id: 5,
    title: "I Don't Like Lima Beans — TrashCat",
    client: "Clever Clover Label",
    category: "Music",
    tags: ["Music", "Audio"],
    description:
      "A dubstep EDM banger with a cinematic pop-punk wail. Written, produced, and distributed under the Clever Clover label. TrashCat doesn't stay in one lane — this track blends electronic intensity with unexpected vocal energy.",
    spotifyTrackId: "2J1lQoabtitWLonzJ3bhrb",
    externalUrl: "https://open.spotify.com/track/2J1lQoabtitWLonzJ3bhrb",
    challenge: "Release a high-energy track that stood out in an oversaturated EDM landscape without losing the unhinged, wildcard energy that defines TrashCat.",
    solution: "Leaned into genre collision — dubstep intensity layered with a cinematic pop-punk vocal that no one sees coming. Produced, mixed, and mastered entirely in-house.",
    deliverables: ["Original track (written + produced)", "Mixing & mastering", "Distribution to all platforms via DistroKid"],
  },
  {
    id: 6,
    title: "Paradoxxed — The Walt Paradox (Episode 5)",
    client: "Clever Clover Studio",
    category: "Audio",
    tags: ["Audio", "Music", "Storytelling"],
    description:
      "Paradoxxed is an original technology storytelling podcast — science fiction told in a true-crime style, with a twist ending every episode. Written, voiced in multiple character performances, and fully produced with original music and sound design. In 'The Walt Paradox,' AI is released 100 years early into the hands of Walt Disney. What happens next changes everything. 6 episodes produced. All writing, voice acting, music, and sound design by one person.",
    spotifyEpisodeId: "6GlqEn4Fb9XZirCJhThBqs",
    externalUrl: "https://open.spotify.com/episode/6GlqEn4Fb9XZirCJhThBqs",
    challenge: "Create a fully produced narrative fiction podcast — with multiple voice characters, original music, and layered sound design — entirely solo, with no cast or production team.",
    solution: "Wrote all scripts, performed every character voice, composed original music and sound design, and produced all 6 episodes in-house. Built a signature format: science fiction told with the tension and structure of true crime.",
    deliverables: ["6 original episodes written + produced", "Multiple character voice performances", "Original music per episode", "Full sound design", "Distributed on Spotify"],
  },
  {
    id: 1,
    title: "Better Than Yours — Comic-Book Pop Motion Video",
    client: "CLOVER",
    category: "Video",
    tags: ["Music", "Video", "Motion Graphics"],
    description:
      "Original pop punk track — written, produced, and brought to life as a comic-book style motion video. Songwriting, music production, and video creation delivered as a complete package by one person.",
    youtubeId: "dSg7tiVy89Q",
    externalUrl: "https://www.youtube.com/watch?v=dSg7tiVy89Q",
    challenge: "Produce a complete song-to-screen release — original track plus full motion video — entirely solo, on a tight timeline.",
    solution: "Wrote, recorded, and produced the song in-house, then built a comic-book style motion video in DaVinci Resolve with custom graphics and frame-by-frame animation.",
    deliverables: ["Original song (written + produced)", "Comic-book motion video", "Color grading", "YouTube + streaming release"],
  },
  {
    id: 2,
    title: "What I Bring to the Table — A Spoken Word Business Card",
    client: "CLOVER",
    category: "Video",
    tags: ["Video", "Music", "Branding"],
    description:
      "A spoken word rap transformed into a cinematic lyric video — turning a business pitch into a creative brand piece. Concept, writing, music production, animation, and editing all done in-house.",
    youtubeId: "PmNJKyAREXk",
    externalUrl: "https://www.youtube.com/watch?v=PmNJKyAREXk",
    challenge: "Turn a personal brand pitch into something visually compelling and shareable — not a slide deck, but a creative statement.",
    solution: "Wrote and produced an original spoken word rap, then built a cinematic animated lyric video that serves as both a portfolio piece and a living business card.",
    deliverables: ["Original spoken word track", "Cinematic lyric video", "Brand identity integration", "YouTube release"],
  },
  {
    id: 9,
    title: "Clever Clover Podcast — Daily Tech & AI News",
    client: "Clever Clover Studio",
    category: "Audio",
    tags: ["Audio", "Music", "Content Creation"],
    description:
      "A daily tech and AI news podcast featuring multiple original characters — all voiced, written, and produced by one person. Two hosts debate, interrupt, and correct each other across topics in tech, AI, and culture. All voice performances, writing, editing, music, and sound design produced entirely in-house. 6 episodes produced.",
    spotifyShowId: "55jTLjzEIULDjwkeYwYiJc",
    externalUrl: "https://open.spotify.com/show/55jTLjzEIULDjwkeYwYiJc",
    challenge: "Build a multi-character daily podcast with distinct, believable host personalities — without a co-host, writing team, or production budget.",
    solution: "Wrote all content, performed every character voice, produced original music and sound design, and released 6 episodes entirely in-house — building a full cast from one person.",
    deliverables: ["6 episodes written + produced", "Multiple original character voices", "Original music and sound design", "Distributed on Spotify"],
  },
  {
    id: 7,
    title: "WE JUST GOT MARRIED!!!!! — A Complete Wedding Album",
    client: "CLOVER",
    category: "Music",
    tags: ["Music", "Audio", "Client Work"],
    description:
      "An entire original wedding album — 9 tracks covering every moment of the night. The first dance, the bride's entrance, the groom's honor, the best man's liquid courage, a bouquet toss dance craze, the cake cutting, a celebration for solo guests, and the grand sendoff. Every song written and produced in-house. Because every wedding deserves its own soundtrack, not the same playlist everyone's heard a thousand times.",
    spotifyTrackId: "0ZH9BZ3z8t3SJS5HDBpQzK",
    externalUrl: "https://open.spotify.com/track/0ZH9BZ3z8t3SJS5HDBpQzK",
    challenge: "Create a complete wedding music experience from scratch — 9 original tracks each capturing a different emotional beat of the night, all produced in-house with no outside collaborators.",
    solution: "Wrote and produced all 9 songs to cover every key wedding moment: the first dance, entrances, toasts, the bouquet toss, cake cutting, and the grand sendoff. Each track has its own energy and emotional tone while feeling cohesive as a full album.",
    deliverables: ["9 original songs written + produced", "First dance track ('The Way You Looked At Me')", "Full album distributed on Spotify", "Every moment of the night covered"],
  },
  {
    id: 8,
    title: "The Glow Up — A Melrose District Salon",
    client: "The Glow Up",
    category: "Web",
    tags: ["Web", "SEO"],
    description:
      "A free modern rebuild for a Melrose District salon — hosted, managed, every change answered within 24 hours.",
    youtubeId: "nBTiySfg5gA",
    externalUrl: "https://www.youtube.com/watch?v=nBTiySfg5gA",
    challenge: "A Melrose District salon needed a modern, professional website without the cost of a typical build — and needed changes handled fast, not left sitting for weeks.",
    solution: "Delivered a free, fully modern website rebuild, then took over hosting and ongoing management — with every requested change answered within 24 hours.",
    deliverables: ["Free modern website rebuild", "Hosting & ongoing management", "24-hour change turnaround", "YouTube walkthrough"],
  },
  {
    id: 11,
    title: "What If Our Pets Were Really God All Along",
    client: "CLOVER",
    category: "Video",
    tags: ["Music", "Video", "Songwriting"],
    description:
      "An original song exploring the idea that our creator and loved ones who have passed watch over us through the eyes of our pets. Written, produced, and brought to life as a music video using real images animated in post-production. Dedicated to the creator's late grandparents.",
    youtubeId: "qZWpe2nQBh4",
    externalUrl: "https://www.youtube.com/watch?v=qZWpe2nQBh4",
    challenge: "Create a deeply personal music video that honors real people without traditional film footage — working entirely from family photos.",
    solution: "Wrote an original song, produced the full track, then animated family photographs in post-production to build a moving, cinematic music video dedicated to late grandparents.",
    deliverables: ["Original song (written + produced)", "Animated photo music video", "Color grading", "YouTube release"],
  },
  {
    id: 12,
    title: "EVERY Body Is Beautiful",
    client: "CLOVER",
    category: "Video",
    tags: ["Music", "Video", "Motion Graphics"],
    description:
      "An original body positivity anthem declaring that every body is beautiful. Written, produced, and paired with a cinematic music video designed to encourage self-love and challenge how we see ourselves.",
    youtubeId: "5BOxus77zZI",
    externalUrl: "https://www.youtube.com/watch?v=5BOxus77zZI",
    challenge: "Write and produce an anthem with genuine emotional weight — one that feels personal rather than generic in an oversaturated category.",
    solution: "Focused on specific, honest language in the songwriting, then built a music video with bold motion graphics that amplified the visual message of the lyrics.",
    deliverables: ["Original anthem (written + produced)", "Cinematic music video", "Motion graphics", "YouTube release"],
  },
  {
    id: 13,
    title: "A John Wayne Song for Dad — Father's Day Commission",
    client: "Private Commission",
    category: "Video",
    tags: ["Music", "Video", "Client Work"],
    description:
      "A client brought lyrics and a vision — turn them into a fully produced song and lyric video featuring his father as John Wayne, his dad's favorite actor. The final piece included family photos and animated clips. His father cries every time he watches it.",
    youtubeId: "RJxsc3s3W-8",
    externalUrl: "https://www.youtube.com/watch?v=RJxsc3s3W-8",
    challenge: "Take a client's raw, heartfelt lyrics and transform them into a fully produced song and visual tribute — with no studio footage, only family photos and a creative brief.",
    solution: "Produced an original country-inspired track from the client's lyrics, then built an animated lyric video incorporating family photos and custom John Wayne-themed visuals.",
    deliverables: ["Full song production from client lyrics", "Animated lyric video", "Family photo integration", "YouTube + private delivery"],
    testimonial: "His father cries every time he watches it. This is what it looks like when music and video make people feel something.",
    testimonialAuthor: "Private Client",
  },
];

// Featured work on homepage — derived from the first 3 workProjects
export const featuredWork = workProjects.filter((p) => [14, 10, 3].includes(p.id));

// Video page portfolio samples
export const videoSamples = workProjects.filter((p) => [11, 12, 13].includes(p.id));

// ─── Products page ────────────────────────────────────────────────────────────

export const productStats = [
  { value: "9,000+", label: "Songs Generated" },
  { value: "2+ Years", label: "Daily Production" },
  { value: "310+", label: "Engineered Assets" },
];

export const godModeGuide = {
  title: "The God-Mode Guide",
  subtitle: "AI Music Production with Suno",
  tag: "The Full System",
  description:
    "The complete methodology behind producing radio-ready tracks on Suno — refined over 8,000+ songs. Not a prompt list. A system for understanding why certain prompts work and how to consistently produce tracks that sound professionally produced. Covers style prompt construction, genre strategies, vocal control, production terminology, Suno Studio editing, and the mindset shift from generating songs to producing music.",
  whatYouGet: [
    "The full God-Mode methodology, explained",
    "How to structure prompts for consistent, repeatable results",
    "Genre convention breakdowns across 15+ styles",
    "Vocal direction techniques",
    "Instrumentation layering strategies",
    "Production quality engineering",
    "Refined across 8,000+ real generations",
  ],
  price: "$39",
  formatLine: "PDF · Instant delivery",
  gumroadUrl: "https://cloverbryan.gumroad.com/l/usyno",
};

export type ProductStatus = "live" | "coming-soon";

export interface GenrePromptPack {
  title: string;
  subtitle?: string;
  description: string;
  price: string;
  gumroadUrl: string | null;
  status: ProductStatus;
  tag: string;
}

export const genrePromptPacks: GenrePromptPack[] = [
  {
    title: "Cinematic / Trailer / Score Vol. 01",
    description:
      "80+ engineered assets across 8 scoring systems. Blockbuster trailers, dark thrillers, fantasy scores, intimate themes, and cyberpunk noir. Plus 2 locked previews the Guide unlocks.",
    price: "$7",
    gumroadUrl: "https://cloverbryan.gumroad.com/l/jzvxz",
    status: "live",
    tag: "Available Now",
  },
  {
    title: "Hip-Hop / Trap",
    subtitle: "Vol. 02",
    description:
      "100+ engineered assets for the genre Suno gets wrong most. Atlanta Trap, Boom-Bap, Drill, Phonk, and more. Plus 2 locked previews and 2 bundle-exclusive bonus prompts.",
    price: "$7",
    gumroadUrl: "https://cloverbryan.gumroad.com/l/hip-hop-suno-prompts",
    status: "live",
    tag: "Available Now",
  },
  {
    title: "Electronic / EDM",
    subtitle: "Vol. 03",
    description:
      "130+ engineered assets for the three EDM movements that matter in 2026. Afro House, 3-Step, Melodic Techno, Speed Garage, Hard Techno, and more. Plus 2 locked previews, 2 bundle bonuses, and the Five Mechanics reference.",
    price: "$7",
    gumroadUrl: "https://cloverbryan.gumroad.com/l/edm-suno-prompts",
    status: "live",
    tag: "Available Now",
  },
  {
    title: "Lo-Fi / Chill",
    description: "",
    price: "$7",
    gumroadUrl: null,
    status: "coming-soon",
    tag: "Coming Soon",
  },
  {
    title: "Country / Americana",
    description: "",
    price: "$7",
    gumroadUrl: null,
    status: "coming-soon",
    tag: "Coming Soon",
  },
];

export interface Bundle {
  title: string;
  description: string;
  price: string;
  gumroadUrl: string | null;
  status: ProductStatus;
  cta?: string;
  tag?: string;
  featured?: boolean;
}

export const bundles: Bundle[] = [
  {
    title: "3-Pack Bundle",
    description:
      "310+ engineered assets across all three volumes — Cinematic, Hip-Hop / Trap, and Electronic / EDM. Plus four bundle-exclusive bonus prompts you can't get any other way.",
    price: "$15 — $21 separately",
    gumroadUrl: "https://cloverbryan.gumroad.com/l/suno-god-mode-3-pack",
    status: "live",
    cta: "Get the Bundle — $15",
  },
  {
    title: "The God-Mode Collection",
    description:
      "The full Suno God-Mode system. The complete Guide ($39 alone) plus every current volume of the prompt pack series. Every locked preview unlocked. Every bundle-exclusive bonus included. New volumes added automatically as they release.",
    price: "$49",
    gumroadUrl: "https://cloverbryan.gumroad.com/l/god-mode-collection",
    status: "live",
    cta: "Get the Collection — $49",
    tag: "Best Value",
    featured: true,
  },
];

// ─── Music Library page ───────────────────────────────────────────────────────

export interface LibraryTrack {
  id: number;
  title: string;
  artist: "CLOVER" | "Aubrey Hightower" | "TrashCat";
  genres: string[];
  moods: string[];
  spotifyTrackId: string;
}

export const libraryTracks: LibraryTrack[] = [
  {
    id: 1,
    title: "Right Here All Along",
    artist: "CLOVER",
    genres: ["Country"],
    moods: ["Uplifting"],
    spotifyTrackId: "7mk8CIvn6MvcGvghbQXWUA",
  },
  {
    id: 2,
    title: "I Just Wanna",
    artist: "Aubrey Hightower",
    genres: ["Pop", "Dance"],
    moods: ["Chill"],
    spotifyTrackId: "6CDMPGUUeh39cRZ1ooLlfM",
  },
  {
    id: 3,
    title: "Boobs!",
    artist: "TrashCat",
    genres: ["EDM", "Hip-hop"],
    moods: ["Energetic", "Hype"],
    spotifyTrackId: "4t9dW0NHiZscCGC2fGEQOU",
  },
  {
    id: 4,
    title: "Mark My Words",
    artist: "CLOVER",
    genres: ["EDM", "Hip-hop"],
    moods: ["Cinematic", "Dark", "Hype"],
    spotifyTrackId: "7eSwC6T4MveQAGRSByxn9A",
  },
  {
    id: 5,
    title: "Nothing Else Moves Me",
    artist: "Aubrey Hightower",
    genres: ["Dance", "EDM"],
    moods: ["Chill", "Euphoric", "Uplifting"],
    spotifyTrackId: "56xa7UsH7mJwuytJU6IX6z",
  },
  {
    id: 6,
    title: "All My Shits & Fucks",
    artist: "TrashCat",
    genres: ["EDM", "Hip-hop"],
    moods: ["Energetic"],
    spotifyTrackId: "0WfOSiDxnX2ilZzEhgFut0",
  },
  {
    id: 7,
    title: "I'm On the Brink",
    artist: "CLOVER",
    genres: ["Dance", "EDM", "Pop"],
    moods: ["Energetic", "Euphoric", "Cinematic"],
    spotifyTrackId: "7l3cqQPA8pHuKiOjZM1ahj",
  },
  {
    id: 8,
    title: "Dance of Shame",
    artist: "Aubrey Hightower",
    genres: ["Dance", "EDM", "Pop"],
    moods: ["Energetic", "Uplifting"],
    spotifyTrackId: "4qx9thqWJPyJXREpkwHxYy",
  },
  {
    id: 9,
    title: "I Don't Like Lima Beans",
    artist: "TrashCat",
    genres: ["EDM", "Dubstep"],
    moods: ["Hype"],
    spotifyTrackId: "2J1lQoabtitWLonzJ3bhrb",
  },
  {
    id: 10,
    title: "Ahead of My Time",
    artist: "CLOVER",
    genres: ["Pop"],
    moods: ["Emotional"],
    spotifyTrackId: "6PLL5E5jPGV9dMaX0LrM8T",
  },
  {
    id: 11,
    title: "Stay With Me",
    artist: "Aubrey Hightower",
    genres: ["Dance", "EDM"],
    moods: ["Uplifting"],
    spotifyTrackId: "4tUUsdZYpwfwnlcVIrZLFo",
  },
  {
    id: 12,
    title: "PAC-MAN, PAC-MAN (Eating All the Dots Again)",
    artist: "TrashCat",
    genres: ["EDM", "Dubstep", "Hip-hop"],
    moods: ["Energetic", "Dark", "Hype"],
    spotifyTrackId: "5lRsEbXeMpaUFxr1pbaRJw",
  },
  {
    id: 13,
    title: "GridBreak",
    artist: "CLOVER",
    genres: ["Indie", "Pop"],
    moods: ["Uplifting", "Emotional", "Hype"],
    spotifyTrackId: "763fIVrOz25J8Hbk18309G",
  },
  {
    id: 14,
    title: "Outta My Mind",
    artist: "Aubrey Hightower",
    genres: ["Dance", "EDM", "Pop"],
    moods: ["Euphoric", "Uplifting", "Emotional"],
    spotifyTrackId: "2baHzN3RQOZVCZHMA91Q08",
  },
  {
    id: 15,
    title: "Downtown Phonk Drift",
    artist: "TrashCat",
    genres: ["EDM", "Phonk"],
    moods: ["Cinematic", "Dark", "Hype"],
    spotifyTrackId: "0ITqPdVOn6ZGbVbGOsyTid",
  },
  {
    id: 16,
    title: "i hope you know — soft corruption",
    artist: "CLOVER",
    genres: ["Lofi", "Hip-hop"],
    moods: ["Uplifting", "Emotional", "Chill"],
    spotifyTrackId: "6eLORqWnJ7DdrDZuNciCrY",
  },
  {
    id: 17,
    title: "I Don't Beg",
    artist: "Aubrey Hightower",
    genres: ["Dance", "EDM", "Pop"],
    moods: ["Dark", "Emotional", "Hype"],
    spotifyTrackId: "0undhdsBzZxUj6RWnaYoFT",
  },
  {
    id: 18,
    title: "Charlie Sheen",
    artist: "TrashCat",
    genres: ["EDM", "Dubstep"],
    moods: ["Energetic", "Cinematic", "Hype"],
    spotifyTrackId: "2WHMCVU78hcknoWJv7xwn2",
  },
  {
    id: 19,
    title: "Borrowed Heart. Borrowed Light",
    artist: "Aubrey Hightower",
    genres: ["Pop"],
    moods: ["Chill", "Emotional"],
    spotifyTrackId: "2qH8FqG5MXdRfo6B5bv2xU",
  },
  {
    id: 20,
    title: "GEEK MODE",
    artist: "TrashCat",
    genres: ["Hip-hop", "EDM"],
    moods: ["Energetic", "Uplifting", "Hype"],
    spotifyTrackId: "1hRre7bul36jdtUzPLgL1i",
  },
  {
    id: 21,
    title: "Downtown Phoenix Love",
    artist: "CLOVER",
    genres: ["Pop", "Jazz"],
    moods: ["Chill", "Cinematic", "Uplifting"],
    spotifyTrackId: "3mZp4B1sJTwONxW6CsAhIh",
  },
  {
    id: 22,
    title: "I Knew You'd Feel This",
    artist: "Aubrey Hightower",
    genres: ["Dance", "Pop"],
    moods: ["Chill", "Dark", "Emotional"],
    spotifyTrackId: "1V8RMtW0JOHyTW6Z1poHo8",
  },
  {
    id: 23,
    title: "I Dare a Bitch",
    artist: "TrashCat",
    genres: ["EDM", "Hip-hop"],
    moods: ["Energetic", "Hype"],
    spotifyTrackId: "63vXaZ0o3PC3N2kGFry6hn",
  },
  {
    id: 24,
    title: "i want a girl who reads",
    artist: "CLOVER",
    genres: ["Dance", "Pop", "EDM"],
    moods: ["Energetic", "Cinematic", "Uplifting"],
    spotifyTrackId: "3AX1XdI0NCAxaaGXsEFC9J",
  },
  {
    id: 25,
    title: "My Magic Time Machine",
    artist: "Aubrey Hightower",
    genres: ["Pop"],
    moods: ["Chill", "Uplifting", "Emotional"],
    spotifyTrackId: "6AGmCnTNI0T9GbhADMt7aX",
  },
  {
    id: 26,
    title: "Panicking Anakin",
    artist: "TrashCat",
    genres: ["Hip-hop", "EDM"],
    moods: ["Cinematic", "Dark", "Hype"],
    spotifyTrackId: "4aa2eOc1J2mHRgMt5l2Nsb",
  },
  {
    id: 27,
    title: "Unravel Me",
    artist: "CLOVER",
    genres: ["Pop"],
    moods: ["Dark", "Emotional"],
    spotifyTrackId: "3ahFAGsgtub9MzEboT9LdL",
  },
  {
    id: 28,
    title: "Impossible Colors",
    artist: "Aubrey Hightower",
    genres: ["Dance", "Pop"],
    moods: ["Energetic", "Cinematic", "Uplifting"],
    spotifyTrackId: "6mgE5xZG2PFMhpo5IGsBhl",
  },
  {
    id: 29,
    title: "The Conundrummer",
    artist: "TrashCat",
    genres: ["EDM", "Bass House"],
    moods: ["Energetic", "Dark", "Hype"],
    spotifyTrackId: "1yY5I20WD8u4AHL2cihHej",
  },
];

// ─── About page ───────────────────────────────────────────────────────────────

export const tools = [
  { name: "DaVinci Resolve", category: "Video" },
  { name: "Adobe Premiere Pro", category: "Video" },
  { name: "After Effects", category: "Motion" },
  { name: "Adobe Audition", category: "Audio" },
  { name: "DAW / Music Production", category: "Audio" },
  { name: "Adobe Photoshop", category: "Design" },
  { name: "Wix Studio", category: "Web" },
  { name: "Next.js / React", category: "Web" },
  { name: "TypeScript", category: "Web" },
  { name: "DistroKid", category: "Music" },
  { name: "AI-assisted workflows", category: "Production" },
  { name: "Suno AI Music", category: "Production" },
  { name: "Adobe Creative Suite", category: "Design" },
];

// ─── Blog product map ─────────────────────────────────────────────────────────

export interface BlogProduct {
  name: string;
  price: string;
  pitch: string;
  url: string;
}

export const blogProductMap: Record<string, BlogProduct> = {
  "god-mode-guide": {
    name: "The God-Mode Guide",
    price: "$39",
    pitch:
      "The complete methodology for producing radio-ready tracks on Suno — refined over 8,000+ songs.",
    url: "https://cloverbryan.gumroad.com/l/usyno",
  },
  "cinematic-vol-01": {
    name: "Cinematic / Trailer / Score Vol. 01",
    price: "$7",
    pitch:
      "80+ engineered assets across 8 scoring systems — blockbuster trailers, dark thrillers, fantasy scores, and more.",
    url: "https://cloverbryan.gumroad.com/l/cinematic-trailer-score-suno-prompts",
  },
  "hip-hop-vol-02": {
    name: "Hip-Hop / Trap Vol. 02",
    price: "$7",
    pitch:
      "100+ engineered assets for the genre Suno gets wrong most — Atlanta Trap, Boom-Bap, Drill, Phonk, and more.",
    url: "https://cloverbryan.gumroad.com/l/hip-hop-suno-prompts",
  },
  "edm-vol-03": {
    name: "Electronic / EDM Vol. 03",
    price: "$7",
    pitch:
      "130+ engineered assets for Afro House, 3-Step, Melodic Techno, Speed Garage, Hard Techno, and more.",
    url: "https://cloverbryan.gumroad.com/l/edm-suno-prompts",
  },
  "bundle-3pack": {
    name: "3-Pack Bundle",
    price: "$15",
    pitch:
      "310+ engineered assets across Cinematic, Hip-Hop, and EDM — plus bundle-exclusive bonus prompts.",
    url: "https://cloverbryan.gumroad.com/l/suno-god-mode-3-pack",
  },
  collection: {
    name: "The God-Mode Collection",
    price: "$49",
    pitch:
      "Every product. Every prompt. The complete God-Mode system — Guide plus all volumes, new additions automatic.",
    url: "https://cloverbryan.gumroad.com/l/god-mode-collection",
  },
};
