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
  {
    slug: "do-i-need-approved-plans-to-renovate-in-durban",
    title: "Do I need approved plans to renovate in Durban?",
    excerpt:
      "When eThekwini requires plans, who may draw them and what to sort out before work starts.",
    category: "Planning",
    date: "2026-12-30",
    quote: "renovation",
    blocks: [
      {
        type: "p",
        text: "Often, yes. New buildings need approved plans from eThekwini Municipality, and many additions and alterations do too. Confirm what applies to your job before any work starts.",
      },
      {
        type: "h2",
        text: "Work that usually needs a plan",
      },
      {
        type: "ul",
        items: [
          "A new house or outbuilding",
          "Extensions and extra rooms",
          "Changes to the structure, such as removing walls or altering the roof",
        ],
      },
      {
        type: "p",
        text: "Some smaller jobs are treated as minor building works and follow a simpler process. Painting and like-for-like repairs are usually very different from building something new, but check with the municipality if you are unsure.",
      },
      {
        type: "h2",
        text: "Who can draw and submit plans",
      },
      {
        type: "p",
        text: "eThekwini's guide to building plans says only people registered with the South African Council for the Architectural Profession (SACAP) may draw and submit them. Ask for the registration number.",
      },
      {
        type: "h2",
        text: "Why it matters",
      },
      {
        type: "p",
        text: "Building without approval can lead to prosecution. It can also cause delays when you want to sell or insure the property.",
      },
      {
        type: "tip",
        text: "Ask your builder early who is responsible for the plans, and do not let work start until you have the approval you need. Home complexes and estates may have their own rules as well.",
      },
    ],
  },
  {
    slug: "house-renovation-costs-what-affects-the-price",
    title: "What does it cost to renovate a house?",
    excerpt:
      "Why online rates differ so much, and what really moves the price of your renovation.",
    category: "Budgeting",
    date: "2026-12-30",
    quote: "renovation",
    blocks: [
      {
        type: "p",
        text: "There is no reliable single rate. The price depends on your house, the scope of work and the finishes you choose, so a site visit and a written quote are the only dependable figures.",
      },
      {
        type: "h2",
        text: "Why online rates differ so much",
      },
      {
        type: "p",
        text: "Published rates per square metre vary enormously. Some include only finishes, while others include structural work, professional fees or high-end fittings. Compare them with care.",
      },
      {
        type: "h2",
        text: "What moves the price",
      },
      {
        type: "ul",
        items: [
          "Wet areas such as kitchens and bathrooms",
          "Structural changes, including walls and roofs",
          "The level of finishes and fittings",
          "The condition of existing plumbing, wiring and waterproofing",
          "Plans, approvals and professional fees",
          "Access to the site",
        ],
      },
      {
        type: "h2",
        text: "How to budget",
      },
      {
        type: "ul",
        items: [
          "Write down what you must have and what would be nice",
          "Choose finishes before asking for a final price",
          "Keep money aside for problems found once work starts",
        ],
      },
      {
        type: "tip",
        text: "Compare quotes line by line. A cheaper total may simply leave something out.",
      },
    ],
  },
  {
    slug: "do-i-need-nhbrc-enrolment-for-a-new-house",
    title: "Does my new house need NHBRC enrolment?",
    excerpt: "What enrolment is, when it must happen and what it covers.",
    category: "Planning",
    date: "2026-12-30",
    quote: "new-build",
    blocks: [
      {
        type: "p",
        text: "Generally, yes. Under the law in force, a new home must be enrolled with the National Home Builders Registration Council (NHBRC) by a registered home builder before construction starts.",
      },
      {
        type: "h2",
        text: "Timing",
      },
      {
        type: "p",
        text: "Builders are expected to enrol at least 15 days before building begins, and construction may only start once the enrolment certificate has been issued.",
      },
      {
        type: "h2",
        text: "What it gives you",
      },
      {
        type: "ul",
        items: [
          "Inspections during construction",
          "A complaints process",
          "Warranty cover for major structural defects for five years from occupation",
        ],
      },
      {
        type: "h2",
        text: "What about renovations and additions?",
      },
      {
        type: "p",
        text: "The current scheme is aimed at new homes. The Housing Consumer Protection Act of 2024 is set to widen it to cover renovations, but at the time of writing it had not yet come into effect.",
      },
      {
        type: "h2",
        text: "Owner builders",
      },
      {
        type: "p",
        text: "If you plan to build your own home, ask the NHBRC about the exemption process before you start.",
      },
      {
        type: "tip",
        text: "Ask to see your builder's NHBRC registration and the enrolment certificate for your home. Rules change, so confirm the current position with the NHBRC.",
      },
    ],
  },
  {
    slug: "electrical-compliance-certificate-after-renovating",
    title: "Do I need an electrical certificate after renovating?",
    excerpt:
      "Why new wiring needs its own certificate and who is allowed to issue it.",
    category: "Electrical",
    date: "2026-12-30",
    quote: "electrical",
    blocks: [
      {
        type: "p",
        text: "If your renovation changes the electrical installation, you need a certificate of compliance that covers the new work. An older certificate does not cover later alterations.",
      },
      {
        type: "h2",
        text: "Who can issue it",
      },
      {
        type: "p",
        text: "Only a suitably registered electrical person can issue a certificate. Ask to see their registration before work starts.",
      },
      {
        type: "h2",
        text: "Your options",
      },
      {
        type: "ul",
        items: [
          "A supplementary certificate for the altered work",
          "A new certificate after the whole installation has been checked",
        ],
      },
      {
        type: "h2",
        text: "Why keep it",
      },
      {
        type: "p",
        text: "As the owner, you should be able to produce a valid certificate. Insurers may ask for it, and you will need one when you sell.",
      },
      {
        type: "tip",
        text: "Agree in writing who will provide the certificate, and ask for it at handover.",
      },
    ],
  },
  {
    slug: "what-a-written-building-quote-should-include",
    title: "What should a written building quote include?",
    excerpt: "A checklist for comparing quotes before you say yes.",
    category: "Budgeting",
    date: "2026-12-30",
    quote: "other",
    blocks: [
      {
        type: "p",
        text: "A good quote says exactly what will be done, what it costs, what is left out and how you will pay. If it is a single total with no detail, ask for more.",
      },
      {
        type: "h2",
        text: "Check for these",
      },
      {
        type: "ul",
        items: [
          "The builder's name, contact details and company registration number",
          "A description of each part of the work",
          "Materials and finishes, and who supplies them",
          "The total price and whether VAT applies",
          "Deposit and payment stages",
          "Start date and expected duration",
          "What is excluded",
          "How changes and extras are approved",
          "Who handles plans, certificates and rubble removal",
        ],
      },
      {
        type: "h2",
        text: "Before you accept",
      },
      {
        type: "ul",
        items: [
          "Ask how long the price is valid",
          "Ask what happens if hidden damage is found",
          "Ask to see previous work or speak to a past client",
        ],
      },
      {
        type: "tip",
        text: "Link payments to completed stages of work, and put every change in writing.",
      },
    ],
  },
  {
    slug: "common-surprises-during-a-renovation",
    title: "What surprises come up during a renovation?",
    excerpt:
      "The hidden problems that add time and cost, and how to prepare for them.",
    category: "Renovation",
    date: "2026-12-30",
    quote: "renovation",
    blocks: [
      {
        type: "p",
        text: "The usual surprises are hidden damp, old plumbing, unsafe wiring and roof leaks. They often only show once walls, floors or ceilings are opened.",
      },
      {
        type: "h2",
        text: "What to look out for",
      },
      {
        type: "ul",
        items: [
          "Damp and failed waterproofing",
          "Corroded or leaking pipes",
          "Old or overloaded wiring",
          "Damaged roof timbers",
          "Cracks that point to movement",
          "Earlier work done without approval",
        ],
      },
      {
        type: "h2",
        text: "How to prepare",
      },
      {
        type: "ul",
        items: [
          "Have the property inspected before pricing",
          "Keep money and time aside for extras",
          "Agree how new findings will be quoted and approved",
        ],
      },
      {
        type: "tip",
        text: "If something is found mid-job, ask for photos and a written price before the extra work goes ahead.",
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
