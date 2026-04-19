'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { spacing, layout, navbar, ColorTheme } from '../config/design-system';
import { WAITLIST_FORM_URL, getPrimaryCtaUrl, isWaitlistLabel, isPrimaryCtaLabel } from '../config/links';
import { CTAButton } from './ui/CTAButton';
import { LocaleToggle } from './ui/LocaleToggle';

export type NavbarLabels = {
  brand: string;
  links: {
    features: string;
    pricing: string;
    useCases: string;
    faq: string;
  };
  cta: string;
  ariaLabels: {
    goToHomepage: string;
    switchToEnglish: string;
    switchToGerman: string;
    openMenu: string;
    closeMenu: string;
  };
};

export type NavbarProps = {
  theme: ColorTheme;
  labels: NavbarLabels;
  locale: 'en' | 'de';
};

export function Navbar({ theme, labels, locale }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const homePath = `/${locale}`;
  const hasWaitlistCta = isWaitlistLabel(labels.cta);
  const hasPrimaryCtaUrl = isPrimaryCtaLabel(labels.cta);
  const ctaHref = hasPrimaryCtaUrl ? getPrimaryCtaUrl(locale) : hasWaitlistCta ? WAITLIST_FORM_URL : undefined;

  // Scroll to section if present on current page, otherwise navigate to landing page section.
  const navigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      if (window.location.hash !== `#${sectionId}`) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }
      return;
    }
    router.push(`${homePath}#${sectionId}`);
  };

  // Logo click handler - scroll to hero if present, otherwise go to landing page root.
  const handleLogoClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const heroElement = document.getElementById('hero');
    if (heroElement) {
      heroElement.scrollIntoView({ behavior: 'smooth' });
      if (window.location.hash !== '#hero') {
        window.history.replaceState(null, '', '#hero');
      }
    } else {
      router.push(homePath);
    }
    setIsOpen(false); // Close mobile menu if open
  };

  // Nav link click handlers
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    navigateToSection(sectionId);
    setIsOpen(false); // Close mobile menu after clicking a link
  };

  // Shell keys pricing / useCases / faq render as “Nav placeholder 2–4” → scroll to features, pricing, testimonials
  const navLinks = [
    { id: 'features', label: labels.links.pricing },
    { id: 'pricing', label: labels.links.useCases },
    { id: 'testimonials', label: labels.links.faq },
  ];

  return (
    <nav aria-label="Main navigation" className="nav-surface sticky top-0 z-40 w-full border-b">
      <div className={`${layout.container.maxWidth} ${layout.container.px} mx-auto`}>
        <div className={`flex items-center justify-between ${navbar.height}`}>
          {/* Left: Logo */}
          <div
            className="flex cursor-pointer items-center transition-opacity hover:opacity-90"
            onClick={handleLogoClick}
            role="button"
            tabIndex={0}
            aria-label={labels.ariaLabels.goToHomepage}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoClick(e as any);
              }
            }}
          >
            <img
              src="/images/zolarbyte-logo.png"
              alt={labels.brand}
              width={220}
              height={48}
              className="h-9 w-auto max-h-10 max-w-[min(220px,55vw)] object-contain object-left md:h-10"
              decoding="async"
            />
          </div>
          
          {/* Middle: Navigation Links (Desktop Only) */}
          <div className={`hidden md:flex items-center ${navbar.link.spacing.x}`}>
            {navLinks.map((link) => (
              <a 
                key={link.id}
                href={`${homePath}#${link.id}`} 
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-text-secondary hover:text-link-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-ring-focus rounded"
              >
                {link.label}
              </a>
            ))}
          </div>
          
          {/* Right: Toggle Cluster + CTA + Hamburger (Mobile) */}
          <div className={`flex items-center ${spacing.gap.sm}`}>
            {/* Toggle Cluster (Desktop): LocaleToggle, CTA */}
            <div className={`hidden md:flex items-center ${spacing.gap.sm}`}>
              <LocaleToggle />
              <CTAButton
                variant="primary"
                theme={theme}
                label={labels.cta}
                locale={locale}
                href={ctaHref}
                target={ctaHref ? '_blank' : '_self'}
                onClick={ctaHref ? undefined : () => navigateToSection('final-cta')}
              />
            </div>

            {/* Hamburger Button (Mobile Only) */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? labels.ariaLabels.closeMenu : labels.ariaLabels.openMenu}
              className="md:hidden p-2 rounded text-text-primary hover:bg-bg-neutral transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-ring-focus"
            >
              {/* Hamburger Icon */}
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isOpen ? (
                  // Close icon (X)
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  // Hamburger icon (three lines)
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isOpen && (
          <div
            id="mobile-menu"
            className={`md:hidden border-t ${navbar.borderColor} ${spacing.block.y.md}`}
          >
            <div className={`flex flex-col ${spacing.block.y.md}`}>
              {/* Toggle Cluster (Mobile): LocaleToggle */}
              <div className={`flex items-center ${spacing.gap.sm} ${spacing.block.y.sm}`}>
                <LocaleToggle />
              </div>

              {/* Navigation Links (Mobile) */}
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`${homePath}#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`text-text-secondary hover:text-link-hover transition-colors ${spacing.block.y.sm} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-ring-focus rounded`}
                >
                  {link.label}
                </a>
              ))}

              {/* CTA Button (Mobile) */}
              <div className={spacing.block.y.sm}>
                <CTAButton
                  variant="primary"
                  theme={theme}
                  label={labels.cta}
                  locale={locale}
                  href={ctaHref}
                  target={ctaHref ? '_blank' : '_self'}
                  onClick={() => {
                    if (!ctaHref) {
                      navigateToSection('final-cta');
                    }
                    setIsOpen(false);
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
