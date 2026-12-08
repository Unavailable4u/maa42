// Gated (docs/04 §3): stays empty until real and consented.
export type Testimonial = { quote: string; name: string; source: string; consentRef: string; verifiedOn: string };
export const testimonials: Testimonial[] = [];
