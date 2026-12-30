/* Only add REAL reviews, with the client's permission to use their words and
   first name. Leave the list empty until then: the page shows a "coming soon"
   state by itself. Copy the review exactly as the client wrote it. */

export type Testimonial = {
  id: string;
  /** First name and surname initial, e.g. "Sipho M." */
  name: string;
  /** Suburb or area */
  area: string;
  /** What we did for them, e.g. "Bathroom renovation" */
  service: string;
  quote: string;
  /** 1 to 5. Leave out if the client didn't give one */
  rating?: number;
};

export const testimonials: Testimonial[] = [
  // {
  //   id: "client-1",
  //   name: "First name L.",
  //   area: "Suburb",
  //   service: "Roofing",
  //   quote: "Exactly what the client wrote.",
  //   rating: 5,
  // },
];
