// ─── Testimonials ─────────────────────────────────────────────────────────────
// Single source for client quotes. The homepage band, /work, /services/web and
// /services/video should all import from here so the words never drift apart.
// Copy is verbatim and client-approved — do not edit wording here without
// checking with the client first.

export interface TestimonialPerson {
  name: string;
  /** Optional: some attributions are name + organization only. */
  role?: string;
  company: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  person: TestimonialPerson;
  /** Case study or work entry this quote points to. */
  href?: string;
  /** Link text shown with the quote, e.g. "See the work →". */
  linkLabel?: string;
  /** A short closing line set apart after the quote, e.g. "10 out of 10!". */
  closingLine?: string;
}

export interface InterviewItem {
  question: string;
  answer: string;
}

export interface Interview {
  id: string;
  intro: string;
  items: InterviewItem[];
  person: TestimonialPerson;
  href?: string;
}

// ─── People ───────────────────────────────────────────────────────────────────

export const michaelPfeiffer: TestimonialPerson = {
  name: "Michael Pfeiffer",
  role: "Inventor & Founder",
  company: "MantisPro LLC",
};

export const chanieFogelman: TestimonialPerson = {
  name: "Chanie Fogelman",
  company: "Chabad Center Natick–MetroWest",
};

// ─── TetherKing / MantisPro LLC ───────────────────────────────────────────────

/** Pull quote under the /work/tetherking hero. */
export const tetherkingPullQuote: Testimonial = {
  id: "tetherking-pull",
  quote:
    "He was exactly what I envisioned, but more, because Bryan brought him to life.",
  person: michaelPfeiffer,
  href: "/work/tetherking",
};

/** Short-form "Refreshing" quote for testimonial bands and service pages. */
export const tetherkingRefreshingQuote: Testimonial = {
  id: "tetherking-refreshing",
  quote:
    "Refreshing. I can worry about and tinker with the things I need to be concerned with, and just trust that everything else will be handled.",
  person: michaelPfeiffer,
  href: "/work/tetherking",
  linkLabel: "See the work →",
};

/** The full four-question interview ("In His Words"). */
export const tetherkingInterview: Interview = {
  id: "tetherking-interview",
  intro: "I asked Michael four questions. These are his answers.",
  items: [
    {
      question: "What were you trying to get done, and what wasn't working?",
      answer:
        "Everything was just so disorganized and messed up. I can start certain projects and sometimes lose track of them, and I really needed someone who can deliver results. The moment I met him, I knew I needed him on my team. I actually tracked him down, because all I had was his email address!",
    },
    {
      question: "What did you think the first time you saw the King?",
      answer:
        "My heart softened a little. I was amazed. He was exactly what I envisioned, but more, because he brought him to life. It's not just the look, but the attitude, the grit. He truly created a ball character that kids would really want to hit repeatedly. With the voice of a little snotty hall monitor.",
    },
    {
      question:
        "What's it like having one person handle the voice, the site and the marketing?",
      answer:
        "Refreshing. I can worry about and tinker with the things that I need to be concerned with, and just trust that everything else will be handled.",
    },
    {
      question:
        "What would you tell another business owner who's thinking about hiring Bryan?",
      answer: "Back off. He's mine.",
    },
  ],
  person: michaelPfeiffer,
  href: "/work/tetherking",
};

// ─── Chabad Center Natick–MetroWest ───────────────────────────────────────────

/** Full quote and closing line for the Chabad Natick card on /work. */
export const chabadNatickFullQuote: Testimonial = {
  id: "chabad-natick-full",
  quote:
    "He just gets it. People before him couldn't keep the pace, and he does even more than we expect. And somehow it's the exact way that I wanted, without even telling him to do it that way.",
  closingLine: "10 out of 10!",
  person: chanieFogelman,
  href: "/work#chabad-natick",
};

/** Short version for the homepage band. */
export const chabadNatickShortQuote: Testimonial = {
  id: "chabad-natick-short",
  quote:
    "He just gets it. People before him couldn't keep the pace, and he does even more than we expect.",
  person: chanieFogelman,
  href: "/work#chabad-natick",
  linkLabel: "See the work →",
};

export const testimonials: Testimonial[] = [
  tetherkingPullQuote,
  tetherkingRefreshingQuote,
  chabadNatickFullQuote,
  chabadNatickShortQuote,
];

// ─── Homepage "In their words" band ───────────────────────────────────────────
// Add a testimonial to `items` and it appears as a second card; the band
// switches from one centered card to a two-up row on its own.

export const homepageTestimonialBand = {
  eyebrow: "In their words",
  items: [tetherkingRefreshingQuote, chabadNatickShortQuote] as Testimonial[],
};
