/* PLACEHOLDERS: replace with real TtFRECH jobs before this goes live.
   Photos go in public/images/projects/ as <id>-before.jpg and <id>-after.jpg.
   Set `before: false` for a job with only a finished photo (just <id>-after.jpg).
   The filter chips on the Projects page are built from `tab`, so delete a
   placeholder and its chip disappears with it. */

export type Project = {
  id: string;
  /** Short filter label, also used by the home page slider */
  tab: string;
  title: string;
  /** Suburb or area */
  location: string;
  year: number;
  summary: string;
  /** Does this job have a before photo as well as an after photo? */
  before: boolean;
  /** Value for /contact?service=... so the quote button is pre-filled */
  quote: string;
};

const placeholder = {
  location: "Durban",
  year: 2025,
  before: true,
};

export const projects: Project[] = [
  {
    ...placeholder,
    id: "project-1",
    tab: "Roofing",
    title: "Roofing",
    summary:
      "Watertight from the first sheet to the last seal. Photos of a recent roof landing soon.",
    quote: "roofing",
  },
  {
    ...placeholder,
    id: "project-2",
    tab: "Renovation",
    title: "Renovations",
    summary:
      "Tired rooms made new, kitchens, bathrooms and more. A recent transformation is on its way.",
    quote: "renovation",
  },
  {
    ...placeholder,
    id: "project-3",
    tab: "Painting",
    title: "Painting",
    summary:
      "Clean lines, even coats and a finish that lasts. Before and after photos coming soon.",
    quote: "painting",
  },
  {
    ...placeholder,
    id: "project-4",
    tab: "Electrical",
    title: "Electrical wiring",
    summary:
      "Safe wiring, tidy installs and lights that work first time. Photos of our latest job coming soon.",
    quote: "electrical",
  },
  {
    ...placeholder,
    id: "project-5",
    tab: "Plumbing",
    title: "Plumbing",
    summary:
      "Leaks fixed and pipework done right, with no surprises behind the walls. Photos coming soon.",
    quote: "plumbing",
  },
  {
    ...placeholder,
    id: "project-6",
    tab: "Tiling",
    title: "Tiling",
    summary:
      "Straight joints and sharp edges on floors, walls and splashbacks. A recent job is coming soon.",
    quote: "tiling",
  },
  {
    ...placeholder,
    id: "project-7",
    tab: "Paving",
    title: "Paving",
    summary:
      "Driveways, paths and patios laid to last. Photos of a finished job landing soon.",
    quote: "paving",
  },
  {
    ...placeholder,
    id: "project-8",
    tab: "Ceilings",
    title: "Ceilings & partitions",
    summary:
      "New ceilings and dividing walls that change how a space works. Photos coming soon.",
    quote: "ceilings",
  },
  {
    ...placeholder,
    id: "project-9",
    tab: "Carpentry",
    title: "Carpentry",
    summary:
      "Doors, frames and fitted woodwork, made to fit. Our latest work is coming soon.",
    quote: "carpentry",
  },
];

/* Filter chips on the Projects page, built from the list above */
export const projectTabs = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.tab))),
];
