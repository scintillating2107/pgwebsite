import type { Testimonial } from "@/types";

/** Add resident reviews here only after owner approval. */
export const testimonials: Testimonial[] = [];

export const approvedTestimonials = testimonials.filter((t) => t.approved);