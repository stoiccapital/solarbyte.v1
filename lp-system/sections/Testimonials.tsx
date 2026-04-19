import React from 'react';
import type { SectionTestimonialsCopy } from '../config/types';
import { CenteredLayout } from '../components/layouts/CenteredLayout';
import { TestimonialCard } from '../components/ui/TestimonialCard';
import { spacing, typography, globalBackground, ColorTheme } from '../config/design-system';

const GOOGLE_REVIEWS_URL = 'https://share.google/Lw7AKFlA7E5gReryy';

function GoogleGMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={20}
      height={20}
      className="shrink-0"
      aria-hidden
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export type TestimonialsProps = {
  copy: SectionTestimonialsCopy;
  theme: ColorTheme;
};

/**
 * Testimonials Section
 * Order: heading → optional Google rating link → subtitle → cards grid.
 */
export function Testimonials({ copy, theme }: TestimonialsProps) {
  const testimonials = copy.testimonials ?? [];
  if (testimonials.length === 0) {
    return null;
  }

  const testimonialCards = testimonials.slice(0, 3).map((testimonial, index) => (
    <TestimonialCard
      key={index}
      quote={testimonial.quote}
      name={testimonial.name}
      role={testimonial.role}
      metric={testimonial.metric}
      theme={theme}
      className="h-full"
    />
  ));
  
  return (
    <section id="testimonials" data-section-id="testimonials" className={`${spacing.section.y.xl} ${globalBackground.neutral.darkest}`}>
      <CenteredLayout>
        <h2 className={`${typography.h2} text-text-primary ${spacing.block.y.md}`}>
          {copy.heading}
        </h2>
        {copy.googleRating && (
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex max-w-2xl flex-wrap items-center gap-2 ${typography.textXs} text-text-muted transition-colors hover:text-text-secondary ${spacing.block.y.md}`}
          >
            <GoogleGMark />
            <span>{copy.googleRating}</span>
          </a>
        )}
        {copy.subtitle && (
          <p className={`${typography.body} text-text-secondary ${spacing.block.y.md}`}>
            {copy.subtitle}
          </p>
        )}
        <div className={`grid grid-cols-1 md:grid-cols-3 ${spacing.grid.x.md} ${spacing.grid.y.md} items-stretch`}>
          {testimonialCards}
        </div>
      </CenteredLayout>
    </section>
  );
}

