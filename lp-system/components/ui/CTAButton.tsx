import React from 'react';
import { components, colors, ColorTheme } from '../../config/design-system';
import { WAITLIST_FORM_URL, getPrimaryCtaUrl, isWaitlistLabel, isPrimaryCtaLabel } from '../../config/links';

export type CTAButtonProps = {
  variant: 'primary' | 'ghost';
  theme: ColorTheme;
  label: string;
  locale?: 'de' | 'en';
  onClick?: () => void;
  href?: string;
  target?: '_self' | '_blank';
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
};

/**
 * CTAButton Component
 * White slim CTA button (primary/ghost variants)
 * Owns: Button styling, hover/active/focus states
 * Does NOT own: Layout spacing
 */
export function CTAButton({
  variant,
  theme,
  label,
  locale = 'de',
  onClick,
  href,
  target = '_self',
  rel,
  type = 'button',
  className = '',
}: CTAButtonProps) {
  // Use semantic tokens only - no theme branching
  // Primary variant: uses semantic CTA tokens (black in light mode, white in dark mode)
  // Ghost variant: uses semantic border/text tokens
  const baseClasses = variant === 'primary' 
    ? components.button.primary.base 
    : components.button.secondary.base;
  
  let variantClasses: string;
  
  if (variant === 'primary') {
    // Primary uses semantic CTA tokens (no theme branching)
    // Hover and active states use token-based classes that adapt automatically
    variantClasses = `${colors.light.primary.bg} ${colors.light.primary.text} ${colors.light.primary.hover} ${colors.light.primary.active}`;
  } else {
    // Ghost/secondary variant: white base, semantic tokens in both modes (no theme branching)
    // Base: white (bg-bg-default in light mode)
    // Enhanced hover: background + border color change for better visibility
    // Active state slightly stronger than hover
    variantClasses = `bg-bg-default border border-border-subtle text-text-primary hover:bg-bg-neutral-hover hover:border-border-strong active:bg-bg-neutral-active active:border-border-strong`;
  }

  const effectiveHref =
    href ??
    (isPrimaryCtaLabel(label) ? getPrimaryCtaUrl(locale) :
    isWaitlistLabel(label)    ? WAITLIST_FORM_URL         :
    undefined);
  const anchorRel = rel ?? (target === '_blank' ? 'noreferrer' : undefined);
  const sharedClassName = `${baseClasses} ${variantClasses} cursor-pointer ${className}`;

  if (effectiveHref) {
    return (
      <a href={effectiveHref} target={target} rel={anchorRel} className={sharedClassName}>
        {label}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={sharedClassName}
    >
      {label}
    </button>
  );
}
