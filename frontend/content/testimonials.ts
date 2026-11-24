/**
 * "Testimonials" homepage section content.
 *
 * This section stays completely hidden on the site while `testimonials` is
 * empty. It appears automatically once genuine testimonials are added.
 *
 * Rules (please read before adding anything):
 * - Add only real testimonials from real clients, in their own words.
 * - Only add one once the client has agreed to it being shown publicly.
 *   `permissionGranted: true` is required on every entry as a reminder, and
 *   an entry without it will not be displayed.
 * - Use the name the client is happy to have shown (a first name or initials
 *   is fine). Do not invent or embellish names, quotes, ratings or results.
 * - `detail` is optional, for example the kind of session they had. Only
 *   include it if the client agreed.
 */

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  detail?: string;
  permissionGranted: true;
};

export const testimonialsSection = {
  eyebrow: "Testimonials",
  heading: "In Their Own Words",
} as const;

export const testimonials: readonly Testimonial[] = [
  // Add genuine, permitted testimonials here. Example shape:
  // {
  //   id: "first-last-initial",
  //   quote: "Their own words, exactly as they were given.",
  //   name: "First name or initials",
  //   detail: "Optional, e.g. the type of session",
  //   permissionGranted: true,
  // },
];
