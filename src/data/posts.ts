/* Blog posts. Add a new object to `posts` to publish an article.
   Every post is written as simple blocks, so no extra tooling is needed:
     { type: "h2", text }   a section heading (also builds the contents list)
     { type: "p", text }    a paragraph
     { type: "ul", items }  a bullet list
     { type: "tip", text }  a highlighted note
   Check each article is true for how TtFRECH actually works before launch.
   No prices in posts. */

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** One sentence for the card and the search result */
  excerpt: string;
  category: string;
  /** ISO date, e.g. "2026-12-30" */
  date: string;
  /** Matches the `quote` values on the contact form, for the end-of-post button */
  quote: string;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "signs-your-roof-needs-waterproofing",
    title: "Signs your roof needs waterproofing",
    excerpt:
      "Durban rain finds every weak spot. Here is how to spot a failing roof before the damage reaches your ceiling.",
    category: "Roofing",
    date: "2026-12-30",
    quote: "roofing",
    blocks: [
      {
        type: "p",
        text: "Heavy summer rain and humid air are hard on roofs in KwaZulu-Natal. A small gap in the waterproofing rarely stays small, so the earlier you notice it, the simpler the repair usually is.",
      },
      { type: "h2", text: "Look inside first" },
      {
        type: "ul",
        items: [
          "Brown or yellow stains on ceilings, especially after rain",
          "Paint that is bubbling, peeling or flaking near the ceiling",
          "A damp, musty smell in a room or the roof space",
          "Mould that keeps coming back after you clean it",
        ],
      },
      { type: "h2", text: "Then check outside" },
      {
        type: "ul",
        items: [
          "Cracked, lifted or missing tiles and sheets",
          "Rust on metal sheeting or around the screws",
          "Gaps or cracks in the flashing around chimneys, vents and skylights",
          "Gutters that overflow, sag or are full of leaves",
          "Water that pools on flat roofs and does not drain away",
        ],
      },
      {
        type: "tip",
        text: "Check straight after a heavy rainstorm. Leaks show most clearly while things are still wet, and a torch in the roof space makes damp patches easy to see.",
      },
      { type: "h2", text: "Why waiting costs you" },
      {
        type: "p",
        text: "Water that gets in does not just stain the ceiling. It can rot timber, damage insulation, corrode wiring and feed mould. Most of that is hidden until it is serious.",
      },
      { type: "h2", text: "What to do next" },
      {
        type: "p",
        text: "Do not climb onto a wet or old roof yourself. Take photos of any stains from inside, note when they appear, and have the roof inspected. A proper inspection shows whether you need a small repair, a new waterproofing layer or something larger.",
      },
    ],
  },
  {
    slug: "how-to-prepare-for-a-renovation",
    title: "How to prepare for a renovation",
    excerpt:
      "A little planning before the first day on site saves time, stress and surprises. Here is a simple checklist.",
    category: "Renovation",
    date: "2026-12-30",
    quote: "renovation",
    blocks: [
      {
        type: "p",
        text: "The smoothest renovations are the ones planned before anyone picks up a tool. These steps help you and your builder start on the same page.",
      },
      { type: "h2", text: "Decide what matters most" },
      {
        type: "p",
        text: "Write down what you want to change and why. Then rank it. If the budget or timeline tightens, you will know what to protect and what can wait.",
      },
      { type: "h2", text: "Check what needs permission" },
      {
        type: "ul",
        items: [
          "Structural changes, such as moving or removing walls or adding rooms, may need approved plans from your municipality",
          "If you live in a complex or estate, your body corporate or homeowners' association may have rules about work and working hours",
          "Ask your builder early what they will need from you",
        ],
      },
      { type: "h2", text: "Choose finishes early" },
      {
        type: "p",
        text: "Tiles, fittings, paint colours and cabinets can have long lead times. Choosing late is one of the most common reasons a job stalls, so decide on them before the work reaches that stage.",
      },
      { type: "h2", text: "Plan for life during the work" },
      {
        type: "ul",
        items: [
          "Decide which rooms you can use, and for how long",
          "Clear furniture and valuables from the work area",
          "Protect pets, children and anything that cannot be moved",
          "Agree on access, working hours and who the site contact is",
        ],
      },
      {
        type: "tip",
        text: "Expect some dust and noise, and agree how changes will be handled before work starts. Changes mid-job are normal, but they are easier when the process is clear.",
      },
      { type: "h2", text: "Get the scope in writing" },
      {
        type: "p",
        text: "A written scope that lists what is included, the materials and the timeline gives both sides something to check against. Ask for it before work begins.",
      },
    ],
  },
  {
    slug: "questions-to-ask-before-hiring-a-builder",
    title: "Questions to ask before hiring a builder",
    excerpt:
      "Seven questions that help you tell a reliable builder from a risky one, before you sign anything.",
    category: "Advice",
    date: "2026-12-30",
    quote: "other",
    blocks: [
      {
        type: "p",
        text: "Hiring a builder is a big decision. A few direct questions at the start tell you a lot about how the job will go.",
      },
      { type: "h2", text: "Ask about the business" },
      {
        type: "ul",
        items: [
          "Is the company registered, and can you see the registration details?",
          "Do they carry insurance for the work and for people on site?",
          "Can they give you the names of recent clients to speak to?",
        ],
      },
      { type: "h2", text: "Ask about the job" },
      {
        type: "ul",
        items: [
          "Will you get a written scope that lists what is and is not included?",
          "What is the expected start date and how long will the work take?",
          "Who will be on site each day, and who do you call with questions?",
        ],
      },
      { type: "h2", text: "Ask about the finish" },
      {
        type: "ul",
        items: [
          "How is payment arranged, and what does each stage cover?",
          "What happens if something unexpected turns up during the work?",
          "Is there a final walk-through before the job is signed off?",
        ],
      },
      {
        type: "tip",
        text: "Be careful with anyone who will not put things in writing, pushes you to decide on the spot or asks for everything upfront. Good builders are happy to explain.",
      },
      { type: "h2", text: "Trust what you see" },
      {
        type: "p",
        text: "Ask to see photos of similar finished work, and notice how quickly and clearly they answer. Communication before the job is usually how it will be during the job.",
      },
    ],
  },
];

/* Helpers */
export const postCategories = [
  "All",
  ...Array.from(new Set(posts.map((p) => p.category))),
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Words per minute, rounded up. At least one minute. */
export const readingTime = (post: Post) => {
  const words = post.blocks
    .flatMap((b) => (b.type === "ul" ? b.items : [b.text]))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
};
