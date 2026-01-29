/**
 * YAML data loader (host-agnostic).
 * - Client-editable content lives in /src/data/*.yml
 * - Components/pages should read from data, not hardcode business info.
 */
import { parse } from "yaml";

import businessRaw from "../data/business.yml?raw";
import servicesRaw from "../data/services.yml?raw";
import faqRaw from "../data/faq.yml?raw";
import galleryRaw from "../data/gallery.yml?raw";
import testimonialsRaw from "../data/testimonials.yml?raw";
import processRaw from "../data/process.yml?raw";
import featuresRaw from "../data/features.yml?raw";

export function getSiteData() {
  // Required YAML (if these break, we *want* to know)
  const business = parse(businessRaw);
  const services = parse(servicesRaw);
  const faqs = parse(faqRaw);
  const gallery = parse(galleryRaw);
  const processSteps = parse(processRaw);

  // Features flags (safe fallback so template never hard-crashes)
  let features: any;
  try {
    features = parse(featuresRaw) ?? {};
  } catch {
    features = {
      mode: "brochure",
      sections: {
        trust: true,
        services: true,
        process: true,
        gallery: true,
        faq: true,
        contact: true,
        team: false,
        statsBar: false,
        serviceArea: false,
      },
      seo: {
        servicesPages: false,
        blog: false,
        schema: false,
        analytics: false,
      },
      forms: {
        variant: "basic",
        captureUtm: true,
      },
    };
  }

  // Optional file: allow template to run even if testimonials.yml is empty/minimal
  let testimonials: any[] = [];
  try {
    const t = parse(testimonialsRaw);
    testimonials = Array.isArray(t) ? t : [];
  } catch {
    testimonials = [];
  }

  return { features, business, services, faqs, gallery, testimonials, processSteps };
}
