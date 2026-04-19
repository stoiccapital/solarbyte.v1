export type SectionHeroCopy = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
};

export type SectionSocialProofCopy = {
  label?: string;
  logos?: {
    src?: string;
    alt: string;
  }[];
};

export type SectionValuePropsCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

/** Same shape as value props: heading, subtitle, three problem statements. */
export type SectionProblemCopy = SectionValuePropsCopy;

export type SectionFeaturesCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionPricingCopy = {
  heading: string;
  subtitle: string;
  plans: {
    name: string;
    price: string;
    description: string;
    features: string[];
    ctaLabel: string;
  }[];
};

export type SectionFAQCopy = {
  heading: string;
  subtitle: string;
  items: {
    question: string;
    answer: string;
  }[];
};

export type SectionFinalCtaCopy = {
  heading: string;
  subtitle: string;
  ctaLabel: string;
};

export type SectionTestimonialsCopy = {
  heading: string;
  subtitle: string;
  /** Optional Google reviews line (shown below testimonial cards). */
  googleRating?: string;
  testimonials: {
    quote: string;
    name: string;
    role: string;
    metric?: string;
  }[];
};

export type SectionDeepDiveCopy = {
  heading: string;
  subtitle: string;
  steps: {
    title: string;
    body: string;
  }[];
};

export type SectionUseCasesCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionIntegrationsCopy = {
  heading: string;
  subtitle: string;
  integrations: {
    name: string;
    /** Public URL for partner logo image (e.g. /images/integrations/foo.png). */
    src?: string;
    /** Alt text for the logo image; falls back to `name` when omitted. */
    alt?: string;
  }[];
};

export type SectionSecurityCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionMetricsCopy = {
  heading: string;
  subtitle: string;
  metrics: {
    value: string;
    label: string;
    description: string;
  }[];
};

export type LegalSectionCopy = {
  heading: string;
  paragraphs: string[];
};

export type LegalDocumentCopy = {
  title: string;
  description: string;
  lastUpdated?: string;
  sections: LegalSectionCopy[];
};

export type LegalPagesCopy = {
  datenschutz: LegalDocumentCopy;
  impressum: LegalDocumentCopy;
  nutzungsbedingungen: LegalDocumentCopy;
};

/** Document title and meta description for the landing route (optional per LP). */
export type PageMetaCopy = {
  title: string;
  description: string;
};

export type PageCopyConfig = {
  meta?: PageMetaCopy;
  hero: SectionHeroCopy;
  socialProof: SectionSocialProofCopy;
  problem?: SectionProblemCopy;
  valueProps: SectionValuePropsCopy;
  features: SectionFeaturesCopy;
  deepDive?: SectionDeepDiveCopy;
  useCases?: SectionUseCasesCopy;
  integrations?: SectionIntegrationsCopy;
  security?: SectionSecurityCopy;
  metrics?: SectionMetricsCopy;
  testimonials?: SectionTestimonialsCopy;
  pricing?: SectionPricingCopy;
  faq?: SectionFAQCopy;
  finalCta: SectionFinalCtaCopy;
};

